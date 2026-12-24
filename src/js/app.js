/* Navigation entre les onglets, mise en page, thème, liens directs (#…). */
import { albBadge, estSerie, renderAlbum } from './album/rendu.js';
import { renderToday } from './aujourdhui.js';
import { CHI, co, setScene, titre } from './cartes.js';
import { renderChap } from './chapitres.js';
import { PG, S } from './etat.js';
import { renderFx, renderParam } from './fonctions/curseurs.js';
import { draw } from './fonctions/graphique.js';
import { domaine, rayons } from './jeux.js';
import { nouveau } from './bienvenue.js';
import { streakChip } from './serie.js';
import { $, esc, setHash } from './util.js';

export function render() {
  document
    .querySelectorAll('#top button')
    .forEach(b => b.setAttribute('aria-pressed', b.dataset.t === S.top));
  $('today').hidden = S.top !== 'today';
  $('chap').hidden = S.top !== 'chap';
  $('album').hidden = S.top !== 'album';
  document.querySelector('.stage').hidden =
    !S.scnF ||
    S.top === 'album' ||
    (S.top === 'today' && (!S.ses || (S.ses.phase === 'ask' && !!S.ses.q[0]?.sc?.rep))) ||
    (S.top === 'chap' && !S.chap);
  if (S.top === 'today') renderToday();
  else if (S.top === 'album') renderAlbum();
  else renderChap();
  renderParam();
  renderFx();
  /* la mise en page d'abord : le cadrage du graphique dépend de sa taille */
  layout();
  draw();
}
function layout() {
  const st = document.querySelector('.stage'),
    nav = $('cnav'),
    detail = S.top === 'chap' && !!S.chap;
  nav.hidden = !detail;
  if (detail) {
    nav.innerHTML =
      `<p class="cnh">${esc(co().niveau)}</p>` +
      rayons()
        .flatMap(r => r.chs)
        .map(
          ch =>
            `<button data-ch="${ch}" aria-current="${ch === S.chap ? 'true' : 'false'}"><span class="no rayon-${domaine(ch)}"></span><span>${esc(titre(ch))}</span></button>`,
        )
        .join('');
  }
  const B = document.body;
  B.dataset.v =
    S.top === 'album'
      ? 'album'
      : S.top === 'today'
        ? S.ses
          ? 'ses'
          : nouveau()
            ? 'bienv'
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
  S.srx = null;
  S.view = null;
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
/* ---------- liens directs (#chapitres, #ch-t-c7, #cartes…) ---------- */
export function applyHash() {
  const h = decodeURIComponent(location.hash.slice(1));
  if (!h) return false;
  if (h === 'aujourdhui') {
    S.top = 'today';
    return true;
  }
  if (h === 'cartes' || h === 'album' || h.startsWith('cartes-')) {
    S.top = 'album';
    S.srx = estSerie(h.slice(7)) ? h.slice(7) : null;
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
  return false;
}
addEventListener('hashchange', () => {
  if (applyHash()) render();
});
