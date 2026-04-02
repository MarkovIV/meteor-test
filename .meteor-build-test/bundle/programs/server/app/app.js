Package["core-runtime"].queue("null",function () {/* Imports for global scope */

MongoInternals = Package.mongo.MongoInternals;
Mongo = Package.mongo.Mongo;
ReactiveVar = Package['reactive-var'].ReactiveVar;
Tracker = Package.tracker.Tracker;
Deps = Package.tracker.Deps;
ECMAScript = Package.ecmascript.ECMAScript;
check = Package.check.check;
Match = Package.check.Match;
Meteor = Package.meteor.Meteor;
global = Package.meteor.global;
meteorEnv = Package.meteor.meteorEnv;
EmitterPromise = Package.meteor.EmitterPromise;
WebApp = Package.webapp.WebApp;
WebAppInternals = Package.webapp.WebAppInternals;
main = Package.webapp.main;
DDP = Package['ddp-client'].DDP;
DDPServer = Package['ddp-server'].DDPServer;
Blaze = Package.blaze.Blaze;
UI = Package.blaze.UI;
Handlebars = Package.blaze.Handlebars;
meteorInstall = Package.modules.meteorInstall;
Promise = Package.promise.Promise;
Autoupdate = Package.autoupdate.Autoupdate;
HTML = Package.htmljs.HTML;

var require = meteorInstall({"imports":{"api":{"mysqlSettings.ts":function module(require,exports,module){

//////////////////////////////////////////////////////////////////////////////////////////////////////////////////
//                                                                                                              //
// imports/api/mysqlSettings.ts                                                                                 //
//                                                                                                              //
//////////////////////////////////////////////////////////////////////////////////////////////////////////////////
                                                                                                                //
!module.wrapAsync(async function (module, __reifyWaitForDeps__, __reify_async_result__) {
  "use strict";
  try {
    module.export({
      getRawMysqlSettings: () => getRawMysqlSettings,
      getMysqlConnectionOptions: () => getMysqlConnectionOptions,
      getLiveMysqlSettings: () => getLiveMysqlSettings
    });
    let Meteor;
    module.link("meteor/meteor", {
      Meteor(v) {
        Meteor = v;
      }
    }, 0);
    if (__reifyWaitForDeps__()) (await __reifyWaitForDeps__())();
    function coercePort(port) {
      if (typeof port === 'number' && Number.isFinite(port)) {
        return port;
      }
      if (typeof port === 'string' && port.trim() !== '') {
        const n = Number.parseInt(port, 10);
        return Number.isFinite(n) ? n : 3306;
      }
      return 3306;
    }
    function getRawMysqlSettings() {
      var _Meteor$settings;
      const mysql = (_Meteor$settings = Meteor.settings) === null || _Meteor$settings === void 0 ? void 0 : _Meteor$settings.mysql;
      if (!(mysql !== null && mysql !== void 0 && mysql.host) || (mysql === null || mysql === void 0 ? void 0 : mysql.user) === undefined || (mysql === null || mysql === void 0 ? void 0 : mysql.database) === undefined) {
        throw new Error('Meteor.settings.mysql is missing. Copy settings.example.json to settings.json.');
      }
      return mysql;
    }
    function getMysqlConnectionOptions() {
      const s = getRawMysqlSettings();
      return {
        host: s.host,
        port: coercePort(s.port),
        user: s.user,
        password: s.password,
        database: s.database
      };
    }
    function getLiveMysqlSettings() {
      var _s$serverId;
      const s = getRawMysqlSettings();
      return {
        host: s.host,
        port: coercePort(s.port),
        user: s.user,
        password: s.password,
        database: s.database,
        serverId: (_s$serverId = s.serverId) !== null && _s$serverId !== void 0 ? _s$serverId : 1,
        supportBigNumbers: true,
        bigNumberStrings: true
      };
    }
    __reify_async_result__();
  } catch (_reifyError) {
    return __reify_async_result__(_reifyError);
  }
  __reify_async_result__()
}, {
  self: this,
  async: false
});
//////////////////////////////////////////////////////////////////////////////////////////////////////////////////

}}},"server":{"entities":{"Customer.ts":function module(require,exports,module){

//////////////////////////////////////////////////////////////////////////////////////////////////////////////////
//                                                                                                              //
// server/entities/Customer.ts                                                                                  //
//                                                                                                              //
//////////////////////////////////////////////////////////////////////////////////////////////////////////////////
                                                                                                                //
!module.wrapAsync(async function (module, __reifyWaitForDeps__, __reify_async_result__) {
  "use strict";
  try {
    module.export({
      Customer: () => Customer
    });
    let BaseEntity, Column, Entity, PrimaryGeneratedColumn;
    module.link("typeorm", {
      BaseEntity(v) {
        BaseEntity = v;
      },
      Column(v) {
        Column = v;
      },
      Entity(v) {
        Entity = v;
      },
      PrimaryGeneratedColumn(v) {
        PrimaryGeneratedColumn = v;
      }
    }, 0);
    if (__reifyWaitForDeps__()) (await __reifyWaitForDeps__())();
    var __decorate = this && this.__decorate || function (decorators, target, key, desc) {
      var c = arguments.length,
        r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc,
        d;
      if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
      return c > 3 && r && Object.defineProperty(target, key, r), r;
    };
    var __metadata = this && this.__metadata || function (k, v) {
      if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
    };
    let Customer = class Customer extends BaseEntity {
      constructor() {
        super(...arguments);
        this.id = void 0;
        this.fname = void 0;
        this.lname = void 0;
        this.positionId = void 0;
      }
    };
    __decorate([PrimaryGeneratedColumn({
      type: 'int',
      unsigned: true
    }), __metadata("design:type", Number)], Customer.prototype, "id", void 0);
    __decorate([Column({
      type: 'varchar',
      length: 255
    }), __metadata("design:type", String)], Customer.prototype, "fname", void 0);
    __decorate([Column({
      type: 'varchar',
      length: 255
    }), __metadata("design:type", String)], Customer.prototype, "lname", void 0);
    __decorate([Column({
      name: 'position_id',
      type: 'int',
      unsigned: true
    }), __metadata("design:type", Number)], Customer.prototype, "positionId", void 0);
    module.runSetters(Customer = __decorate([Entity('customers')], Customer), ["Customer"]);
    __reify_async_result__();
  } catch (_reifyError) {
    return __reify_async_result__(_reifyError);
  }
  __reify_async_result__()
}, {
  self: this,
  async: false
});
//////////////////////////////////////////////////////////////////////////////////////////////////////////////////

},"Position.ts":function module(require,exports,module){

//////////////////////////////////////////////////////////////////////////////////////////////////////////////////
//                                                                                                              //
// server/entities/Position.ts                                                                                  //
//                                                                                                              //
//////////////////////////////////////////////////////////////////////////////////////////////////////////////////
                                                                                                                //
!module.wrapAsync(async function (module, __reifyWaitForDeps__, __reify_async_result__) {
  "use strict";
  try {
    module.export({
      Position: () => Position
    });
    let BaseEntity, Column, Entity, PrimaryGeneratedColumn;
    module.link("typeorm", {
      BaseEntity(v) {
        BaseEntity = v;
      },
      Column(v) {
        Column = v;
      },
      Entity(v) {
        Entity = v;
      },
      PrimaryGeneratedColumn(v) {
        PrimaryGeneratedColumn = v;
      }
    }, 0);
    if (__reifyWaitForDeps__()) (await __reifyWaitForDeps__())();
    var __decorate = this && this.__decorate || function (decorators, target, key, desc) {
      var c = arguments.length,
        r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc,
        d;
      if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
      return c > 3 && r && Object.defineProperty(target, key, r), r;
    };
    var __metadata = this && this.__metadata || function (k, v) {
      if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
    };
    let Position = class Position extends BaseEntity {
      constructor() {
        super(...arguments);
        this.id = void 0;
        this.name = void 0;
      }
    };
    __decorate([PrimaryGeneratedColumn({
      type: 'int',
      unsigned: true
    }), __metadata("design:type", Number)], Position.prototype, "id", void 0);
    __decorate([Column({
      type: 'varchar',
      length: 255
    }), __metadata("design:type", String)], Position.prototype, "name", void 0);
    module.runSetters(Position = __decorate([Entity('positions')], Position), ["Position"]);
    __reify_async_result__();
  } catch (_reifyError) {
    return __reify_async_result__(_reifyError);
  }
  __reify_async_result__()
}, {
  self: this,
  async: false
});
//////////////////////////////////////////////////////////////////////////////////////////////////////////////////

},"Translation.ts":function module(require,exports,module){

//////////////////////////////////////////////////////////////////////////////////////////////////////////////////
//                                                                                                              //
// server/entities/Translation.ts                                                                               //
//                                                                                                              //
//////////////////////////////////////////////////////////////////////////////////////////////////////////////////
                                                                                                                //
!module.wrapAsync(async function (module, __reifyWaitForDeps__, __reify_async_result__) {
  "use strict";
  try {
    module.export({
      Translation: () => Translation
    });
    let BaseEntity, Column, Entity, PrimaryColumn;
    module.link("typeorm", {
      BaseEntity(v) {
        BaseEntity = v;
      },
      Column(v) {
        Column = v;
      },
      Entity(v) {
        Entity = v;
      },
      PrimaryColumn(v) {
        PrimaryColumn = v;
      }
    }, 0);
    if (__reifyWaitForDeps__()) (await __reifyWaitForDeps__())();
    var __decorate = this && this.__decorate || function (decorators, target, key, desc) {
      var c = arguments.length,
        r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc,
        d;
      if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
      return c > 3 && r && Object.defineProperty(target, key, r), r;
    };
    var __metadata = this && this.__metadata || function (k, v) {
      if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
    };
    let Translation = class Translation extends BaseEntity {
      constructor() {
        super(...arguments);
        this.token = void 0;
        this.translation = void 0;
      }
    };
    __decorate([PrimaryColumn({
      type: 'varchar',
      length: 255
    }), __metadata("design:type", String)], Translation.prototype, "token", void 0);
    __decorate([Column({
      type: 'varchar',
      length: 255
    }), __metadata("design:type", String)], Translation.prototype, "translation", void 0);
    module.runSetters(Translation = __decorate([Entity('translations')], Translation), ["Translation"]);
    __reify_async_result__();
  } catch (_reifyError) {
    return __reify_async_result__(_reifyError);
  }
  __reify_async_result__()
}, {
  self: this,
  async: false
});
//////////////////////////////////////////////////////////////////////////////////////////////////////////////////

}},"customerMethods.ts":function module(require,exports,module){

//////////////////////////////////////////////////////////////////////////////////////////////////////////////////
//                                                                                                              //
// server/customerMethods.ts                                                                                    //
//                                                                                                              //
//////////////////////////////////////////////////////////////////////////////////////////////////////////////////
                                                                                                                //
!module.wrapAsync(async function (module, __reifyWaitForDeps__, __reify_async_result__) {
  "use strict";
  try {
    let Meteor;
    module.link("meteor/meteor", {
      Meteor(v) {
        Meteor = v;
      }
    }, 0);
    let check, Match;
    module.link("meteor/check", {
      check(v) {
        check = v;
      },
      Match(v) {
        Match = v;
      }
    }, 1);
    let Customer;
    module.link("./entities/Customer", {
      Customer(v) {
        Customer = v;
      }
    }, 2);
    let Position;
    module.link("./entities/Position", {
      Position(v) {
        Position = v;
      }
    }, 3);
    let whenTypeOrmReady;
    module.link("./typeormInit", {
      whenTypeOrmReady(v) {
        whenTypeOrmReady = v;
      }
    }, 4);
    if (__reifyWaitForDeps__()) (await __reifyWaitForDeps__())();
    Meteor.methods({
      /** Positions for add/edit form dropdowns. */
      async 'positions.list'() {
        await whenTypeOrmReady();
        const rows = await Position.find({
          order: {
            id: 'ASC'
          }
        });
        return rows.map(p => ({
          id: p.id,
          name: p.name
        }));
      },
      async 'customers.insert'(doc) {
        check(doc, {
          fname: String,
          lname: String,
          positionId: Match.Where(n => typeof n === 'number' && n > 0)
        });
        await whenTypeOrmReady();
        const pos = await Position.findOneBy({
          id: doc.positionId
        });
        if (!pos) {
          throw new Meteor.Error('invalid-position', 'Unknown position id');
        }
        const customer = Customer.create({
          fname: doc.fname.trim(),
          lname: doc.lname.trim(),
          positionId: doc.positionId
        });
        await customer.save();
        return customer.id;
      },
      async 'customers.update'(doc) {
        check(doc, {
          id: Match.Where(n => typeof n === 'number' && n > 0),
          fname: String,
          lname: String,
          positionId: Match.Where(n => typeof n === 'number' && n > 0)
        });
        await whenTypeOrmReady();
        const customer = await Customer.findOneBy({
          id: doc.id
        });
        if (!customer) {
          throw new Meteor.Error('not-found', 'Customer not found');
        }
        const pos = await Position.findOneBy({
          id: doc.positionId
        });
        if (!pos) {
          throw new Meteor.Error('invalid-position', 'Unknown position id');
        }
        customer.fname = doc.fname.trim();
        customer.lname = doc.lname.trim();
        customer.positionId = doc.positionId;
        await customer.save();
      },
      async 'customers.remove'(id) {
        check(id, Match.Where(n => typeof n === 'number' && n > 0));
        await whenTypeOrmReady();
        const customer = await Customer.findOneBy({
          id
        });
        if (!customer) {
          throw new Meteor.Error('not-found', 'Customer not found');
        }
        await customer.remove();
      }
    });
    __reify_async_result__();
  } catch (_reifyError) {
    return __reify_async_result__(_reifyError);
  }
  __reify_async_result__()
}, {
  self: this,
  async: false
});
//////////////////////////////////////////////////////////////////////////////////////////////////////////////////

},"dbDiagnostics.ts":function module(require,exports,module){

//////////////////////////////////////////////////////////////////////////////////////////////////////////////////
//                                                                                                              //
// server/dbDiagnostics.ts                                                                                      //
//                                                                                                              //
//////////////////////////////////////////////////////////////////////////////////////////////////////////////////
                                                                                                                //
!module.wrapAsync(async function (module, __reifyWaitForDeps__, __reify_async_result__) {
  "use strict";
  try {
    let Meteor;
    module.link("meteor/meteor", {
      Meteor(v) {
        Meteor = v;
      }
    }, 0);
    let Customer;
    module.link("./entities/Customer", {
      Customer(v) {
        Customer = v;
      }
    }, 1);
    let Position;
    module.link("./entities/Position", {
      Position(v) {
        Position = v;
      }
    }, 2);
    let getLiveMysql;
    module.link("./liveMysql", {
      getLiveMysql(v) {
        getLiveMysql = v;
      }
    }, 3);
    let whenTypeOrmReady;
    module.link("./typeormInit", {
      whenTypeOrmReady(v) {
        whenTypeOrmReady = v;
      }
    }, 4);
    if (__reifyWaitForDeps__()) (await __reifyWaitForDeps__())();
    /**
     * One-shot logs after DB connections: explains empty UI when INNER JOIN
     * returns 0 rows (e.g. missing positions or broken FK).
     */
    Meteor.startup(() => {
      void (async () => {
        try {
          await whenTypeOrmReady();
          const nCust = await Customer.count();
          const nPos = await Position.count();
          const joinRows = await Customer.getRepository().query("SELECT COUNT(*) AS c FROM customers c\n         INNER JOIN positions p ON c.position_id = p.id");
          const row0 = joinRows[0];
          const rawC = row0 === null || row0 === void 0 ? void 0 : row0.c;
          const innerJoinCount = typeof rawC === 'bigint' ? Number(rawC) : Number(rawC !== null && rawC !== void 0 ? rawC : 0);
          console.log("[diagnostic] TypeORM: customers=".concat(nCust, " positions=").concat(nPos, " INNER_JOIN_rows=").concat(innerJoinCount));
          if (nCust > 0 && innerJoinCount === 0) {
            console.warn('[diagnostic] Publication uses INNER JOIN: with customers>0 but JOIN=0, ' + 'the UI table stays empty. Fix: seed `positions` and valid `position_id`, ' + 'or use LEFT JOIN in publication (see server/publications.ts).');
          }
        } catch (e) {
          console.error('[diagnostic] TypeORM check failed:', e);
        }
        try {
          var _rows$0$c, _rows$;
          getLiveMysql();
          const live = getLiveMysql();
          if (!live.poolPromise) {
            console.warn('[diagnostic] LiveMysql.poolPromise missing; skip pool check');
            return;
          }
          const pool = await live.poolPromise;
          const [rows] = await pool.query("SELECT COUNT(*) AS c FROM customers c\n         INNER JOIN positions p ON c.position_id = p.id");
          console.log('[diagnostic] LiveMysql pool INNER_JOIN count:', (_rows$0$c = rows === null || rows === void 0 ? void 0 : (_rows$ = rows[0]) === null || _rows$ === void 0 ? void 0 : _rows$.c) !== null && _rows$0$c !== void 0 ? _rows$0$c : '?');
        } catch (e) {
          console.error('[diagnostic] LiveMysql pool check failed:', e);
        }
      })();
    });
    __reify_async_result__();
  } catch (_reifyError) {
    return __reify_async_result__(_reifyError);
  }
  __reify_async_result__()
}, {
  self: this,
  async: false
});
//////////////////////////////////////////////////////////////////////////////////////////////////////////////////

},"liveMysql.ts":function module(require,exports,module){

//////////////////////////////////////////////////////////////////////////////////////////////////////////////////
//                                                                                                              //
// server/liveMysql.ts                                                                                          //
//                                                                                                              //
//////////////////////////////////////////////////////////////////////////////////////////////////////////////////
                                                                                                                //
!module.wrapAsync(async function (module, __reifyWaitForDeps__, __reify_async_result__) {
  "use strict";
  try {
    module.export({
      getLiveMysql: () => getLiveMysql
    });
    let LiveMysql;
    module.link("meteor/vlasky:mysql", {
      LiveMysql(v) {
        LiveMysql = v;
      }
    }, 0);
    let getLiveMysqlSettings;
    module.link("../imports/api/mysqlSettings", {
      getLiveMysqlSettings(v) {
        getLiveMysqlSettings = v;
      }
    }, 1);
    if (__reifyWaitForDeps__()) (await __reifyWaitForDeps__())();
    let liveMysql = null;
    /** Singleton reactive MySQL connection for publications. */
    function getLiveMysql() {
      if (!liveMysql) {
        liveMysql = new LiveMysql(getLiveMysqlSettings());
        liveMysql.on('error', err => {
          console.error('[LiveMysql]', err);
        });
      }
      return liveMysql;
    }
    __reify_async_result__();
  } catch (_reifyError) {
    return __reify_async_result__(_reifyError);
  }
  __reify_async_result__()
}, {
  self: this,
  async: false
});
//////////////////////////////////////////////////////////////////////////////////////////////////////////////////

},"methods.ts":function module(require,exports,module){

//////////////////////////////////////////////////////////////////////////////////////////////////////////////////
//                                                                                                              //
// server/methods.ts                                                                                            //
//                                                                                                              //
//////////////////////////////////////////////////////////////////////////////////////////////////////////////////
                                                                                                                //
!module.wrapAsync(async function (module, __reifyWaitForDeps__, __reify_async_result__) {
  "use strict";
  try {
    let Meteor;
    module.link("meteor/meteor", {
      Meteor(v) {
        Meteor = v;
      }
    }, 0);
    let check;
    module.link("meteor/check", {
      check(v) {
        check = v;
      }
    }, 1);
    let Translation;
    module.link("./entities/Translation", {
      Translation(v) {
        Translation = v;
      }
    }, 2);
    let whenTypeOrmReady;
    module.link("./typeormInit", {
      whenTypeOrmReady(v) {
        whenTypeOrmReady = v;
      }
    }, 3);
    if (__reifyWaitForDeps__()) (await __reifyWaitForDeps__())();
    Meteor.methods({
      /**
       * Looks up a translation by token (position name from MySQL).
       * Returns the original token when no row exists.
       */
      async 'translations.resolve'(token) {
        var _row$translation;
        check(token, String);
        if (!token) {
          return '';
        }
        await whenTypeOrmReady();
        const row = await Translation.findOneBy({
          token
        });
        return (_row$translation = row === null || row === void 0 ? void 0 : row.translation) !== null && _row$translation !== void 0 ? _row$translation : token;
      }
    });
    __reify_async_result__();
  } catch (_reifyError) {
    return __reify_async_result__(_reifyError);
  }
  __reify_async_result__()
}, {
  self: this,
  async: false
});
//////////////////////////////////////////////////////////////////////////////////////////////////////////////////

},"publications.ts":function module(require,exports,module){

//////////////////////////////////////////////////////////////////////////////////////////////////////////////////
//                                                                                                              //
// server/publications.ts                                                                                       //
//                                                                                                              //
//////////////////////////////////////////////////////////////////////////////////////////////////////////////////
                                                                                                                //
!module.wrapAsync(async function (module, __reifyWaitForDeps__, __reify_async_result__) {
  "use strict";
  try {
    let DDP;
    module.link("meteor/ddp", {
      DDP(v) {
        DDP = v;
      }
    }, 0);
    let Meteor;
    module.link("meteor/meteor", {
      Meteor(v) {
        Meteor = v;
      }
    }, 1);
    let LiveMysqlKeySelector;
    module.link("meteor/vlasky:mysql", {
      LiveMysqlKeySelector(v) {
        LiveMysqlKeySelector = v;
      }
    }, 2);
    let getLiveMysql;
    module.link("./liveMysql", {
      getLiveMysql(v) {
        getLiveMysql = v;
      }
    }, 3);
    if (__reifyWaitForDeps__()) (await __reifyWaitForDeps__())();
    const PUB = 'customerRows';
    /**
     * Turn mysql2 RowDataPacket into a plain JSON-ish object for DDP (no EJSON edge cases).
     */
    function mysqlRowToDDPFields(row) {
      const plain = JSON.parse(JSON.stringify(row, (_key, value) => {
        if (typeof value === 'bigint') {
          return value.toString();
        }
        if (Buffer.isBuffer(value)) {
          return value.toString('utf8');
        }
        return value;
      }));
      const out = {};
      for (const k of Object.keys(plain)) {
        const v = plain[k];
        if (v !== undefined) {
          out[k] = v;
        }
      }
      return out;
    }
    function mysqlPartialToDDP(fields) {
      const out = {};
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
    function runInPublicationContext(sub, fn) {
      const ddp = DDP;
      const inv = ddp._CurrentPublicationInvocation;
      if (inv) {
        return inv.withValue(sub, fn);
      }
      return fn();
    }
    function diffSummary(d) {
      const a = d.added ? Object.keys(d.added).length : 0;
      const c = d.changed ? Object.keys(d.changed).length : 0;
      const r = d.removed ? Object.keys(d.removed).length : 0;
      return "addedKeys=".concat(a, " changedKeys=").concat(c, " removedKeys=").concat(r);
    }
    /**
     * Pushes joined customer + position rows to Minimongo.
     * Client collection name must match this publication name (vlasky:mysql convention).
     */
    Meteor.publish(PUB, function publishCustomerRows() {
      const sub = this;
      console.log('[diagnostic][customerRows] publish started');
      let cursor;
      try {
        const liveDb = getLiveMysql();
        cursor = liveDb.select("SELECT c.id AS id, c.fname AS fname, c.lname AS lname,\n              c.position_id AS position_id, p.name AS position_name\n       FROM customers c\n       LEFT JOIN positions p ON c.position_id = p.id\n       ORDER BY c.id ASC", null, LiveMysqlKeySelector.Func(row => String(row.id)), [{
          table: 'customers'
        }, {
          table: 'positions'
        }]);
      } catch (err) {
        console.error('[customerRows] publish failed:', err);
        sub.ready();
        return;
      }
      console.log('[diagnostic][customerRows] LiveMysql select wired, listening for update');
      let loggedFirst = true;
      let updateCount = 0;
      cursor.on('update', diff => {
        // mysql-live-select fires from mysql2 / ZongJi — outside Meteor's bind context.
        // Meteor.defer uses bindAndCatch; avoid stacking Meteor.bindEnvironment on top.
        Meteor.defer(() => {
          var _sub$_isDeactivated, _sub$_isDeactivated2;
          updateCount += 1;
          const deactivated = (_sub$_isDeactivated = (_sub$_isDeactivated2 = sub._isDeactivated) === null || _sub$_isDeactivated2 === void 0 ? void 0 : _sub$_isDeactivated2.call(sub)) !== null && _sub$_isDeactivated !== void 0 ? _sub$_isDeactivated : '(no method)';
          const sending = sub._session && '_isSending' in sub._session ? sub._session._isSending : '?';
          if (!diff || typeof diff !== 'object') {
            console.warn("[diagnostic][customerRows] update #".concat(updateCount, " empty/non-object diff; ") + "deactivated=".concat(String(deactivated), " session._isSending=").concat(String(sending)));
            sub.ready();
            return;
          }
          const d = diff;
          if (loggedFirst) {
            loggedFirst = false;
            console.log("[diagnostic][customerRows] first update #".concat(updateCount, " ").concat(diffSummary(d), "; ") + "deactivated=".concat(String(deactivated), " session._isSending=").concat(String(sending)));
          } else {
            console.log("[diagnostic][customerRows] update #".concat(updateCount, " ").concat(diffSummary(d)));
          }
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
      cursor.on('error', err => {
        console.error('[customerRows] LiveMysqlSelect error:', err);
      });
      sub.onStop(() => {
        console.log('[diagnostic][customerRows] subscription stopped, stopping LiveMysql cursor');
        cursor.stop();
      });
    });
    console.log('[diagnostic][customerRows] server: publication registered (handler runs after client sub)');
    __reify_async_result__();
  } catch (_reifyError) {
    return __reify_async_result__(_reifyError);
  }
  __reify_async_result__()
}, {
  self: this,
  async: false
});
//////////////////////////////////////////////////////////////////////////////////////////////////////////////////

},"typeormInit.ts":function module(require,exports,module){

//////////////////////////////////////////////////////////////////////////////////////////////////////////////////
//                                                                                                              //
// server/typeormInit.ts                                                                                        //
//                                                                                                              //
//////////////////////////////////////////////////////////////////////////////////////////////////////////////////
                                                                                                                //
!module.wrapAsync(async function (module, __reifyWaitForDeps__, __reify_async_result__) {
  "use strict";
  try {
    module.export({
      whenTypeOrmReady: () => whenTypeOrmReady
    });
    let Meteor;
    module.link("meteor/meteor", {
      Meteor(v) {
        Meteor = v;
      }
    }, 0);
    let DataSource;
    module.link("typeorm", {
      DataSource(v) {
        DataSource = v;
      }
    }, 1);
    let getMysqlConnectionOptions;
    module.link("../imports/api/mysqlSettings", {
      getMysqlConnectionOptions(v) {
        getMysqlConnectionOptions = v;
      }
    }, 2);
    let Customer;
    module.link("./entities/Customer", {
      Customer(v) {
        Customer = v;
      }
    }, 3);
    let Position;
    module.link("./entities/Position", {
      Position(v) {
        Position = v;
      }
    }, 4);
    let Translation;
    module.link("./entities/Translation", {
      Translation(v) {
        Translation = v;
      }
    }, 5);
    if (__reifyWaitForDeps__()) (await __reifyWaitForDeps__())();
    let resolveReady;
    let rejectReady;
    const readyPromise = new Promise((resolve, reject) => {
      resolveReady = resolve;
      rejectReady = reject;
    });
    function buildDataSource() {
      const options = getMysqlConnectionOptions();
      return new DataSource({
        type: 'mysql',
        host: options.host,
        port: options.port,
        username: options.user,
        password: options.password,
        database: options.database,
        entities: [Customer, Position, Translation],
        synchronize: false,
        logging: false,
        supportBigNumbers: true,
        bigNumberStrings: true
      });
    }
    /** Resolves after TypeORM has connected; safe to call from methods. */
    function whenTypeOrmReady() {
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
    __reify_async_result__();
  } catch (_reifyError) {
    return __reify_async_result__(_reifyError);
  }
  __reify_async_result__()
}, {
  self: this,
  async: false
});
//////////////////////////////////////////////////////////////////////////////////////////////////////////////////

},"main.ts":function module(require,exports,module){

//////////////////////////////////////////////////////////////////////////////////////////////////////////////////
//                                                                                                              //
// server/main.ts                                                                                               //
//                                                                                                              //
//////////////////////////////////////////////////////////////////////////////////////////////////////////////////
                                                                                                                //
!module.wrapAsync(async function (module, __reifyWaitForDeps__, __reify_async_result__) {
  "use strict";
  try {
    module.link("reflect-metadata");
    module.link("./typeormInit");
    module.link("./publications");
    module.link("./methods");
    module.link("./customerMethods");
    module.link("./dbDiagnostics");
    if (__reifyWaitForDeps__()) (await __reifyWaitForDeps__())();
    __reify_async_result__();
  } catch (_reifyError) {
    return __reify_async_result__(_reifyError);
  }
  __reify_async_result__()
}, {
  self: this,
  async: false
});
//////////////////////////////////////////////////////////////////////////////////////////////////////////////////

}}},{
  "extensions": [
    ".js",
    ".json",
    ".ts",
    ".mjs"
  ]
});


/* Exports */
return {
  require: require,
  eagerModulePaths: [
    "/server/main.ts"
  ]
}});

//# sourceURL=meteor://💻app/app/app.js
//# sourceMappingURL=data:application/json;charset=utf8;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbIm1ldGVvcjovL/CfkrthcHAvaW1wb3J0cy9hcGkvbXlzcWxTZXR0aW5ncy50cyIsIm1ldGVvcjovL/CfkrthcHAvc2VydmVyL2VudGl0aWVzL0N1c3RvbWVyLnRzIiwibWV0ZW9yOi8v8J+Su2FwcC9zZXJ2ZXIvZW50aXRpZXMvUG9zaXRpb24udHMiLCJtZXRlb3I6Ly/wn5K7YXBwL3NlcnZlci9lbnRpdGllcy9UcmFuc2xhdGlvbi50cyIsIm1ldGVvcjovL/CfkrthcHAvc2VydmVyL2N1c3RvbWVyTWV0aG9kcy50cyIsIm1ldGVvcjovL/CfkrthcHAvc2VydmVyL2RiRGlhZ25vc3RpY3MudHMiLCJtZXRlb3I6Ly/wn5K7YXBwL3NlcnZlci9saXZlTXlzcWwudHMiLCJtZXRlb3I6Ly/wn5K7YXBwL3NlcnZlci9tZXRob2RzLnRzIiwibWV0ZW9yOi8v8J+Su2FwcC9zZXJ2ZXIvcHVibGljYXRpb25zLnRzIiwibWV0ZW9yOi8v8J+Su2FwcC9zZXJ2ZXIvdHlwZW9ybUluaXQudHMiLCJtZXRlb3I6Ly/wn5K7YXBwL3NlcnZlci9tYWluLnRzIl0sIm5hbWVzIjpbIm1vZHVsZSIsImV4cG9ydCIsImdldFJhd015c3FsU2V0dGluZ3MiLCJnZXRNeXNxbENvbm5lY3Rpb25PcHRpb25zIiwiZ2V0TGl2ZU15c3FsU2V0dGluZ3MiLCJNZXRlb3IiLCJsaW5rIiwidiIsIl9fcmVpZnlXYWl0Rm9yRGVwc19fIiwiY29lcmNlUG9ydCIsInBvcnQiLCJOdW1iZXIiLCJpc0Zpbml0ZSIsInRyaW0iLCJuIiwicGFyc2VJbnQiLCJfTWV0ZW9yJHNldHRpbmdzIiwibXlzcWwiLCJzZXR0aW5ncyIsImhvc3QiLCJ1c2VyIiwidW5kZWZpbmVkIiwiZGF0YWJhc2UiLCJFcnJvciIsInMiLCJwYXNzd29yZCIsIl9zJHNlcnZlcklkIiwic2VydmVySWQiLCJzdXBwb3J0QmlnTnVtYmVycyIsImJpZ051bWJlclN0cmluZ3MiLCJfX3JlaWZ5X2FzeW5jX3Jlc3VsdF9fIiwiX3JlaWZ5RXJyb3IiLCJzZWxmIiwiYXN5bmMiLCJDdXN0b21lciIsIkJhc2VFbnRpdHkiLCJjb25zdHJ1Y3RvciIsImFyZ3VtZW50cyIsImlkIiwiZm5hbWUiLCJsbmFtZSIsInBvc2l0aW9uSWQiLCJfX2RlY29yYXRlIiwiUHJpbWFyeUdlbmVyYXRlZENvbHVtbiIsInR5cGUiLCJ1bnNpZ25lZCIsIkNvbHVtbiIsImxlbmd0aCIsIm5hbWUiLCJydW5TZXR0ZXJzIiwiRW50aXR5IiwiUG9zaXRpb24iLCJUcmFuc2xhdGlvbiIsInRva2VuIiwidHJhbnNsYXRpb24iLCJQcmltYXJ5Q29sdW1uIiwiY2hlY2siLCJNYXRjaCIsIndoZW5UeXBlT3JtUmVhZHkiLCJtZXRob2RzIiwicG9zaXRpb25zLmxpc3QiLCJyb3dzIiwiZmluZCIsIm9yZGVyIiwibWFwIiwicCIsImN1c3RvbWVycy5pbnNlcnQiLCJkb2MiLCJTdHJpbmciLCJXaGVyZSIsInBvcyIsImZpbmRPbmVCeSIsImN1c3RvbWVyIiwiY3JlYXRlIiwic2F2ZSIsImN1c3RvbWVycy51cGRhdGUiLCJjdXN0b21lcnMucmVtb3ZlIiwicmVtb3ZlIiwiZ2V0TGl2ZU15c3FsIiwic3RhcnR1cCIsIm5DdXN0IiwiY291bnQiLCJuUG9zIiwiam9pblJvd3MiLCJnZXRSZXBvc2l0b3J5IiwicXVlcnkiLCJyb3cwIiwicmF3QyIsImMiLCJpbm5lckpvaW5Db3VudCIsImNvbnNvbGUiLCJsb2ciLCJjb25jYXQiLCJ3YXJuIiwiZSIsImVycm9yIiwiX3Jvd3MkMCRjIiwiX3Jvd3MkIiwibGl2ZSIsInBvb2xQcm9taXNlIiwicG9vbCIsIkxpdmVNeXNxbCIsImxpdmVNeXNxbCIsIm9uIiwiZXJyIiwidHJhbnNsYXRpb25zLnJlc29sdmUiLCJfcm93JHRyYW5zbGF0aW9uIiwicm93IiwiRERQIiwiTGl2ZU15c3FsS2V5U2VsZWN0b3IiLCJQVUIiLCJteXNxbFJvd1RvRERQRmllbGRzIiwicGxhaW4iLCJKU09OIiwicGFyc2UiLCJzdHJpbmdpZnkiLCJfa2V5IiwidmFsdWUiLCJ0b1N0cmluZyIsIkJ1ZmZlciIsImlzQnVmZmVyIiwib3V0IiwiayIsIk9iamVjdCIsImtleXMiLCJteXNxbFBhcnRpYWxUb0REUCIsImZpZWxkcyIsInJ1bkluUHVibGljYXRpb25Db250ZXh0Iiwic3ViIiwiZm4iLCJkZHAiLCJpbnYiLCJfQ3VycmVudFB1YmxpY2F0aW9uSW52b2NhdGlvbiIsIndpdGhWYWx1ZSIsImRpZmZTdW1tYXJ5IiwiZCIsImEiLCJhZGRlZCIsImNoYW5nZWQiLCJyIiwicmVtb3ZlZCIsInB1Ymxpc2giLCJwdWJsaXNoQ3VzdG9tZXJSb3dzIiwiY3Vyc29yIiwibGl2ZURiIiwic2VsZWN0IiwiRnVuYyIsInRhYmxlIiwicmVhZHkiLCJsb2dnZWRGaXJzdCIsInVwZGF0ZUNvdW50IiwiZGlmZiIsImRlZmVyIiwiX3N1YiRfaXNEZWFjdGl2YXRlZCIsIl9zdWIkX2lzRGVhY3RpdmF0ZWQyIiwiZGVhY3RpdmF0ZWQiLCJfaXNEZWFjdGl2YXRlZCIsImNhbGwiLCJzZW5kaW5nIiwiX3Nlc3Npb24iLCJfaXNTZW5kaW5nIiwicm93S2V5IiwiZW50cmllcyIsIm9uU3RvcCIsInN0b3AiLCJEYXRhU291cmNlIiwicmVzb2x2ZVJlYWR5IiwicmVqZWN0UmVhZHkiLCJyZWFkeVByb21pc2UiLCJQcm9taXNlIiwicmVzb2x2ZSIsInJlamVjdCIsImJ1aWxkRGF0YVNvdXJjZSIsIm9wdGlvbnMiLCJ1c2VybmFtZSIsImVudGl0aWVzIiwic3luY2hyb25pemUiLCJsb2dnaW5nIiwiZHMiLCJpbml0aWFsaXplIl0sIm1hcHBpbmdzIjoiOzs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7OztJQUFBQSxNQUFBLENBQU9DLE1BQUU7TUFBTUMsbUJBQVEsRUFBQUEsQ0FBQSxLQUFnQkEsbUJBQUE7TUFBQUMseUJBQUEsRUFBQUEsQ0FBQSxLQUFBQSx5QkFBQTtNQUFBQyxvQkFBQSxFQUFBQSxDQUFBLEtBQUFBO0lBQUE7SUFBQSxJQUFBQyxNQUFBO0lBQUFMLE1BQUEsQ0FBQU0sSUFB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TixNQUFBLENBQUFNLElBQUE7SUFBQU4sTUFBQSxDQUFBTSxJQUFBO0lBQUFOLE1BQUEsQ0FBQU0sSUFBQTtJQUFBLElBQUFFLG9CQUFBLFdBQUFBLG9CQUFBO0lBQUFzQixzQkFBQTtFQUFBLFNBQUFDLFdBQUE7SUFBQSxPQUFBRCxzQkFBQSxDQUFBQyxXQUFBO0VBQUE7RUFBQUQsc0JBQUE7QUFBQTtFQUFBRSxJQUFBO0VBQUFDLEtBQUE7QUFBQSxHIiwiZmlsZSI6Ii9hcHAuanMiLCJzb3VyY2VzQ29udGVudCI6WyJpbXBvcnQgeyBNZXRlb3IgfSBmcm9tICdtZXRlb3IvbWV0ZW9yJztcclxuXHJcbi8qKiBteXNxbDIgLyBMaXZlTXlzcWwgc2V0dGluZ3MgYmxvY2sgdW5kZXIgTWV0ZW9yLnNldHRpbmdzLiAqL1xyXG5leHBvcnQgaW50ZXJmYWNlIE15c3FsU2V0dGluZ3Mge1xyXG4gIGhvc3Q6IHN0cmluZztcclxuICBwb3J0PzogbnVtYmVyO1xyXG4gIHVzZXI6IHN0cmluZztcclxuICBwYXNzd29yZDogc3RyaW5nO1xyXG4gIGRhdGFiYXNlOiBzdHJpbmc7XHJcbiAgLyoqIFJlcXVpcmVkIGJ5IExpdmVNeXNxbCByZXBsaWNhdGlvbiBjbGllbnQgd2hlbiBtdWx0aXBsZSBpbnN0YW5jZXMgcnVuLiAqL1xyXG4gIHNlcnZlcklkPzogbnVtYmVyO1xyXG59XHJcblxyXG5mdW5jdGlvbiBjb2VyY2VQb3J0KHBvcnQ6IHVua25vd24pOiBudW1iZXIge1xyXG4gIGlmICh0eXBlb2YgcG9ydCA9PT0gJ251bWJlcicgJiYgTnVtYmVyLmlzRmluaXRlKHBvcnQpKSB7XHJcbiAgICByZXR1cm4gcG9ydDtcclxuICB9XHJcbiAgaWYgKHR5cGVvZiBwb3J0ID09PSAnc3RyaW5nJyAmJiBwb3J0LnRyaW0oKSAhPT0gJycpIHtcclxuICAgIGNvbnN0IG4gPSBOdW1iZXIucGFyc2VJbnQocG9ydCwgMTApO1xyXG4gICAgcmV0dXJuIE51bWJlci5pc0Zpbml0ZShuKSA/IG4gOiAzMzA2O1xyXG4gIH1cclxuICByZXR1cm4gMzMwNjtcclxufVxyXG5cclxuZXhwb3J0IGZ1bmN0aW9uIGdldFJhd015c3FsU2V0dGluZ3MoKTogTXlzcWxTZXR0aW5ncyB7XHJcbiAgY29uc3QgbXlzcWwgPSBNZXRlb3Iuc2V0dGluZ3M/Lm15c3FsIGFzIE15c3FsU2V0dGluZ3MgfCB1bmRlZmluZWQ7XHJcbiAgaWYgKCFteXNxbD8uaG9zdCB8fCBteXNxbD8udXNlciA9PT0gdW5kZWZpbmVkIHx8IG15c3FsPy5kYXRhYmFzZSA9PT0gdW5kZWZpbmVkKSB7XHJcbiAgICB0aHJvdyBuZXcgRXJyb3IoXHJcbiAgICAgICdNZXRlb3Iuc2V0dGluZ3MubXlzcWwgaXMgbWlzc2luZy4gQ29weSBzZXR0aW5ncy5leGFtcGxlLmpzb24gdG8gc2V0dGluZ3MuanNvbi4nLFxyXG4gICAgKTtcclxuICB9XHJcbiAgcmV0dXJuIG15c3FsO1xyXG59XHJcblxyXG4vKiogT3B0aW9ucyBzaGFyZWQgYnkgVHlwZU9STSBhbmQgZ2VuZXJpYyBteXNxbDIgdXNhZ2UgKG5vIHNlcnZlcklkKS4gKi9cclxuZXhwb3J0IGZ1bmN0aW9uIGdldE15c3FsQ29ubmVjdGlvbk9wdGlvbnMoKSB7XHJcbiAgY29uc3QgcyA9IGdldFJhd015c3FsU2V0dGluZ3MoKTtcclxuICByZXR1cm4ge1xyXG4gICAgaG9zdDogcy5ob3N0LFxyXG4gICAgcG9ydDogY29lcmNlUG9ydChzLnBvcnQpLFxyXG4gICAgdXNlcjogcy51c2VyLFxyXG4gICAgcGFzc3dvcmQ6IHMucGFzc3dvcmQsXHJcbiAgICBkYXRhYmFzZTogcy5kYXRhYmFzZSxcclxuICB9O1xyXG59XHJcblxyXG4vKipcclxuICogTGl2ZU15c3FsIGV4cGVjdHMgbXlzcWwyIHNldHRpbmdzIHBsdXMgc2VydmVySWQgZm9yIGJpbmxvZyByZXBsaWNhdGlvbi5cclxuICogYmlnTnVtYmVyU3RyaW5ncyBhdm9pZHMgYmlnaW50IC8gbm9uLUVKU09OIHZhbHVlcyB0aGF0IGJyZWFrIE1ldGVvciBERFBcclxuICogKHZsYXNreSBwcm9jZXNzRGlmZiBzd2FsbG93cyBhZGQoKSBlcnJvcnMg4oaSIGVtcHR5IE1pbmltb25nbykuXHJcbiAqL1xyXG5leHBvcnQgZnVuY3Rpb24gZ2V0TGl2ZU15c3FsU2V0dGluZ3MoKSB7XHJcbiAgY29uc3QgcyA9IGdldFJhd015c3FsU2V0dGluZ3MoKTtcclxuICByZXR1cm4ge1xyXG4gICAgaG9zdDogcy5ob3N0LFxyXG4gICAgcG9ydDogY29lcmNlUG9ydChzLnBvcnQpLFxyXG4gICAgdXNlcjogcy51c2VyLFxyXG4gICAgcGFzc3dvcmQ6IHMucGFzc3dvcmQsXHJcbiAgICBkYXRhYmFzZTogcy5kYXRhYmFzZSxcclxuICAgIHNlcnZlcklkOiBzLnNlcnZlcklkID8/IDEsXHJcbiAgICBzdXBwb3J0QmlnTnVtYmVyczogdHJ1ZSxcclxuICAgIGJpZ051bWJlclN0cmluZ3M6IHRydWUsXHJcbiAgfTtcclxufVxyXG4iLCJpbXBvcnQge1xyXG4gIEJhc2VFbnRpdHksXHJcbiAgQ29sdW1uLFxyXG4gIEVudGl0eSxcclxuICBQcmltYXJ5R2VuZXJhdGVkQ29sdW1uLFxyXG59IGZyb20gJ3R5cGVvcm0nO1xyXG5cclxuQEVudGl0eSgnY3VzdG9tZXJzJylcclxuZXhwb3J0IGNsYXNzIEN1c3RvbWVyIGV4dGVuZHMgQmFzZUVudGl0eSB7XHJcbiAgQFByaW1hcnlHZW5lcmF0ZWRDb2x1bW4oeyB0eXBlOiAnaW50JywgdW5zaWduZWQ6IHRydWUgfSlcclxuICBpZCE6IG51bWJlcjtcclxuXHJcbiAgQENvbHVtbih7IHR5cGU6ICd2YXJjaGFyJywgbGVuZ3RoOiAyNTUgfSlcclxuICBmbmFtZSE6IHN0cmluZztcclxuXHJcbiAgQENvbHVtbih7IHR5cGU6ICd2YXJjaGFyJywgbGVuZ3RoOiAyNTUgfSlcclxuICBsbmFtZSE6IHN0cmluZztcclxuXHJcbiAgQENvbHVtbih7IG5hbWU6ICdwb3NpdGlvbl9pZCcsIHR5cGU6ICdpbnQnLCB1bnNpZ25lZDogdHJ1ZSB9KVxyXG4gIHBvc2l0aW9uSWQhOiBudW1iZXI7XHJcbn1cclxuIiwiaW1wb3J0IHtcclxuICBCYXNlRW50aXR5LFxyXG4gIENvbHVtbixcclxuICBFbnRpdHksXHJcbiAgUHJpbWFyeUdlbmVyYXRlZENvbHVtbixcclxufSBmcm9tICd0eXBlb3JtJztcclxuXHJcbkBFbnRpdHkoJ3Bvc2l0aW9ucycpXHJcbmV4cG9ydCBjbGFzcyBQb3NpdGlvbiBleHRlbmRzIEJhc2VFbnRpdHkge1xyXG4gIEBQcmltYXJ5R2VuZXJhdGVkQ29sdW1uKHsgdHlwZTogJ2ludCcsIHVuc2lnbmVkOiB0cnVlIH0pXHJcbiAgaWQhOiBudW1iZXI7XHJcblxyXG4gIEBDb2x1bW4oeyB0eXBlOiAndmFyY2hhcicsIGxlbmd0aDogMjU1IH0pXHJcbiAgbmFtZSE6IHN0cmluZztcclxufVxyXG4iLCJpbXBvcnQgeyBCYXNlRW50aXR5LCBDb2x1bW4sIEVudGl0eSwgUHJpbWFyeUNvbHVtbiB9IGZyb20gJ3R5cGVvcm0nO1xyXG5cclxuQEVudGl0eSgndHJhbnNsYXRpb25zJylcclxuZXhwb3J0IGNsYXNzIFRyYW5zbGF0aW9uIGV4dGVuZHMgQmFzZUVudGl0eSB7XHJcbiAgQFByaW1hcnlDb2x1bW4oeyB0eXBlOiAndmFyY2hhcicsIGxlbmd0aDogMjU1IH0pXHJcbiAgdG9rZW4hOiBzdHJpbmc7XHJcblxyXG4gIEBDb2x1bW4oeyB0eXBlOiAndmFyY2hhcicsIGxlbmd0aDogMjU1IH0pXHJcbiAgdHJhbnNsYXRpb24hOiBzdHJpbmc7XHJcbn1cclxuIiwiaW1wb3J0IHsgTWV0ZW9yIH0gZnJvbSAnbWV0ZW9yL21ldGVvcic7XHJcbmltcG9ydCB7IGNoZWNrLCBNYXRjaCB9IGZyb20gJ21ldGVvci9jaGVjayc7XHJcbmltcG9ydCB7IEN1c3RvbWVyIH0gZnJvbSAnLi9lbnRpdGllcy9DdXN0b21lcic7XHJcbmltcG9ydCB7IFBvc2l0aW9uIH0gZnJvbSAnLi9lbnRpdGllcy9Qb3NpdGlvbic7XHJcbmltcG9ydCB7IHdoZW5UeXBlT3JtUmVhZHkgfSBmcm9tICcuL3R5cGVvcm1Jbml0JztcclxuXHJcbk1ldGVvci5tZXRob2RzKHtcclxuICAvKiogUG9zaXRpb25zIGZvciBhZGQvZWRpdCBmb3JtIGRyb3Bkb3ducy4gKi9cclxuICBhc3luYyAncG9zaXRpb25zLmxpc3QnKCkge1xyXG4gICAgYXdhaXQgd2hlblR5cGVPcm1SZWFkeSgpO1xyXG4gICAgY29uc3Qgcm93cyA9IGF3YWl0IFBvc2l0aW9uLmZpbmQoeyBvcmRlcjogeyBpZDogJ0FTQycgfSB9KTtcclxuICAgIHJldHVybiByb3dzLm1hcCgocCkgPT4gKHsgaWQ6IHAuaWQsIG5hbWU6IHAubmFtZSB9KSk7XHJcbiAgfSxcclxuXHJcbiAgYXN5bmMgJ2N1c3RvbWVycy5pbnNlcnQnKGRvYzoge1xyXG4gICAgZm5hbWU6IHN0cmluZztcclxuICAgIGxuYW1lOiBzdHJpbmc7XHJcbiAgICBwb3NpdGlvbklkOiBudW1iZXI7XHJcbiAgfSkge1xyXG4gICAgY2hlY2soZG9jLCB7XHJcbiAgICAgIGZuYW1lOiBTdHJpbmcsXHJcbiAgICAgIGxuYW1lOiBTdHJpbmcsXHJcbiAgICAgIHBvc2l0aW9uSWQ6IE1hdGNoLldoZXJlKChuKSA9PiB0eXBlb2YgbiA9PT0gJ251bWJlcicgJiYgbiA+IDApLFxyXG4gICAgfSk7XHJcbiAgICBhd2FpdCB3aGVuVHlwZU9ybVJlYWR5KCk7XHJcbiAgICBjb25zdCBwb3MgPSBhd2FpdCBQb3NpdGlvbi5maW5kT25lQnkoeyBpZDogZG9jLnBvc2l0aW9uSWQgfSk7XHJcbiAgICBpZiAoIXBvcykge1xyXG4gICAgICB0aHJvdyBuZXcgTWV0ZW9yLkVycm9yKCdpbnZhbGlkLXBvc2l0aW9uJywgJ1Vua25vd24gcG9zaXRpb24gaWQnKTtcclxuICAgIH1cclxuICAgIGNvbnN0IGN1c3RvbWVyID0gQ3VzdG9tZXIuY3JlYXRlKHtcclxuICAgICAgZm5hbWU6IGRvYy5mbmFtZS50cmltKCksXHJcbiAgICAgIGxuYW1lOiBkb2MubG5hbWUudHJpbSgpLFxyXG4gICAgICBwb3NpdGlvbklkOiBkb2MucG9zaXRpb25JZCxcclxuICAgIH0pO1xyXG4gICAgYXdhaXQgY3VzdG9tZXIuc2F2ZSgpO1xyXG4gICAgcmV0dXJuIGN1c3RvbWVyLmlkO1xyXG4gIH0sXHJcblxyXG4gIGFzeW5jICdjdXN0b21lcnMudXBkYXRlJyhkb2M6IHtcclxuICAgIGlkOiBudW1iZXI7XHJcbiAgICBmbmFtZTogc3RyaW5nO1xyXG4gICAgbG5hbWU6IHN0cmluZztcclxuICAgIHBvc2l0aW9uSWQ6IG51bWJlcjtcclxuICB9KSB7XHJcbiAgICBjaGVjayhkb2MsIHtcclxuICAgICAgaWQ6IE1hdGNoLldoZXJlKChuKSA9PiB0eXBlb2YgbiA9PT0gJ251bWJlcicgJiYgbiA+IDApLFxyXG4gICAgICBmbmFtZTogU3RyaW5nLFxyXG4gICAgICBsbmFtZTogU3RyaW5nLFxyXG4gICAgICBwb3NpdGlvbklkOiBNYXRjaC5XaGVyZSgobikgPT4gdHlwZW9mIG4gPT09ICdudW1iZXInICYmIG4gPiAwKSxcclxuICAgIH0pO1xyXG4gICAgYXdhaXQgd2hlblR5cGVPcm1SZWFkeSgpO1xyXG4gICAgY29uc3QgY3VzdG9tZXIgPSBhd2FpdCBDdXN0b21lci5maW5kT25lQnkoeyBpZDogZG9jLmlkIH0pO1xyXG4gICAgaWYgKCFjdXN0b21lcikge1xyXG4gICAgICB0aHJvdyBuZXcgTWV0ZW9yLkVycm9yKCdub3QtZm91bmQnLCAnQ3VzdG9tZXIgbm90IGZvdW5kJyk7XHJcbiAgICB9XHJcbiAgICBjb25zdCBwb3MgPSBhd2FpdCBQb3NpdGlvbi5maW5kT25lQnkoeyBpZDogZG9jLnBvc2l0aW9uSWQgfSk7XHJcbiAgICBpZiAoIXBvcykge1xyXG4gICAgICB0aHJvdyBuZXcgTWV0ZW9yLkVycm9yKCdpbnZhbGlkLXBvc2l0aW9uJywgJ1Vua25vd24gcG9zaXRpb24gaWQnKTtcclxuICAgIH1cclxuICAgIGN1c3RvbWVyLmZuYW1lID0gZG9jLmZuYW1lLnRyaW0oKTtcclxuICAgIGN1c3RvbWVyLmxuYW1lID0gZG9jLmxuYW1lLnRyaW0oKTtcclxuICAgIGN1c3RvbWVyLnBvc2l0aW9uSWQgPSBkb2MucG9zaXRpb25JZDtcclxuICAgIGF3YWl0IGN1c3RvbWVyLnNhdmUoKTtcclxuICB9LFxyXG5cclxuICBhc3luYyAnY3VzdG9tZXJzLnJlbW92ZScoaWQ6IG51bWJlcikge1xyXG4gICAgY2hlY2soaWQsIE1hdGNoLldoZXJlKChuKSA9PiB0eXBlb2YgbiA9PT0gJ251bWJlcicgJiYgbiA+IDApKTtcclxuICAgIGF3YWl0IHdoZW5UeXBlT3JtUmVhZHkoKTtcclxuICAgIGNvbnN0IGN1c3RvbWVyID0gYXdhaXQgQ3VzdG9tZXIuZmluZE9uZUJ5KHsgaWQgfSk7XHJcbiAgICBpZiAoIWN1c3RvbWVyKSB7XHJcbiAgICAgIHRocm93IG5ldyBNZXRlb3IuRXJyb3IoJ25vdC1mb3VuZCcsICdDdXN0b21lciBub3QgZm91bmQnKTtcclxuICAgIH1cclxuICAgIGF3YWl0IGN1c3RvbWVyLnJlbW92ZSgpO1xyXG4gIH0sXHJcbn0pO1xyXG4iLCJpbXBvcnQgeyBNZXRlb3IgfSBmcm9tICdtZXRlb3IvbWV0ZW9yJztcclxuaW1wb3J0IHsgQ3VzdG9tZXIgfSBmcm9tICcuL2VudGl0aWVzL0N1c3RvbWVyJztcclxuaW1wb3J0IHsgUG9zaXRpb24gfSBmcm9tICcuL2VudGl0aWVzL1Bvc2l0aW9uJztcclxuaW1wb3J0IHsgZ2V0TGl2ZU15c3FsIH0gZnJvbSAnLi9saXZlTXlzcWwnO1xyXG5pbXBvcnQgeyB3aGVuVHlwZU9ybVJlYWR5IH0gZnJvbSAnLi90eXBlb3JtSW5pdCc7XHJcblxyXG4vKipcclxuICogT25lLXNob3QgbG9ncyBhZnRlciBEQiBjb25uZWN0aW9uczogZXhwbGFpbnMgZW1wdHkgVUkgd2hlbiBJTk5FUiBKT0lOXHJcbiAqIHJldHVybnMgMCByb3dzIChlLmcuIG1pc3NpbmcgcG9zaXRpb25zIG9yIGJyb2tlbiBGSykuXHJcbiAqL1xyXG5NZXRlb3Iuc3RhcnR1cCgoKSA9PiB7XHJcbiAgdm9pZCAoYXN5bmMgKCkgPT4ge1xyXG4gICAgdHJ5IHtcclxuICAgICAgYXdhaXQgd2hlblR5cGVPcm1SZWFkeSgpO1xyXG4gICAgICBjb25zdCBuQ3VzdCA9IGF3YWl0IEN1c3RvbWVyLmNvdW50KCk7XHJcbiAgICAgIGNvbnN0IG5Qb3MgPSBhd2FpdCBQb3NpdGlvbi5jb3VudCgpO1xyXG4gICAgICBjb25zdCBqb2luUm93cyA9IGF3YWl0IEN1c3RvbWVyLmdldFJlcG9zaXRvcnkoKS5xdWVyeShcclxuICAgICAgICBgU0VMRUNUIENPVU5UKCopIEFTIGMgRlJPTSBjdXN0b21lcnMgY1xyXG4gICAgICAgICBJTk5FUiBKT0lOIHBvc2l0aW9ucyBwIE9OIGMucG9zaXRpb25faWQgPSBwLmlkYCxcclxuICAgICAgKTtcclxuICAgICAgY29uc3Qgcm93MCA9IGpvaW5Sb3dzWzBdIGFzIHsgYzogbnVtYmVyIHwgc3RyaW5nIHwgYmlnaW50IH0gfCB1bmRlZmluZWQ7XHJcbiAgICAgIGNvbnN0IHJhd0MgPSByb3cwPy5jO1xyXG4gICAgICBjb25zdCBpbm5lckpvaW5Db3VudCA9XHJcbiAgICAgICAgdHlwZW9mIHJhd0MgPT09ICdiaWdpbnQnID8gTnVtYmVyKHJhd0MpIDogTnVtYmVyKHJhd0MgPz8gMCk7XHJcblxyXG4gICAgICBjb25zb2xlLmxvZyhcclxuICAgICAgICBgW2RpYWdub3N0aWNdIFR5cGVPUk06IGN1c3RvbWVycz0ke25DdXN0fSBwb3NpdGlvbnM9JHtuUG9zfSBJTk5FUl9KT0lOX3Jvd3M9JHtpbm5lckpvaW5Db3VudH1gLFxyXG4gICAgICApO1xyXG5cclxuICAgICAgaWYgKG5DdXN0ID4gMCAmJiBpbm5lckpvaW5Db3VudCA9PT0gMCkge1xyXG4gICAgICAgIGNvbnNvbGUud2FybihcclxuICAgICAgICAgICdbZGlhZ25vc3RpY10gUHVibGljYXRpb24gdXNlcyBJTk5FUiBKT0lOOiB3aXRoIGN1c3RvbWVycz4wIGJ1dCBKT0lOPTAsICcgK1xyXG4gICAgICAgICAgICAndGhlIFVJIHRhYmxlIHN0YXlzIGVtcHR5LiBGaXg6IHNlZWQgYHBvc2l0aW9uc2AgYW5kIHZhbGlkIGBwb3NpdGlvbl9pZGAsICcgK1xyXG4gICAgICAgICAgICAnb3IgdXNlIExFRlQgSk9JTiBpbiBwdWJsaWNhdGlvbiAoc2VlIHNlcnZlci9wdWJsaWNhdGlvbnMudHMpLicsXHJcbiAgICAgICAgKTtcclxuICAgICAgfVxyXG4gICAgfSBjYXRjaCAoZSkge1xyXG4gICAgICBjb25zb2xlLmVycm9yKCdbZGlhZ25vc3RpY10gVHlwZU9STSBjaGVjayBmYWlsZWQ6JywgZSk7XHJcbiAgICB9XHJcblxyXG4gICAgdHJ5IHtcclxuICAgICAgZ2V0TGl2ZU15c3FsKCk7XHJcbiAgICAgIGNvbnN0IGxpdmUgPSBnZXRMaXZlTXlzcWwoKSBhcyB7XHJcbiAgICAgICAgcG9vbFByb21pc2U/OiBQcm9taXNlPHtcclxuICAgICAgICAgIHF1ZXJ5OiAoc3FsOiBzdHJpbmcpID0+IFByb21pc2U8dW5rbm93bltdPjtcclxuICAgICAgICB9PjtcclxuICAgICAgfTtcclxuICAgICAgaWYgKCFsaXZlLnBvb2xQcm9taXNlKSB7XHJcbiAgICAgICAgY29uc29sZS53YXJuKCdbZGlhZ25vc3RpY10gTGl2ZU15c3FsLnBvb2xQcm9taXNlIG1pc3Npbmc7IHNraXAgcG9vbCBjaGVjaycpO1xyXG4gICAgICAgIHJldHVybjtcclxuICAgICAgfVxyXG4gICAgICBjb25zdCBwb29sID0gYXdhaXQgbGl2ZS5wb29sUHJvbWlzZTtcclxuICAgICAgY29uc3QgW3Jvd3NdID0gKGF3YWl0IHBvb2wucXVlcnkoXHJcbiAgICAgICAgYFNFTEVDVCBDT1VOVCgqKSBBUyBjIEZST00gY3VzdG9tZXJzIGNcclxuICAgICAgICAgSU5ORVIgSk9JTiBwb3NpdGlvbnMgcCBPTiBjLnBvc2l0aW9uX2lkID0gcC5pZGAsXHJcbiAgICAgICkpIGFzIFt7IGM6IG51bWJlciB9W11dO1xyXG4gICAgICBjb25zb2xlLmxvZyhcclxuICAgICAgICAnW2RpYWdub3N0aWNdIExpdmVNeXNxbCBwb29sIElOTkVSX0pPSU4gY291bnQ6JyxcclxuICAgICAgICByb3dzPy5bMF0/LmMgPz8gJz8nLFxyXG4gICAgICApO1xyXG4gICAgfSBjYXRjaCAoZSkge1xyXG4gICAgICBjb25zb2xlLmVycm9yKCdbZGlhZ25vc3RpY10gTGl2ZU15c3FsIHBvb2wgY2hlY2sgZmFpbGVkOicsIGUpO1xyXG4gICAgfVxyXG4gIH0pKCk7XHJcbn0pO1xyXG4iLCJpbXBvcnQgeyBMaXZlTXlzcWwgfSBmcm9tICdtZXRlb3Ivdmxhc2t5Om15c3FsJztcclxuaW1wb3J0IHsgZ2V0TGl2ZU15c3FsU2V0dGluZ3MgfSBmcm9tICcuLi9pbXBvcnRzL2FwaS9teXNxbFNldHRpbmdzJztcclxuXHJcbmxldCBsaXZlTXlzcWw6IExpdmVNeXNxbCB8IG51bGwgPSBudWxsO1xyXG5cclxuLyoqIFNpbmdsZXRvbiByZWFjdGl2ZSBNeVNRTCBjb25uZWN0aW9uIGZvciBwdWJsaWNhdGlvbnMuICovXHJcbmV4cG9ydCBmdW5jdGlvbiBnZXRMaXZlTXlzcWwoKTogTGl2ZU15c3FsIHtcclxuICBpZiAoIWxpdmVNeXNxbCkge1xyXG4gICAgbGl2ZU15c3FsID0gbmV3IExpdmVNeXNxbChnZXRMaXZlTXlzcWxTZXR0aW5ncygpKTtcclxuICAgIGxpdmVNeXNxbC5vbignZXJyb3InLCAoZXJyOiB1bmtub3duKSA9PiB7XHJcbiAgICAgIGNvbnNvbGUuZXJyb3IoJ1tMaXZlTXlzcWxdJywgZXJyKTtcclxuICAgIH0pO1xyXG4gIH1cclxuICByZXR1cm4gbGl2ZU15c3FsO1xyXG59XHJcbiIsImltcG9ydCB7IE1ldGVvciB9IGZyb20gJ21ldGVvci9tZXRlb3InO1xyXG5pbXBvcnQgeyBjaGVjayB9IGZyb20gJ21ldGVvci9jaGVjayc7XHJcbmltcG9ydCB7IFRyYW5zbGF0aW9uIH0gZnJvbSAnLi9lbnRpdGllcy9UcmFuc2xhdGlvbic7XHJcbmltcG9ydCB7IHdoZW5UeXBlT3JtUmVhZHkgfSBmcm9tICcuL3R5cGVvcm1Jbml0JztcclxuXHJcbk1ldGVvci5tZXRob2RzKHtcclxuICAvKipcclxuICAgKiBMb29rcyB1cCBhIHRyYW5zbGF0aW9uIGJ5IHRva2VuIChwb3NpdGlvbiBuYW1lIGZyb20gTXlTUUwpLlxyXG4gICAqIFJldHVybnMgdGhlIG9yaWdpbmFsIHRva2VuIHdoZW4gbm8gcm93IGV4aXN0cy5cclxuICAgKi9cclxuICBhc3luYyAndHJhbnNsYXRpb25zLnJlc29sdmUnKHRva2VuOiBzdHJpbmcpIHtcclxuICAgIGNoZWNrKHRva2VuLCBTdHJpbmcpO1xyXG4gICAgaWYgKCF0b2tlbikge1xyXG4gICAgICByZXR1cm4gJyc7XHJcbiAgICB9XHJcbiAgICBhd2FpdCB3aGVuVHlwZU9ybVJlYWR5KCk7XHJcbiAgICBjb25zdCByb3cgPSBhd2FpdCBUcmFuc2xhdGlvbi5maW5kT25lQnkoeyB0b2tlbiB9KTtcclxuICAgIHJldHVybiByb3c/LnRyYW5zbGF0aW9uID8/IHRva2VuO1xyXG4gIH0sXHJcbn0pO1xyXG4iLCJpbXBvcnQgeyBERFAgfSBmcm9tICdtZXRlb3IvZGRwJztcclxuaW1wb3J0IHsgTWV0ZW9yIH0gZnJvbSAnbWV0ZW9yL21ldGVvcic7XHJcbmltcG9ydCB7IExpdmVNeXNxbEtleVNlbGVjdG9yIH0gZnJvbSAnbWV0ZW9yL3ZsYXNreTpteXNxbCc7XHJcbmltcG9ydCB7IGdldExpdmVNeXNxbCB9IGZyb20gJy4vbGl2ZU15c3FsJztcclxuXHJcbmNvbnN0IFBVQiA9ICdjdXN0b21lclJvd3MnO1xyXG5cclxuLyoqIERpZmYgc2hhcGUgZnJvbSBteXNxbC1saXZlLXNlbGVjdCBgdXBkYXRlYCBldmVudHMuICovXHJcbnR5cGUgTGl2ZURpZmYgPSB7XHJcbiAgYWRkZWQ/OiBSZWNvcmQ8c3RyaW5nLCBSZWNvcmQ8c3RyaW5nLCB1bmtub3duPj47XHJcbiAgY2hhbmdlZD86IFJlY29yZDxzdHJpbmcsIFJlY29yZDxzdHJpbmcsIHVua25vd24+PjtcclxuICByZW1vdmVkPzogUmVjb3JkPHN0cmluZywgYm9vbGVhbj47XHJcbn07XHJcblxyXG4vKipcclxuICogVHVybiBteXNxbDIgUm93RGF0YVBhY2tldCBpbnRvIGEgcGxhaW4gSlNPTi1pc2ggb2JqZWN0IGZvciBERFAgKG5vIEVKU09OIGVkZ2UgY2FzZXMpLlxyXG4gKi9cclxuZnVuY3Rpb24gbXlzcWxSb3dUb0REUEZpZWxkcyhyb3c6IFJlY29yZDxzdHJpbmcsIHVua25vd24+KTogUmVjb3JkPHN0cmluZywgdW5rbm93bj4ge1xyXG4gIGNvbnN0IHBsYWluID0gSlNPTi5wYXJzZShcclxuICAgIEpTT04uc3RyaW5naWZ5KHJvdywgKF9rZXksIHZhbHVlKSA9PiB7XHJcbiAgICAgIGlmICh0eXBlb2YgdmFsdWUgPT09ICdiaWdpbnQnKSB7XHJcbiAgICAgICAgcmV0dXJuIHZhbHVlLnRvU3RyaW5nKCk7XHJcbiAgICAgIH1cclxuICAgICAgaWYgKEJ1ZmZlci5pc0J1ZmZlcih2YWx1ZSkpIHtcclxuICAgICAgICByZXR1cm4gdmFsdWUudG9TdHJpbmcoJ3V0ZjgnKTtcclxuICAgICAgfVxyXG4gICAgICByZXR1cm4gdmFsdWU7XHJcbiAgICB9KSxcclxuICApIGFzIFJlY29yZDxzdHJpbmcsIHVua25vd24+O1xyXG4gIGNvbnN0IG91dDogUmVjb3JkPHN0cmluZywgdW5rbm93bj4gPSB7fTtcclxuICBmb3IgKGNvbnN0IGsgb2YgT2JqZWN0LmtleXMocGxhaW4pKSB7XHJcbiAgICBjb25zdCB2ID0gcGxhaW5ba107XHJcbiAgICBpZiAodiAhPT0gdW5kZWZpbmVkKSB7XHJcbiAgICAgIG91dFtrXSA9IHY7XHJcbiAgICB9XHJcbiAgfVxyXG4gIHJldHVybiBvdXQ7XHJcbn1cclxuXHJcbmZ1bmN0aW9uIG15c3FsUGFydGlhbFRvRERQKGZpZWxkczogUmVjb3JkPHN0cmluZywgdW5rbm93bj4pOiBSZWNvcmQ8c3RyaW5nLCB1bmtub3duPiB7XHJcbiAgY29uc3Qgb3V0OiBSZWNvcmQ8c3RyaW5nLCB1bmtub3duPiA9IHt9O1xyXG4gIGZvciAoY29uc3QgayBvZiBPYmplY3Qua2V5cyhmaWVsZHMpKSB7XHJcbiAgICBjb25zdCB2ID0gZmllbGRzW2tdO1xyXG4gICAgaWYgKHYgPT09IHVuZGVmaW5lZCkge1xyXG4gICAgICBvdXRba10gPSB1bmRlZmluZWQ7XHJcbiAgICB9IGVsc2UgaWYgKHR5cGVvZiB2ID09PSAnYmlnaW50Jykge1xyXG4gICAgICBvdXRba10gPSB2LnRvU3RyaW5nKCk7XHJcbiAgICB9IGVsc2UgaWYgKEJ1ZmZlci5pc0J1ZmZlcih2KSkge1xyXG4gICAgICBvdXRba10gPSB2LnRvU3RyaW5nKCd1dGY4Jyk7XHJcbiAgICB9IGVsc2Uge1xyXG4gICAgICBvdXRba10gPSB2O1xyXG4gICAgfVxyXG4gIH1cclxuICByZXR1cm4gb3V0O1xyXG59XHJcblxyXG4vKipcclxuICogdmxhc2t5Om15c3FsJ3MgX3B1Ymxpc2hDdXJzb3IgY2FsbHMgc3ViLmFkZGVkIGZyb20gdGhlIE15U1FMIGRyaXZlciBjYWxsYmFjay5cclxuICogT24gTWV0ZW9yIDMgKG5vIGZpYmVycykgdGhhdCBydW5zIG91dHNpZGUgRERQIHB1YmxpY2F0aW9uIGNvbnRleHQ7IGVycm9ycyBhcmVcclxuICogc3dhbGxvd2VkIOKGkiBlbXB0eSBNaW5pbW9uZ28uIFJlLWFwcGx5IGRpZmZzIGluc2lkZSB0aGUgaW52b2NhdGlvbiBjb250ZXh0LlxyXG4gKi9cclxuZnVuY3Rpb24gcnVuSW5QdWJsaWNhdGlvbkNvbnRleHQ8VD4oc3ViOiBNZXRlb3IuU3Vic2NyaXB0aW9uLCBmbjogKCkgPT4gVCk6IFQge1xyXG4gIGNvbnN0IGRkcCA9IEREUCBhcyB1bmtub3duIGFzIHtcclxuICAgIF9DdXJyZW50UHVibGljYXRpb25JbnZvY2F0aW9uPzogeyB3aXRoVmFsdWU8Vj4oY3R4OiB1bmtub3duLCBmOiAoKSA9PiBWKTogViB9O1xyXG4gIH07XHJcbiAgY29uc3QgaW52ID0gZGRwLl9DdXJyZW50UHVibGljYXRpb25JbnZvY2F0aW9uO1xyXG4gIGlmIChpbnYpIHtcclxuICAgIHJldHVybiBpbnYud2l0aFZhbHVlKHN1YiwgZm4pO1xyXG4gIH1cclxuICByZXR1cm4gZm4oKTtcclxufVxyXG5cclxuZnVuY3Rpb24gZGlmZlN1bW1hcnkoZDogTGl2ZURpZmYpOiBzdHJpbmcge1xyXG4gIGNvbnN0IGEgPSBkLmFkZGVkID8gT2JqZWN0LmtleXMoZC5hZGRlZCkubGVuZ3RoIDogMDtcclxuICBjb25zdCBjID0gZC5jaGFuZ2VkID8gT2JqZWN0LmtleXMoZC5jaGFuZ2VkKS5sZW5ndGggOiAwO1xyXG4gIGNvbnN0IHIgPSBkLnJlbW92ZWQgPyBPYmplY3Qua2V5cyhkLnJlbW92ZWQpLmxlbmd0aCA6IDA7XHJcbiAgcmV0dXJuIGBhZGRlZEtleXM9JHthfSBjaGFuZ2VkS2V5cz0ke2N9IHJlbW92ZWRLZXlzPSR7cn1gO1xyXG59XHJcblxyXG4vKipcclxuICogUHVzaGVzIGpvaW5lZCBjdXN0b21lciArIHBvc2l0aW9uIHJvd3MgdG8gTWluaW1vbmdvLlxyXG4gKiBDbGllbnQgY29sbGVjdGlvbiBuYW1lIG11c3QgbWF0Y2ggdGhpcyBwdWJsaWNhdGlvbiBuYW1lICh2bGFza3k6bXlzcWwgY29udmVudGlvbikuXHJcbiAqL1xyXG5NZXRlb3IucHVibGlzaChQVUIsIGZ1bmN0aW9uIHB1Ymxpc2hDdXN0b21lclJvd3MoKSB7XHJcbiAgY29uc3Qgc3ViID0gdGhpcztcclxuXHJcbiAgY29uc29sZS5sb2coJ1tkaWFnbm9zdGljXVtjdXN0b21lclJvd3NdIHB1Ymxpc2ggc3RhcnRlZCcpO1xyXG5cclxuICBsZXQgY3Vyc29yOiBSZXR1cm5UeXBlPFJldHVyblR5cGU8dHlwZW9mIGdldExpdmVNeXNxbD5bJ3NlbGVjdCddPjtcclxuICB0cnkge1xyXG4gICAgY29uc3QgbGl2ZURiID0gZ2V0TGl2ZU15c3FsKCk7XHJcbiAgICBjdXJzb3IgPSBsaXZlRGIuc2VsZWN0KFxyXG4gICAgICBgU0VMRUNUIGMuaWQgQVMgaWQsIGMuZm5hbWUgQVMgZm5hbWUsIGMubG5hbWUgQVMgbG5hbWUsXHJcbiAgICAgICAgICAgICAgYy5wb3NpdGlvbl9pZCBBUyBwb3NpdGlvbl9pZCwgcC5uYW1lIEFTIHBvc2l0aW9uX25hbWVcclxuICAgICAgIEZST00gY3VzdG9tZXJzIGNcclxuICAgICAgIExFRlQgSk9JTiBwb3NpdGlvbnMgcCBPTiBjLnBvc2l0aW9uX2lkID0gcC5pZFxyXG4gICAgICAgT1JERVIgQlkgYy5pZCBBU0NgLFxyXG4gICAgICBudWxsLFxyXG4gICAgICBMaXZlTXlzcWxLZXlTZWxlY3Rvci5GdW5jKChyb3cpID0+IFN0cmluZyhyb3cuaWQpKSxcclxuICAgICAgW3sgdGFibGU6ICdjdXN0b21lcnMnIH0sIHsgdGFibGU6ICdwb3NpdGlvbnMnIH1dLFxyXG4gICAgKTtcclxuICB9IGNhdGNoIChlcnIpIHtcclxuICAgIGNvbnNvbGUuZXJyb3IoJ1tjdXN0b21lclJvd3NdIHB1Ymxpc2ggZmFpbGVkOicsIGVycik7XHJcbiAgICBzdWIucmVhZHkoKTtcclxuICAgIHJldHVybjtcclxuICB9XHJcblxyXG4gIGNvbnNvbGUubG9nKCdbZGlhZ25vc3RpY11bY3VzdG9tZXJSb3dzXSBMaXZlTXlzcWwgc2VsZWN0IHdpcmVkLCBsaXN0ZW5pbmcgZm9yIHVwZGF0ZScpO1xyXG5cclxuICBsZXQgbG9nZ2VkRmlyc3QgPSB0cnVlO1xyXG4gIGxldCB1cGRhdGVDb3VudCA9IDA7XHJcblxyXG4gIGN1cnNvci5vbigndXBkYXRlJywgKGRpZmY6IHVua25vd24pID0+IHtcclxuICAgIC8vIG15c3FsLWxpdmUtc2VsZWN0IGZpcmVzIGZyb20gbXlzcWwyIC8gWm9uZ0ppIOKAlCBvdXRzaWRlIE1ldGVvcidzIGJpbmQgY29udGV4dC5cclxuICAgIC8vIE1ldGVvci5kZWZlciB1c2VzIGJpbmRBbmRDYXRjaDsgYXZvaWQgc3RhY2tpbmcgTWV0ZW9yLmJpbmRFbnZpcm9ubWVudCBvbiB0b3AuXHJcbiAgICBNZXRlb3IuZGVmZXIoKCkgPT4ge1xyXG4gICAgICB1cGRhdGVDb3VudCArPSAxO1xyXG4gICAgICBjb25zdCBkZWFjdGl2YXRlZCA9IHN1Yi5faXNEZWFjdGl2YXRlZD8uKCkgPz8gJyhubyBtZXRob2QpJztcclxuICAgICAgY29uc3Qgc2VuZGluZyA9XHJcbiAgICAgICAgc3ViLl9zZXNzaW9uICYmICdfaXNTZW5kaW5nJyBpbiBzdWIuX3Nlc3Npb25cclxuICAgICAgICAgID8gKHN1Yi5fc2Vzc2lvbiBhcyB7IF9pc1NlbmRpbmc6IGJvb2xlYW4gfSkuX2lzU2VuZGluZ1xyXG4gICAgICAgICAgOiAnPyc7XHJcblxyXG4gICAgICBpZiAoIWRpZmYgfHwgdHlwZW9mIGRpZmYgIT09ICdvYmplY3QnKSB7XHJcbiAgICAgICAgY29uc29sZS53YXJuKFxyXG4gICAgICAgICAgYFtkaWFnbm9zdGljXVtjdXN0b21lclJvd3NdIHVwZGF0ZSAjJHt1cGRhdGVDb3VudH0gZW1wdHkvbm9uLW9iamVjdCBkaWZmOyBgICtcclxuICAgICAgICAgICAgYGRlYWN0aXZhdGVkPSR7U3RyaW5nKGRlYWN0aXZhdGVkKX0gc2Vzc2lvbi5faXNTZW5kaW5nPSR7U3RyaW5nKHNlbmRpbmcpfWAsXHJcbiAgICAgICAgKTtcclxuICAgICAgICBzdWIucmVhZHkoKTtcclxuICAgICAgICByZXR1cm47XHJcbiAgICAgIH1cclxuXHJcbiAgICAgIGNvbnN0IGQgPSBkaWZmIGFzIExpdmVEaWZmO1xyXG5cclxuICAgICAgaWYgKGxvZ2dlZEZpcnN0KSB7XHJcbiAgICAgICAgbG9nZ2VkRmlyc3QgPSBmYWxzZTtcclxuICAgICAgICBjb25zb2xlLmxvZyhcclxuICAgICAgICAgIGBbZGlhZ25vc3RpY11bY3VzdG9tZXJSb3dzXSBmaXJzdCB1cGRhdGUgIyR7dXBkYXRlQ291bnR9ICR7ZGlmZlN1bW1hcnkoZCl9OyBgICtcclxuICAgICAgICAgICAgYGRlYWN0aXZhdGVkPSR7U3RyaW5nKGRlYWN0aXZhdGVkKX0gc2Vzc2lvbi5faXNTZW5kaW5nPSR7U3RyaW5nKHNlbmRpbmcpfWAsXHJcbiAgICAgICAgKTtcclxuICAgICAgfSBlbHNlIHtcclxuICAgICAgICBjb25zb2xlLmxvZyhgW2RpYWdub3N0aWNdW2N1c3RvbWVyUm93c10gdXBkYXRlICMke3VwZGF0ZUNvdW50fSAke2RpZmZTdW1tYXJ5KGQpfWApO1xyXG4gICAgICB9XHJcblxyXG4gICAgICB0cnkge1xyXG4gICAgICAgIHJ1bkluUHVibGljYXRpb25Db250ZXh0KHN1YiwgKCkgPT4ge1xyXG4gICAgICAgICAgaWYgKGQucmVtb3ZlZCkge1xyXG4gICAgICAgICAgICBmb3IgKGNvbnN0IHJvd0tleSBvZiBPYmplY3Qua2V5cyhkLnJlbW92ZWQpKSB7XHJcbiAgICAgICAgICAgICAgc3ViLnJlbW92ZWQoUFVCLCByb3dLZXkpO1xyXG4gICAgICAgICAgICB9XHJcbiAgICAgICAgICB9XHJcbiAgICAgICAgICBpZiAoZC5hZGRlZCkge1xyXG4gICAgICAgICAgICBmb3IgKGNvbnN0IFtyb3dLZXksIHJvd10gb2YgT2JqZWN0LmVudHJpZXMoZC5hZGRlZCkpIHtcclxuICAgICAgICAgICAgICBzdWIuYWRkZWQoUFVCLCByb3dLZXksIG15c3FsUm93VG9ERFBGaWVsZHMocm93KSk7XHJcbiAgICAgICAgICAgIH1cclxuICAgICAgICAgIH1cclxuICAgICAgICAgIGlmIChkLmNoYW5nZWQpIHtcclxuICAgICAgICAgICAgZm9yIChjb25zdCBbcm93S2V5LCBmaWVsZHNdIG9mIE9iamVjdC5lbnRyaWVzKGQuY2hhbmdlZCkpIHtcclxuICAgICAgICAgICAgICBzdWIuY2hhbmdlZChQVUIsIHJvd0tleSwgbXlzcWxQYXJ0aWFsVG9ERFAoZmllbGRzKSk7XHJcbiAgICAgICAgICAgIH1cclxuICAgICAgICAgIH1cclxuICAgICAgICB9KTtcclxuICAgICAgfSBjYXRjaCAoZSkge1xyXG4gICAgICAgIGNvbnNvbGUuZXJyb3IoJ1tjdXN0b21lclJvd3NdIGFwcGx5RGlmZiBlcnJvcjonLCBlKTtcclxuICAgICAgfVxyXG5cclxuICAgICAgc3ViLnJlYWR5KCk7XHJcbiAgICB9KTtcclxuICB9KTtcclxuXHJcbiAgY3Vyc29yLm9uKCdlcnJvcicsIChlcnI6IHVua25vd24pID0+IHtcclxuICAgIGNvbnNvbGUuZXJyb3IoJ1tjdXN0b21lclJvd3NdIExpdmVNeXNxbFNlbGVjdCBlcnJvcjonLCBlcnIpO1xyXG4gIH0pO1xyXG5cclxuICBzdWIub25TdG9wKCgpID0+IHtcclxuICAgIGNvbnNvbGUubG9nKCdbZGlhZ25vc3RpY11bY3VzdG9tZXJSb3dzXSBzdWJzY3JpcHRpb24gc3RvcHBlZCwgc3RvcHBpbmcgTGl2ZU15c3FsIGN1cnNvcicpO1xyXG4gICAgY3Vyc29yLnN0b3AoKTtcclxuICB9KTtcclxufSk7XHJcblxyXG5jb25zb2xlLmxvZyhcclxuICAnW2RpYWdub3N0aWNdW2N1c3RvbWVyUm93c10gc2VydmVyOiBwdWJsaWNhdGlvbiByZWdpc3RlcmVkIChoYW5kbGVyIHJ1bnMgYWZ0ZXIgY2xpZW50IHN1YiknLFxyXG4pO1xyXG4iLCJpbXBvcnQgeyBNZXRlb3IgfSBmcm9tICdtZXRlb3IvbWV0ZW9yJztcclxuaW1wb3J0IHsgRGF0YVNvdXJjZSB9IGZyb20gJ3R5cGVvcm0nO1xyXG5pbXBvcnQgeyBnZXRNeXNxbENvbm5lY3Rpb25PcHRpb25zIH0gZnJvbSAnLi4vaW1wb3J0cy9hcGkvbXlzcWxTZXR0aW5ncyc7XHJcbmltcG9ydCB7IEN1c3RvbWVyIH0gZnJvbSAnLi9lbnRpdGllcy9DdXN0b21lcic7XHJcbmltcG9ydCB7IFBvc2l0aW9uIH0gZnJvbSAnLi9lbnRpdGllcy9Qb3NpdGlvbic7XHJcbmltcG9ydCB7IFRyYW5zbGF0aW9uIH0gZnJvbSAnLi9lbnRpdGllcy9UcmFuc2xhdGlvbic7XHJcblxyXG5sZXQgcmVzb2x2ZVJlYWR5ITogKCkgPT4gdm9pZDtcclxubGV0IHJlamVjdFJlYWR5ITogKHJlYXNvbj86IHVua25vd24pID0+IHZvaWQ7XHJcblxyXG5jb25zdCByZWFkeVByb21pc2UgPSBuZXcgUHJvbWlzZTx2b2lkPigocmVzb2x2ZSwgcmVqZWN0KSA9PiB7XHJcbiAgcmVzb2x2ZVJlYWR5ID0gcmVzb2x2ZTtcclxuICByZWplY3RSZWFkeSA9IHJlamVjdDtcclxufSk7XHJcblxyXG5mdW5jdGlvbiBidWlsZERhdGFTb3VyY2UoKTogRGF0YVNvdXJjZSB7XHJcbiAgY29uc3Qgb3B0aW9ucyA9IGdldE15c3FsQ29ubmVjdGlvbk9wdGlvbnMoKTtcclxuICByZXR1cm4gbmV3IERhdGFTb3VyY2Uoe1xyXG4gICAgdHlwZTogJ215c3FsJyxcclxuICAgIGhvc3Q6IG9wdGlvbnMuaG9zdCxcclxuICAgIHBvcnQ6IG9wdGlvbnMucG9ydCxcclxuICAgIHVzZXJuYW1lOiBvcHRpb25zLnVzZXIsXHJcbiAgICBwYXNzd29yZDogb3B0aW9ucy5wYXNzd29yZCxcclxuICAgIGRhdGFiYXNlOiBvcHRpb25zLmRhdGFiYXNlLFxyXG4gICAgZW50aXRpZXM6IFtDdXN0b21lciwgUG9zaXRpb24sIFRyYW5zbGF0aW9uXSxcclxuICAgIHN5bmNocm9uaXplOiBmYWxzZSxcclxuICAgIGxvZ2dpbmc6IGZhbHNlLFxyXG4gICAgc3VwcG9ydEJpZ051bWJlcnM6IHRydWUsXHJcbiAgICBiaWdOdW1iZXJTdHJpbmdzOiB0cnVlLFxyXG4gIH0pO1xyXG59XHJcblxyXG4vKiogUmVzb2x2ZXMgYWZ0ZXIgVHlwZU9STSBoYXMgY29ubmVjdGVkOyBzYWZlIHRvIGNhbGwgZnJvbSBtZXRob2RzLiAqL1xyXG5leHBvcnQgZnVuY3Rpb24gd2hlblR5cGVPcm1SZWFkeSgpOiBQcm9taXNlPHZvaWQ+IHtcclxuICByZXR1cm4gcmVhZHlQcm9taXNlO1xyXG59XHJcblxyXG5NZXRlb3Iuc3RhcnR1cCgoKSA9PiB7XHJcbiAgdm9pZCAoYXN5bmMgKCkgPT4ge1xyXG4gICAgdHJ5IHtcclxuICAgICAgY29uc3QgZHMgPSBidWlsZERhdGFTb3VyY2UoKTtcclxuICAgICAgYXdhaXQgZHMuaW5pdGlhbGl6ZSgpO1xyXG4gICAgICByZXNvbHZlUmVhZHkoKTtcclxuICAgIH0gY2F0Y2ggKGVycm9yKSB7XHJcbiAgICAgIHJlamVjdFJlYWR5KGVycm9yKTtcclxuICAgIH1cclxuICB9KSgpO1xyXG59KTtcclxuIiwiaW1wb3J0ICdyZWZsZWN0LW1ldGFkYXRhJztcclxuaW1wb3J0ICcuL3R5cGVvcm1Jbml0JztcclxuaW1wb3J0ICcuL3B1YmxpY2F0aW9ucyc7XHJcbmltcG9ydCAnLi9tZXRob2RzJztcclxuaW1wb3J0ICcuL2N1c3RvbWVyTWV0aG9kcyc7XHJcbmltcG9ydCAnLi9kYkRpYWdub3N0aWNzJztcclxuIl19
