/* Album : dessin des paquets et du dos des cartes, effets de l'ouverture.
   Chaque sorte de paquet est une affiche : un seul grand motif de maths (onde, spirale, rectangle d'or…). */
import { calme } from '../util.js';
import { NCART } from './collection.js';

const f = x => +x.toFixed(1);

/* ---------- motifs des paquets : un seul grand dessin, centré en (0, 0), d'environ 60 de rayon ---------- */
const { PI, cos, sin, exp, min } = Math;
/* une onde et ses échos, d'un bord à l'autre du paquet */
function onde() {
  let s = '';
  for (let i = -4; i <= 4; i++) {
    let d = '';
    for (let x = -90; x <= 90; x += 2) {
      const y = i * 12 - 13 * exp((-i * i) / 7) * cos(x / 9) * exp((-x * x) / 1100);
      d += `${d ? 'L' : 'M'}${x} ${f(y)}`;
    }
    s += `<path d="${d}" stroke-width="3.2" stroke-opacity="${f(1 - Math.abs(i) * 0.15)}"/>`;
  }
  return s;
}
function spirale() {
  let d = '';
  for (let t = 0; t <= 6.5 * PI; t += 0.1)
    d += `${d ? 'L' : 'M'}${f(2.85 * t * cos(t))} ${f(2.85 * t * sin(t))}`;
  return `<path d="${d}" stroke-width="6"/>`;
}
/* rectangle d'or découpé carré par carré, et sa spirale */
function orDore() {
  let x = -60,
    y = -37,
    w = 120,
    h = 74.2,
    q = '',
    a = '';
  for (const [i, o] of [0.18, 0.34, 0.5, 0.66, 0.8, 0.9, 1].entries()) {
    const s = min(w, h);
    let X = x,
      Y = y,
      fin;
    if (i % 4 === 0) {
      a ||= `M${f(x)} ${f(y + s)}`;
      fin = [x + s, y];
      x += s;
      w -= s;
    } else if (i % 4 === 1) {
      fin = [x + s, y + s];
      y += s;
      h -= s;
    } else if (i % 4 === 2) {
      X = x + w - s;
      fin = [X, y + s];
      w -= s;
    } else {
      Y = y + h - s;
      fin = [x, Y];
      h -= s;
    }
    q += `<rect x="${f(X)}" y="${f(Y)}" width="${f(s)}" height="${f(s)}" fill="currentColor" fill-opacity="${o}" stroke-width="1"/>`;
    a += `A${f(s)} ${f(s)} 0 0 1 ${f(fin[0])} ${f(fin[1])}`;
  }
  return `<g transform="rotate(-90) scale(1.08)">${q}<path d="${a}" stroke-width="3.6"/></g>`;
}
/* la fleur à six pétales tracée au compas */
function rosace() {
  const R = 56;
  let s = '';
  for (let k = 0; k < 6; k++) {
    const t = (k * PI) / 3 + PI / 6;
    s += `<path d="M0 0A${R} ${R} 0 0 1 ${f(R * cos(t))} ${f(R * sin(t))}A${R} ${R} 0 0 1 0 0" fill="currentColor" fill-opacity="${k % 2 ? 0.75 : 0.4}" stroke-width="2"/>`;
  }
  return `${s}<circle r="${R}" stroke-width="3"/>`;
}
/* un icosaèdre vu de face : six sommets autour, trois devant */
function icosaedre() {
  const P = (r, n) =>
      Array.from({ length: n }, (_, k) => {
        const t = (k * 2 * PI) / n - PI / 2;
        return `${f(r * cos(t))} ${f(r * sin(t))}`;
      }),
    H = P(58, 6),
    T = P(33, 3);
  return [
    [T[0], T[1], T[2], 0.85],
    [H[0], T[0], H[1], 0.5],
    [H[1], T[0], T[1], 0.65],
    [H[1], T[1], H[2], 0.3],
    [H[2], T[1], H[3], 0.16],
    [H[3], T[1], T[2], 0.3],
    [H[3], T[2], H[4], 0.1],
    [H[4], T[2], H[5], 0.22],
    [H[5], T[2], T[0], 0.5],
    [H[5], T[0], H[0], 0.65],
  ]
    .map(
      ([a, b, c, o]) =>
        `<path d="M${a}L${b}L${c}Z" fill="currentColor" fill-opacity="${o}" stroke-width="1.8"/>`,
    )
    .join('');
}
/* centré dans le paquet (160 × 250), entre la tête et le nom */
const motif = (c, k, x = 80, y = 122) =>
  `<svg class="pkmo" viewBox="0 0 160 250" preserveAspectRatio="xMidYMid slice" fill="none" stroke="currentColor" stroke-linejoin="round" stroke-linecap="round"><g transform="translate(${x} ${y}) scale(${k})">${c}</g></svg>`;
