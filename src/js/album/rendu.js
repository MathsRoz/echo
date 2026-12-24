/* Album : affichage, grande carte, ouverture des paquets. */
import {
  A,
  AL,
  ALI,
  BONUS,
  CORD,
  CRAFT,
  DUST,
  NCART,
  PACKP,
  RCOL,
  TYI,
  checkLiens,
  nOwn,
  saveAl,
  tirer,
  vue,
} from './collection.js';
import { motif } from './motifs.js';
import { render } from '../app.js';
import { S } from '../etat.js';
import { OBJ, PAL, REPOS, REPOS_MAX, dayOk, toast } from '../serie.js';
import { $, APRES, AVANT, K, RETOUR, calme, esc, mixed, setHash, today } from '../util.js';
import { animer } from './vivant.js';
import { dechirer, distribuer, dosH, manier, packH, retourner } from './paquet.js';
export { packH };

/* ---------- dessins ---------- */
const CRBC = {};
function figH(f, big) {
  if (!f) return '';
  if (f.m)
    return `<svg class="tfg" viewBox="0 0 100 100" aria-hidden="true"><circle cx="50" cy="50" r="40" fill="none" stroke="currentColor" stroke-width="2"/><circle cx="50" cy="50" r="34" fill="currentColor" opacity=".12"/><text x="50" y="62" text-anchor="middle" font-size="32" font-weight="700" fill="currentColor" font-family="Figtree,system-ui,sans-serif">${esc(f.m)}</text></svg>`;
  if (f.tex) return `<span class="tcx${f.big ? ' tbig' : ''}">${K(f.tex)}</span>`;
  if (f.sym) return `<span class="tcs${f.sym.length > 2 ? ' lg' : ''}">${esc(f.sym)}</span>`;
  if (f.crb && big && AL.ITER && AL.ITER[f.crb] && !calme()) {
    const I = AL.ITER[f.crb];
    return `<svg class="tfg" viewBox="0 0 100 100" aria-hidden="true" data-iter="${f.crb}"><path ${I.fill ? 'fill="currentColor" fill-rule="evenodd" stroke="none"' : ''} d="${AL.morph(f.crb, I.a)}" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round"/></svg><span class="itl">Étape ${I.a}</span>`;
  }
  if (f.crb && AL.ITER && AL.ITER[f.crb] && AL.ITER[f.crb].fill)
    return `<svg class="tfg" viewBox="0 0 100 100" aria-hidden="true"><path d="${AL.morph(f.crb, AL.ITER[f.crb].b)}" fill="currentColor"/></svg>`;
  if (f.crb) {
    const d =
      CRBC[f.crb] ||
      (CRBC[f.crb] =
        AL.ITER && AL.ITER[f.crb] ? AL.morph(f.crb, AL.ITER[f.crb].b) : AL.crbPath(f.crb));
    return `<svg class="tfg" viewBox="0 0 100 100" aria-hidden="true"><path d="${d}" pathLength="1" class="${big ? 'cdraw' : ''}" fill="none" stroke="currentColor" stroke-width="${f.crb === 'dragon' ? 1.1 : 2}" stroke-linejoin="round" stroke-linecap="round"/></svg>`;
  }
  if (f.sol)
    return `<svg class="tfg" viewBox="0 0 100 100" aria-hidden="true" data-sol="${f.sol}">${AL.solSVG(f.sol, 0.6)}</svg>`;
  if (f.svg)
    return `<svg class="tfg" viewBox="0 0 100 100" aria-hidden="true">${AL.DES[f.svg] || ''}</svg>`;
  if (f.bad)
    return `<span class="tcbad"><svg class="crx" viewBox="0 0 20 20" aria-hidden="true"><path d="M4 4L16 16M16 4L4 16" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round"/></svg><span class="tcx">${K(f.bad)}</span></span>`;
  return '';
}
const gems = r => `<span class="gem" aria-hidden="true">${'<i></i>'.repeat(r + 1)}</span>`;
const isL = c => c.id[0] === 'l';
const hue = c => (isL(c) ? '#ffc83d' : TYI[c.t].h);
/* la couleur de la série, foncée juste assez pour que le blanc s'y lise bien */
const FONCE = {};
function fonce(h) {
  if (FONCE[h]) return FONCE[h];
  const v = [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16)),
    lin = x => ((x /= 255) <= 0.04045 ? x / 12.92 : ((x + 0.055) / 1.055) ** 2.4);
  let k = 1;
  while (
    1.05 / (0.2126 * lin(v[0] * k) + 0.7152 * lin(v[1] * k) + 0.0722 * lin(v[2] * k) + 0.05) <
    3.6
  )
    k -= 0.02;
  return (FONCE[h] = `rgb(${v.map(x => Math.round(x * k)).join(' ')})`);
}
const coul = c =>
  `--h:${hue(c)};--c:${fonce(hue(c))};--rc:${RCOL[isL(c) ? 3 : c.r]};${motif(isL(c) ? 'lien' : c.t)}`;
