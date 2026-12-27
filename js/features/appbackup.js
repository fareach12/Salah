import { $, iso } from '../core/dom.js';
import { appSettings, saveSettings, METHOD_ANGLES, THEMES } from '../core/store.js';
import { backupData } from './quran/backup.js';
import { translate } from '../core/i18n.js';
const obj = (o) => !!o && typeof o === 'object' && !Array.isArray(o);
const nums = (o) =>
  Object.fromEntries(Object.entries(obj(o) ? o : {}).filter(([, v]) => Number.isFinite(v)));
const P = ['Fajr', 'Sunrise', 'Dhuhr', 'Asr', 'Maghrib', 'Isha'];
// Accept only known fields with sane values. Throws if this is not a backup.
export function readBackup(text) {
  const { app, data: d } = JSON.parse(text);
  if (app !== 'salah' || !obj(d) || !(Math.abs(d.lat) <= 90) || !(Math.abs(d.lng) <= 180)) throw 0;
  const o = {
    city: String(d.city || '').slice(0, 60),
    lat: +d.lat,
    lng: +d.lng,
    tz: String(d.tz || ''),
    me: METHOD_ANGLES[d.me] ? d.me : 'MWL',
    as: d.as === 2 ? 2 : 1,
    fm: d.fm === '24' ? '24' : '12',
    lg: ['en', 'so', 'ar'].includes(d.lg) ? d.lg : 'en',
    th: THEMES.includes(d.th) ? d.th : 'auto',
    ha: [-1, 0, 1].includes(d.ha) ? d.ha : 0,
    adj: nums(d.adj),
    ad: nums(d.ad),
    rem: (Array.isArray(d.rem) ? d.rem : [])
      .filter((r) => r && P.includes(r.p) && Number.isFinite(r.m))
      .map((r, i) => ({ id: 'r' + i, p: r.p, m: r.m, d: r.d < 0 ? -1 : 1, l: String(r.l || '').slice(0, 40) })),
    pp: (Array.isArray(d.pp) ? d.pp : []).filter(obj).slice(0, 30)
      .map((p, i) => ({ id: 'p' + i, n: String(p.n || '').slice(0, 30), c: p.c === 'h' ? 'h' : 'g', d: +p.d, m: +p.m, y: +p.y })),
  };
  if (obj(d.iq)) o.iq = nums(d.iq);
  if (d.q) o.q = backupData(d.q);
  return o;
}
const say = (m) => {
  $('bks').textContent = m;
  translate($('bks'));
};
const make = () => JSON.stringify({ app: 'salah', data: { ...appSettings, rf: {}, af: {}, adf: '' } });
if (typeof document !== 'undefined') {
  $('bkm').onclick = () => {
    $('bkt').value = make();
    $('bkt').select();
  };
  $('bkd').onclick = () => {
    const a = document.createElement('a');
    a.href = URL.createObjectURL(new Blob([make()], { type: 'application/json' }));
    a.download = 'salah-backup-' + iso(new Date()) + '.json';
    a.click();
    setTimeout(() => URL.revokeObjectURL(a.href), 1000);
  };
  $('bkf').onclick = () => $('bki').click();
  $('bki').onchange = async (e) => {
    const f = e.target.files[0];
    e.target.value = '';
    if (f) $('bkt').value = await f.text();
  };
  $('bkr').onclick = () => {
    let o;
    try {
      o = readBackup($('bkt').value);
    } catch (e) {
      say('That text is not a valid backup.');
      return;
    }
    Object.assign(appSettings, o, { rf: {}, af: {}, adf: '' });
    saveSettings();
    location.reload();
  };
}
