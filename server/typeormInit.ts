import { Meteor } from 'meteor/meteor';
import { DataSource } from 'typeorm';
import { getMysqlConnectionOptions } from '../imports/api/mysqlSettings';
import { Customer } from './entities/Customer';
import { Position } from './entities/Position';
import { Translation } from './entities/Translation';

let resolveReady!: () => void;
let rejectReady!: (reason?: unknown) => void;

const readyPromise = new Promise<void>((resolve, reject) => {
  resolveReady = resolve;
  rejectReady = reject;
});

function buildDataSource(): DataSource {
  const options = getMysqlConnectionOptions();
  return new DataSource({
    type: 'mysql',
    host: options.host,
    port: options.port,
    username: options.user,
    password: options.password,
    database: options.database,
    charset: options.charset,
    entities: [Customer, Position, Translation],
    synchronize: false,
    logging: false,
    supportBigNumbers: true,
    bigNumberStrings: true,
  });
}

/** Resolves after TypeORM has connected; safe to call from methods. */
export function whenTypeOrmReady(): Promise<void> {
  return readyPromise;
}

Meteor.startup(() => {
  void (async () => {
    try {
      const ds = buildDataSource();
      await ds.initialize();
      resolveReady();
    } catch (error) {
      rejectReady(error);
    }
  })();
});