function cardFace(c, big) {
  const own = isL(c) ? A.liens[c.id] : A.own[c.id],
    r = isL(c) ? 3 : c.r;
  return `<span class="tct">${isL(c) ? 'Lien' : esc(TYI[c.t].n)}</span><span class="tcf">${figH(c.f, big)}</span><span class="tcn${c.n.length > 30 ? ' lg' : ''}">${esc(c.n)}</span>${big ? `<span class="tcd">${mixed(c.d)}</span>` : ''}<span class="tcb">${isL(c) ? '<span>Lien</span>' : `<span>N° ${c.no}</span>`}${big ? `<span>${gems(r)}${AL.RAR[r].n}</span>` : gems(r)}</span>`;
}
function miniH(c) {
  const own = isL(c) ? !!A.liens[c.id] : !!A.own[c.id],
    r = isL(c) ? 3 : c.r,
    n = A.own[c.id] || 0;
  if (!own)
    return `<button class="tc vide" data-cid="${c.id}" style="--h:${hue(c)}" aria-label="${isL(c) ? 'Carte lien à débloquer' : 'Carte N° ' + c.no + ' manquante, ' + AL.RAR[r].n.toLowerCase()}"><span class="tcn">${isL(c) ? 'À débloquer' : 'N° ' + c.no}</span><span class="tcb">${gems(r)}</span></button>`;
  return `<button class="tc r${r}" data-cid="${c.id}" style="${coul(c)}" aria-label="${esc(c.n)}, ${AL.RAR[r].n.toLowerCase()}">${cardFace(c)}${A.nv[c.id] ? '<i class="tnew">Nouvelle</i>' : ''}${n > 1 ? `<i class="tx">×${n}</i>` : ''}</button>`;
}
function fitTex(root) {
  if (document.fonts && document.fonts.status !== 'loaded')
    document.fonts.ready.then(() => fitTex0(root));
  fitTex0(root);
}
/* les polices KaTeX se chargent à la demande, on réajuste les formules quand elles arrivent */
if (document.fonts && document.fonts.addEventListener)
  document.fonts.addEventListener('loadingdone', () => {
    for (const id of ['album', 'albm', 'pko']) {
      const el = $(id);
      if (el && !el.hidden) fitTex0(el);
    }
  });
function fitTex0(root) {
  /* verso : on réduit le texte jusqu'à ce qu'il tienne */
  root.querySelectorAll('.dosb').forEach(el => {
    for (let v = 18; v >= 12; v -= 0.5) {
      el.style.setProperty('--v', v + 'px');
      if (el.scrollHeight <= el.clientHeight) break;
    }
  });
  root.querySelectorAll('.tcx').forEach(el => {
    el.style.fontSize = '';
    const k = el.querySelector('.katex');
    if (!k) return;
    const cs = getComputedStyle(el),
      av = el.clientWidth - parseFloat(cs.paddingLeft) - parseFloat(cs.paddingRight);
    for (let n = 0; n < 4; n++) {
      /* largeur de mise en page : getBoundingClientRect suivrait les animations (cartes rapetissées) */
      const s = k.offsetWidth;
      if (!(av > 0 && s > av + 0.5)) break;
      el.style.fontSize =
        (((parseFloat(getComputedStyle(el).fontSize) * av) / s) * 0.97).toFixed(2) + 'px';
    }
  });
}
export const PKN = {
  j: 'Paquet du jour',
  s: 'Paquet bonus de série',
  o: 'Paquet doré',
  b: 'Paquet de bienvenue',
  p: 'Paquet acheté',
};
/* précision sous le nom du paquet : le palier ou la série qui l'a donné */
const pksuite = p =>
  p.s
    ? p.k === 'o'
      ? `, palier de ${p.s} jours`
      : p.k === 's'
        ? `, ${p.s} jours d’affilée`
        : ''
    : '';
