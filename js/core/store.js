// One store for the whole app (prayer settings, reminders, saved people and the Quran log).
const QK = 'salah.quran.v1'; // legacy separate Quran key, migrated below
const appSettings = {
  city: 'Borama (Awdal)',
  lat: 9.9361,
  lng: 43.1828,
  me: 'MWL',
  as: 1,
  fm: '12',
};
try {
  Object.assign(appSettings, JSON.parse(localStorage.getItem('pt') || '{}'));
} catch (e) {}
const saveSettings = () => {
  try {
    localStorage.setItem('pt', JSON.stringify(appSettings));
  } catch (e) {}
};
const METHOD_ANGLES = {
  MWL: [18, 17],
  ISNA: [15, 15],
  Egypt: [19.5, 17.5],
  Makkah: [18.5, '90'],
  Karachi: [18, 18],
};
const WIDGET_STYLES = ['arc', 'mosque', 'night', 'sand', 'light']; // widget styles
const THEMES = ['auto', 'light', 'sand', 'dark', 'midnight', 'amethyst', 'espresso', 'black'];
import { CT } from '../data/cities.js';
if (appSettings.tz === undefined) {
  const c = CT.find(
    (x) =>
      x.n === appSettings.city &&
      Math.abs(x.a - appSettings.lat) < 0.02 &&
      Math.abs(x.b - appSettings.lng) < 0.02,
  );
  appSettings.tz = c ? c.z : '';
} // older saved settings: take the zone of the saved city
if (!METHOD_ANGLES[appSettings.me]) appSettings.me = 'MWL';
if (!THEMES.includes(appSettings.th)) appSettings.th = 'auto';
if (!WIDGET_STYLES.includes(appSettings.wg)) appSettings.wg = 'arc';
appSettings.adj = appSettings.adj || {};
appSettings.iq = appSettings.iq || { Fajr: 20, Dhuhr: 15, Asr: 15, Maghrib: 5, Isha: 15 };
appSettings.rem = appSettings.rem || [];
appSettings.rf = appSettings.rf || {};
appSettings.ad = appSettings.ad || {};
appSettings.af = appSettings.af || {};
appSettings.adf = appSettings.adf || '';
try {
  const o = localStorage.getItem(QK);
  if (o) {
    if (!appSettings.q) appSettings.q = JSON.parse(o);
    localStorage.setItem('pt', JSON.stringify(appSettings));
    localStorage.removeItem(QK);
  }
} catch (e) {}
export { appSettings, saveSettings, METHOD_ANGLES, THEMES, WIDGET_STYLES };
