import { appSettings, saveSettings } from '../core/store.js';
import { $ } from '../core/dom.js';
import { refresh } from '../core/render.js';
import { CT } from '../data/cities.js';
import { cos, sin } from '../core/prayer.js';
import { applyLanguage, translate } from '../core/i18n.js';
import { emit } from '../core/bus.js';
function fillForm() {
  setCity(appSettings.city);
  $('lat').value = appSettings.lat;
  $('lng').value = appSettings.lng;
  $('me').value = appSettings.me;
  $('as').value = appSettings.as;
  $('fm').value = appSettings.fm;
  $('ha').value = String(appSettings.ha || 0);
}
function upd() {
  const a = parseFloat($('lat').value),
    b = parseFloat($('lng').value);
  if (!isNaN(a) && !isNaN(b) && Math.abs(a) <= 90 && Math.abs(b) <= 180) {
    appSettings.lat = a;
    appSettings.lng = b;
  }
  $('lat').value = appSettings.lat;
  $('lng').value = appSettings.lng; // snap back if the typed value was invalid
  appSettings.me = $('me').value;
  appSettings.as = +$('as').value;
  appSettings.fm = $('fm').value;
  saveSettings();
  refresh();
}
['lat', 'lng', 'me', 'as', 'fm'].forEach((i) => $(i).addEventListener('change', upd));
$('city').innerHTML = CT.map((c) => `<option value="${c.n}">${c.n}</option>`).join('');
function setCity(n) {
  const el = $('city');
  n = n || '';
  if (n && ![...el.options].some((o) => o.value === n)) {
    const o = document.createElement('option');
    o.value = n;
    o.textContent = n;
    el.insertBefore(o, el.firstChild);
  }
  el.value = n;
}
$('city').addEventListener('change', () => {
  const c = CT.find((x) => x.n.toLowerCase() === $('city').value.trim().toLowerCase());
  if (c) {
    appSettings.city = c.n;
    appSettings.lat = c.a;
    appSettings.lng = c.b;
    appSettings.tz = c.z;
    $('city').value = c.n;
    $('lat').value = c.a;
    $('lng').value = c.b;
    saveSettings();
    refresh();
  }
});
{
  const hav = (a, b, c, d) =>
    12742 * Math.asin(Math.sqrt(sin((c - a) / 2) ** 2 + cos(a) * cos(c) * sin((d - b) / 2) ** 2));
  if (!navigator.geolocation) $('loc').style.display = 'none';
  else
    $('loc').onclick = () => {
      const st = $('locs');
      st.textContent = 'Locating…';
      translate();
      navigator.geolocation.getCurrentPosition(
        (p) => {
          const a = +p.coords.latitude.toFixed(4),
            b = +p.coords.longitude.toFixed(4);
          let best = null,
            bd = 1e9;
          CT.forEach((c) => {
            const d = hav(a, b, c.a, c.b);
            if (d < bd) {
              bd = d;
              best = c;
            }
          });
          appSettings.lat = a;
          appSettings.lng = b;
          appSettings.city = bd <= 50 ? best.n : 'My location';
          appSettings.tz = ''; // you are here: device clock
          setCity(appSettings.city);
          $('lat').value = a;
          $('lng').value = b;
          st.textContent = '';
          saveSettings();
          refresh();
        },
        (e) => {
          st.textContent =
            e.code === 1 ? 'Location permission was denied.' : 'Could not get your location.';
          translate();
        },
        { timeout: 15000, maximumAge: 60000 },
      );
    };
}
$('iqa').innerHTML = ['Fajr', 'Dhuhr', 'Asr', 'Maghrib', 'Isha']
  .map(
    (n) =>
      `<div style="flex:1 1 30%"><label style="margin:4px 0 2px">${n}</label><input type="number" min="0" step="1" inputmode="numeric" data-n="${n}" value="${+appSettings.iq[n] || 0}"></div>`,
  )
  .join('');
$('iqa').addEventListener('change', (e) => {
  const n = e.target.dataset.n;
  if (n) {
    appSettings.iq[n] = Math.max(0, parseInt(e.target.value) || 0);
    saveSettings();
    refresh();
  }
});
$('adj').innerHTML = ['Fajr', 'Sunrise', 'Dhuhr', 'Asr', 'Maghrib', 'Isha']
  .map(
    (n) =>
      `<div style="flex:1 1 30%"><label style="margin:4px 0 2px">${n}</label><div class="sg"><button type="button" class="sb" data-n="${n}" data-neg="${(appSettings.adj[n] || 0) < 0 ? 1 : 0}">${(appSettings.adj[n] || 0) < 0 ? '−' : '+'}</button><input type="number" min="0" step="1" inputmode="numeric" data-n="${n}" value="${Math.abs(appSettings.adj[n] || 0)}"></div></div>`,
  )
  .join('');
const upA = (n) => {
  const b = $('adj').querySelector('.sb[data-n="' + n + '"]'),
    i = $('adj').querySelector('input[data-n="' + n + '"]');
  appSettings.adj[n] = (b.dataset.neg === '1' ? -1 : 1) * Math.abs(parseInt(i.value) || 0);
  saveSettings();
  refresh();
};
$('adj').addEventListener('click', (e) => {
  const b = e.target.closest('.sb');
  if (!b) return;
  b.dataset.neg = b.dataset.neg === '1' ? '0' : '1';
  b.textContent = b.dataset.neg === '1' ? '−' : '+';
  upA(b.dataset.n);
});
$('adj').addEventListener('change', (e) => {
  if (e.target.tagName === 'INPUT') upA(e.target.dataset.n);
});
$('lg').value = appSettings.lg || 'en';
$('lg').addEventListener('change', () => {
  appSettings.lg = $('lg').value;
  saveSettings();
  applyLanguage();
  emit('lang');
  refresh();
});
// The phone's status bar and the Android bar (home/back) take the colour of the bottom menu, so they follow every theme.
const syncBar = () => {
  const c = getComputedStyle(document.documentElement).getPropertyValue('--card').trim();
  if (c) document.querySelectorAll('meta[name="theme-color"]').forEach((m) => (m.content = c));
};
const applyTh = () => {
  if (appSettings.th && appSettings.th !== 'auto')
    document.documentElement.dataset.theme = appSettings.th;
  else delete document.documentElement.dataset.theme;
  syncBar();
};
matchMedia('(prefers-color-scheme: dark)').addEventListener('change', syncBar);
$('th').value = appSettings.th;
applyTh();
$('th').addEventListener('change', () => {
  appSettings.th = $('th').value;
  saveSettings();
  applyTh();
});
$('ha').addEventListener('change', () => {
  appSettings.ha = +$('ha').value;
  saveSettings();
  emit('hijri');
  refresh();
});
export { fillForm };
