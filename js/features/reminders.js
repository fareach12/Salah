import { cityDay, prayerLabel, prayerTime } from '../core/prayer.js';
import { appSettings, saveSettings } from '../core/store.js';
import { $, addDays } from '../core/dom.js';
import { on } from '../core/bus.js';
const remTxt = (r, d) =>
  (r.m ? `${r.m} min ${r.d < 0 ? 'before' : 'after'} ` : 'At ') +
  prayerLabel(r.p, d || new Date()) +
  (r.l ? ` \u2013 ${r.l}` : '');
function fireRem(r, d) {
  const x = remTxt(r, d);
  try {
    navigator.vibrate && navigator.vibrate([200, 100, 200]);
  } catch (e) {}
  const b = document.createElement('div');
  b.textContent = '\u23F0 ' + x;
  b.style.cssText =
    'position:fixed;top:12px;left:12px;right:12px;z-index:99;padding:14px;border-radius:12px;background:#127050;color:#fff;font-weight:600;text-align:center;box-shadow:0 4px 16px #0006';
  b.onclick = () => b.remove();
  document.body.appendChild(b);
  setTimeout(() => b.remove(), 30000);
  try {
    if (window.Notification && Notification.permission === 'granted')
      navigator.serviceWorker.ready.then((g) =>
        g.showNotification('Salah', { body: x, icon: 'icon-192.png', tag: r.id }),
      );
  } catch (e) {}
}
function chkRem() {
  const now = new Date(),
    dk = now.toDateString();
  for (const k in appSettings.rf) if (appSettings.rf[k] !== dk) delete appSettings.rf[k];
  appSettings.rem.forEach((r) => {
    const p = prayerTime(cityDay(now), r.p);
    if (!p || appSettings.rf[r.id] === dk) return;
    const df = now - new Date(p.getTime() + r.d * r.m * 6e4);
    if (df >= 0 && df < 12e4) {
      appSettings.rf[r.id] = dk;
      saveSettings();
      fireRem(r, now);
    }
  });
}
let rt = 0;
function armRem() {
  clearTimeout(rt);
  rt = 0;
  if (!appSettings.rem.length) return;
  const now = new Date();
  let w = 36e5;
  appSettings.rem.forEach((r) =>
    [0, 1].forEach((o) => {
      const p = prayerTime(addDays(cityDay(now), o), r.p);
      if (!p) return;
      const t = p.getTime() + r.d * r.m * 6e4 - now;
      if (t > 0) w = Math.min(w, t);
    }),
  );
  rt = setTimeout(
    () => {
      chkRem();
      armRem();
    },
    Math.max(20, w + 15),
  );
}
function rList() {
  const bx = $('rls');
  bx.textContent = '';
  appSettings.rem.forEach((r) => {
    const w = document.createElement('div');
    w.className = 'row';
    const t = document.createElement('span');
    t.textContent = remTxt(r);
    const b = document.createElement('button');
    b.type = 'button';
    b.textContent = '\u2715';
    b.setAttribute('aria-label', 'Delete');
    b.onclick = () => {
      appSettings.rem = appSettings.rem.filter((x) => x.id !== r.id);
      saveSettings();
      rList();
      armRem();
    };
    w.append(t, b);
    bx.appendChild(w);
  });
  if (!appSettings.rem.length) bx.textContent = 'No reminders yet';
}
$('ra').onclick = () => {
  appSettings.rem.push({
    id: 'r' + Date.now(),
    p: $('rp').value,
    d: +$('rd').value,
    m: Math.max(0, Math.min(180, parseInt($('rm').value) || 0)),
    l: $('rl').value.trim().slice(0, 40),
  });
  $('rl').value = '';
  saveSettings();
  rList();
  chkRem();
  armRem();
};
const rnS = () => {
  $('rn').textContent = !window.Notification
    ? 'Notifications not supported'
    : Notification.permission === 'granted'
      ? 'Notifications on \u2713'
      : 'Enable notifications';
};
$('rn').onclick = () => {
  if (window.Notification && Notification.permission === 'default')
    Notification.requestPermission().then(rnS);
};
rnS();
rList();
on('render', () => {
  chkRem();
  armRem();
});
