import { Meteor } from 'meteor/meteor';

/** mysql2 / LiveMysql settings block under Meteor.settings. */
export interface MysqlSettings {
  host: string;
  port?: number;
  user: string;
  password: string;
  database: string;
  /** Required by LiveMysql replication client when multiple instances run. */
  serverId?: number;
}

function coercePort(port: unknown): number {
  if (typeof port === 'number' && Number.isFinite(port)) {
    return port;
  }
  if (typeof port === 'string' && port.trim() !== '') {
    const n = Number.parseInt(port, 10);
    return Number.isFinite(n) ? n : 3306;
  }
  return 3306;
}

export function getRawMysqlSettings(): MysqlSettings {
  const mysql = Meteor.settings?.mysql as MysqlSettings | undefined;
  if (!mysql?.host || mysql?.user === undefined || mysql?.database === undefined) {
    throw new Error(
      'Meteor.settings.mysql is missing. Copy settings.example.json to settings.json.',
    );
  }
  return mysql;
}

/** Options shared by TypeORM and generic mysql2 usage (no serverId). */
export function getMysqlConnectionOptions() {
  const s = getRawMysqlSettings();
  return {
    host: s.host,
    port: coercePort(s.port),
    user: s.user,
    password: s.password,
    database: s.database,
    charset: 'utf8mb4',
  };
}

/**
 * LiveMysql expects mysql2 settings plus serverId for binlog replication.
 * bigNumberStrings avoids bigint / non-EJSON values that break Meteor DDP
 * (vlasky processDiff swallows add() errors → empty Minimongo).
 */
export function getLiveMysqlSettings() {
  const s = getRawMysqlSettings();
  return {
    host: s.host,
    port: coercePort(s.port),
    user: s.user,
    password: s.password,
    database: s.database,
    serverId: s.serverId ?? 1,
    charset: 'utf8mb4',
    supportBigNumbers: true,
    bigNumberStrings: true,
  };
}
