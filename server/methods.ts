import { Meteor } from 'meteor/meteor';
import { check } from 'meteor/check';
import { Translation } from './entities/Translation';
import { whenTypeOrmReady } from './typeormInit';

Meteor.methods({
  /**
   * Looks up a translation by token (position name from MySQL).
   * Returns the original token when no row exists.
   */
  async 'translations.resolve'(token: string) {
    check(token, String);
    if (!token) {
      return '';
    }
    await whenTypeOrmReady();
    const row = await Translation.findOneBy({ token });
    return row?.translation ?? token;
  },
});
