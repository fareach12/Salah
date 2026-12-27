import { emit } from './bus.js';
import { tabEls, translate } from './i18n.js';
import { $ } from './dom.js';
export const ui = { tab: 'home' };
const NB = [...document.querySelectorAll('#nav button')];
export function showTab(t) {
  ui.tab = t;
  try {
    sessionStorage.setItem('tab', t);
  } catch (e) {}
  emit('tab', t);
  tabEls().forEach((k) => {
    k.style.display = k.dataset.tab === t ? '' : 'none';
  });
  NB.forEach((b) => b.classList.toggle('on', b.dataset.t === t));
  translate();
  scrollTo(0, 0);
}
$('nav').addEventListener('click', (e) => {
  const b = e.target.closest('button');
  if (b) go(b.dataset.t);
});
// Back button: from any tab, "back" returns to Home; from Home it leaves the app.
function go(t) {
  const deep = history.state && history.state.tab;
  if (t === 'home' && deep) return history.back();
  if (t !== 'home') history[deep ? 'replaceState' : 'pushState']({ tab: t }, '');
  showTab(t);
}
addEventListener('popstate', (e) => showTab((e.state && e.state.tab) || 'home'));
