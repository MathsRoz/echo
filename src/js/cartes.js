/* Cartes de révision du programme : construction, affichage, répétition espacée (SM-2). */
import { KIND, TYL, construire } from '../donnees/assemblage.js';
import { remplir } from '../donnees/hasard.js';
import { NIVEAUX, QUESTIONS } from '../donnees/index.js';
import { JEUX } from '../donnees/jeux.js';
import { render } from './app.js';
import { FN, PG, S, saveSrs } from './etat.js';
import { K, defP, desQ, esc, fmtN, lineH, mixed, shuffle, today } from './util.js';

/* ---------- programme : cartes et répétition espacée ---------- */
export { KIND, TYL };
export const ORD = { '2d': 0, '1s': 1, t: 2 },
  NIV = NIVEAUX.slice().sort((a, b) => ORD[a.id] - ORD[b.id]),
  CHI = {},
  CHN = {};
NIV.forEach(n =>
  n.chapitres.forEach(c => {
    CHI[c.id] = { ...c, niv: n.id };
    CHN[c.id] = c.title;
  }),
);
if (!NIV.some(n => n.id === S.srs.niv)) S.srs.niv = 't';
export const co = () => NIV.find(n => n.id === S.srs.niv) || NIV[NIV.length - 1],
  CHSf = () => co().chapitres.map(c => c.id);
const CARDS = construire({
  niveaux: NIV,
  questions: QUESTIONS,
  programme: PG,
  fonctions: FN,
});
NIV.forEach(n =>
  n.chapitres.forEach(c => {
    if (QUESTIONS[n.id] && QUESTIONS[n.id][c.id]) c.ncards = QUESTIONS[n.id][c.id].length;
  }),
);
/* cartes à nombres au hasard : nouveau tirage, à partir du texte d'origine */
function tirer(c) {
  if (!c?.al) return;
  const v = c.al();
  c.mod ||= { q: c.q, a: c.a };
  c.q = remplir(c.mod.q, v);
  c.a = c.mod.a.map(l => remplir(l, v));
}
CARDS.forEach(tirer);
export const chCards = ch => CARDS.filter(c => c.ch === ch);
/* titre d'un chapitre, sans son numéro : l'ordre change d'un professeur à l'autre */
export const titre = ch => (JEUX[ch] && JEUX[ch][3]) || (CHI[ch] ? CHI[ch].title : ch);
const PSE = {};
export function setScene(c) {
  S.view = null;
  const sc = c && c.sc;
  if (!sc) {
    S.scnF = null;
    S.scnIl = null;
    return;
  }
  if (sc.fn) {
    const F = FN.find(f => f.id === sc.fn);
    S.p[F.id] = defP(F);
    S.pk[F.id] = sc.pk || (F.params[0] && F.params[0].k);
    /* `fixe` : la carte n'utilise pas les curseurs de la fonction */
    S.scnF = sc.fixe ? { ...F, params: [] } : F;
  } else {
    let F = PSE[c.id];
    if (!F) {
      F = PSE[c.id] = {
        id: 'sc:' + c.id,
        name: '',
        lv: 0,
        params: sc.params || [],
        f: P => (sc.fP ? sc.fP(P) : sc.f),
        d: null,
        formula: () => '',
        fx: P => (typeof sc.fx === 'function' ? sc.fx(P) : sc.fx || ''),
        view: sc.view,
        disc: sc.disc,
        coupe: sc.coupe,
      };
      S.p[F.id] = defP(F);
      S.pk[F.id] = F.params[0] && F.params[0].k;
    }
    S.scnF = F;
  }
  S.scnIl = sc.il ? P => (typeof sc.il === 'function' ? sc.il(P) : sc.il) : null;
}
export function cardBack(c, sansFig) {
  let h = (c.a || [])
    .filter(l => !sansFig || !desQ(l))
    .map(lineH)
    .join('');
  if (c.code) h += `<pre class="code">${esc(c.code)}</pre>`;
  return h;
}
const fbH = (ok, t) =>
  `<div class="fb ${ok ? 'ok' : 'ko'}"><b>${ok ? 'Bonne réponse !' : 'Pas tout à fait.'}</b><span>${t}</span></div>`;