const MOTIF = {
  j: motif(onde(), 1.22),
  s: motif(spirale(), 1.22, 74.5, 116.5),
  o: motif(orDore(), 1.02),
  b: motif(rosace(), 1.2),
  p: motif(icosaedre(), 1.2),
};
/* la tête, plus sombre, et le bord du trou (le trou lui-même est un masque dans le style de .pkb) */
const TETE =
  '<svg class="pkte" viewBox="0 0 160 250" fill="none"><path d="M0 0H160V40H0Z" fill="#000" fill-opacity=".2"/><path d="M60 17H70A10 10 0 0 1 90 17H100A5 5 0 0 1 100 27H60A5 5 0 0 1 60 17Z" stroke="#fff" stroke-opacity=".6" stroke-width="3.5"/></svg>';
const SOUS = { o: 'Doré', s: 'Bonus', b: 'Bienvenue' };

/* paquet : un sachet de boutique, avec sa tête percée au-dessus de la ligne prédécoupée, le nom en bas
   (les petits paquets n'ont que le motif, le texte y serait illisible) */
export const packH = (p, cls = '') =>
  `<span class="pak k${p.k} ${cls}" aria-hidden="true"><span class="pkp"><span class="pkb">${MOTIF[p.k] || MOTIF.j}${TETE}<span class="pkgl"></span><span class="pkw">Écho</span><span class="pks2">${SOUS[p.k] || NCART + ' cartes'}</span></span></span></span>`;

/* ---------- dos des cartes : l'onde et ses échos dans un double filet, pareille dans les deux sens.
   Le filet épais du bord est dans le style (.dos::after), pour suivre l'arrondi de la carte ---------- */
const DOS = (() => {
  let s = '';
  for (let i = -7; i <= 7; i++) {
    let d = '';
    for (let x = -52; x <= 52; x += 1.5) {
      const y = i * 9.4 - 11 * exp((-i * i) / 9) * sin(x / 6) * exp((-x * x) / 620);
      d += `${d ? 'L' : 'M'}${f(x)} ${f(y)}`;
    }
    s += `<path d="${d}" stroke-opacity="${f(0.95 - Math.abs(i) * 0.105)}"/>`;
  }
  return `<svg class="dosg" viewBox="-50 -70 100 140" preserveAspectRatio="xMidYMid slice" fill="none" stroke="currentColor" stroke-linejoin="round" aria-hidden="true"><rect class="dosi" x="-43.5" y="-63.5" width="87" height="127" rx="3.5" stroke="none"/><svg x="-43.5" y="-63.5" width="87" height="127" viewBox="-43.5 -63.5 87 127" stroke-width="2.2">${s}</svg><rect x="-43.5" y="-63.5" width="87" height="127" rx="3.5" stroke-width=".9" stroke-opacity=".85"/></svg>`;
})();
export const dosH = () => `<div class="fa dos">${DOS}</div>`;

/* ---------- ouverture ---------- */
const attendre = a => new Promise(r => (a ? (a.onfinish = r) : r()));

/* bord déchiré, différent à chaque fois : une ligne qui flâne autour de 16 % de la hauteur,
   avec de petites fibres irrégulières (points de gauche à droite, en % du paquet) */
