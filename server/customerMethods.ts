import { Meteor } from 'meteor/meteor';
import { check, Match } from 'meteor/check';
import { Customer } from './entities/Customer';
import { Position } from './entities/Position';
import { whenTypeOrmReady } from './typeormInit';

Meteor.methods({
  /** Positions for add/edit form dropdowns. */
  async 'positions.list'() {
    await whenTypeOrmReady();
    const rows = await Position.find({ order: { id: 'ASC' } });
    return rows.map((p) => ({ id: p.id, name: p.name }));
  },

  async 'customers.insert'(doc: {
    fname: string;
    lname: string;
    positionId: number;
  }) {
    check(doc, {
      fname: String,
      lname: String,
      positionId: Match.Where((n) => typeof n === 'number' && n > 0),
    });
    await whenTypeOrmReady();
    const pos = await Position.findOneBy({ id: doc.positionId });
    if (!pos) {
      throw new Meteor.Error('invalid-position', 'Unknown position id');
    }
    const customer = Customer.create({
      fname: doc.fname.trim(),
      lname: doc.lname.trim(),
      positionId: doc.positionId,
    });
    await customer.save();
    return customer.id;
  },

  async 'customers.update'(doc: {
    id: number;
    fname: string;
    lname: string;
    positionId: number;
  }) {
    check(doc, {
      id: Match.Where((n) => typeof n === 'number' && n > 0),
      fname: String,
      lname: String,
      positionId: Match.Where((n) => typeof n === 'number' && n > 0),
    });
    await whenTypeOrmReady();
    const customer = await Customer.findOneBy({ id: doc.id });
    if (!customer) {
      throw new Meteor.Error('not-found', 'Customer not found');
    }
    const pos = await Position.findOneBy({ id: doc.positionId });
    if (!pos) {
      throw new Meteor.Error('invalid-position', 'Unknown position id');
    }
    customer.fname = doc.fname.trim();
    customer.lname = doc.lname.trim();
    customer.positionId = doc.positionId;
    await customer.save();
  },

  async 'customers.remove'(id: number) {
    check(id, Match.Where((n) => typeof n === 'number' && n > 0));
    await whenTypeOrmReady();
    const customer = await Customer.findOneBy({ id });
    if (!customer) {
      throw new Meteor.Error('not-found', 'Customer not found');
    }
    await customer.remove();
  },
});