export const TROI =
  '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 3h10v3h3v2a4 4 0 0 1-4 4h-.3A5 5 0 0 1 13 14.9V18h3v3H8v-3h3v-3.1A5 5 0 0 1 8.3 12H8a4 4 0 0 1-4-4V6h3zm0 5V6H6v2a2 2 0 0 0 1 1.7zm10 0a2 2 0 0 0 1-1.7V6h-1z" fill="currentColor"/></svg>';
export function renderAlbum() {
  vue(renderAlbum0);
}
/* les séries de l'album, puis les cartes liens */
const SERIES = [
  ...AL.TYPES.map(t => ({ ...t, cs: CORD.filter(c => c.t === t.k) })),
  { k: 'lien', n: 'Liens', h: '#ffc83d', cs: AL.LIENS },
];
export const estSerie = k => SERIES.some(s => s.k === k);
const eue = c => (isL(c) ? !!A.liens[c.id] : !!A.own[c.id]),
  rar = c => (isL(c) ? 3 : c.r),
  /* de la plus rare à la plus commune */
  parRarete = L => L.filter(eue).sort((a, b) => rar(b) - rar(a));
/* cartes exposées, la première au centre : celles choisies par l'élève (A.vit), complétées par ses plus rares */
const vitrine = () => {
  const v = (A.vit || []).map(id => ALI[id]).filter(c => c && eue(c));
  return [...v, ...parRarete(CORD).filter(c => !v.includes(c))].slice(0, 3);
};
function exposer(id) {
  A.vit = [
    id,
    ...vitrine()
      .map(c => c.id)
      .filter(x => x !== id),
  ].slice(0, 3);
  saveAl();
}
const dosc = () => `<span class="dosc">${dosH()}</span>`;
/* trois cartes en éventail, la première au centre ; des dos de cartes prennent les places libres */
const eventail = (L, f) => [L[1], L[0], L[2]].map(c => (c ? f(c) : dosc())).join('');
/* flammes derrière une épique ou une légendaire (flammes.css) */
const feuH = r => (r >= 2 ? `<i class="feu f${r}"></i>` : ''),
  exposee = c => `<span class="pose">${feuH(rar(c))}${miniH(c)}</span>`;
