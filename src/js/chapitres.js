/* Onglet Chapitres : liste des chapitres et consultation des cartes. */
import { render } from './app.js';
import {
  KIND,
  TYL,
  cardBack,
  chCards,
  chName,
  co,
  lineH,
  nivSeg,
  pickNiv,
  setScene,
  startSes,
} from './cartes.js';
import { S } from './etat.js';
import { $, K, esc, fmtN, mixed, setHash, shuffle } from './util.js';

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
    C.innerHTML =
      nivSeg() +
      `<h3 class="sth">${esc(co().niveau)}</h3><p class="prog">Cartes tirées des chapitres du cours${S.srs.niv === 't' ? ', complétées d’exercices interactifs' : ''}.</p>` +
      `<div class="chg">` +
      co()
        .chapitres.map(c => {
          const cs = chCards(c.id),
            seen = cs.filter(k => S.srs.st[k.id]).length,
            ms = cs.filter(k => (S.srs.st[k.id] || {}).i >= 21).length;
          return `<button class="chl" data-ch="${c.id}"><span class="no">${esc(c.num)}</span><span class="tt">${esc(c.title)}</span><span class="pb"><b style="width:${(100 * ms) / cs.length}%"></b><i style="width:${(100 * (seen - ms)) / cs.length}%"></i></span><small>${cs.length} cartes${seen ? `, ${seen} vue${seen > 1 ? 's' : ''}` : ''}</small></button>`;
        })
        .join('') +
      `</div>`;
    return;
  }
  const cs = chCards(S.chap);
  C.innerHTML =
    `<div class="chhd"><div class="rvh"><button class="tog" data-chb>← Programme</button></div><h3 class="sth">${esc(chName(S.chap))}</h3><button class="big" data-cram>Réviser les ${cs.length} cartes</button></div><p class="hint" style="margin-top:12px">Touchez une carte pour voir la réponse et son illustration.</p>` +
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
