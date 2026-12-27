import { $, addDays } from '../core/dom.js';
import {
  calculateTimes,
  cityDay,
  clk,
  islamicToday,
  formatTime,
  prayerLabel,
  prayerTime,
  timeParts,
  zoneTag,
} from '../core/prayer.js';
import { appSettings } from '../core/store.js';
import { HIJRI_MONTHS, toHijri, findEvents } from '../core/hijri.js';
import { formatDate } from '../core/i18n.js';
import { on } from '../core/bus.js';
import { ui } from '../core/nav.js';
const put = (id, v, text) => {
  const e = $(id);
  if (e._h !== v) {
    e._h = v;
    if (text) e.textContent = v;
    else e.innerHTML = v;
  }
}; // only touch the DOM when something changed
const NEED = ['home', 'cal'];
let curPh = '',
  evK = '',
  evC = null,
  evA = '';
export const hot = { next: 0 }; // time of the next prayer, read by the main loop
const hm = (ms) =>
  Math.floor(ms / 36e5) + 'h ' + String(Math.floor((ms % 36e5) / 6e4)).padStart(2, '0') + 'm';
function render() {
  const now = new Date(),
    day = cityDay(now),
    T = calculateTimes(day),
    names = Object.keys(T),
    ds = names.map((n) => prayerTime(day, n));
  clk.hOff = ds[4] && now >= ds[4] ? 1 : 0;
  const iqS = (n, i) => {
    const m = appSettings.iq[n] || 0;
    if (!m || !ds[i]) return '';
    const q = new Date(ds[i].getTime() + m * 6e4),
      w = ds[i] <= now && now < q ? ` · in ${Math.ceil((q - now) / 6e4)} min` : '';
    return `<small class="sm">Iqama ${formatTime(q)}${w}</small>`;
  };
  const ni = ds.findIndex((d, i) => i !== 1 && d && d > now),
    tom = addDays(day, 1);
  const nextName = ni < 0 ? 'Fajr' : names[ni],
    nextDate = ni < 0 ? prayerTime(tom, 'Fajr') : ds[ni];
  // between a prayer's adhan and its iqama, the top card shows that prayer instead of the next one
  let cur = null;
  ds.forEach((d, i) => {
    const m = appSettings.iq[names[i]] || 0;
    if (i === 1 || !m || !d || d > now) return;
    const q = new Date(d.getTime() + m * 6e4);
    if (now < q) cur = { name: names[i], from: d, to: q };
  });
  hot.next = cur ? cur.to.getTime() : nextDate ? nextDate.getTime() : 0;
  {
    const P = {
      night: ['#0c1a3c', '#13265a', '#22397a'],
      fajr: ['#26256a', '#3c3f8f', '#6a6fc0'],
      morning: ['#0b4a38', '#127050', '#1c8a64'],
      noon: ['#0b5f7a', '#12829a', '#27a5b5'],
      asr: ['#8a5a12', '#b97a1c', '#e0a63a'],
      sunset: ['#7a2f1c', '#b3472a', '#e0803a'],
    };
    const ph =
      !ds[0] || !ds[5]
        ? 'morning'
        : now < ds[0]
          ? 'night'
          : now < ds[1]
            ? 'fajr'
            : now < ds[2]
              ? 'morning'
              : now < ds[3]
                ? 'noon'
                : now < ds[4]
                  ? 'asr'
                  : now < ds[5]
                    ? 'sunset'
                    : 'night';
    if (ph !== curPh) {
      curPh = ph;
      const rs = document.documentElement.style;
      rs.setProperty('--h1', P[ph][0]);
      rs.setProperty('--hm', P[ph][1]);
      rs.setProperty('--h2', P[ph][2]);
    }
  }
  if (!NEED.includes(ui.tab)) return; // Quran, Qibla and Settings show none of this: skip the DOM work there
  const pre = ds[0] && now < ds[0];
  const mS = pre ? prayerTime(addDays(day, -1), 'Maghrib') : ds[4],
    mE = pre ? ds[0] : prayerTime(addDays(day, 1), 'Fajr'); // the night: Maghrib to Fajr
  const mid = mS && mE ? new Date(mS.getTime() + (mE - mS) / 2) : null;
  const asrEnd = ds[4] ? new Date(ds[4].getTime() - 20 * 6e4) : null;
  let ci = -1;
  if (pre) ci = 5;
  else
    [
      [0, ds[0], ds[1]],
      [2, ds[2], ds[3]],
      [3, ds[3], asrEnd],
      [4, ds[4], ds[5]],
      [5, ds[5], mE],
    ].forEach(([i, a, b]) => {
      if (a && b && now >= a && now < b) ci = i;
    });
  const late = ci === 5 && mid && now >= mid; // after Islamic midnight: permissible until Fajr
  put(
    'times',
    names
      .map(
        (n, i) =>
          `<div class="row${i === ci ? ' on' : ''}${ds[i] && ds[i] <= now && i !== ci ? ' past' : ''}${i === 1 ? ' sr' : ''}"><svg class="ic"><use href="#i-${n}"/></svg><span>${prayerLabel(n, day)}${i === ci ? (late ? ' · now (late)' : ' · now') : ''}</span><span>${formatTime(ds[i])}${iqS(n, i)}</span></div>`,
      )
      .join(''),
  );
  if (ds[0] && ds[1] && ds[2] && ds[4] && mS && mE) {
    const third = new Date(mS.getTime() + ((mE - mS) * 2) / 3),
      d1 = new Date(ds[1].getTime() + 15 * 6e4),
      d2 = new Date(ds[2].getTime() - 10 * 6e4);
    const o1 = now >= d1 && now < d2,
      o2 = now >= third && now < mE;
    put(
      'vol',
      `<div class="row${o1 ? ' on' : ''}"><span>Duha${o1 ? ' · now' : ''}</span><span>${formatTime(d1)} – ${formatTime(d2)}</span></div>` +
        `<div class="row${o2 ? ' on' : ''}"><span>Salatul Layl${o2 ? ' · now' : ''}</span><span>${formatTime(third)} – ${formatTime(mE)}</span></div>` +
        `<div class="row"><span>Islamic midnight</span><span>${formatTime(mid)}</span></div>`,
    );
  }
  {
    const e = islamicToday(),
      hj = toHijri(e),
      wd = e.getDay(),
      k = e.toDateString();
    if (evK !== k) {
      evK = k;
      evC = findEvents(e);
    }
    const dl = (i) => (i === 0 ? 'today' : i === 1 ? 'tomorrow' : 'in ' + i + ' days');
    const rm = evC.out.find((x) => x.n === 'Ramadan begins');
    if (evA !== k) {
      evA = k;
      if (
        hj.month === 9 ||
        (rm && rm.i <= 30) ||
        evC.out.some((x) => x.i <= 3 && x.n !== 'Ramadan begins')
      )
        $('evd').open = true;
    }
    put(
      'ev',
      (hj.month === 9
        ? `<div class="row on"><span>Ramadan</span><span>Day ${hj.day}</span></div>`
        : rm
          ? `<div class="row on"><span>Ramadan begins</span><span>${dl(rm.i)}</span></div>`
          : '') +
        evC.out
          .filter((x) => x.n !== 'Ramadan begins')
          .slice(0, 4)
          .map(
            (x) =>
              `<div class="row"><span>${x.n}</span><span>${formatDate(x.d, { day: 'numeric', month: 'short' })}<small class="sm">${dl(x.i)}</small></span></div>`,
          )
          .join(''),
    );
    if (ds[0] && ds[4]) {
      const nf = prayerTime(addDays(day, 1), 'Fajr'),
        inF = now >= ds[0] && now < ds[4];
      const st =
        now < ds[0]
          ? 'Suhoor ends in ' + hm(ds[0] - now)
          : inF
            ? 'Iftar in ' + hm(ds[4] - now)
            : 'Next Suhoor ends <span style="white-space:nowrap">' + formatTime(nf) + '</span>';
      const tg = [];
      if (hj.month === 9) tg.push('Ramadan fast');
      if ((hj.month === 10 && hj.day === 1) || (hj.month === 12 && hj.day >= 10 && hj.day <= 13))
        tg.push('No fasting today (Eid days)');
      else {
        if (wd === 1 || wd === 4) tg.push((wd === 1 ? 'Monday' : 'Thursday') + ' sunnah');
        if (hj.day >= 13 && hj.day <= 15 && hj.month !== 9) tg.push('White day');
        if (hj.month === 1 && hj.day === 10) tg.push('Ashura');
        if (hj.month === 12 && hj.day === 9) tg.push('Day of Arafah');
      }
      const wn =
        evC.white > 0 && !(hj.day >= 13 && hj.day <= 15) && hj.month !== 9
          ? ' · White days begin ' + dl(evC.white)
          : '';
      put(
        'fs',
        `<div class="row"><span>Suhoor ends (Fajr)</span><span>${formatTime(ds[0])}</span></div>` +
          `<div class="row"><span>Iftar (Maghrib)</span><span>${formatTime(ds[4])}</span></div>` +
          `<div class="row${inF ? ' on' : ''}"><span>${st}</span></div>` +
          `<div class="mu">Today: ${tg.join(' · ') || 'no special fast day'}${wn}</div>`,
      );
    }
  }
  put('ck', formatTime(now), 1);
  put('nl', cur ? 'Current prayer · Iqama at' : 'Next prayer', 1);
  if (cur) {
    const left = cur.to - now;
    $('rf').style.width = ((left / (cur.to - cur.from)) * 100).toFixed(1) + '%';
    put('rh', Math.ceil(left / 6e4) + 'm', 1);
    put('nn', prayerLabel(cur.name, cur.from), 1);
    put('nt', formatTime(cur.to), 1);
  } else {
    {
      const pv =
        (ni < 0 ? ds[5] : ds.filter((d, i) => i !== 1 && d && d <= now).pop()) ||
        prayerTime(addDays(day, -1), 'Isha');
      const fr = nextDate && pv ? Math.min(1, Math.max(0, (now - pv) / (nextDate - pv))) : 0;
      $('rf').style.width = ((1 - fr) * 100).toFixed(1) + '%'; // the line shrinks as the prayer gets closer
      put('rh', nextDate ? hm(Math.max(0, nextDate - now)) : '', 1);
    }
    put('nn', prayerLabel(nextName, nextDate), 1);
    put('nt', nextDate ? formatTime(nextDate) : '', 1);
  }
  {
    const zt = zoneTag();
    put('cp', appSettings.city ? '📍 ' + appSettings.city + (zt ? ' · ' + zt : '') : '', 1);
  }
  {
    const e = islamicToday(),
      h = toHijri(e);
    put('hj', `${h.day} ${HIJRI_MONTHS[h.month - 1]} ${h.year} AH`, 1);
    put(
      'gr',
      formatDate(day, { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' }), // Gregorian changes at midnight, Hijri (above) at Maghrib
      1,
    );
  }
}
on('render', render);
on('hijri', () => {
  evK = '';
});
on('tab', render);