const petite = c => `<span class="tc r${rar(c)}" style="${coul(c)}">${cardFace(c)}</span>`;
const jauge = (n, t) => `<span class="jauge"><b style="width:${(100 * n) / t}%"></b></span>`;
function tuileH(s) {
  const n = s.cs.filter(eue).length,
    t = s.cs.length,
    nv = s.cs.filter(c => A.nv[c.id]).length;
  return `<button class="tui${s.k === 'lien' ? ' large' : ''}" data-ser="${s.k}" style="--h:${s.h}"><span class="even" aria-hidden="true">${eventail(parRarete(s.cs).slice(0, 3), petite)}</span>${nv ? `<span class="tuin">${nv} nouvelle${nv > 1 ? 's' : ''}</span>` : ''}<b>${esc(s.n)}</b><small>${n === t ? 'Complète' : jauge(n, t)}<span>${n} sur ${t}</span></small></button>`;
}
function accueilH() {
  const no = nOwn(),
    P = A.packs,
    paquet = P.length
      ? `<button class="paqo k${P[0].k}" data-open>${packH(P[0])}<span>${P.length === 1 ? 'Un paquet à ouvrir' : P.length + ' paquets à ouvrir'}<small>${PKN[P[0].k]}${pksuite(P[0])}</small></span><em>Ouvrir</em></button>`
      : `<div class="pknone">${packH({ k: 'j' }, 'off')}<span><b>Aucun paquet à ouvrir</b><small>${dayOk(today()) ? 'Revenez demain, un nouveau paquet vous attend après l’objectif du jour.' : `Atteignez l’objectif du jour (${OBJ} cartes) pour gagner un paquet.`}</small></span></div>`,
    poussiere = `<div class="pous"><i aria-hidden="true">✦</i><span><b>${A.dust}</b> poussière${A.dust > 1 ? 's' : ''}</span>${A.dust < PACKP ? `<small>Encore ${PACKP - A.dust} pour un paquet</small>` : `<button class="act" data-buy>Acheter un paquet, ${PACKP}</button>`}</div>`;
  return (
    `<div class="alac"><div class="alcote"><section class="vitr"><h3>Ma vitrine</h3><p>${no ? `${no} carte${no > 1 ? 's' : ''} sur ${AL.C.length}` : 'Vos plus belles cartes seront exposées ici.'}</p><div class="vitc">${eventail(vitrine(), exposee)}</div>${jauge(no, AL.C.length)}</section>${S.apercu ? '' : paquet + poussiere}</div>` +
    `<div class="tuis">${SERIES.map(tuileH).join('')}</div></div>` +
    (S.apercu
      ? ''
      : `<details class="sv alr"><summary>Comment gagner des cartes ?</summary><p class="dl">Chaque jour où vous atteignez l’objectif (${OBJ} cartes révisées, ou toute la révision du jour), vous gagnez un paquet de ${NCART} cartes. Tous les ${BONUS} jours d’affilée, un paquet bonus s’y ajoute. À chaque palier de série (${PAL.slice(0, 5).join(', ')} jours…), un paquet doré contient au moins une carte épique ou légendaire. Chaque palier ne le donne qu’une fois.</p><p class="dl">Tous les ${REPOS} jours d’affilée, vous gagnez aussi un jour de repos (${REPOS_MAX} en réserve au plus). Si vous oubliez un jour, il sert tout seul et votre série continue. Ce jour-là ne compte pas et ne donne pas de paquet.</p><p class="dl">Les paquets ne dépendent pas des bonnes réponses. Une carte notée trop vite ne compte pas pour l’objectif, prenez le temps de lire la réponse.</p><p class="dl">Tant qu’il vous manque des cartes communes, rares ou épiques, chaque paquet en contient au moins une nouvelle. Les légendaires, elles, ne viennent que de la chance ou de la fabrication. Un doublon donne de la poussière (${DUST.join(', ')} selon la rareté). Avec ${PACKP} poussières, on achète un paquet. On peut aussi fabriquer une carte précise, ${CRAFT.join(', ')} poussières selon la rareté.</p></details><div class="acts cen"><button class="act sub" data-ap>Aperçu de toutes les cartes</button></div>`)
  );
}
function serieH(s) {
  const n = s.cs.filter(eue).length,
    t = s.cs.length,
    i = SERIES.indexOf(s),
    dit =
      s.k === 'lien'
        ? 'Une carte lien se débloque toute seule quand vous réunissez certaines cartes.'
        : n === t
          ? `Série complète. Votre titre : ${esc(s.t)}.`
          : `Réunissez les ${t} cartes pour obtenir le titre « ${esc(s.t)} ».`,
    va = (x, f) =>
      x ? `<button class="act sub" data-ser="${x.k}">${f(esc(x.n))}</button>` : '<span></span>';
  return `<button class="tog bret" data-ser="">${RETOUR}Album</button><section class="serh" style="--h:${s.h}"><h3>${esc(s.n)}</h3><p>${n} sur ${t}. ${dit}</p>${jauge(n, t)}</section><div class="tcg">${s.cs.map(miniH).join('')}</div><div class="sern2">${va(SERIES[i - 1], x => AVANT + x)}${va(SERIES[i + 1], x => x + APRES)}</div>`;
}
function renderAlbum0() {
  const E = $('album'),
    s = SERIES.find(x => x.k === S.srx);
  E.innerHTML =
    (S.apercu
      ? `<div class="apb"><span><b>Aperçu de toutes les cartes</b><small>Votre collection n’est pas modifiée.</small></span><button class="act" data-apx>Revenir à ma collection</button></div>`
      : '') + (s ? serieH(s) : accueilH());
  fitTex(E);
}
/* ---------- grande carte ---------- */
let alRaf = 0;
let alIt = 0;
function stopRot() {
  cancelAnimationFrame(alRaf);
  alRaf = 0;
  clearTimeout(alIt);
  alIt = 0;
}
/* flocon de Koch et courbe du dragon, la construction se fait en continu, étape par étape,
   puis se défait plus vite pour recommencer */
