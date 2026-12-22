import test from 'node:test';
import assert from 'node:assert';
import { backupData } from '../js/features/quran/backup.js';
const valid = { logs: [], set: { min: 1, grace: true, edit: 7 } };
test('accepts a valid backup and rejects a bad one', () => {
  assert.deepStrictEqual(backupData(valid).logs, []);
  assert.throws(() => backupData({ logs: [{ id: '<img>' }], set: valid.set }));
});
