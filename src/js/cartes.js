/* Cartes de révision du programme : construction, affichage, répétition espacée (SM-2). */
import { NIVEAUX, QUESTIONS } from '../donnees/index.js';
import { render } from './app.js';
import { FN, PG, S, saveSrs } from './etat.js';
import { tab } from './fonctions/tableau.js';
import { K, defP, esc, fmtN, lines, mixed, shuffle, today } from './util.js';

/* ---------- programme : cartes et répétition espacée ---------- */
export const KIND = {
  def: 'Définition',
  thm: 'Théorème',
  prop: 'Propriété',
  cor: 'Corollaire',
  form: 'Formule',
  meth: 'Méthode',
  demo: 'Démonstration',
  ex: 'Exercice',
  exm: 'Exemple',
};
export const TYL = {
  vf: 'Vrai ou faux',
  qcm: 'QCM',
  ordre: 'Remettre dans l’ordre',
  pt: 'Graphique',
};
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
const CARDS = [];
const QS = QUESTIONS,
  hsh = t => {
    let h = 5381;
    for (const ch of t) h = ((h << 5) + h + ch.charCodeAt(0)) | 0;
    return (h >>> 0).toString(36);
  };
NIV.forEach(n =>
  n.chapitres.forEach(c => {
    const Q = QS[n.id] && QS[n.id][c.id];
    if (Q)
      Q.forEach(x =>
        CARDS.push({ ...x, ch: c.id, id: c.id + '.q.' + hsh(x.q), ty: x.ty || 'flash', own: 1 }),
      );
    else c.cards.forEach(k => CARDS.push({ ...k, ch: c.id, ty: 'flash', own: 1 }));
  }),
);
NIV.forEach(n =>
  n.chapitres.forEach(c => {
    if (QS[n.id] && QS[n.id][c.id]) c.ncards = QS[n.id][c.id].length;
  }),
);
/* cartes interactives (QCM, vrai/faux, illustrations…) rangées dans les chapitres du cours */
const XMAP = { suites: 't-c2', limites: 't-c4', continuite: 't-c6', ln: 't-c7', integ: 't-c16' },
  XOVR = { 'suites.rec': 't-c1' };
for (const [old, def] of Object.entries(PG.CH)) {
  def.cards.forEach(c => {
    if (c.ty === 'flash' && !c.sc) return;
    const ch = XOVR[old + '.' + c.id] || XMAP[old];
    CARDS.push({ ...c, ch, id: ch + '.x.' + old + '.' + c.id });
  });
  const ch = XMAP[old];
  (def.gen || []).forEach(g => {
    const F = FN.find(f => f.id === g.fn),
      P = defP(F);
    if (g.vf)
      (F.vf || []).forEach((v, i) =>
        CARDS.push({
          ch,
          id: `${ch}.x.${F.id}.vf${i}`,
          k: 'ex',
          ty: 'vf',
          s: v.s,
          ok: v.ok,
          why: v.why,
        }),
      );
    if (g.pts)
      (F.pts || []).forEach((q, i) =>
        CARDS.push({
          ch,
          id: `${ch}.x.${F.id}.pt${i}`,
          k: 'ex',
          ty: 'pt',
          q: q.q,
          p: q.p(P),
          sc: { fn: F.id, il: () => [] },
        }),
      );
  });
}
export const chCards = ch => CARDS.filter(c => c.ch === ch);
export const chName = ch => {
  const c = CHI[ch];
  return c ? `${c.num}. ${c.title}` : ch;
};
const PSE = {};
export function setScene(c) {
  S.view = null;
  S.anim = null;
  S.mx = null;
  const sc = c && (c.gen ? { fn: c.gen.F.id, il: c.gen.p.il } : c.sc);
  if (!sc) {
    S.scnF = null;
    S.scnIl = null;
    return;
  }
  if (sc.fn) {
    const F = FN.find(f => f.id === sc.fn);
    S.p[F.id] = defP(F);
    S.pk[F.id] = F.params[0] && F.params[0].k;
    S.scnF = F;
  } else {
    let F = PSE[c.id];
    if (!F) {
      F = PSE[c.id] = {
        id: 'sc:' + c.id,
        name: '',
        lv: 0,
        params: sc.params || [],
        f: () => sc.f,
        d: null,
        formula: () => '',
        fx: () => sc.fx || '',
        view: sc.view,
        disc: sc.disc,
      };
      S.p[F.id] = defP(F);
      S.pk[F.id] = F.params[0] && F.params[0].k;
    }
    S.scnF = F;
  }
  S.scnIl = sc.il ? P => (typeof sc.il === 'function' ? sc.il(P) : sc.il) : null;
}
export const lineH = l => {
  if (l.startsWith('```')) return `<pre class="code">${esc(l.slice(3))}</pre>`;
  if (l[0] === '§') return `<div class="rp">${lineH(l.slice(1))}</div>`;
  if (l === '…') return '<p class="blank">…………</p>';
  return l[0] === '='
    ? `<div class="dm">${K(l.slice(1), 1)}</div>`
    : `<p class="dl">${mixed(l)}</p>`;
};
const demoH = d =>
  `<details class="demo"><summary>Pourquoi ?</summary>${d.map(lineH).join('')}</details>`;
export function cardBack(c) {
  if (c.gen) {
    const F = c.gen.F,
      p = c.gen.p,
      P = S.p[F.id] || defP(F);
    let h = `<div class="pm">${lines(p.tex(P, 2))}</div>`;
    if (p.txt) h += `<p class="tx">${esc(p.txt(P))}</p>`;
    const t = p.tab && p.tab(P, 2);
    if (t) h += tab(t);
    if (p.demo) h += demoH(p.demo);
    return h;
  }
  let h = (c.a || []).map(lineH).join('');
  if (c.code) h += `<pre class="code">${esc(c.code)}</pre>`;
  return h;
}
const fbH = (ok, t) =>
  `<div class="fb ${ok ? 'ok' : 'ko'}"><b>${ok ? 'Bonne réponse !' : 'Pas tout à fait.'}</b><span>${t}</span></div>`;
export function cardHTML(c, X) {
  const ask = X.phase === 'ask';
  let h = `<p class="cf"><span>${esc(chName(c.ch))}</span><span class="kd">${c.ty === 'flash' ? KIND[c.k] : TYL[c.ty]}</span></p>`;
  if (c.sec && !(c.q || '').includes(c.sec)) h += `<p class="sec2">${mixed(c.sec)}</p>`;
  if (c.ty === 'flash')
    h +=
      (c.q ? `<h3 class="cq">${mixed(c.q)}</h3>` : '') +
      (ask
        ? (c.qa ? c.qa.map(lineH).join('') : '') +
          `<p class="q">${c.qa ? 'Retrouvez ce qui est masqué, puis retournez la carte.' : 'Cherchez la réponse de tête, puis retournez la carte.'}</p>`
        : cardBack(c));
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
        h += `<div class="acts"><button class="act sub" data-clr>Effacer</button>${X.ans.length === c.steps.length ? '<button class="act" data-chk>Valider</button>' : ''}</div>`;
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
export const actCh = () => {
  const L = CHSf(),
    A = S.srs.act && !Array.isArray(S.srs.act) ? S.srs.act[S.srs.niv] : null;
  return A ? A.filter(x => L.includes(x)) : L.slice(0, 6);
};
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
