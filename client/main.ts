import 'bootstrap/dist/css/bootstrap.min.css';
// Meteor resolves bare `customersTable` to `customersTable.html` first, so the
// `.ts` module (subscribe, helpers, Mongo.Collection) never loaded — table stayed empty.
import '../imports/ui/customersTable.ts';
import './main.html';
