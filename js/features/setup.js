import { $ } from '../core/dom.js';
import { appSettings, saveSettings } from '../core/store.js';
import { translate } from '../core/i18n.js';
import { cityPicker } from './citypicker.js';
// First run only: language, city and method, using the same controls as Settings.
let fresh = false;
try {
  fresh = !localStorage.getItem('pt');
} catch (e) {}
if (fresh) {
  const box = document.createElement('div');
  box.id = 'setup';
  box.innerHTML = `<div class="card"><b>Welcome</b>
<label>Language</label><select id="s_lg">${$('lg').innerHTML}</select>
<label>City (type to search)</label><input id="s_city" type="search" autocomplete="off"><div id="s_cl" class="cl" hidden></div>
<label>Calculation method</label><select id="s_me">${$('me').innerHTML}</select>
<button type="button" class="act" id="s_ok">Start</button></div>`;
  document.body.appendChild(box);
  $('s_city').value = appSettings.city;
  $('s_me').value = appSettings.me;
  const set = (id, v) => {
    $(id).value = v;
    $(id).dispatchEvent(new Event('change'));
  };
  cityPicker($('s_city'), $('s_cl'), (c) => {
    Object.assign(appSettings, { city: c.n, lat: c.a, lng: c.b, tz: c.z });
    $('city').value = c.n;
    $('lat').value = c.a;
    $('lng').value = c.b;
  });
  $('s_lg').onchange = () => {
    set('lg', $('s_lg').value);
    translate(box);
  };
  $('s_ok').onclick = () => {
    set('me', $('s_me').value);
    saveSettings();
    box.remove();
  };
}
