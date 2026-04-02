import { Blaze } from 'meteor/blaze';
import { Meteor } from 'meteor/meteor';
import { ReactiveVar } from 'meteor/reactive-var';
import { Template } from 'meteor/templating';
import { Tracker } from 'meteor/tracker';
import { Mongo } from 'meteor/mongo';
import type { CustomerRow } from '../api/types';
import { startPositionTranslationObserver } from './positionObserver';
import './customersTable.html';

/** Must match Meteor.publish name (vlasky:mysql client convention). */
export const CUSTOMER_ROWS_PUBLICATION = 'customerRows';

const TABLE_ROOT_SELECTOR = '#customers-root';

export const CustomerRows = new Mongo.Collection<CustomerRow>(
  CUSTOMER_ROWS_PUBLICATION,
);

type PositionOption = { id: number; name: string };

type EditingCustomer = {
  id: number;
  fname: string;
  lname: string;
  positionId: number;
};

function toPositiveInt(value: unknown): number {
  const n = typeof value === 'string' ? Number.parseInt(value, 10) : Number(value);
  return Number.isFinite(n) && n > 0 ? n : 0;
}

function showError(err: unknown) {
  const reason =
    err && typeof err === 'object' && 'reason' in err
      ? String((err as { reason: string }).reason)
      : String(err);
  window.alert(reason);
}

Template.customersTable.onCreated(function onCreated() {
  const tpl = this;
  tpl.positions = new ReactiveVar<PositionOption[]>([]);
  tpl.editingCustomer = new ReactiveVar<EditingCustomer | null>(null);

  // Blaze: a lone object can be treated as a publication *argument*, not callbacks.
  // Pass explicit empty params, then options (Meteor 2.10+ / Blaze Match pattern).
  this.subscribe(CUSTOMER_ROWS_PUBLICATION, {}, {
    onStop(err?: Meteor.Error) {
      if (err) {
        console.error('[customerRows] subscription stopped with error:', err);
      }
    },
  });

  void Meteor.callAsync<PositionOption[]>('positions.list')
    .then((list) => {
      tpl.positions.set(list);
    })
    .catch(showError);

  this.autorun(() => {
    if (!this.subscriptionsReady()) {
      return;
    }
    Tracker.afterFlush(() => {
      startPositionTranslationObserver(TABLE_ROOT_SELECTOR);
    });
  });
});

Template.customersTable.helpers({
  rows() {
    return CustomerRows.find({}, { sort: { id: 1 } }).fetch();
  },
  positions() {
    return Template.instance().positions.get();
  },
  editingCustomer() {
    return Template.instance().editingCustomer.get();
  },
  isSelectedOption(positionId: number) {
    const ed = Template.instance().editingCustomer.get();
    if (!ed) {
      return false;
    }
    return ed.positionId === toPositiveInt(positionId);
  },
});

Template.customersTable.events({
  'submit .js-add-customer'(event, instance) {
    event.preventDefault();
    const form = event.currentTarget as HTMLFormElement;
    const fd = new FormData(form);
    const fname = String(fd.get('fname') ?? '');
    const lname = String(fd.get('lname') ?? '');
    const positionId = toPositiveInt(fd.get('positionId'));
    if (!positionId) {
      showError(new Error('Choose a position'));
      return;
    }
    void Meteor.callAsync('customers.insert', { fname, lname, positionId })
      .then(() => {
        form.reset();
      })
      .catch(showError);
  },

  'submit .js-update-customer'(event, instance) {
    event.preventDefault();
    const form = event.currentTarget as HTMLFormElement;
    const fd = new FormData(form);
    const id = toPositiveInt(fd.get('id'));
    const fname = String(fd.get('fname') ?? '');
    const lname = String(fd.get('lname') ?? '');
    const positionId = toPositiveInt(fd.get('positionId'));
    if (!id || !positionId) {
      showError(new Error('Invalid form'));
      return;
    }
    void Meteor.callAsync('customers.update', {
      id,
      fname,
      lname,
      positionId,
    })
      .then(() => {
        instance.editingCustomer.set(null);
      })
      .catch(showError);
  },

  'click .js-cancel-edit'(_event, instance) {
    instance.editingCustomer.set(null);
  },

  'click .js-edit'(event, instance) {
    const tr = (event.currentTarget as HTMLElement).closest('tr');
    if (!tr) {
      return;
    }
    const row = Blaze.getData(tr) as CustomerRow | undefined;
    if (!row) {
      return;
    }
    instance.editingCustomer.set({
      id: toPositiveInt(row.id),
      fname: row.fname,
      lname: row.lname,
      positionId: toPositiveInt(row.position_id),
    });
  },

  'click .js-delete'(event) {
    const tr = (event.currentTarget as HTMLElement).closest('tr');
    if (!tr) {
      return;
    }
    const row = Blaze.getData(tr) as CustomerRow | undefined;
    if (!row) {
      return;
    }
    const id = toPositiveInt(row.id);
    if (!id) {
      return;
    }
    if (!window.confirm(`Delete customer #${id}?`)) {
      return;
    }
    void Meteor.callAsync('customers.remove', id).catch(showError);
  },
});