function iterer(svgEl) {
  if (!svgEl) return;
  const k = svgEl.dataset.iter,
    I = AL.ITER[k],
    lab = svgEl.parentNode.querySelector('.itl'),
    path = svgEl.querySelector('path');
  const ez = u => (u < 0.5 ? 4 * u * u * u : 1 - Math.pow(-2 * u + 2, 3) / 2),
    T = [];
  T.push([I.a, I.a, 900]);
  for (let n = I.a; n < I.b; n++) {
    T.push([n, n + 1, 1500]);
    T.push([n + 1, n + 1, n + 1 === I.b ? 2600 : 450]);
  }
  T.push([I.b, I.a, 2200]);
  const tot = T.reduce((a, s) => a + s[2], 0),
    t0 = performance.now();
  let last = '';
  const f = now => {
    if (!svgEl.isConnected) {
      alRaf = 0;
      return;
    }
    let e = (now - t0) % tot,
      x = I.a;
    for (const [a, b, d] of T) {
      if (e <= d) {
        x = a + (b - a) * ez(e / d);
        break;
      }
      e -= d;
    }
    path.setAttribute('d', AL.morph(k, x));
    const w = k === 'dragon' ? Math.max(1, 3.2 - 0.22 * x) : Math.max(1.3, 2.6 - 0.3 * x);
    path.setAttribute('stroke-width', w.toFixed(2));
    const L = 'Étape ' + Math.round(x);
    if (lab && L !== last) {
      lab.textContent = L;
      last = L;
    }
    alRaf = requestAnimationFrame(f);
  };
  cancelAnimationFrame(alRaf);
  alRaf = requestAnimationFrame(f);
}
function rotate(svgEl) {
  stopRot();
  if (!svgEl || calme()) return;
  const k = svgEl.dataset.sol,
    t0 = performance.now();
  const f = now => {
    if (!svgEl.isConnected) {
      alRaf = 0;
      return;
    }
    svgEl.innerHTML = AL.solSVG(k, 0.6 + (now - t0) / 2600);
    alRaf = requestAnimationFrame(f);
  };
  alRaf = requestAnimationFrame(f);
}
/* cartes parcourues avec ‹ › : celles du paquet ouvert si on examine une carte du paquet,
   sinon celles de la série ouverte, ou de la vitrine */