export function cardHTML(c, X) {
  const ask = X.phase === 'ask';
  let h = `<p class="cf"><span>${esc(titre(c.ch))}</span><span class="kd">${c.ty === 'flash' ? KIND[c.k] : TYL[c.ty]}</span></p>`;
  if (c.sec && !(c.q || '').includes(c.sec)) h += `<p class="sec2">${mixed(c.sec)}</p>`;
  if (c.ty === 'flash')
    h +=
      (c.q ? `<h3 class="cq">${mixed(c.q)}</h3>` : '') +
      (c.a || []).filter(desQ).map(lineH).join('') +
      (ask
        ? (c.qa ? c.qa.map(lineH).join('') : '') +
          `<p class="q">${c.qa ? 'Retrouvez ce qui est masqué, puis retournez la carte.' : 'Cherchez la réponse de tête, puis retournez la carte.'}</p>`
        : cardBack(c, 1));
  else if (c.ty === 'vf')
    h +=
      `<div class="stmt">${K(c.s, 1)}</div>` +
      (ask ? '' : fbH(X.pick === c.ok, `C’est ${c.ok ? 'vrai' : 'faux'}. ${mixed(c.why)}`));
  else if (c.ty === 'qcm')
    h +=
      `<h3 class="cq">${mixed(c.q)}</h3><div class="opts">${c.opts.map((o, i) => `<button data-qo="${i}" class="${ask ? '' : i === c.ok ? 'good' : i === X.pick ? 'bad' : ''}"${ask ? '' : ' disabled'}>${mixed(o)}</button>`).join('')}</div>` +
      (ask ? '' : fbH(X.pick === c.ok, mixed(c.why)));
  else if (c.ty === 'ordre') {
    h += `<h3 class="cq">${mixed(c.q)}</h3><ol class="ans">${X.ans.map((i, j) => `<li class="${ask ? '' : i === j ? 'good' : 'bad'}">${mixed(c.steps[i])}</li>`).join('')}</ol>`;
    if (ask) {
      h += `<p class="q">Touchez les étapes dans l’ordre.</p><div class="pool">${X.order
        .filter(i => !X.ans.includes(i))
        .map(i => `<button data-st="${i}">${mixed(c.steps[i])}</button>`)
        .join('')}</div>`;
      if (X.ans.length)
        h += `<div class="acts"><button class="act sub" data-clr>Effacer</button>${X.ans.length === c.steps.length ? '<button class="big" data-chk>Valider</button>' : ''}</div>`;
    } else {
      const ok = X.ans.every((i, j) => i === j);
      h +=
        fbH(
          ok,
          ok
            ? 'La démonstration est bien ordonnée.'
            : 'Les étapes mal placées sont en rouge. Le bon ordre :',
        ) +
        (ok
          ? ''
          : `<ol class="ans">${c.steps.map(t => `<li class="good">${mixed(t)}</li>`).join('')}</ol>`);
    }
  } else if (c.ty === 'pt')
    h +=
      `<h3 class="cq">${mixed(c.q)}</h3>` +
      (ask
        ? `<p class="q">Touchez le graphique (vous pouvez d’abord le déplacer ou zoomer).</p>`
        : fbH(X.pick, `Le point attendu (en vert) est (${fmtN(c.p[0])} ; ${fmtN(c.p[1])}).`));
  return `<div class="card">${h}</div>`;
}
export function sched(st, g) {
  st = st ? { ...st } : { r: 0, i: 0, e: 2.5, l: 0 };
  if (g === 1) {
    st.r = 0;
    st.l++;
    st.e = Math.max(1.3, st.e - 0.2);
    st.i = 0;
  } else {
    if (st.r === 0) st.i = g === 4 ? 4 : 1;
    else if (st.r === 1) st.i = g === 2 ? 2 : g === 3 ? 3 : 6;
    else
      st.i = Math.max(st.i + 1, Math.round(st.i * (g === 2 ? 1.2 : g === 3 ? st.e : st.e * 1.3)));
    if (g === 2) st.e = Math.max(1.3, st.e - 0.15);
    if (g === 4) st.e += 0.15;
    st.r++;
  }
  st.d = today() + st.i;
  return st;
}
export const ivl = i => (i < 1 ? '< 10 min' : i < 30 ? i + ' j' : Math.round(i / 30) + ' mois');
/* Chapitres posés sur la table, par niveau (S.srs.act). Rien n'est choisi d'avance pour un nouvel élève.
   Avant, les 6 premiers chapitres l'étaient d'office : un élève qui a déjà révisé un niveau les garde. */
