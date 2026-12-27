import { fillForm } from './features/settings.js';
import { applyLanguage, translate } from './core/i18n.js';
import { refresh } from './core/render.js';
import { showTab } from './core/nav.js';
import { hot } from './features/home.js';
import { watchUpdates } from './core/update.js';
import './core/nav.js';
import './features/home.js';
import './features/timetable.js';
import './features/qibla.js';
import './features/calendar.js';
import './features/reminders.js';
import './features/adhan.js';
import './features/age.js';
import './features/quran/index.js';
import './features/appbackup.js';
import './features/setup.js';
fillForm();
applyLanguage();
refresh();
{
  // a refresh keeps you on the same page (tab, Quran sub-page and scroll position)
  let t = 'home',
    y = 0;
  try {
    t = sessionStorage.getItem('tab') || 'home';
    y = +sessionStorage.getItem('sy') || 0;
  } catch (e) {}
  if (!document.querySelector('#nav button[data-t="' + t + '"]')) t = 'home';
  showTab(t);
  if (y > 0) {
    let go = 1;
    const stop = () => {
      go = 0;
    };
    addEventListener('touchstart', stop, { once: true, passive: true });
    addEventListener('wheel', stop, { once: true, passive: true });
    [0, 150, 450].forEach((d) =>
      setTimeout(() => {
        if (go) scrollTo(0, y);
      }, d),
    );
  }
  const sv = () => {
    try {
      sessionStorage.setItem('sy', Math.round(scrollY));
    } catch (e) {}
  };
  addEventListener('pagehide', sv);
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) sv();
  });
}
let lastK = Math.floor(Date.now() / 6e4),
  tm = 0;
// Battery: one timer that wakes exactly at the next minute change or prayer time, and NO timer at all while the app is in the background
// (the adhan and reminders keep their own single timers for the exact moment they are due).
function tick() {
  clearTimeout(tm);
  tm = 0;
  if (document.hidden) return;
  const n = Date.now(),
    k = Math.floor(n / 6e4);
  if (k !== lastK || (hot.next && n >= hot.next)) {
    lastK = k;
    refresh();
  }
  const t = Date.now();
  let d = 6e4 - (t % 6e4);
  if (hot.next > t) d = Math.min(d, hot.next - t);
  tm = setTimeout(tick, Math.max(20, d + 15));
}
document.addEventListener('visibilitychange', () => {
  if (document.hidden) {
    clearTimeout(tm);
    tm = 0;
  } else {
    lastK = Math.floor(Date.now() / 6e4);
    refresh();
    tick();
  }
});
tick();
watchUpdates();
// translate text that a tap or typing has just drawn
['click', 'input', 'change'].forEach((e) => addEventListener(e, () => setTimeout(translate)));
