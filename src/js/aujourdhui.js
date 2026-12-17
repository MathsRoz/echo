/* Onglet Aujourd’hui : séance de révision, notation, anti-triche, sauvegarde du code. */
import { A, saveAl, trophee } from './album/collection.js';
import { PKN, packH } from './album/rendu.js';
import { render } from './app.js';
import {
  CHSf,
  actCh,
  cardHTML,
  chCards,
  chName,
  counts,
  ivl,
  nivSeg,
  pickNiv,
  prepCard,
  sched,
  startSes,
} from './cartes.js';
import { S, saveSrs } from './etat.js';
import { FLAME, OBJ, dayN, dayOk, logDay, streak, streakChip, streakHTML, toast } from './serie.js';
import { $, calme, clamp, esc, shuffle, today } from './util.js';

/* ===== Animation de changement de carte =====
   La carte notée s'envole (à gauche si ratée, à droite sinon), la suivante sort du paquet. */
function envol(g) {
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
          !n.classList.contains('bar'),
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
  envol(g);
  const c = X.q.shift(),
    t = today(),
    isNew = !S.srs.st[c.id];
  S.srs.st[c.id] = sched(S.srs.st[c.id], g);
  if (isNew) {
    if (S.srs.nd.day !== t) S.srs.nd = { day: t, n: 0 };
    S.srs.nd.n++;
  }
  logDay(false);
  saveSrs();
  trophee(c.ch);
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
  const st = S.srs.st[c.id],
    b = g =>
      `<button data-g="${g}">${['', 'Raté', 'Difficile', 'Bien', 'Facile'][g]}<small>${ivl(sched(st, g).i)}</small></button>`;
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
      const cel = W
        ? `<div class="cele">${FLAME}<div><p class="strn">${W.pal ? `Nouveau palier, <b>${W.s}</b> jours d’affilée` : `Jour validé, série de <b>${W.s}</b> jour${W.s > 1 ? 's' : ''}`}</p><p class="strs">${W.pal ? 'Bravo, continuez demain pour aller plus loin.' : 'Revenez demain pour la prolonger.'}</p></div></div>` +
          (W.pk.length
            ? `<button class="pkopen cel2" data-album data-open>${packH({ k: W.pk.includes('o') ? 'o' : W.pk.includes('s') ? 's' : 'j' })}<span><b>${gagnes(W.pk)}</b><small>Ouvrir maintenant</small></span></button>`
            : '')
        : dayOk(today())
          ? `<p class="strs">Série en cours, ${s} jour${s > 1 ? 's' : ''}.</p>`
          : `<p class="strs">Encore ${OBJ - dayN(today())} carte${OBJ - dayN(today()) > 1 ? 's' : ''} pour valider la journée.</p>`;
      T.innerHTML = `<div class="sesw"><div class="card done"><h3>Séance terminée</h3><p class="q">${X.total} carte${X.total > 1 ? 's' : ''} révisée${X.total > 1 ? 's' : ''}, dont ${X.miss.size} à retravailler. Elles reviendront au bon moment.</p>${cel}</div><button class="big" data-end>Terminer</button></div>`;
      arrivee();
      return;
    }
    const c = X.q[0];
    let h = `<div class="rvh"><button class="tog" data-end>← Quitter</button><p class="prog">${X.q.length} carte${X.q.length > 1 ? 's' : ''} restante${X.q.length > 1 ? 's' : ''}</p></div><div class="bar"><i style="width:${Math.round((100 * X.ok) / Math.max(1, X.total))}%"></i></div>`;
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
    arrivee();
    return;
  }
  const chs = actCh(),
    C = counts(chs),
    nNew = Math.min(C.newLeft, C.nw.length),
    tot = C.due.length + nNew;
  let h =
    `<div class="tdy"><div class="tdy-a">` +
    nivSeg() +
    streakHTML() +
    (A.packs.length
      ? `<button class="pkopen" data-album data-open>${packH(A.packs[0])}<span><b>${A.packs.length === 1 ? 'Un paquet à ouvrir' : A.packs.length + ' paquets à ouvrir'}</b><small>${PKN[A.packs[0].k]}</small></span></button>`
      : '') +
    `<h3 class="sth">Révision du jour</h3><p class="tdl">${C.due.length ? `<b>${C.due.length}</b> carte${C.due.length > 1 ? 's' : ''} à revoir` : 'Aucune carte à revoir'}${nNew ? ` et <b>${nNew}</b> nouvelle${nNew > 1 ? 's' : ''}` : ''}.</p>`;
  h += `<button class="big" data-start${tot ? '' : ' disabled'}>${tot ? `Réviser ${tot} carte${tot > 1 ? 's' : ''}` : 'Tout est à jour pour aujourd’hui'}</button>`;
  h += `<div class="step"><span>Nouvelles cartes par jour</span><button data-np="-5" aria-label="Moins">−</button><b>${S.srs.np}</b><button data-np="5" aria-label="Plus">+</button></div>`;
  h += `<p class="prog">Votre progression est enregistrée sur cet appareil. Une carte est « acquise » quand elle ne revient pas avant 3 semaines.</p>@@SV@@</div><div class="tdy-b">`;
  h +=
    `<p class="th">Chapitres à réviser</p><div class="chrs">` +
    CHSf()
      .map(ch => {
        const cs = chCards(ch),
          seen = cs.filter(c => S.srs.st[c.id]).length,
          ms = cs.filter(c => (S.srs.st[c.id] || {}).i >= 21).length,
          on = chs.includes(ch);
        return `<button class="chr" data-act="${ch}" role="checkbox" aria-checked="${on}" aria-pressed="${on}"><span class="sw" aria-hidden="true"></span><span class="nm">${esc(chName(ch))}</span><span class="pb"><b style="width:${(100 * ms) / cs.length}%"></b><i style="width:${(100 * (seen - ms)) / cs.length}%"></i></span><small>${seen} sur ${cs.length} vues, ${ms} acquise${ms > 1 ? 's' : ''}</small></button>`;
      })
      .join('') +
    `</div></div></div>`;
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
  if (b.dataset.nv) {
    pickNiv(b);
    return;
  }
  if (b.hasAttribute('data-start')) {
    const C = counts(actCh()),
      nNew = Math.min(C.newLeft, C.nw.length);
    startSes([...shuffle(C.due.slice()), ...C.nw.slice(0, nNew)], 'today');
    return;
  }
  if (b.dataset.act) {
    const a = actCh().slice(),
      i = a.indexOf(b.dataset.act);
    i < 0 ? a.push(b.dataset.act) : a.splice(i, 1);
    if (!S.srs.act || Array.isArray(S.srs.act)) S.srs.act = {};
    S.srs.act[S.srs.niv] = a;
    saveSrs();
    render();
    return;
  }
  if (b.dataset.np) {
    S.srs.np = clamp(S.srs.np + +b.dataset.np, 5, 50);
    saveSrs();
    render();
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
      saveSrs();
      if (o.alb && typeof o.alb === 'object') {
        for (const k in A) delete A[k];
        Object.assign(
          A,
          { own: {}, dust: 0, packs: [], got: {}, pal: {}, liens: {}, nv: {}, tro: {}, wel: 1 },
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
    b = q('#flip') || q('.big[data-g]') || q('[data-g="3"]') || q('[data-end]:not(.tog)');
  } else if ('1234'.includes(k) && k.length === 1)
    b = q(`[data-g="${k}"]`) || q(`[data-qo="${+k - 1}"]`);
  else if (k === 'v') b = q('[data-vf="1"]');
  else if (k === 'f') b = q('[data-vf="0"]');
  if (b && !b.disabled) {
    e.preventDefault();
    b.click();
  }
});
