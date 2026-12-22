import { atan2, cos, fa, sin } from '../core/prayer.js';
import { appSettings } from '../core/store.js';
import { $ } from '../core/dom.js';
import { on } from '../core/bus.js';
import { ui } from '../core/nav.js';
let hd = null,
  rot = null,
  armed = false,
  hnd = null,
  lt = 0;
const diff = (a, b) => ((((a - b + 540) % 360) + 360) % 360) - 180; // shortest signed turn from b to a, in degrees
const PTS = [
  'N',
  'NNE',
  'NE',
  'ENE',
  'E',
  'ESE',
  'SE',
  'SSE',
  'S',
  'SSW',
  'SW',
  'WSW',
  'W',
  'WNW',
  'NW',
  'NNW',
];
function qUpd() {
  const q = fa(
    atan2(
      sin(39.8262 - appSettings.lng) * cos(21.4225),
      cos(appSettings.lat) * sin(21.4225) -
        sin(appSettings.lat) * cos(21.4225) * cos(39.8262 - appSettings.lng),
    ),
  );
  $('qd').textContent = Math.round(q) + '\u00b0 \u00b7 ' + PTS[Math.round(q / 22.5) % 16];
  const t = hd === null ? q : q - hd;
  rot = rot === null ? t : rot + diff(t, rot); // keep turning the short way, never a full spin at 0/360
  $('arr').style.transform = 'rotate(' + rot.toFixed(1) + 'deg)';
  if (hd !== null) $('qh').textContent = 'Turn until the Kaaba icon points straight up.';
  else if (!$('qh').textContent)
    $('qh').textContent =
      'Showing the direction from north. Enable the compass to point your phone.';
}
const live = () => armed && ui.tab === 'qibla' && !document.hidden;
function listen() {
  if (hnd || !live()) return;
  hnd = (e) => {
    const t = performance.now();
    if (t - lt < 100) return;
    lt = t; // at most 10 updates a second
    let v = e.webkitCompassHeading;
    if (v == null && e.alpha != null && (e.absolute || e.type === 'deviceorientationabsolute'))
      v = 360 - e.alpha;
    if (v != null) {
      if (hd === null) hd = v;
      else {
        const d = diff(v, hd);
        if (Math.abs(d) < 1.5) return;
        hd = (((hd + d * 0.25) % 360) + 360) % 360;
      }
      qUpd();
    }
  };
  addEventListener('deviceorientationabsolute', hnd, true);
  addEventListener('deviceorientation', hnd, true);
}
function unlisten() {
  if (!hnd) return;
  removeEventListener('deviceorientationabsolute', hnd, true);
  removeEventListener('deviceorientation', hnd, true);
  hnd = null;
}
const sync = () => (live() ? listen() : unlisten()); // sensor off whenever you leave the tab or lock the screen
on('tab', sync);
document.addEventListener('visibilitychange', sync);
$('qc').onclick = async () => {
  try {
    if (typeof DeviceOrientationEvent !== 'undefined' && DeviceOrientationEvent.requestPermission) {
      const r = await DeviceOrientationEvent.requestPermission();
      if (r !== 'granted') {
        $('qh').textContent = 'Compass permission was denied.';
        return;
      }
    }
    armed = true;
    listen();
    $('qc').style.display = 'none';
    setTimeout(() => {
      if (hd === null)
        $('qh').textContent =
          'No compass data. Open this page directly in your phone browser, not in a preview.';
    }, 2500);
  } catch (x) {
    $('qh').textContent = 'Compass is not available here.';
  }
};
if (typeof DeviceOrientationEvent === 'undefined') $('qc').style.display = 'none';
on('render', () => {
  if (ui.tab === 'qibla') qUpd();
});
on('tab', (t) => {
  if (t === 'qibla') qUpd();
});