export function migrer() {
  if (!S.srs.act || Array.isArray(S.srs.act)) S.srs.act = {};
  if (S.srs.tbl) return;
  S.srs.tbl = 1;
  for (const n of NIV) {
    const L = n.chapitres.map(c => c.id);
    if (!S.srs.act[n.id] && CARDS.some(c => L.includes(c.ch) && S.srs.st[c.id]))
      S.srs.act[n.id] = L.slice(0, 6);
  }
  saveSrs();
}
migrer();
export const actCh = () => {
  const L = CHSf();
  return (S.srs.act[S.srs.niv] || []).filter(x => L.includes(x));
};
/* pose un chapitre sur la table, ou le retire ; renvoie vrai s'il y est */
export function basculer(ch) {
  const a = actCh(),
    i = a.indexOf(ch);
  i < 0 ? a.push(ch) : a.splice(i, 1);
  S.srs.act[S.srs.niv] = a;
  saveSrs();
  return i < 0;
}
/* cartes de la révision du jour : celles à revoir, puis les nouvelles dans la limite du jour */
export function duJour() {
  const C = counts(actCh());
  return { due: C.due, nw: C.nw.slice(0, C.newLeft) };
}
export function reviserJour() {
  const { due, nw } = duJour();
  S.top = 'today';
  startSes([...shuffle(due.slice()), ...nw], 'today');
}
/* cartes en plus, quand la révision du jour est finie : les nouvelles suivantes, puis les prochaines à revoir.
   vues évite de reproposer tout de suite les mêmes cartes, jusqu'à ce qu'elles soient toutes passées */
const vues = new Set();
export function enPlus() {
  const { nw } = counts(actCh()),
    n = S.srs.np;
  if (nw.length >= n) return { nw: nw.slice(0, n), rev: [] };
  const connues = CARDS.filter(c => actCh().includes(c.ch) && S.srs.st[c.id]);
  let L = connues.filter(c => !vues.has(c.id));
  if (!L.length) {
    vues.clear();
    L = connues;
  }
  L.sort((a, b) => S.srs.st[a.id].d - S.srs.st[b.id].d);
  return { nw, rev: L.slice(0, n - nw.length) };
}
export function continuer() {
  const { due, nw } = duJour();
  if (due.length + nw.length) {
    reviserJour();
    return;
  }
  const p = enPlus();
  p.rev.forEach(c => vues.add(c.id));
  S.top = 'today';
  startSes([...shuffle(p.rev), ...p.nw], 'plus');
}
/* état d'une carte après la note g. Dans une séance en plus, réussir une carte en avance ne change pas
   sa date : seul l'espacement compte. Une carte ratée, elle, revient. */
export function suite(c, g) {
  const st = S.srs.st[c.id];
  return S.ses?.mode === 'plus' && g > 1 && st && st.d > today() ? st : sched(st, g);
}
export const nivSeg = () =>
  `<div class="seg sl nv" id="niv" role="group" aria-label="Niveau">${NIV.map(n => `<button data-nv="${n.id}" aria-pressed="${n.id === S.srs.niv}">${{ '2d': 'Seconde', '1s': 'Première', t: 'Terminale' }[n.id]}</button>`).join('')}</div>`;
export function counts(chs) {
  const t = today(),
    cs = CARDS.filter(c => chs.includes(c.ch)),
    nd = S.srs.nd.day === t ? S.srs.nd.n : 0;
  return {
    due: cs.filter(c => S.srs.st[c.id] && S.srs.st[c.id].d <= t),
    nw: cs.filter(c => !S.srs.st[c.id]),
    newLeft: Math.max(0, S.srs.np - nd),
  };
}
export function startSes(list, mode) {
  S.ses = {
    q: list,
    phase: 'ask',
    pick: null,
    ans: [],
    order: [],
    tap: null,
    ok: 0,
    total: list.length,
    mode,
    miss: new Set(),
  };
  prepCard();
  render();
  scrollTo(0, 0);
}
export function prepCard() {
  const X = S.ses,
    c = X.q[0];
  X.t0 = performance.now();
  X.t1 = 0;
  X.phase = 'ask';
  X.pick = null;
  X.ans = [];
  X.tap = null;
  X.res = undefined;
  tirer(c);
  if (c && c.ty === 'ordre') X.order = shuffle(c.steps.map((_, i) => i));
  setScene(c || null);
}
export const pickNiv = b => {
  S.srs.niv = b.dataset.nv;
  S.chap = null;
  S.cc = -1;
  S.scnF = null;
  S.scnIl = null;
  saveSrs();
  render();
};
