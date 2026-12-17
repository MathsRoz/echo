/* Navigation entre les onglets, mise en page, thème, liens directs (#…). */
import { albBadge, renderAlbum } from './album/rendu.js';
import { renderToday } from './aujourdhui.js';
import { CHI, co, setScene } from './cartes.js';
import { renderChap } from './chapitres.js';
import { FN, PG, S, props } from './etat.js';
import { initMx, list, renderFx, renderList, renderParam, renderTop } from './fonctions/fiche.js';
import { draw } from './fonctions/graphique.js';
import { streakChip } from './serie.js';
import { $, esc, setHash } from './util.js';

export function render() {
  document
    .querySelectorAll('#top button')
    .forEach(b => b.setAttribute('aria-pressed', b.dataset.t === S.top));
  const fn = S.top === 'fn';
  $('fnbar').hidden = !fn;
  $('today').hidden = S.top !== 'today';
  $('chap').hidden = S.top !== 'chap';
  $('album').hidden = S.top !== 'album';
  if (!fn) {
    list.hidden = true;
    $('chips').hidden = true;
    $('pm').hidden = true;
    document.querySelector('.stage').hidden =
      !S.scnF ||
      S.top === 'album' ||
      (S.top === 'today' && !S.ses) ||
      (S.top === 'chap' && !S.chap);
    if (S.top === 'today') renderToday();
    else if (S.top === 'album') renderAlbum();
    else renderChap();
    renderParam();
    renderFx();
    draw();
    layout();
    return;
  }
  renderTop();
  renderParam();
  renderFx();
  list.hidden = false;
  $('chips').hidden = false;
  document.querySelector('.stage').hidden = false;
  $('pm').hidden = false;
  renderList();
  draw();
  layout();
}
function layout() {
  const st = document.querySelector('.stage'),
    nav = $('cnav'),
    detail = S.top === 'chap' && !!S.chap;
  nav.hidden = !detail;
  if (detail) {
    const L = co().chapitres;
    nav.innerHTML =
      `<p class="cnh">${esc(co().niveau)}</p>` +
      L.map(
        c =>
          `<button data-ch="${c.id}" aria-current="${c.id === S.chap ? 'true' : 'false'}"><span class="no">${esc(c.num)}</span><span>${esc(c.title)}</span></button>`,
      ).join('');
  }
  const B = document.body;
  B.dataset.v =
    S.top === 'fn'
      ? 'fn'
      : S.top === 'album'
        ? 'album'
        : S.top === 'today'
          ? S.ses
            ? 'ses'
            : 'today'
          : S.chap
            ? 'chapd'
            : 'chapl';
  B.classList.toggle('lay2', !st.hidden || detail);
  B.classList.toggle('stg', !st.hidden);
  streakChip();
  albBadge();
  if (S.top !== 'album') S.apercu = 0;
}
$('top').addEventListener('click', e => {
  const b = e.target.closest('button');
  if (!b) return;
  S.top = b.dataset.t;
  S.anim = null;
  S.view = null;
  if (S.top === 'fn') setHash(FN[S.fi].id);
  else {
    S.scnF = null;
    S.scnIl = null;
    if (S.top === 'album') setHash('cartes');
    else if (S.top === 'chap') {
      S.cc = -1;
      setHash(S.chap ? 'ch-' + S.chap : 'chapitres');
    } else {
      setHash('aujourdhui');
      if (S.ses) setScene(S.ses.q[0] || null);
    }
  }
  render();
  scrollTo(0, 0);
});
const SUN =
    '<svg viewBox="0 0 20 20" aria-hidden="true"><circle cx="10" cy="10" r="3.6" fill="currentColor"/><path d="M10 1.8v2.2M10 16v2.2M1.8 10h2.2M16 10h2.2M4.2 4.2l1.6 1.6M14.2 14.2l1.6 1.6M4.2 15.8l1.6-1.6M14.2 5.8l1.6-1.6" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"/></svg>',
  MOON =
    '<svg viewBox="0 0 20 20" aria-hidden="true"><path d="M16.5 12.4A7 7 0 0 1 7.6 3.5a7 7 0 1 0 8.9 8.9z" fill="currentColor"/></svg>';
function thmBtn() {
  const d = document.documentElement.dataset.theme !== 'light';
  $('thm').innerHTML = d ? SUN : MOON;
  $('thm').setAttribute('aria-label', d ? 'Passer en thème clair' : 'Passer en thème sombre');
}
thmBtn();
$('strk').addEventListener('click', () => {
  S.top = 'today';
  S.anim = null;
  S.view = null;
  S.scnF = null;
  S.scnIl = null;
  setHash('aujourdhui');
  render();
  scrollTo(0, 0);
});
$('thm').addEventListener('click', () => {
  const n = document.documentElement.dataset.theme === 'light' ? 'dark' : 'light';
  document.documentElement.dataset.theme = n;
  try {
    localStorage.setItem('allure.theme', n);
  } catch (e) {}
  thmBtn();
  draw();
});
/* ---------- liens directs (#ln-der) ---------- */
export function applyHash() {
  const h = decodeURIComponent(location.hash.slice(1));
  if (!h) return false;
  if (h === 'aujourdhui') {
    S.top = 'today';
    return true;
  }
  if (h === 'cartes' || h === 'album') {
    S.top = 'album';
    S.scnF = null;
    return true;
  }
  if (h.startsWith('ch-') && CHI[h.slice(3)]) {
    S.top = 'chap';
    S.chap = h.slice(3);
    S.srs.niv = CHI[S.chap].niv;
    S.cc = -1;
    S.scnF = null;
    return true;
  }
  if (h === 'chapitres') {
    S.top = 'chap';
    S.chap = null;
    S.cc = -1;
    S.scnF = null;
    return true;
  }
  if (h.startsWith('ch-') && PG.CH[h.slice(3)]) {
    S.top = 'chap';
    S.chap = h.slice(3);
    S.cc = -1;
    S.scnF = null;
    return true;
  }
  /* anciens liens de l'ancien mode révision (#rev-tle-ln-…) : ils ouvrent la fiche
     de la première fonction citée, au bon niveau */
  if (h === 'rev' || h.startsWith('rev-')) {
    const tk = h.split('-').slice(1),
      LT = { '2de': 0, '1re': 1, tle: 2 };
    const fs = tk.filter(t => FN.some(f => f.id === t)),
      lt = tk.find(t => t in LT);
    S.lv = Math.max(lt ? LT[lt] : 0, ...fs.map(id => FN.find(f => f.id === id).lv));
    if (!fs.length && !lt) S.lv = 2;
    S.top = 'fn';
    S.sel = -1;
    S.anim = null;
    S.view = null;
    if (fs.length) {
      const k = FN.findIndex(f => f.id === fs[0]);
      if (k >= 0) S.fi = k;
    }
    setHash(FN[S.fi].id);
    return true;
  }
  const [fid, pid] = h.split('-'),
    i = FN.findIndex(f => f.id === fid);
  if (i < 0) return false;
  if (FN[i].lv > S.lv) S.lv = FN[i].lv;
  S.top = 'fn';
  S.fi = i;
  S.view = null;
  S.anim = null;
  S.mx = null;
  if (S.pm) initMx();
  S.sel = pid ? props().findIndex(p => p.id === pid) : -1;
  return true;
}
addEventListener('hashchange', () => {
  if (applyHash()) {
    render();
    const a = list.querySelector('.prop.on');
    if (a) a.scrollIntoView({ block: 'center' });
  }
});
