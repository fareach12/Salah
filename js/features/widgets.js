import {$} from '../core/dom.js';
import {S,save,WGS} from '../core/store.js';
import {on} from '../core/bus.js';
import {ui} from '../core/nav.js';
import {tx} from '../core/i18n.js';
import {refresh} from '../core/render.js';
// Widgets: the next-prayer card in several looks. Home shows the chosen one; the Tools tab shows all of them to pick from.
// home.js fills wdata.v on every render, so nothing here needs its own timer.
export const wdata={v:null};
const DUO={mosque:1,night:1,sand:1};
const pt=f=>{const a=Math.PI*f;return[(150-110*Math.cos(a)).toFixed(1),(120-110*Math.sin(a)).toFixed(1)]};
function arc(d){const[x,y]=pt(d.arc.f),p='M40 120A110 110 0 0 1 260 120';
 const o=d.arc.day?`<circle cx="${x}" cy="${y}" r="13" fill="#ffd34d" opacity=".3"/><circle cx="${x}" cy="${y}" r="7" fill="#ffd34d"/>`
  :`<path transform="translate(${x} ${y})" d="M2-8A8 8 0 1 0 8 4A6.5 6.5 0 1 1 2-8Z" fill="#f4f1ff"/>`;
 return `<svg class="warc" viewBox="0 0 300 130" aria-hidden="true"><path class="a0" d="${p}"/><path class="a1" pathLength="100" stroke-dasharray="${(d.arc.f*100).toFixed(1)} 100" d="${p}"/>${o}</svg>`}
const box=(l,x)=>`<div><small>${l}</small><p><span>${x?x.n:'—'}</span><span>${x?x.t:''}</span></p></div>`;
export function widgetHTML(st,d){
 if(!d)return'';
 const sil='<svg class="wsil" aria-hidden="true"><use href="#i-mosque"/></svg>';
 if(DUO[st])return `<div class="wg duo wg-${st}">${sil}<div class="wtop"><div><div class="wnm">${d.cur.n}</div><div class="wbt">${d.cur.t}</div></div><div class="wun2">Until next prayer<b>${d.left}</b></div></div><div class="wbx2">${box('Next prayer',d.nx)}${box('Upcoming prayer',d.up)}</div></div>`;
 return `<div class="wg arcl wg-${st}">${sil}<div class="wun">Until next prayer:<b>${d.left}</b></div><div class="wmid">${arc(d)}<div class="wcn"><b>${d.cur.t}</b><span>${d.cur.n}</span></div></div><div class="wrow">${d.six.map((x,i)=>`<div${i===d.ci?' class="on"':''}><b>${x.t}</b><span>${x.n}</span></div>`).join('')}</div></div>`}
// gallery on the Tools tab (drawn only while that tab is open)
let gk='';
function gallery(){if(ui.tab!=='tools'||!wdata.v)return;
 const h=WGS.map(k=>`<div class="wgp${k===S.wg?' on':''}" role="button" tabindex="0" data-s="${k}" aria-pressed="${k===S.wg}">${widgetHTML(k,wdata.v)}</div>`).join('');
 if(h===gk)return;gk=h;$('wgl').innerHTML=h;tx($('wgl'))}
const pick=e=>{const b=e.target.closest('.wgp');if(!b||(e.type==='keydown'&&e.key!=='Enter'&&e.key!==' '))return;e.preventDefault();
 S.wg=b.dataset.s;save();refresh()};
$('wgl').addEventListener('click',pick);$('wgl').addEventListener('keydown',pick);
on('render',gallery);on('tab',t=>{if(t==='tools')gallery()});
