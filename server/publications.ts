import { DDP } from 'meteor/ddp';
import { Meteor } from 'meteor/meteor';
import { LiveMysqlKeySelector } from 'meteor/vlasky:mysql';
import { getLiveMysql } from './liveMysql';

const PUB = 'customerRows';

/** Diff shape from mysql-live-select `update` events. */
type LiveDiff = {
  added?: Record<string, Record<string, unknown>>;
  changed?: Record<string, Record<string, unknown>>;
  removed?: Record<string, boolean>;
};

/**
 * Turn mysql2 RowDataPacket into a plain JSON-ish object for DDP (no EJSON edge cases).
 */
function mysqlRowToDDPFields(row: Record<string, unknown>): Record<string, unknown> {
  const plain = JSON.parse(
    JSON.stringify(row, (_key, value) => {
      if (typeof value === 'bigint') {
        return value.toString();
      }
      if (Buffer.isBuffer(value)) {
        return value.toString('utf8');
      }
      return value;
    }),
  ) as Record<string, unknown>;
  const out: Record<string, unknown> = {};
  for (const k of Object.keys(plain)) {
    const v = plain[k];
    if (v !== undefined) {
      out[k] = v;
    }
  }
  return out;
}

function mysqlPartialToDDP(fields: Record<string, unknown>): Record<string, unknown> {
  const out: Record<string, unknown> = {};
  for (const k of Object.keys(fields)) {
    const v = fields[k];
    if (v === undefined) {
      out[k] = undefined;
    } else if (typeof v === 'bigint') {
      out[k] = v.toString();
    } else if (Buffer.isBuffer(v)) {
      out[k] = v.toString('utf8');
    } else {
      out[k] = v;
    }
  }
  return out;
}

/**
 * vlasky:mysql's _publishCursor calls sub.added from the MySQL driver callback.
 * On Meteor 3 (no fibers) that runs outside DDP publication context; errors are
 * swallowed → empty Minimongo. Re-apply diffs inside the invocation context.
 */
function runInPublicationContext<T>(sub: Meteor.Subscription, fn: () => T): T {
  const ddp = DDP as unknown as {
    _CurrentPublicationInvocation?: { withValue<V>(ctx: unknown, f: () => V): V };
  };
  const inv = ddp._CurrentPublicationInvocation;
  if (inv) {
    return inv.withValue(sub, fn);
  }
  return fn();
}

/**
 * Pushes joined customer + position rows to Minimongo.
 * Client collection name must match this publication name (vlasky:mysql convention).
 */
Meteor.publish(PUB, function publishCustomerRows() {
  const sub = this;

  let cursor: ReturnType<ReturnType<typeof getLiveMysql>['select']>;
  try {
    const liveDb = getLiveMysql();
    cursor = liveDb.select(
      `SELECT c.id AS id, c.fname AS fname, c.lname AS lname,
              c.position_id AS position_id, p.name AS position_name
       FROM customers c
       LEFT JOIN positions p ON c.position_id = p.id
       ORDER BY c.id ASC`,
      null,
      LiveMysqlKeySelector.Func((row) => String(row.id)),
      [{ table: 'customers' }, { table: 'positions' }],
    );
  } catch (err) {
    console.error('[customerRows] publish failed:', err);
    sub.ready();
    return;
  }

  cursor.on('update', (diff: unknown) => {
    // mysql-live-select fires from mysql2 / ZongJi — outside Meteor's bind context.
    // Meteor.defer uses bindAndCatch; avoid stacking Meteor.bindEnvironment on top.
    Meteor.defer(() => {
      if (!diff || typeof diff !== 'object') {
        sub.ready();
        return;
      }

      const d = diff as LiveDiff;

      try {
        runInPublicationContext(sub, () => {
          if (d.removed) {
            for (const rowKey of Object.keys(d.removed)) {
              sub.removed(PUB, rowKey);
            }
          }
          if (d.added) {
            for (const [rowKey, row] of Object.entries(d.added)) {
              sub.added(PUB, rowKey, mysqlRowToDDPFields(row));
            }
          }
          if (d.changed) {
            for (const [rowKey, fields] of Object.entries(d.changed)) {
              sub.changed(PUB, rowKey, mysqlPartialToDDP(fields));
            }
          }
        });
      } catch (e) {
        console.error('[customerRows] applyDiff error:', e);
      }

      sub.ready();
    });
  });

  cursor.on('error', (err: unknown) => {
    console.error('[customerRows] LiveMysqlSelect error:', err);
  });

  sub.onStop(() => {
    cursor.stop();
  });
});
