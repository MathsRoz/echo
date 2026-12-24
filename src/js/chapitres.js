/* Onglet Chapitres : liste des chapitres et consultation des cartes. */
import { render } from './app.js';
import {
  KIND,
  TYL,
  actCh,
  basculer,
  cardBack,
  chCards,
  duJour,
  nivSeg,
  pickNiv,
  reviserJour,
  setScene,
  startSes,
  titre,
} from './cartes.js';
import { S } from './etat.js';
import { SIGNET, jeuH, poser, progresTxt, rayons, tableH } from './jeux.js';
import { $, K, RETOUR, esc, fmtN, lineH, mixed, setHash, shuffle } from './util.js';

function browseBack(c) {
  if (c.ty === 'flash') return cardBack(c);
  if (c.ty === 'vf') return `<p class="dl"><b>${c.ok ? 'Vrai' : 'Faux'}.</b> ${mixed(c.why)}</p>`;
  if (c.ty === 'qcm')
    return `<p class="dl"><b>Réponse :</b> ${mixed(c.opts[c.ok])}</p><p class="tx">${mixed(c.why)}</p>`;
  if (c.ty === 'ordre')
    return `<ol class="ans">${c.steps.map(t => `<li>${mixed(t)}</li>`).join('')}</ol>`;
  if (c.ty === 'pt')
    return `<p class="dl">Point attendu (en vert) : (${fmtN(c.p[0])} ; ${fmtN(c.p[1])}).</p>`;
  return '';
}
export function renderChap() {
  const C = $('chap');
  if (!S.chap) {
    const T = actCh(),
      { due, nw } = duJour(),
      tot = due.length + nw.length,
      s = T.length > 1 ? 's' : '';
    C.innerHTML =
      nivSeg() +
      `<section class="tabl" aria-label="Sur ma table"><div><h3>Sur ma table</h3><p>${T.length ? `${T.length} jeu${s && 'x'}, les chapitres que vous voyez en classe en ce moment.` : 'Posez ici les chapitres que vous voyez en classe, avec le signet en haut de chaque jeu.'}</p>${
        T.length
          ? `<button class="big" data-jour${tot ? '' : ' disabled'}>${tot ? `Réviser ${tot} carte${tot > 1 ? 's' : ''}` : 'Tout est à jour pour aujourd’hui'}</button>`
          : ''
      }</div>${tableH(T)}</section><div class="rays">` +
      rayons()
        .map(
          r =>
            `<section class="ray" style="--nb:${r.chs.length}"><h4 class="rayon-${r.k}">${esc(r.nom)}</h4><div class="rj">${r.chs
              .map(ch => {
                const on = T.includes(ch);
                return `<div class="rc"><button class="rcb" data-ch="${ch}" aria-label="${esc(titre(ch))}, ${progresTxt(ch)}" title="${esc(titre(ch))}">${jeuH(ch)}</button><button class="sgn" data-tab="${ch}" aria-pressed="${on}" aria-label="${esc(titre(ch))}, sur ma table" title="${on ? 'Retirer de ma table' : 'Poser sur ma table'}">${SIGNET}</button></div>`;
              })
              .join('')}</div></section>`,
        )
        .join('') +
      `</div>`;
    return;
  }
  const cs = chCards(S.chap);
  C.innerHTML =
    `<div class="chhd"><div class="rvh"><button class="tog bret" data-chb>${RETOUR}Chapitres</button><button class="tog" data-tab="${S.chap}" aria-pressed="${actCh().includes(S.chap)}">${actCh().includes(S.chap) ? 'Retirer de ma table' : 'Poser sur ma table'}</button></div><div class="chj">${jeuH(S.chap)}<div><h3 class="sth">${esc(titre(S.chap))}</h3><p class="prog">${progresTxt(S.chap)}</p></div></div><button class="big" data-cram>Réviser les ${cs.length} cartes</button></div><p class="hint" style="margin-top:12px">Touchez une carte pour voir la réponse et son illustration.</p>` +
    cs
      .map(
        (c, i) =>
          `<article class="prop${i === S.cc ? ' on' : ''}" data-ci="${i}" ${i === S.cc ? '' : 'tabindex="0" role="button"'}><div class="ph"><h3>${c.ty === 'vf' ? K(c.s) : !c.q ? 'Exemple' + (c.sec ? ' — ' + mixed(c.sec) : '') : mixed(c.q)}</h3><span class="lvtag">${c.ty === 'flash' ? KIND[c.k] : TYL[c.ty]}</span></div>${i !== S.cc && c.q && c.qa ? `<div class="pm">${lineH(c.qa[c.qa.length - 1])}</div>` : ''}${i === S.cc ? browseBack(c) : ''}</article>`,
      )
      .join('');
}
const pickCard = a => {
  const i = +a.dataset.ci,
    cs = chCards(S.chap);
  S.cc = S.cc === i ? -1 : i;
  setScene(S.cc >= 0 ? cs[S.cc] : null);
  render();
  const on = $('chap').querySelector('.prop.on');
  if (on) on.scrollIntoView({ block: 'nearest' });
};
$('chap').addEventListener('click', e => {
  const b = e.target.closest('button');
  if (b && b.dataset.nv) {
    pickNiv(b);
    return;
  }
  if (b && b.dataset.tab) {
    const ch = b.dataset.tab,
      on = basculer(ch);
    render();
    /* l'écran est redessiné, on rend le focus au même bouton */
    $('chap').querySelector(`[data-tab="${ch}"]`)?.focus({ preventScroll: true });
    if (on) poser($('chap').querySelector(`.tj[data-ch="${ch}"] .jeu`));
    return;
  }
  if (b && b.hasAttribute('data-jour')) {
    setHash('aujourdhui');
    reviserJour();
    return;
  }
  if (b && b.dataset.ch) {
    S.chap = b.dataset.ch;
    S.cc = -1;
    S.scnF = null;
    S.scnIl = null;
    setHash('ch-' + S.chap);
    render();
    scrollTo(0, 0);
    return;
  }
  if (b && b.hasAttribute('data-chb')) {
    S.chap = null;
    S.cc = -1;
    S.scnF = null;
    S.scnIl = null;
    setHash('chapitres');
    render();
    return;
  }
  if (b && b.hasAttribute('data-cram')) {
    S.top = 'today';
    startSes(shuffle(chCards(S.chap).slice()), 'chap');
    return;
  }
  if (e.target.closest('details')) return;
  const a = e.target.closest('.prop');
  if (!a) return;
  if (a.classList.contains('on') && !e.target.closest('.ph')) return;
  pickCard(a);
});
$('cnav').addEventListener('click', e => {
  const b = e.target.closest('button[data-ch]');
  if (!b) return;
  S.chap = b.dataset.ch;
  S.cc = -1;
  S.scnF = null;
  S.scnIl = null;
  setHash('ch-' + S.chap);
  render();
  scrollTo(0, 0);
});
$('chap').addEventListener('keydown', e => {
  const a = e.target.closest('.prop');
  if (a && e.target === a && (e.key === 'Enter' || e.key === ' ')) {
    e.preventDefault();
    pickCard(a);
  }
});
