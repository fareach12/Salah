import { appSettings } from '../core/store.js';
import { clk, islamicToday, prayerTime, timeParts } from '../core/prayer.js';
import { formatDate } from '../core/i18n.js';
import { toHijri } from '../core/hijri.js';
import { $ } from '../core/dom.js';
import { on } from '../core/bus.js';
import { ui } from '../core/nav.js';
let ttSig = '',
  ttDirty = true,
  tmo = new Date();
tmo = new Date(tmo.getFullYear(), tmo.getMonth(), 1, 12);
const ft = (d) => {
  if (!d) return '—';
  const [h, mi] = timeParts(d),
    m = String(mi).padStart(2, '0');
  return appSettings.fm === '24' ? String(h).padStart(2, '0') + ':' + m : (h % 12 || 12) + ':' + m;
};
function renderTT() {
  ttDirty = false;
  const y = tmo.getFullYear(),
    m = tmo.getMonth(),
    n = new Date(y, m + 1, 0).getDate(),
    nm = ['Fajr', 'Sunrise', 'Dhuhr', 'Asr', 'Maghrib', 'Isha'],
    td = islamicToday().toDateString();
  let h = '<table><tr><th>Date</th>' + nm.map((x) => `<th>${x}</th>`).join('') + '</tr>';
  for (let i = 1; i <= n; i++) {
    const d = new Date(y, m, i, 12);
    h +=
      `<tr${d.toDateString() === td ? ' class="td"' : ''}><td>${formatDate(d, { weekday: 'short' })} ${i} <small>${toHijri(d).day}</small></td>` +
      nm.map((x) => `<td>${ft(prayerTime(d, x))}</td>`).join('') +
      '</tr>';
  }
  $('ttb').innerHTML = h + '</table>';
  $('ttm').textContent = formatDate(tmo, { month: 'long', year: 'numeric' });
}
$('tp').onclick = () => {
  tmo = new Date(tmo.getFullYear(), tmo.getMonth() - 1, 1, 12);
  renderTT();
};
$('tn').onclick = () => {
  tmo = new Date(tmo.getFullYear(), tmo.getMonth() + 1, 1, 12);
  renderTT();
};
$('tpr').onclick = () => {
  try {
    window.print();
  } catch (e) {}
};
const sig = () =>
  JSON.stringify([
    appSettings.lat,
    appSettings.lng,
    appSettings.me,
    appSettings.as,
    appSettings.fm,
    appSettings.adj,
    appSettings.ha,
    new Date().toDateString() + clk.hOff,
  ]);
on('render', () => {
  const sg = sig();
  if (sg !== ttSig) {
    ttSig = sg;
    ttDirty = true;
    if (ui.tab === 'cal') renderTT();
  }
});
on('tab', (t) => {
  if (t === 'cal' && ttDirty) renderTT();
});
on('lang', renderTT);
