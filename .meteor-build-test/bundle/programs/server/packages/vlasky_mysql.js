Package["core-runtime"].queue("vlasky:mysql",function () {/* Imports */
var Meteor = Package.meteor.Meteor;
var global = Package.meteor.global;
var meteorEnv = Package.meteor.meteorEnv;
var EmitterPromise = Package.meteor.EmitterPromise;
var ECMAScript = Package.ecmascript.ECMAScript;
var DDP = Package['ddp-client'].DDP;
var DDPServer = Package['ddp-server'].DDPServer;
var Tracker = Package.tracker.Tracker;
var Deps = Package.tracker.Deps;
var meteorInstall = Package.modules.meteorInstall;
var Promise = Package.promise.Promise;

var require = meteorInstall({"node_modules":{"meteor":{"vlasky:mysql":{"lib":{"LiveMysql.js":function module(require,exports,module){

//////////////////////////////////////////////////////////////////////////////////////////////////
//                                                                                              //
// packages/vlasky_mysql/lib/LiveMysql.js                                                       //
//                                                                                              //
//////////////////////////////////////////////////////////////////////////////////////////////////
                                                                                                //
module.export({
  LiveMysql: () => LiveMysql,
  LiveMysqlKeySelector: () => LiveMysqlKeySelector
});
// vlasky:mysql
// MIT License, github@vladlasky.com, ben@latenightsketches.com, wj32.64@gmail.com
// lib/LiveMysql.js
const LiveMysql = Npm.require('@vlasky/mysql-live-select');
const LiveMysqlKeySelector = Npm.require('@vlasky/mysql-live-select/lib/LiveMysqlKeySelector');
const _ = Npm.require('lodash');

// Convert the LiveMysqlSelect object into a cursor
if (Meteor.isFibersDisabled) {
  LiveMysql.LiveMysqlSelect.prototype._publishCursor = async function (sub) {
    const self = this;
    return new Promise((resolve, reject) => {
      sub.onStop(function () {
        self.stop();
      });

      // Send aggregation of differences
      self.on('update', function (diff, data) {
        try {
          if (diff.removed) {
            _.each(diff.removed, function (dummy, rowKey) {
              sub.removed(sub._name, rowKey);
            });
          }
          if (diff.added) {
            _.each(diff.added, function (row, rowKey) {
              sub.added(sub._name, rowKey, row);
            });
          }
          if (diff.changed) {
            _.each(diff.changed, function (fields, rowKey) {
              sub.changed(sub._name, rowKey, fields);
            });
          }
        } catch (e) {
          // Future versions may add special handling code
          // At the moment, we are happy simply to not crash the application
        }
        if (sub._ready === false) {
          resolve();
        }
      });

      // Do not crash application on publication error
      self.on('error', function (error) {
        reject(error);
      });
    });
  };
} else {
  const Future = Npm.require('fibers/future');
  LiveMysql.LiveMysqlSelect.prototype._publishCursor = function (sub) {
    const self = this;
    const fut = new Future();
    sub.onStop(function () {
      self.stop();
    });

    // Send aggregation of differences
    self.on('update', function (diff, data) {
      try {
        if (diff.removed) {
          _.each(diff.removed, function (dummy, rowKey) {
            sub.removed(sub._name, rowKey);
          });
        }
        if (diff.added) {
          _.each(diff.added, function (row, rowKey) {
            sub.added(sub._name, rowKey, row);
          });
        }
        if (diff.changed) {
          _.each(diff.changed, function (fields, rowKey) {
            sub.changed(sub._name, rowKey, fields);
          });
        }
      } catch (e) {
        // Future versions may add special handling code
        // At the moment, we are happy simply to not crash the application
      }
      if (sub._ready === false && !fut.isResolved()) {
        fut.return();
      }
    });

    // Do not crash application on publication error
    self.on('error', function (error) {
      if (!fut.isResolved()) {
        fut.throw(error);
      }
    });
    return fut.wait();
  };
}

// Support for simple:rest

// Result set data does not exist in a Mongo Collection, provide generic name
LiveMysql.LiveMysqlSelect.prototype._cursorDescription = {
  collectionName: 'data'
};
LiveMysql.LiveMysqlSelect.prototype.fetch = function () {
  // HttpSubscription object requires _id field for added() method
  const self = this;
  const dataWithIds = Object.keys(self.queryCache.data).map(function (rowKey, index) {
    const clonedRow = _.clone(self.queryCache.data[rowKey]);
    if (!('_id' in clonedRow)) {
      clonedRow._id = rowKey;
    }

    // Ensure row index is included since response will not be ordered
    if (!('_index' in clonedRow)) {
      clonedRow._index = index + 1;
    }
    return clonedRow;
  });
  return dataWithIds;
};
//////////////////////////////////////////////////////////////////////////////////////////////////

}}}}}},{
  "extensions": [
    ".js",
    ".json"
  ]
});


/* Exports */
return {
  require: require,
  eagerModulePaths: [
    "/node_modules/meteor/vlasky:mysql/lib/LiveMysql.js"
  ],
  mainModulePath: "/node_modules/meteor/vlasky:mysql/lib/LiveMysql.js"
}});

