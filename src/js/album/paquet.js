/* Album : dessin des paquets et du dos des cartes, effets de l'ouverture.
   Chaque sorte de paquet porte une gravure mathématique (papier millimétré, spirale, rectangles d'or…). */
import { calme } from '../util.js';
import { NCART } from './collection.js';

const f = x => +x.toFixed(1);

/* ---------- gravures des paquets, dans un cadre 100 × 140 ---------- */
function millimetre() {
  let fin = '',
    gros = '';
  for (let v = 0; v <= 140; v += 5) {
    const d = v % 25 ? 'fin' : 'gros',
      h = `M0 ${v}H100`,
      w = v <= 100 ? `M${v} 0V140` : '';
    d === 'fin' ? (fin += h + w) : (gros += h + w);
  }
  return `<path d="${fin}" stroke-opacity=".45" stroke-width=".35"/><path d="${gros}" stroke-width=".7"/>`;
}
function spirale() {
  let d = '';
  for (let t = 0; t <= 7.2 * Math.PI; t += 0.12) {
    const r = 1.85 * t;
    d += `${d ? 'L' : 'M'}${f(50 + r * Math.cos(t))} ${f(80 + r * Math.sin(t))}`;
  }
  return `<path d="${d}" stroke-width=".9"/><path d="M50 30V130M8 80H92" stroke-opacity=".5" stroke-width=".4"/>`;
}
function orDore() {
  /* rectangles d'or emboîtés et leur spirale, découpés carré par carré */
  let x = 0,
    y = 0,
    w = 55,
    h = 34,
    k = 90 / 55,
    ox = 5,
    oy = 52,
    q = '',
    a = '';
  const P = (u, v) => `${f(ox + u * k)} ${f(oy + v * k)}`;
  q += `M${P(0, 0)}H${f(ox + w * k)}V${f(oy + h * k)}H${f(ox)}Z`;
  for (let i = 0; i < 9; i++) {
    const s = Math.min(w, h),
      R = f(s * k);
    switch (i % 4) {
      case 0:
        q += `M${P(x + s, y)}V${f(oy + (y + h) * k)}`;
        a += `${a ? 'L' : 'M'}${P(x, y + s)}A${R} ${R} 0 0 1 ${P(x + s, y)}`;
        x += s;
        w -= s;
        break;
      case 1:
        q += `M${P(x, y + s)}H${f(ox + (x + w) * k)}`;
        a += `A${R} ${R} 0 0 1 ${P(x + s, y + s)}`;
        y += s;
        h -= s;
        break;
      case 2:
        q += `M${P(x + w - s, y)}V${f(oy + (y + h) * k)}`;
        a += `A${R} ${R} 0 0 1 ${P(x + w - s, y + s)}`;
        w -= s;
        break;
      default:
        q += `M${P(x, y + h - s)}H${f(ox + (x + w) * k)}`;
        a += `A${R} ${R} 0 0 1 ${P(x, y + h - s)}`;
        h -= s;
    }
  }
  return `<path d="${q}" stroke-opacity=".55" stroke-width=".45"/><path d="${a}" stroke-width="1"/>`;
}
function rosace() {
  let c = `<circle cx="50" cy="74" r="40" stroke-width=".7"/><circle cx="50" cy="74" r="20" stroke-width=".7"/>`;
  for (let i = 0; i < 6; i++) {
    const t = (i * Math.PI) / 3;
    c += `<circle cx="${f(50 + 20 * Math.cos(t))}" cy="${f(74 + 20 * Math.sin(t))}" r="20" stroke-width=".7"/>`;
  }
  return c;
}
function constellation() {
  /* points fixes (pas de hasard : le paquet est le même à chaque affichage) */
  const P = [
    [14, 22],
    [33, 12],
    [58, 26],
    [83, 16],
    [72, 46],
    [90, 64],
    [52, 58],
    [24, 50],
    [10, 82],
    [36, 92],
    [62, 86],
    [86, 104],
    [70, 124],
    [42, 120],
    [16, 128],
  ];
  const L = [
    [0, 1],
    [1, 2],
    [2, 3],
    [2, 4],
    [4, 5],
    [4, 6],
    [6, 7],
    [7, 0],
    [7, 8],
    [8, 9],
    [9, 10],
    [6, 10],
    [10, 11],
    [11, 12],
    [12, 13],
    [13, 9],
    [13, 14],
  ];
  return (
    `<path d="${L.map(([a, b]) => `M${P[a]}L${P[b]}`).join('')}" stroke-opacity=".6" stroke-width=".45"/>` +
    P.map(
      (p, i) => `<circle cx="${p[0]}" cy="${p[1]}" r="${i % 3 ? 1.1 : 1.9}" fill="currentColor"/>`,
    ).join('')
  );
}
const svg = c =>
  `<svg class="pkmo" viewBox="0 0 100 140" preserveAspectRatio="xMidYMid slice" fill="none" stroke="currentColor">${c}</svg>`;