function dechirure() {
  const n = 28,
    pts = [];
  let y = 16,
    v = 0;
  for (let i = 0; i <= n; i++) {
    v = v * 0.6 + (Math.random() - 0.5) * 1.4;
    y = Math.max(13.5, Math.min(18.5, y + v));
    const fibre = i % 2 ? (Math.random() - 0.5) * 0.9 : 0;
    pts.push(`${f((i * 100) / n)}% ${f(y + fibre)}%`);
  }
  return pts;
}

/* le paquet se charge, la bande du haut se déchire et la lumière sort.
   o.dir : sens du geste (1 vers la droite, -1 vers la gauche) ; o.vite : déjà déchiré au doigt,
   pas de charge ; o.hc : couleur de la lumière (celle de la meilleure carte si elle est épique ou légendaire) */
export async function dechirer(pak, o = {}) {
  if (!pak || calme() || !pak.animate) return;
  const dir = o.dir || 1;
  pak.style.animation = 'none';
  pak.querySelector('.pkcut')?.remove();
  if (o.hc) pak.style.setProperty('--hc', o.hc);
  const bas = pak.querySelector('.pkp'),
    haut = bas.cloneNode(true),
    bord = dechirure();
  bas.classList.add('bas');
  haut.classList.add('haut');
  haut.style.clipPath = `polygon(0 0,100% 0,${[...bord].reverse().join(',')})`;
  bas.style.clipPath = `polygon(${bord.join(',')},100% 100%,0 100%)`;
  pak.append(haut);
  pak.insertAdjacentHTML('afterbegin', '<span class="pkhalo"></span><span class="pkray"></span>');
  const halo = pak.querySelector('.pkhalo'),
    ray = pak.querySelector('.pkray'),
    sec = [0, -1, 1.5, -2, 2.5, -3, 3.5, -4, 4, -4.5, 5, 0];
  halo.animate(
    [
      { opacity: 0, transform: 'scale(.6)' },
      { opacity: 1, transform: 'scale(1.1)' },
    ],
    {
      duration: o.vite ? 250 : 700,
      easing: 'ease-in',
      fill: 'forwards',
    },
  );
  if (!o.vite)
    await attendre(
      pak.animate(
        sec.map((a, i) => ({
          transform: `translate(${a * 0.6}px, ${-i * 0.5}px) rotate(${a * 0.5}deg) scale(${1 + i * 0.006})`,
          filter: `drop-shadow(0 10px 18px rgb(0 0 0/.4)) brightness(${1 + i * 0.03})`,
        })),
        { duration: 720, easing: 'ease-in' },
      ),
    );
  pak.style.transform = 'translateY(-5px) scale(1.06)';
  pak.style.filter = 'drop-shadow(0 10px 18px rgb(0 0 0/.4)) brightness(1.3)';
  haut.animate(
    [
      { transform: 'none', opacity: 1 },
      {
        transform: `translate(${18 * dir}%, -60%) rotate(${16 * dir}deg)`,
        opacity: 1,
        offset: 0.55,
      },
      { transform: `translate(${34 * dir}%, -95%) rotate(${30 * dir}deg)`, opacity: 0 },
    ],
    { duration: 650, easing: 'cubic-bezier(.2,.7,.3,1)', fill: 'forwards' },
  );
  ray.animate(
    [
      { transform: 'scaleY(0)', opacity: 0 },
      { transform: 'scaleY(1)', opacity: 0.7, offset: 0.4 },
      { transform: 'scaleY(1.1)', opacity: 0.4 },
    ],
    { duration: 520, easing: 'ease-out', fill: 'forwards' },
  );
  await new Promise(r => setTimeout(r, 380));
}

