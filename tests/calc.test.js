import test from 'node:test';
import assert from 'node:assert';
import fs from 'node:fs';
process.env.TZ = 'Africa/Mogadishu';
const { calculateTimes } = await import('../js/core/prayer.js');
const { toHijri } = await import('../js/core/hijri.js');
const dates = ['2026-01-15', '2026-03-01', '2026-06-21', '2026-12-31', '2027-02-10'];
const actual = dates.map((day) => {
  const date = new Date(day + 'T12:00:00');
  const times = Object.fromEntries(Object.entries(calculateTimes(date)).map(([k, v]) => [k, +v.toFixed(3)]));
  return { day, times, hijri: toHijri(date) };
});
const file = new URL('./expected.json', import.meta.url);
if (!fs.existsSync(file)) fs.writeFileSync(file, JSON.stringify(actual, null, 1));
test('prayer times and Hijri dates are unchanged', () => {
  assert.deepStrictEqual(JSON.parse(JSON.stringify(actual)), JSON.parse(fs.readFileSync(file)));
});