function liste(c) {
  if (S.alL && S.alL.includes(c)) return S.alL;
  const s = SERIES.find(x => x.k === S.srx);
  return s ? s.cs : vitrine();
}
function openCard(id) {
  vue(() => openCard0(id));
}
function openCard0(id) {
  const c = ALI[id];
  if (!c) return;
  S.alc = id;
  const own = isL(c) ? !!A.liens[id] : !!A.own[id],
    r = isL(c) ? 3 : c.r,
    n = A.own[id] || 0;
  let el = $('albm');
  if (!el) {
    el = document.createElement('div');
    el.id = 'albm';
    el.className = 'albm';
    el.setAttribute('role', 'dialog');
    el.setAttribute('aria-modal', 'true');
    document.body.appendChild(el);
  }
  el.setAttribute('aria-label', own ? c.n : 'Carte manquante');
  /* examinée depuis un paquet : fond plus opaque pour masquer le paquet derrière */
  el.classList.toggle('surpk', !!S.alL);
  el.style.setProperty('--h', hue(c));
  let body;
  if (own) {
    body = `<div class="bigw">${feuH(r)}<button class="bigc fl" data-flip aria-label="Retourner la carte"><div class="fa face tc r${r}" style="${coul(c)}">${cardFace(c, 1)}</div><div class="fa dosb tc r${r}" style="${coul(c)}"><span class="tct">${isL(c) ? 'Lien' : esc(TYI[c.t].n)}</span><div class="bdi"><h3>${esc(c.n)}</h3>${c.s ? `<p class="bds">${esc(c.s)}</p>` : ''}<p class="bdb">${mixed(c.b)}</p>${c.em ? `<p class="bdm">${mixed(c.em)}</p>` : ''}</div></div></button></div>`;
    const v = vitrine().indexOf(c);
    body += `<div class="albb"><button class="act" data-rt>Retourner</button>${S.apercu ? '' : `<button class="act" data-vit="${id}"${v ? '' : ' disabled'}>${v < 0 ? 'Mettre en vitrine' : v ? 'Mettre au centre' : 'Au centre de la vitrine'}</button>`}</div>`;
    if (n > 1) body += `<p class="alm">Vous l’avez en ${n} exemplaires.</p>`;
    if (isL(c))
      body += `<p class="alm">Obtenue en réunissant ${c.need.map(i => esc(ALI[i].n)).join(', ')}.</p>`;
  } else if (isL(c))
    body = `<div class="bigw"><div class="bigc"><div class="fa face tc vide" style="--h:${hue(c)}"><span class="tct">Lien</span><span class="tcf"><span class="tcq">?</span></span><span class="tcn">À débloquer</span><span class="tcb">${gems(3)}</span></div></div></div><p class="alm">Réunissez ces cartes pour la débloquer.</p><ul class="need">${c.need.map(i => `<li class="${A.own[i] ? 'ok' : ''}">${A.own[i] ? esc(ALI[i].n) : `N° ${ALI[i].no}, ${esc(TYI[ALI[i].t].n).toLowerCase()}`}</li>`).join('')}</ul>`;
  else {
    const p = CRAFT[r];
    body = `<div class="bigw"><div class="bigc"><div class="fa face tc vide" style="--h:${hue(c)}"><span class="tct">${esc(TYI[c.t].n)}</span><span class="tcf"><span class="tcq">?</span></span><span class="tcn">N° ${c.no}</span><span class="tcb">${gems(r)}</span></div></div></div>
    <p class="alm">Carte ${AL.RAR[r].n.toLowerCase()} de la série ${esc(TYI[c.t].n)}, pas encore obtenue.</p><div class="acts cen"><button class="big" data-craft="${id}"${A.dust < p ? ' disabled' : ''}>Fabriquer pour ${p} poussières</button></div>${A.dust < p ? `<p class="alm">Il vous manque ${p - A.dust} poussière${p - A.dust > 1 ? 's' : ''}.</p>` : ''}`;
  }
  const L = liste(c),
    i = L.indexOf(c);
  el.innerHTML = `<div class="albin"><div class="albt"><button class="tog" data-cl>Fermer</button><span class="alnv"><button class="fnav" data-nav="-1" aria-label="Carte précédente"${i ? '' : ' disabled'}>${AVANT}</button><button class="fnav" data-nav="1" aria-label="Carte suivante"${i < L.length - 1 ? '' : ' disabled'}>${APRES}</button></span></div>${body}</div>`;
  el.hidden = false;
  document.body.classList.add('modal');
  fitTex(el);
  if (A.nv[id]) {
    delete A.nv[id];
    saveAl();
  }
  rotate(el.querySelector('.face svg[data-sol]'));
  iterer(el.querySelector('.face svg[data-iter]'));
  /* légendaires : dessin animé, en pause quand on lit le verso */
  if (own && c.v) {
    const g = el.querySelector('[data-flip]');
    animer(g.querySelector('.face'), c, () => !g.classList.contains('on'));
  }
  const f = el.querySelector('[data-flip]') || el.querySelector('[data-cl]');
  f.focus({ preventScroll: true });
}
function closeCard() {
  const el = $('albm');
  if (el) {
    el.hidden = true;
    el.innerHTML = '';
  }
  stopRot();
  const id = S.alc;
  S.alc = null;
  /* carte examinée pendant l'ouverture d'un paquet : on revient au paquet */
  const pko = $('pko');
  if (pko && !pko.hidden) {
    S.alL = null;
    const i = S.pkr ? S.pkr.res.findIndex(x => x.id === id) : -1,
      s = pko.querySelector(`[data-sl="${i}"]`);
    if (s) s.focus({ preventScroll: true });
    return;
  }
  document.body.classList.remove('modal');
  if (S.top === 'album') {
    renderAlbum();
    const b = $('album').querySelector(`[data-cid="${id}"]`);
    if (b) b.focus({ preventScroll: true });
  }
}
/* ---------- ouverture de paquet ---------- */
function openPack() {
  const p = A.packs[0];
  if (!p) return;
  let el = $('pko');
  if (!el) {
    el = document.createElement('div');
    el.id = 'pko';
    el.className = 'pko';
    el.setAttribute('role', 'dialog');
    el.setAttribute('aria-modal', 'true');
    document.body.appendChild(el);
  }
  el.setAttribute('aria-label', PKN[p.k]);
  /* les paquets suivants attendent en pile derrière celui-ci */
  const pile = A.packs
    .slice(1, 3)
    .map((q, i) => `<span class="pkpl" style="--j:${i + 1}">${packH(q, 'gr')}</span>`)
    .reverse()
    .join('');
  el.innerHTML = `<div class="pkin"><p class="pkt">${PKN[p.k]}${pksuite(p)}</p><div class="pkz">${pile}<button class="pksel" data-tear aria-label="Ouvrir le paquet">${packH(p, 'gr')}</button></div><p class="pkm">${calme() ? 'Touchez le paquet pour l’ouvrir.' : 'Touchez le paquet, ou déchirez-le en glissant le long du bord du haut.'}</p><button class="tog pkx" data-cl>Plus tard</button></div>`;
  el.hidden = false;
  document.body.classList.add('modal');
  const bt = el.querySelector('[data-tear]');
  manier(bt, tear);
  bt.focus({ preventScroll: true });
}
async function tear(dir) {
  const el = $('pko'),
    bt = el.querySelector('[data-tear]'),
    p = A.packs.shift();
  if (!p) return;
  if (bt) bt.disabled = true;
  const { res, li } = tirer(p.k);
  const X = (S.pkr = { res, li, k: p.k, vu: 0 });
  const go = () => {
    el.innerHTML = `<div class="pkin"><p class="pkt">${PKN[p.k]}</p><div class="pkc">${res
      .map((x, i) => {
        const c = ALI[x.id];
        return `<div class="slw${c.r >= 2 ? ' pre' + c.r : ''}" style="--rc:${RCOL[c.r]}"><button class="slot fl" data-sl="${i}" aria-label="Carte ${i + 1}, touchez pour la retourner">${dosH()}<div class="fa face tc r${c.r}" style="${coul(c)}">${cardFace(c)}</div></button></div>`;
      })
      .join(
        '',
      )}</div><p class="pkm" id="pkm">Touchez les cartes pour les retourner, puis pour les examiner.</p><div class="acts cen" id="pka"><button class="big" data-all>Tout retourner</button></div></div>`;
    fitTex(el);
    const b = el.querySelector('[data-sl]');
    if (b) b.focus({ preventScroll: true });
  };
  const pk = el.querySelector('.pksel .pak'),
    best = Math.max(...res.map(x => ALI[x.id].r));
  await dechirer(pk, { dir, vite: !!dir, hc: best >= 2 ? RCOL[best] : null });
  /* fermé pendant l'animation : les cartes sont déjà dans l'album */
  if (el.hidden || S.pkr !== X) return;
  const pr = pk && pk.getBoundingClientRect();
  go();
  distribuer(el, pk, pr);
}
function flipSlot(i) {
  const X = S.pkr;
  if (!X) return;
  const el = $('pko'),
    b = el.querySelector(`[data-sl="${i}"]`);
  if (!b || b.dataset.go) return;
  const x = X.res[i],
    c = ALI[x.id];
  b.setAttribute(
    'aria-label',
    `${c.n}, ${AL.RAR[c.r].n.toLowerCase()}${x.neuf ? ', nouvelle' : `, doublon, ${x.d} poussières`}, touchez pour l’examiner`,
  );
  retourner(el, b, c.r, RCOL[c.r], () =>
    b.insertAdjacentHTML(
      'beforeend',
      `<span class="slt ${x.neuf ? 'nw' : ''}">${x.neuf ? 'Nouvelle' : `+${x.d} ✦`}</span>`,
    ),
  );
  /* le dessin d'une légendaire s'anime, sauf pendant qu'on examine une carte par-dessus */
  animer(b.querySelector('.face'), c, () => !$('albm') || $('albm').hidden);
  X.vu++;
  if (X.vu === X.res.length) finPack();
}
function finPack() {
  const X = S.pkr,
    el = $('pko'),
    nn = X.res.filter(x => x.neuf).length,
    d = X.res.reduce((a, x) => a + x.d, 0);
  let m = `${nn ? `${nn} carte${nn > 1 ? 's' : ''} nouvelle${nn > 1 ? 's' : ''}` : 'Aucune carte nouvelle'}${d ? `, +${d} poussières` : ''}.`;
  if (X.li.length) m += ` Carte lien débloquée, ${X.li.map(i => esc(ALI[i].n)).join(', ')} !`;
  $('pkm').innerHTML = m;
  $('pka').innerHTML =
    (A.packs.length
      ? `<button class="big" data-next>Ouvrir le paquet suivant (${A.packs.length})</button>`
      : '') +
    `<button class="${A.packs.length ? 'act sub' : 'big'}" data-cl>Ranger dans l’album</button>`;
  const f = $('pka').querySelector('button');
  if (f) f.focus({ preventScroll: true });
}
function closePack() {
  const el = $('pko');
  if (el) {
    el.hidden = true;
    el.innerHTML = '';
  }
  S.pkr = null;
  document.body.classList.remove('modal');
  if (S.top === 'album') renderAlbum();
  else render();
}
document.addEventListener('click', e => {
  const b = e.target.closest('button');
  if (e.target.closest('#pko')) {
    if (!b) {
      if (e.target.id === 'pko' && !S.pkr) closePack();
      return;
    }
    if (b.hasAttribute('data-tear')) tear();
    else if (b.dataset.sl) {
      /* carte déjà retournée : on l'examine en grand */
      if (b.classList.contains('on') && S.pkr) {
        S.alL = [...new Set(S.pkr.res.map(x => x.id))].map(id => ALI[id]);
        openCard(S.pkr.res[+b.dataset.sl].id);
      } else flipSlot(+b.dataset.sl);
    } else if (b.hasAttribute('data-all'))
      S.pkr && S.pkr.res.forEach((_, i) => setTimeout(() => flipSlot(i), i * 260));
    else if (b.hasAttribute('data-next')) {
      openPack();
    } else if (b.hasAttribute('data-cl')) closePack();
    return;
  }
  if (e.target.closest('#albm')) {
    if (!b) {
      if (e.target.id === 'albm') closeCard();
      return;
    }
    if (b.hasAttribute('data-flip') || b.hasAttribute('data-rt')) {
      const g = $('albm').querySelector('[data-flip]');
      g.classList.toggle('on');
      g.classList.contains('on')
        ? stopRot()
        : (rotate(g.querySelector('.face svg[data-sol]')),
          iterer(g.querySelector('.face svg[data-iter]')));
    } else if (b.dataset.nav) {
      const c = ALI[S.alc],
        L = liste(c),
        i = L.indexOf(c) + +b.dataset.nav;
      if (L[i]) openCard(L[i].id);
    } else if (b.dataset.vit) {
      exposer(b.dataset.vit);
      openCard(b.dataset.vit);
    } else if (b.dataset.craft) {
      const c = ALI[b.dataset.craft],
        p = CRAFT[c.r];
      if (A.dust >= p && !A.own[c.id]) {
        A.dust -= p;
        A.own[c.id] = 1;
        const li = checkLiens();
        saveAl();
        openCard(c.id);
        if (li.length) toast(`Carte lien débloquée, ${ALI[li[0]].n}.`, 'tro');
      }
    } else if (b.hasAttribute('data-cl')) closeCard();
    return;
  }
  if (b && b.hasAttribute('data-album')) {
    S.top = 'album';
    S.srx = null;
    S.ses = null;
    S.scnF = null;
    S.scnIl = null;
    setHash('cartes');
    render();
    scrollTo(0, 0);
    if (b.hasAttribute('data-open') && A.packs.length) openPack();
    return;
  }
});
$('album').addEventListener('click', e => {
  const b = e.target.closest('button');
  if (!b) return;
  if (b.dataset.ser != null) {
    /* au retour, on retrouve l'album là où on l'avait laissé */
    const de = S.srx;
    if (!de) S.aly = scrollY;
    S.srx = b.dataset.ser || null;
    setHash(S.srx ? 'cartes-' + S.srx : 'cartes');
    renderAlbum();
    scrollTo(0, S.srx ? 0 : S.aly || 0);
    $('album')
      .querySelector(`[data-ser="${S.srx ? '' : de}"]`)
      ?.focus({ preventScroll: true });
  } else if (b.hasAttribute('data-open')) openPack();
  else if (b.hasAttribute('data-ap')) {
    S.apercu = 1;
    S.srx = null;
    setHash('cartes');
    renderAlbum();
    scrollTo(0, 0);
  } else if (b.hasAttribute('data-apx')) {
    S.apercu = 0;
    S.srx = null;
    setHash('cartes');
    renderAlbum();
    scrollTo(0, 0);
  } else if (b.hasAttribute('data-buy')) {
    if (A.dust >= PACKP) {
      A.dust -= PACKP;
      /* le paquet acheté rejoint les paquets à ouvrir, sans s'ouvrir tout de suite */
      A.packs.unshift({ k: 'p' });
      saveAl();
      renderAlbum();
    }
  } else if (b.dataset.cid) openCard(b.dataset.cid);
});
document.addEventListener(
  'keydown',
  e => {
    const m = $('albm'),
      p = $('pko');
    /* la grande carte passe avant le paquet : elle s'affiche par-dessus */
    if (p && !p.hidden && !(m && !m.hidden)) {
      if (e.key === 'Escape') {
        e.preventDefault();
        closePack();
      }
      return;
    }
    if (m && !m.hidden) {
      if (e.key === 'Escape') {
        e.preventDefault();
        closeCard();
      } else if (e.key === 'ArrowLeft' || e.key === 'ArrowRight') {
        const b = m.querySelector(`[data-nav="${e.key === 'ArrowLeft' ? -1 : 1}"]`);
        if (b && !b.disabled) b.click();
      }
    }
  },
  true,
);

export function albBadge() {
  const g = $('albg');
  if (!g) return;
  const n = A.packs.length;
  g.hidden = !n;
  g.textContent = n;
  const b = g.parentNode;
  b.setAttribute('aria-label', n ? `Album, ${n} paquet${n > 1 ? 's' : ''} à ouvrir` : 'Album');
}
