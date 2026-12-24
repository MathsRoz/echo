/* Onglet Aujourd’hui : séance de révision, notation, anti-triche, sauvegarde du code. */
import { A, saveAl } from './album/collection.js';
import { PKN, packH } from './album/rendu.js';
import { render } from './app.js';
import { bienvenueH, clicBienvenue, nouveau } from './bienvenue.js';
import {
  actCh,
  cardHTML,
  co,
  continuer,
  duJour,
  enPlus,
  ivl,
  migrer,
  prepCard,
  reviserJour,
  suite,
} from './cartes.js';
import { S, saveSrs } from './etat.js';
import { jeuH, nomCourt } from './jeux.js';
import { monter, nomCourbe, ondeFin, rempliH } from './onde.js';
import {
  OBJ,
  dayN,
  dayOk,
  logDay,
  niveauJour,
  premierJour,
  resteJour,
  streak,
  streakChip,
  streakHTML,
  toast,
} from './serie.js';
import { $, RETOUR, calme, clamp, esc, setHash, today } from './util.js';

/* ===== Animation de changement de carte =====
   La carte notée glisse dans le paquet du jour. Une fois le paquet gagné, ou si la carte ne compte pas,
   elle s'envole sur le côté (à gauche si ratée, à droite sinon). */
function envol(g, compte) {
  if (calme()) return;
  const el = document.querySelector('#today .sesw .card');
  if (!el) return;
  const r = el.getBoundingClientRect(),
    w = document.createElement('div');
  w.className = 'sesw envol';
  w.setAttribute('aria-hidden', 'true');
  w.style.cssText = `position:fixed;left:${r.left}px;top:${r.top}px;width:${r.width}px;margin:0;max-width:none;z-index:40;pointer-events:none`;
  const k = el.cloneNode(true);
  k.removeAttribute('id');
  k.querySelectorAll('[id]').forEach(n => n.removeAttribute('id'));
  k.style.margin = '0';
  k.style.minHeight = r.height + 'px';
  w.appendChild(k);
  document.body.appendChild(w);
  const d = g === 1 ? -1 : 1,
    teinte = g === 1 ? 'var(--neg)' : g === 4 ? 'var(--ok)' : 'var(--act)';
  k.animate(
    [
      { boxShadow: '0 0 0 0 transparent', borderColor: 'var(--filet)' },
      { boxShadow: `0 0 0 2px ${teinte}`, borderColor: teinte, offset: 0.25 },
      { boxShadow: `0 0 0 2px ${teinte}`, borderColor: teinte },
    ],
    { duration: 380, fill: 'forwards' },
  );
  const but = compte && !dayOk(today()) && document.querySelector('#today .sesp .rem');
  if (but) {
    const p = but.getBoundingClientRect(),
      dx = p.left + p.width / 2 - r.left - r.width / 2,
      dy = p.top + p.height / 2 - r.top - r.height / 2;
    w.animate(
      [
        { transform: 'translate(0,0) scale(1)', opacity: 1 },
        { transform: 'translate(0,8px) scale(.96)', opacity: 1, offset: 0.22 },
        { opacity: 0.9, offset: 0.85 },
        { transform: `translate(${dx}px,${dy}px) scale(.07) rotate(-14deg)`, opacity: 0 },
      ],
      { duration: 460, easing: 'cubic-bezier(.5,0,.6,1)', fill: 'forwards' },
    ).onfinish = () => w.remove();
    setTimeout(() => w.remove(), 900);
    S.arrive = 1;
    return;
  }
  w.animate(
    [
      { transform: 'translate(0,0) rotate(0)', opacity: 1 },
      { transform: `translate(${d * 18}px,-6px) rotate(${d * 2}deg)`, opacity: 1, offset: 0.2 },
      { opacity: 1, offset: 0.7 },
      {
        transform: `translate(${d * Math.max(innerWidth * 0.7, r.width + 60)}px,${-40}px) rotate(${d * 16}deg)`,
        opacity: 0,
      },
    ],
    { duration: 420, easing: 'cubic-bezier(.45,0,.75,.4)', fill: 'forwards' },
  ).onfinish = () => w.remove();
  setTimeout(() => w.remove(), 900);
  S.arrive = 1;
}
function arrivee() {
  if (!S.arrive) return;
  S.arrive = 0;
  if (calme()) return;
  const el = document.querySelector('#today .sesw .card');
  if (!el) return;
  el.animate(
    [
      { transform: 'translateY(18px) scale(.94)', opacity: 0 },
      { transform: 'translateY(0) scale(1)', opacity: 1 },
    ],
    { duration: 320, delay: 90, easing: 'cubic-bezier(.2,.8,.3,1)', fill: 'backwards' },
  );
  const s = document.querySelector('#today .sesw');
  if (s)
    [...s.children]
      .filter(
        n =>
          !n.classList.contains('card') &&
          !n.classList.contains('rvh') &&
          !n.classList.contains('sesp'),
      )
      .forEach(n =>
        n.animate([{ opacity: 0 }, { opacity: 1 }], {
          duration: 220,
          delay: 200,
          fill: 'backwards',
        }),
      );
}
/* anti-triche, une carte retournée en moins de VITE[0] ms ou notée moins de VITE[1] ms après la réponse
   ne change rien, elle revient un peu plus loin et ne compte pas pour l'objectif */