/* les cartes sortent du paquet et vont se ranger en 2 × 2 (technique FLIP) */
export function distribuer(el, pak, pr) {
  const W = [...el.querySelectorAll('.slw')];
  if (!pak || !pr || calme() || !el.animate) return;
  pak.classList.add('fantome');
  Object.assign(pak.style, { left: pr.left + 'px', top: pr.top + 'px' });
  el.append(pak);
  pak.animate(
    [
      { transform: 'translateY(-5px) scale(1.06)', opacity: 1 },
      { transform: 'translateY(60px) scale(.9)', opacity: 0 },
    ],
    { duration: 700, delay: 120, easing: 'ease-in', fill: 'forwards' },
  ).onfinish = () => pak.remove();
  const cx = pr.left + pr.width / 2,
    cy = pr.top + pr.height * 0.3;
  W.forEach((w, i) => {
    const r = w.getBoundingClientRect(),
      dx = cx - (r.left + r.width / 2),
      dy = cy - (r.top + r.height / 2),
      rot = (i % 2 ? 1 : -1) * (6 + i * 3);
    w.animate(
      [
        { transform: `translate(${dx}px, ${dy + 30}px) scale(.42) rotate(0deg)`, opacity: 0 },
        {
          transform: `translate(${dx}px, ${dy - 40}px) scale(.55) rotate(${rot}deg)`,
          opacity: 1,
          offset: 0.3,
        },
        { transform: 'none', opacity: 1 },
      ],
      {
        duration: 680,
        delay: 60 + i * 110,
        easing: 'cubic-bezier(.25,.9,.3,1.12)',
        fill: 'backwards',
      },
    );
  });
}

/* ---------- retournement et révélation de la rareté ---------- */
function particules(el, w, n, cols, dist) {
  const pc = el.querySelector('.pkc');
  if (!pc) return;
  const x = w.offsetLeft + w.offsetWidth / 2,
    y = w.offsetTop + w.offsetHeight / 2;
  for (let i = 0; i < n; i++) {
    const s = document.createElement('span'),
      a = (i / n) * 2 * Math.PI + Math.random() * 0.5,
      d = dist * (0.65 + Math.random() * 0.55),
      z = 6 + Math.random() * 8;
    s.className = 'fxp';
    Object.assign(s.style, {
      left: x + 'px',
      top: y + 'px',
      width: z + 'px',
      height: z + 'px',
      background: cols[i % cols.length],
    });
    pc.append(s);
    s.animate(
      [
        { transform: 'translate(-50%, -50%) scale(0) rotate(0deg)', opacity: 1 },
        {
          transform: `translate(calc(-50% + ${Math.cos(a) * d * 0.8}px), calc(-50% + ${Math.sin(a) * d * 0.8}px)) scale(1) rotate(90deg)`,
          opacity: 1,
          offset: 0.55,
        },
        {
          transform: `translate(calc(-50% + ${Math.cos(a) * d}px), calc(-50% + ${Math.sin(a) * d + 18}px)) scale(.3) rotate(180deg)`,
          opacity: 0,
        },
      ],
      { duration: 900 + Math.random() * 500, easing: 'cubic-bezier(.15,.7,.3,1)' },
    ).onfinish = () => s.remove();
  }
}
function eclat(el, w, r, rc) {
  if (r < 1) return;
  w.insertAdjacentHTML('beforeend', '<span class="fxr"></span>');
  const ring = w.lastElementChild;
  ring.animate(
    [
      { transform: 'scale(1)', opacity: 0.95 },
      { transform: `scale(${r === 1 ? 1.18 : 1.3})`, opacity: 0 },
    ],
    { duration: r === 1 ? 650 : 800, easing: 'cubic-bezier(.2,.7,.3,1)' },
  ).onfinish = () => ring.remove();
  if (r >= 2)
    particules(
      el,
      w,
      r === 3 ? 22 : 12,
      r === 3 ? [rc, '#fff3c4', '#ffd76a'] : [rc, '#fff'],
      w.offsetWidth * (r === 3 ? 1.15 : 0.85),
    );
  if (r === 3) {
    w.classList.add('leg');
    w.insertAdjacentHTML('afterbegin', '<span class="fxs"></span>');
    w.firstElementChild.animate([{ opacity: 0 }, { opacity: 1 }], {
      duration: 600,
      fill: 'backwards',
    });
    el.insertAdjacentHTML('beforeend', '<span class="fxf"></span>');
    const fl = el.lastElementChild;
    fl.animate([{ opacity: 0.75 }, { opacity: 0 }], {
      duration: 700,
      easing: 'ease-out',
    }).onfinish = () => fl.remove();
  }
}
/* une légendaire se fait attendre : la carte tremble et chauffe avant de se retourner */
export function retourner(el, b, r, rc, apres) {
  const w = b.closest('.slw');
  b.dataset.go = '1';
  const flip = () => {
    w.classList.remove('att');
    w.classList.add('vu');
    b.classList.add('on');
    apres();
    if (calme() || !b.animate) return;
    b.animate(
      [
        { transform: 'rotateY(0deg)' },
        { transform: 'translateY(-18px) scale(1.08) rotateY(100deg)', offset: 0.45 },
        { transform: 'translateY(-4px) scale(1.03) rotateY(194deg)', offset: 0.78 },
        { transform: 'rotateY(180deg)' },
      ],
      { duration: 640, easing: 'cubic-bezier(.3,.6,.3,1)' },
    );
    setTimeout(() => eclat(el, w, r, rc), 280);
  };
  if (r < 3 || calme() || !b.animate) return flip();
  w.classList.add('att');
  w.animate(
    [0, -2, 2, -3, 3, -4, 4, -5, 5, -3, 0].map((a, i) => ({
      transform: `translateY(${-i}px) rotate(${a * 0.6}deg) scale(${1 + i * 0.006})`,
    })),
    { duration: 620, easing: 'ease-in' },
  ).onfinish = flip;
}