//# sourceURL=meteor://💻app/packages/vlasky_mysql.js
//# sourceMappingURL=data:application/json;charset=utf8;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbIm1ldGVvcjovL/CfkrthcHAvcGFja2FnZXMvdmxhc2t5Om15c3FsL2xpYi9MaXZlTXlzcWwuanMiXSwibmFtZXMiOlsibW9kdWxlIiwiZXhwb3J0IiwiTGl2ZU15c3FsIiwiTGl2ZU15c3FsS2V5U2VsZWN0b3IiLCJOcG0iLCJyZXF1aXJlIiwiXyIsIk1ldGVvciIsImlzRmliZXJzRGlzYWJsZWQiLCJMaXZlTXlzcWxTZWxlY3QiLCJwcm90b3R5cGUiLCJfcHVibGlzaEN1cnNvciIsInN1YiIsInNlbGYiLCJQcm9taXNlIiwicmVzb2x2ZSIsInJlamVjdCIsIm9uU3RvcCIsInN0b3AiLCJvbiIsImRpZmYiLCJkYXRhIiwicmVtb3ZlZCIsImVhY2giLCJkdW1teSIsInJvd0tleSIsIl9uYW1lIiwiYWRkZWQiLCJyb3ciLCJjaGFuZ2VkIiwiZmllbGRzIiwiZSIsIl9yZWFkeSIsImVycm9yIiwiRnV0dXJlIiwiZnV0IiwiaXNSZXNvbHZlZCIsInJldHVybiIsInRocm93Iiwid2FpdCIsIl9jdXJzb3JEZXNjcmlwdGlvbiIsImNvbGxlY3Rpb25OYW1lIiwiZmV0Y2giLCJkYXRhV2l0aElkcyIsIk9iamVjdCIsImtleXMiLCJxdWVyeUNhY2hlIiwibWFwIiwiaW5kZXgiLCJjbG9uZWRSb3ciLCJjbG9uZSIsIl9pZCIsIl9pbmRleCJdLCJtYXBwaW5ncyI6Ijs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7O0FBQUFBLE1BQU0sQ0FBQ0MsTUFBTSxDQUFDO0VBQUNDLFNBQVMsRUFBQ0EsQ0FBQSxLQUFJQSxTQUFTO0VBQUNDLG9CQUFvQixFQUFDQSxDQUFBLEtBQUlBO0FBQW9CLENBQUMsQ0FBQztBQUF0RjtBQUNBO0FBQ0E7QUFDQSxNQUFNRCxTQUFTLEdBQUdFLEdBQUcsQ0FBQ0MsT0FBTyxDQUFDLDJCQUEyQixDQUFDO0FBQzFELE1BQU1GLG9CQUFvQixHQUFHQyxHQUFHLENBQUNDLE9BQU8sQ0FBQyxvREFBb0QsQ0FBQztBQUU5RixNQUFNQyxDQUFDLEdBQUdGLEdBQUcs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QUFDO0FBRW5GdkMsU0FBUyxDQUFDTyxlQUFlLENBQUNDLFNBQVMsQ0FBQ2dDLEtBQUssR0FBRyxZQUFXO0VBQ3JEO0VBQ0EsTUFBTTdCLElBQUksR0FBRyxJQUFJO0VBQ2pCLE1BQU04QixXQUFXLEdBQUdDLE1BQU0sQ0FBQ0MsSUFBSSxDQUFDaEMsSUFBSSxDQUFDaUMsVUFBVSxDQUFDekIsSUFBSSxDQUFDLENBQUMwQixHQUFHLENBQUMsVUFBU3RCLE1BQU0sRUFBRXVCLEtBQUssRUFBRTtJQUNoRixNQUFNQyxTQUFTLEdBQUczQyxDQUFDLENBQUM0QyxLQUFLLENBQUNyQyxJQUFJLENBQUNpQyxVQUFVLENBQUN6QixJQUFJLENBQUNJLE1BQU0sQ0FBQyxDQUFDO0lBQ3ZELElBQUksRUFBRSxLQUFLLElBQUl3QixTQUFTLENBQUMsRUFBRTtNQUN6QkEsU0FBUyxDQUFDRSxHQUFHLEdBQUcxQixNQUFNO0lBQ3hCOztJQUVBO0lBQ0EsSUFBSSxFQUFFLFFBQVEsSUFBSXdCLFNBQVMsQ0FBQyxFQUFFO01BQzVCQSxTQUFTLENBQUNHLE1BQU0sR0FBR0osS0FBSyxHQUFHLENBQUM7SUFDOUI7SUFFQSxPQUFPQyxTQUFTO0VBQ2xCLENBQUMsQ0FBQztFQUVGLE9BQU9OLFdBQVc7QUFDcEIsQ0FBQyxDIiwiZmlsZSI6Ii9wYWNrYWdlcy92bGFza3lfbXlzcWwuanMiLCJzb3VyY2VzQ29udGVudCI6WyIvLyB2bGFza3k6bXlzcWxcbi8vIE1JVCBMaWNlbnNlLCBnaXRodWJAdmxhZGxhc2t5LmNvbSwgYmVuQGxhdGVuaWdodHNrZXRjaGVzLmNvbSwgd2ozMi42NEBnbWFpbC5jb21cbi8vIGxpYi9MaXZlTXlzcWwuanNcbmNvbnN0IExpdmVNeXNxbCA9IE5wbS5yZXF1aXJlKCdAdmxhc2t5L215c3FsLWxpdmUtc2VsZWN0Jyk7XG5jb25zdCBMaXZlTXlzcWxLZXlTZWxlY3RvciA9IE5wbS5yZXF1aXJlKCdAdmxhc2t5L215c3FsLWxpdmUtc2VsZWN0L2xpYi9MaXZlTXlzcWxLZXlTZWxlY3RvcicpO1xuXG5jb25zdCBfID0gTnBtLnJlcXVpcmUoJ2xvZGFzaCcpO1xuXG4vLyBDb252ZXJ0IHRoZSBMaXZlTXlzcWxTZWxlY3Qgb2JqZWN0IGludG8gYSBjdXJzb3JcbmlmIChNZXRlb3IuaXNGaWJlcnNEaXNhYmxlZCkge1xuICBMaXZlTXlzcWwuTGl2ZU15c3FsU2VsZWN0LnByb3RvdHlwZS5fcHVibGlzaEN1cnNvciA9IGFzeW5jIGZ1bmN0aW9uKHN1Yikge1xuICAgIGNvbnN0IHNlbGYgPSB0aGlzO1xuXG4gICAgcmV0dXJuIG5ldyBQcm9taXNlKChyZXNvbHZlLCByZWplY3QpID0+IHtcbiAgICAgIHN1Yi5vblN0b3AoZnVuY3Rpb24oKSB7XG4gICAgICAgIHNlbGYuc3RvcCgpO1xuICAgICAgfSk7XG5cbiAgICAgIC8vIFNlbmQgYWdncmVnYXRpb24gb2YgZGlmZmVyZW5jZXNcbiAgICAgIHNlbGYub24oJ3VwZGF0ZScsIGZ1bmN0aW9uKGRpZmYsIGRhdGEpIHtcbiAgICAgICAgdHJ5IHtcbiAgICAgICAgICBpZiAoZGlmZi5yZW1vdmVkKSB7XG4gICAgICAgICAgICBfLmVhY2goZGlmZi5yZW1vdmVkLCBmdW5jdGlvbihkdW1teSwgcm93S2V5KSB7XG4gICAgICAgICAgICAgIHN1Yi5yZW1vdmVkKHN1Yi5fbmFtZSwgcm93S2V5KTtcbiAgICAgICAgICAgIH0pO1xuICAgICAgICAgIH1cbiAgICAgICAgICBpZiAoZGlmZi5hZGRlZCkge1xuICAgICAgICAgICAgXy5lYWNoKGRpZmYuYWRkZWQsIGZ1bmN0aW9uKHJvdywgcm93S2V5KSB7XG4gICAgICAgICAgICAgIHN1Yi5hZGRlZChzdWIuX25hbWUsIHJvd0tleSwgcm93KTtcbiAgICAgICAgICAgIH0pO1xuICAgICAgICAgIH1cbiAgICAgICAgICBpZiAoZGlmZi5jaGFuZ2VkKSB7XG4gICAgICAgICAgICBfLmVhY2goZGlmZi5jaGFuZ2VkLCBmdW5jdGlvbihmaWVsZHMsIHJvd0tleSkge1xuICAgICAgICAgICAgICBzdWIuY2hhbmdlZChzdWIuX25hbWUsIHJvd0tleSwgZmllbGRzKTtcbiAgICAgICAgICAgIH0pO1xuICAgICAgICAgIH1cbiAgICAgICAgfSBjYXRjaCAoZSkge1xuICAgICAgICAgIC8vIEZ1dHVyZSB2ZXJzaW9ucyBtYXkgYWRkIHNwZWNpYWwgaGFuZGxpbmcgY29kZVxuICAgICAgICAgIC8vIEF0IHRoZSBtb21lbnQsIHdlIGFyZSBoYXBweSBzaW1wbHkgdG8gbm90IGNyYXNoIHRoZSBhcHBsaWNhdGlvblxuICAgICAgICB9XG5cbiAgICAgICAgaWYgKHN1Yi5fcmVhZHkgPT09IGZhbHNlKSB7XG4gICAgICAgICAgcmVzb2x2ZSgpO1xuICAgICAgICB9XG4gICAgICB9KTtcblxuICAgICAgLy8gRG8gbm90IGNyYXNoIGFwcGxpY2F0aW9uIG9uIHB1YmxpY2F0aW9uIGVycm9yXG4gICAgICBzZWxmLm9uKCdlcnJvcicsIGZ1bmN0aW9uKGVycm9yKSB7XG4gICAgICAgIHJlamVjdChlcnJvcik7XG4gICAgICB9KTtcbiAgICB9KTtcbiAgfVxufSBlbHNlIHtcbiAgY29uc3QgRnV0dXJlID0gTnBtLnJlcXVpcmUoJ2ZpYmVycy9mdXR1cmUnKTtcblxuICBMaXZlTXlzcWwuTGl2ZU15c3FsU2VsZWN0LnByb3RvdHlwZS5fcHVibGlzaEN1cnNvciA9IGZ1bmN0aW9uKHN1Yikge1xuICAgIGNvbnN0IHNlbGYgPSB0aGlzO1xuICAgIGNvbnN0IGZ1dCA9IG5ldyBGdXR1cmU7XG5cbiAgICBzdWIub25TdG9wKGZ1bmN0aW9uKCkge1xuICAgICAgc2VsZi5zdG9wKCk7XG4gICAgfSk7XG5cbiAgICAvLyBTZW5kIGFnZ3JlZ2F0aW9uIG9mIGRpZmZlcmVuY2VzXG4gICAgc2VsZi5vbigndXBkYXRlJywgZnVuY3Rpb24oZGlmZiwgZGF0YSkge1xuICAgICAgdHJ5XG4gICAgICB7XG4gICAgICAgICAgaWYgKGRpZmYucmVtb3ZlZCkge1xuICAgICAgICAgICAgXy5lYWNoKGRpZmYucmVtb3ZlZCwgZnVuY3Rpb24oZHVtbXksIHJvd0tleSkge1xuICAgICAgICAgICAgICBzdWIucmVtb3ZlZChzdWIuX25hbWUsIHJvd0tleSk7XG4gICAgICAgICAgICB9KTtcbiAgICAgICAgICB9XG4gICAgICAgICAgaWYgKGRpZmYuYWRkZWQpIHtcbiAgICAgICAgICAgIF8uZWFjaChkaWZmLmFkZGVkLCBmdW5jdGlvbihyb3csIHJvd0tleSkge1xuICAgICAgICAgICAgICBzdWIuYWRkZWQoc3ViLl9uYW1lLCByb3dLZXksIHJvdyk7XG4gICAgICAgICAgICB9KTtcbiAgICAgICAgICB9XG4gICAgICAgICAgaWYgKGRpZmYuY2hhbmdlZCkge1xuICAgICAgICAgICAgXy5lYWNoKGRpZmYuY2hhbmdlZCwgZnVuY3Rpb24oZmllbGRzLCByb3dLZXkpIHtcbiAgICAgICAgICAgICAgc3ViLmNoYW5nZWQoc3ViLl9uYW1lLCByb3dLZXksIGZpZWxkcyk7XG4gICAgICAgICAgICB9KTtcbiAgICAgICAgICB9XG4gICAgICB9XG4gICAgICBjYXRjaCAoZSlcbiAgICAgIHtcbiAgICAgICAgICAvLyBGdXR1cmUgdmVyc2lvbnMgbWF5IGFkZCBzcGVjaWFsIGhhbmRsaW5nIGNvZGVcbiAgICAgICAgICAvLyBBdCB0aGUgbW9tZW50LCB3ZSBhcmUgaGFwcHkgc2ltcGx5IHRvIG5vdCBjcmFzaCB0aGUgYXBwbGljYXRpb25cbiAgICAgIH1cblxuICAgICAgaWYgKHN1Yi5fcmVhZHkgPT09IGZhbHNlICYmICFmdXQuaXNSZXNvbHZlZCgpKSB7XG4gICAgICAgIGZ1dC5yZXR1cm4oKTtcbiAgICAgIH1cbiAgICB9KTtcblxuICAgIC8vIERvIG5vdCBjcmFzaCBhcHBsaWNhdGlvbiBvbiBwdWJsaWNhdGlvbiBlcnJvclxuICAgIHNlbGYub24oJ2Vycm9yJywgZnVuY3Rpb24oZXJyb3IpIHtcbiAgICAgIGlmICghZnV0LmlzUmVzb2x2ZWQoKSkge1xuICAgICAgICBmdXQudGhyb3coZXJyb3IpO1xuICAgICAgfVxuICAgIH0pO1xuXG4gICAgcmV0dXJuIGZ1dC53YWl0KCk7XG4gIH1cbn1cblxuLy8gU3VwcG9ydCBmb3Igc2ltcGxlOnJlc3RcblxuLy8gUmVzdWx0IHNldCBkYXRhIGRvZXMgbm90IGV4aXN0IGluIGEgTW9uZ28gQ29sbGVjdGlvbiwgcHJvdmlkZSBnZW5lcmljIG5hbWVcbkxpdmVNeXNxbC5MaXZlTXlzcWxTZWxlY3QucHJvdG90eXBlLl9jdXJzb3JEZXNjcmlwdGlvbiA9IHsgY29sbGVjdGlvbk5hbWU6ICdkYXRhJyB9O1xuXG5MaXZlTXlzcWwuTGl2ZU15c3FsU2VsZWN0LnByb3RvdHlwZS5mZXRjaCA9IGZ1bmN0aW9uKCkge1xuICAvLyBIdHRwU3Vic2NyaXB0aW9uIG9iamVjdCByZXF1aXJlcyBfaWQgZmllbGQgZm9yIGFkZGVkKCkgbWV0aG9kXG4gIGNvbnN0IHNlbGYgPSB0aGlzO1xuICBjb25zdCBkYXRhV2l0aElkcyA9IE9iamVjdC5rZXlzKHNlbGYucXVlcnlDYWNoZS5kYXRhKS5tYXAoZnVuY3Rpb24ocm93S2V5LCBpbmRleCkge1xuICAgIGNvbnN0IGNsb25lZFJvdyA9IF8uY2xvbmUoc2VsZi5xdWVyeUNhY2hlLmRhdGFbcm93S2V5XSk7XG4gICAgaWYgKCEoJ19pZCcgaW4gY2xvbmVkUm93KSkge1xuICAgICAgY2xvbmVkUm93Ll9pZCA9IHJvd0tleTtcbiAgICB9XG5cbiAgICAvLyBFbnN1cmUgcm93IGluZGV4IGlzIGluY2x1ZGVkIHNpbmNlIHJlc3BvbnNlIHdpbGwgbm90IGJlIG9yZGVyZWRcbiAgICBpZiAoISgnX2luZGV4JyBpbiBjbG9uZWRSb3cpKSB7XG4gICAgICBjbG9uZWRSb3cuX2luZGV4ID0gaW5kZXggKyAxO1xuICAgIH1cblxuICAgIHJldHVybiBjbG9uZWRSb3c7XG4gIH0pO1xuXG4gIHJldHVybiBkYXRhV2l0aElkcztcbn1cblxuZXhwb3J0IHsgTGl2ZU15c3FsLCBMaXZlTXlzcWxLZXlTZWxlY3RvciB9O1xuIl19