const MOTIF = {
  j: svg(millimetre()),
  s: svg(spirale()),
  o: svg(orDore()),
  b: svg(rosace()),
  p: svg(constellation()),
};
const SOUS = { o: 'Doré', s: 'Bonus', b: 'Bienvenue' };

/* paquet : une enveloppe sertie en haut et en bas, une ligne prédécoupée sous le sertissage */
export const packH = (p, cls = '') =>
  `<span class="pak k${p.k} ${cls}" aria-hidden="true"><span class="pkp"><span class="pkb">${MOTIF[p.k] || MOTIF.j}<span class="pkgl"></span><span class="pkw">Écho</span><span class="pks2">${SOUS[p.k] || NCART + ' cartes'}</span></span></span></span>`;

/* ---------- dos des cartes : une rosace au compas (cercles sur un réseau triangulaire),
   un grand cercle et, au centre, la fleur à six pétales tracée au compas ---------- */
const DOS = (() => {
  const r = 11,
    R = r * 1.6;
  let fond = '',
    fleur = '';
  for (let i = -6; i <= 6; i++)
    for (let j = -8; j <= 8; j++) {
      const x = (i + (j % 2 ? 0.5 : 0)) * r,
        y = j * r * 0.866;
      if (Math.abs(x) <= 60 && Math.abs(y) <= 80)
        fond += `<circle cx="${f(x)}" cy="${f(y)}" r="${r}"/>`;
    }
  for (let k = 0; k < 6; k++) {
    const a = (k * Math.PI) / 3;
    fleur += `M0 0A${f(R)} ${f(R)} 0 0 1 ${f(R * Math.cos(a))} ${f(R * Math.sin(a))}A${f(R)} ${f(R)} 0 0 1 0 0`;
  }
  return `<svg class="dosg" viewBox="-50 -70 100 140" fill="none" stroke="currentColor" aria-hidden="true"><g stroke-width=".35" stroke-opacity=".25">${fond}</g><circle r="${3 * r}" fill="#0b1122" fill-opacity=".55" stroke-width=".9"/><rect x="-44" y="-64" width="88" height="128" rx="7" stroke-width=".8" stroke-opacity=".5"/><rect x="-40.5" y="-60.5" width="81" height="121" rx="4.5" stroke-width=".4" stroke-opacity=".35"/><path d="${fleur}" fill="currentColor" fill-opacity=".22" stroke-width="1.1"/><circle r="${f(R)}" stroke-width="1"/></svg>`;
})();
export const dosH = () => `<div class="fa dos">${DOS}</div>`;

/* ---------- ouverture ---------- */
const attendre = a => new Promise(r => (a ? (a.onfinish = r) : r()));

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
    haut = bas.cloneNode(true);
  bas.classList.add('bas');
  haut.classList.add('haut');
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