/* ---------- le paquet en main ---------- */
/* il s'incline sous le doigt ou la souris, le reflet suit ;
   glisser le long du bord du haut le déchire (un simple toucher l'ouvre aussi) */
export function manier(bt, ouvrir) {
  const pak = bt.querySelector('.pak');
  if (!pak || calme()) return;
  pak.insertAdjacentHTML('beforeend', '<span class="pkcut"></span>');
  let x0 = null,
    glisse = false,
    fait = false;
  const incliner = e => {
    const r = bt.getBoundingClientRect(),
      u = (e.clientX - r.left) / r.width,
      v = (e.clientY - r.top) / r.height;
    bt.style.setProperty('--ry', `${(u - 0.5) * 18}deg`);
    bt.style.setProperty('--rx', `${(0.5 - v) * 14}deg`);
    bt.style.setProperty('--mx', `${u * 100}%`);
    bt.style.setProperty('--my', `${v * 100}%`);
    bt.classList.add('tenu');
  };
  const lacher = () => {
    bt.classList.remove('tenu');
    bt.style.removeProperty('--rx');
    bt.style.removeProperty('--ry');
    if (!fait) bt.style.setProperty('--tp', 0);
    x0 = null;
  };
  bt.addEventListener('pointerdown', e => {
    x0 = e.clientX;
    glisse = false;
    bt.setPointerCapture(e.pointerId);
  });
  bt.addEventListener('pointermove', e => {
    if (fait) return;
    incliner(e);
    if (x0 === null) return;
    const w = pak.offsetWidth,
      dx = e.clientX - x0;
    if (Math.abs(dx) > 8) glisse = true;
    if (!glisse) return;
    bt.style.setProperty('--to', dx > 0 ? 'left' : 'right');
    bt.style.setProperty('--tp', Math.min(1, Math.abs(dx) / (w * 0.6)));
    if (Math.abs(dx) > w * 0.6) {
      fait = true;
      ouvrir(dx > 0 ? 1 : -1);
    }
  });
  bt.addEventListener('pointerup', lacher);
  bt.addEventListener('pointercancel', lacher);
  bt.addEventListener('pointerleave', e => e.pointerType === 'mouse' && x0 === null && lacher());
  /* un geste commencé puis abandonné n'ouvre pas le paquet */
  bt.addEventListener('click', e => {
    if (glisse && !fait) e.stopPropagation();
    else fait = true;
    glisse = false;
  });
}
