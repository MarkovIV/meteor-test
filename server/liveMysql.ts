import { LiveMysql } from 'meteor/vlasky:mysql';
import { getLiveMysqlSettings } from '../imports/api/mysqlSettings';

let liveMysql: LiveMysql | null = null;

/** Singleton reactive MySQL connection for publications. */
export function getLiveMysql(): LiveMysql {
  if (!liveMysql) {
    liveMysql = new LiveMysql(getLiveMysqlSettings());
    liveMysql.on('error', (err: unknown) => {
      console.error('[LiveMysql]', err);
    });
  }
  return liveMysql;
}