const VITE = [1200, 700];
function grade(g) {
  const X = S.ses,
    now = performance.now();
  if (X.t1 && (X.t1 - X.t0 < VITE[0] || now - X.t1 < VITE[1])) {
    envol(1);
    const c = X.q.shift();
    X.q.splice(Math.min(3, X.q.length), 0, c);
    X.vite = (X.vite || 0) + 1;
    if (X.vite === 1 || X.vite % 5 === 0)
      toast('Trop rapide, cette carte ne compte pas. Prenez le temps de lire la réponse.', 'vite');
    prepCard();
    render();
    return;
  }
  envol(g, true);
  const c = X.q.shift(),
    t = today(),
    isNew = !S.srs.st[c.id];
  S.srs.st[c.id] = suite(c, g);
  if (isNew) {
    if (S.srs.nd.day !== t) S.srs.nd = { day: t, n: 0 };
    S.srs.nd.n++;
  }
  logDay(false);
  saveSrs();
  if (g === 1) {
    X.miss.add(c.id);
    X.q.splice(Math.min(3, X.q.length), 0, c);
  } else X.ok++;
  prepCard();
  render();
}
export function answered(ok) {
  S.ses.phase = 'show';
  S.ses.t1 = performance.now();
  S.ses.res = ok;
  render();
}
function gradeH(c, ok) {
  const b = g =>
    `<button data-g="${g}">${['', 'Raté', 'Difficile', 'Bien', 'Facile'][g]}<small>${ivl(suite(c, g).d - today())}</small></button>`;
  if (ok === false) return `<button class="big" data-g="1">Suivant</button>`;
  return ok === true
    ? `<div class="g4 g3">${[2, 3, 4].map(b).join('')}</div>`
    : `<div class="g4">${[1, 2, 3, 4].map(b).join('')}</div>`;
}
const expCode = () => {
  try {
    return btoa(unescape(encodeURIComponent(JSON.stringify({ v: 1, srs: S.srs, alb: A }))));
  } catch (e) {
    return '';
  }
};
/* « Paquet du jour, paquet bonus de série et paquet doré gagnés » */
function gagnes(ks) {
  const nm = { j: 'paquet du jour', s: 'paquet bonus de série', o: 'paquet doré' },
    l = ks.map(k => nm[k]),
    t = l.length > 1 ? l.slice(0, -1).join(', ') + ' et ' + l[l.length - 1] : l[0];
  return t[0].toUpperCase() + t.slice(1) + (l.length > 1 ? ' gagnés' : ' gagné');
}
export function renderToday() {
  const T = $('today'),
    X = S.ses;
  if (X) {
    if (!X.q.length) {
      if (X.mode === 'today' && !X.fin) {
        X.fin = 1;
        logDay(true);
        saveSrs();
        streakChip();
      }
      const W = X.won,
        s = streak();
      const bilan = `${X.total} carte${X.total > 1 ? 's' : ''} révisée${X.total > 1 ? 's' : ''}${X.miss.size ? `, ${X.miss.size} à retravailler, ${X.miss.size > 1 ? 'elles reviendront' : 'elle reviendra'} au bon moment` : ''}.`,
        rest = OBJ - dayN(today()),
        plus = actCh().length
          ? '<button class="big dx" data-plus>Continuer à réviser</button>'
          : '';
      let f;
      if (W)
        f =
          ondeFin(W.s) +
          `<p class="sern"><b>${W.s}</b> ${W.s > 1 ? 'jours, l’onde continue' : 'jour, l’onde commence'}</p><p class="strs">${W.pal ? `<b>${W.pk.includes('o') ? `Nouveau palier, ${W.s} jours d’affilée.` : `Palier de ${W.s} jours retrouvé.`}</b> Votre onde se transforme en ${nomCourbe(W.s)}. ` : ''}${W.rep ? 'Vous gagnez un jour de repos. ' : ''}${bilan}</p>` +
          (W.pk.length
            ? `<div class="finp"><span class="pks">${W.pk.map(k => packH({ k })).join('')}</span><span><b>${gagnes(W.pk)}</b><small>4 cartes à découvrir${W.pk.length > 1 ? ' dans chacun' : ''}</small></span></div><button class="big ouv" data-album data-open>Ouvrir ${W.pk.length > 1 ? 'les paquets' : 'le paquet'}</button>${plus}<button class="tog" data-end>Plus tard</button>`
            : `<button class="big" data-end>Terminer</button>${plus}`);
      else
        f = `<div class="hero${dayOk(today()) ? ' repos' : ''}"><div class="herop">${rempliH(niveauJour(0), 'gr')}</div><h3>Séance terminée</h3><p>${bilan}</p><p>${dayOk(today()) ? `Journée validée, série de ${s} jour${s > 1 ? 's' : ''}.` : `Encore ${rest} carte${rest > 1 ? 's' : ''} pour gagner le paquet du jour.`}</p></div>${dayOk(today()) || !plus ? `<button class="big" data-end>Terminer</button>${plus}` : '<button class="big" data-plus>Continuer à réviser</button><button class="tog" data-end>Terminer</button>'}`;
      T.innerHTML = `<div class="sesw fin">${f}</div>`;
      arrivee();
      return;
    }
    const c = X.q[0];
    let h = `<div class="rvh"><button class="tog bret" data-end>${RETOUR}Quitter</button><p class="prog">${X.q.length} carte${X.q.length > 1 ? 's' : ''} restante${X.q.length > 1 ? 's' : ''}</p></div>`;
    const reste = X.mode === 'today' ? X.q.length : 0,
      nv = niveauJour(reste),
      nr = resteJour(reste);
    h += `<div class="sesp">${rempliH(nv)}<div><p>${nv < 1 ? `Encore ${nr} carte${nr > 1 ? 's' : ''} pour gagner le paquet` : 'Paquet du jour gagné'}</p><div class="bar"><i style="width:${Math.round((100 * X.ok) / Math.max(1, X.total))}%"></i></div></div></div>`;
    h += cardHTML(c, X);
    const kb =
      c.ty === 'flash'
        ? X.phase === 'ask'
          ? '<kbd>Espace</kbd> retourner la carte'
          : '<kbd>1</kbd> <kbd>2</kbd> <kbd>3</kbd> <kbd>4</kbd> noter la carte'
        : c.ty === 'vf' && X.phase === 'ask'
          ? '<kbd>V</kbd> vrai · <kbd>F</kbd> faux'
          : X.phase === 'show'
            ? '<kbd>Entrée</kbd> continuer'
            : '';
    if (X.phase === 'ask') {
      if (c.ty === 'flash') h += `<button class="big" id="flip">Retourner la carte</button>`;
      else if (c.ty === 'vf')
        h += `<div class="two"><button data-vf="1" class="okb">Vrai</button><button data-vf="0" class="alt">Faux</button></div>`;
    } else h += gradeH(c, c.ty === 'flash' ? undefined : X.res);
    T.innerHTML = `<div class="sesw">${h}</div>`;
    if (X.nv != null) monter(T.querySelector('.sesp .rem'), X.nv, nv);
    X.nv = nv;
    arrivee();
    return;
  }
  if (nouveau()) {
    T.innerHTML = bienvenueH();
    return;
  }
  const chs = actCh(),
    { due, nw } = duJour(),
    nNew = nw.length,
    tot = due.length + nNew;
  const ok = dayOk(today()),
    np = A.packs.length,
    pls = (n, m) => `${n} ${m}${n > 1 ? 's' : ''}`,
    contenu = [
      due.length ? `${due.length} à revoir` : '',
      nNew ? pls(nNew, 'nouvelle') : '',
    ].filter(Boolean),
    ouvrir = ok && np,
    /* premier jour : seulement le paquet à gagner, le bouton et les chapitres */
    simple = premierJour();
  /* le nombre de nouvelles cartes se choisit juste au-dessus du bouton */
  const NB = [5, 10, 15, 20],
    choix = NB.includes(S.srs.np) ? NB : [...NB, S.srs.np].sort((a, b) => a - b),
    nombre =
      simple || !chs.length
        ? ''
        : `<div class="nbc" role="group" aria-labelledby="nbl"><p id="nbl">Nouvelles cartes par jour</p><div>${choix
            .map(n => `<button data-np="${n}" aria-pressed="${n === S.srs.np}">${n}</button>`)
            .join('')}</div></div>`,
    /* le premier jour, sans la frise, le paquet à gagner est à côté du titre */
    titre = (t, p, img = '') => `<div class="jour">${img}<div><h3>${t}</h3><p>${p}</p></div></div>`,
    aGagner = simple ? rempliH(niveauJour(tot)) : '',
    prevu = due.length ? `Aujourd’hui, ${contenu.join(' et ')}.` : '';
  const tete = !chs.length
    ? titre(
        'Choisissez vos chapitres',
        'Posez sur votre table ceux que vous voyez en classe, dans n’importe quel ordre.',
      )
    : ouvrir
      ? titre(
          np === 1 ? 'Un paquet à ouvrir' : np + ' paquets à ouvrir',
          PKN[A.packs[0].k],
          packH(A.packs[0]),
        )
      : ok
        ? titre('Journée validée', 'Un nouveau paquet à gagner demain.')
        : titre(
            `Encore ${pls(resteJour(tot), 'carte').replace(' ', '\u00a0')} aujourd’hui`,
            tot
              ? 'Pour gagner le paquet du jour.'
              : 'Rien de prévu, révisez un chapitre de votre choix pour gagner le paquet du jour.',
            aGagner,
          );
  /* journée validée : on peut toujours continuer, même quand tout est fait */
  const P = ok && !tot && chs.length ? enPlus() : null,
    dit = P
      ? [
          P.nw.length ? pls(P.nw.length, 'nouvelle') : '',
          P.rev.length ? `${P.rev.length} déjà ${P.rev.length > 1 ? 'vues' : 'vue'}` : '',
        ]
          .filter(Boolean)
          .join(' et ')
      : contenu.join(' et ');
  const reviser =
    ok && chs.length
      ? `<button class="big dx" data-plus>Continuer à réviser</button><p class="prevu">Au programme, ${dit}.</p>`
      : tot
        ? `<button class="big rev" data-start>Réviser ${pls(tot, 'carte')}</button>${prevu && !simple ? `<p class="prevu">${prevu}</p>` : ''}`
        : `<button class="big rev" data-chap>${chs.length ? 'Choisir un chapitre' : 'Choisir mes chapitres'}</button>`;
  let h =
    `<div class="tdy${simple ? ' seul' : ''}">` +
    (simple ? '' : streakHTML(tot)) +
    `<div class="tdy-a"><section class="pan">` +
    tete +
    (ouvrir ? `<button class="big ouv" data-album data-open>Ouvrir le paquet</button>` : '') +
    nombre +
    reviser +
    `</section></div><div class="tdy-b">` +
    (!ouvrir && np && !simple
      ? `<button class="pkopen" data-album data-open>${packH(A.packs[0])}<span><b>${np === 1 ? 'Un paquet à ouvrir' : np + ' paquets à ouvrir'}</b><small>${PKN[A.packs[0].k]}</small></span></button>`
      : '') +
    (chs.length
      ? `<button class="mtab" data-chap><span class="mj" aria-hidden="true">${chs
          .slice(-3)
          .map(ch => jeuH(ch))
          .join(
            '',
          )}</span><span><b>Mes chapitres de ${esc(co().niveau.split(' ')[0])}</b><small>${chs.map(ch => esc(nomCourt(ch))).join(', ')}</small></span><span>Modifier</span></button>`
      : '') +
    (simple
      ? ''
      : `<p class="prog">Votre progression est enregistrée sur cet appareil. Une carte est « acquise » quand elle ne revient pas avant 3 semaines.</p>@@SV@@`) +
    `</div></div>`;
  h = h.replace(
    '@@SV@@',
    () =>
      `<details class="sv"><summary>Sauvegarder ou transférer ma progression</summary><p class="dl">Copiez ce code pour le garder, ou pour le coller sur un autre appareil.</p><textarea id="exp" readonly>${esc(expCode())}</textarea><div class="acts"><button class="act" data-cpx>Copier le code</button></div><p class="dl">Restaurer une progression à partir d’un code :</p><textarea id="imp" placeholder="Collez votre code ici"></textarea><div class="acts"><button class="act" data-imp>Restaurer</button><span id="impm" class="prog"></span></div></details>`,
  );
  T.innerHTML = h;
}
$('today').addEventListener('click', e => {
  const b = e.target.closest('button');
  if (!b) return;
  const X = S.ses;
  if (clicBienvenue(b, $('today'))) return;
  if (b.hasAttribute('data-chap')) {
    S.top = 'chap';
    S.chap = null;
    S.cc = -1;
    setHash('chapitres');
    render();
    scrollTo(0, 0);
    return;
  }
  if (b.hasAttribute('data-plus')) {
    continuer();
    return;
  }
  if (b.hasAttribute('data-start')) {
    reviserJour();
    return;
  }
  if (b.dataset.np) {
    S.srs.np = clamp(+b.dataset.np, 5, 50);
    saveSrs();
    render();
    $('today').querySelector(`[data-np="${S.srs.np}"]`).focus({ preventScroll: true });
    return;
  }
  if (b.hasAttribute('data-cpx')) {
    const t = $('exp');
    t.select();
    try {
      navigator.clipboard.writeText(t.value).then(
        () => {
          b.textContent = 'Code copié ✓';
        },
        () => {
          b.textContent = 'Sélectionnez le code et copiez-le';
        },
      );
    } catch (err) {
      b.textContent = 'Sélectionnez le code et copiez-le';
    }
    return;
  }
  if (b.hasAttribute('data-imp')) {
    try {
      const o = JSON.parse(decodeURIComponent(escape(atob($('imp').value.trim()))));
      if (!o || !o.srs || !o.srs.st) throw 0;
      S.srs = Object.assign({ st: {}, act: null, np: 10, nd: { day: 0, n: 0 } }, o.srs);
      migrer();
      saveSrs();
      if (o.alb && typeof o.alb === 'object') {
        for (const k in A) delete A[k];
        Object.assign(
          A,
          { own: {}, dust: 0, packs: [], got: {}, pal: {}, liens: {}, nv: {}, wel: 1 },
          o.alb,
        );
        saveAl();
      }
      render();
    } catch (err) {
      $('impm').textContent = 'Code invalide.';
    }
    return;
  }
  if (b.hasAttribute('data-end')) {
    const back = X && X.mode === 'chap';
    S.ses = null;
    S.scnF = null;
    S.scnIl = null;
    if (back) {
      S.top = 'chap';
      S.cc = -1;
    }
    render();
    scrollTo(0, 0);
    return;
  }
  if (!X || !X.q[0]) return;
  const c = X.q[0];
  if (b.id === 'flip') {
    X.phase = 'show';
    X.t1 = performance.now();
    render();
  } else if (b.dataset.g) grade(+b.dataset.g);
  else if (b.dataset.vf != null && X.phase === 'ask') {
    X.pick = b.dataset.vf === '1';
    answered(X.pick === c.ok);
  } else if (b.dataset.qo != null && X.phase === 'ask') {
    X.pick = +b.dataset.qo;
    answered(X.pick === c.ok);
  } else if (b.dataset.st != null) {
    X.ans.push(+b.dataset.st);
    renderToday();
  } else if (b.hasAttribute('data-clr')) {
    X.ans = [];
    renderToday();
  } else if (b.hasAttribute('data-chk')) answered(X.ans.every((i, j) => i === j));
});
document.addEventListener('keydown', e => {
  if (S.top !== 'today' || !S.ses || e.ctrlKey || e.metaKey || e.altKey) return;
  const tg = e.target;
  if (tg && (tg.tagName === 'INPUT' || tg.tagName === 'TEXTAREA' || tg.tagName === 'SELECT'))
    return;
  const T = $('today'),
    q = s => T.querySelector(s),
    k = e.key.toLowerCase();
  let b = null;
  if (k === ' ' || k === 'enter') {
    if (tg && tg.tagName === 'BUTTON' && tg !== document.body && T.contains(tg)) return;
    b = q('#flip') || q('.big[data-g]') || q('[data-g="3"]') || q('.fin .big');
  } else if ('1234'.includes(k) && k.length === 1)
    b = q(`[data-g="${k}"]`) || q(`[data-qo="${+k - 1}"]`);
  else if (k === 'v') b = q('[data-vf="1"]');
  else if (k === 'f') b = q('[data-vf="0"]');
  if (b && !b.disabled) {
    e.preventDefault();
    b.click();
  }
});
