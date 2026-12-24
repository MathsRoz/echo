/* Fonds des cartes : un motif de maths par série, en traits blancs très légers.
   Chaque motif est dessiné une seule fois, dans une variable CSS --mo-<série> que les cartes réutilisent. */
const L = 250,
  H = 350,
  /* centre de l'illustration */
  X = L / 2,
  Y = 143,
  n1 = v => v.toFixed(1),
  suite = (n, f) => Array.from({ length: n }, (_, i) => f(i)).join('');

const image = (l, h, s, o, ep) =>
  `url("data:image/svg+xml,${encodeURIComponent(
    `<svg xmlns='http://www.w3.org/2000/svg' width='${l}' height='${h}' viewBox='0 0 ${l} ${h}'><g fill='none' stroke='#fff' stroke-opacity='${o}' stroke-width='${ep}' stroke-linecap='round' stroke-linejoin='round'>${s}</g></svg>`,
  )}")`;
/* motif dessiné sur toute la carte, ou petit motif répété */
const entier = (s, o = 0.14, ep = 1.4) => `${image(L, H, s, o, ep)} center / 100% 100% no-repeat`,
  pave = (l, h, s, o = 0.15, ep = 1.4) =>
    `${image(l, h, s, o, ep)} center / ${n1((l / L) * 100)}% auto`;
const point = (x, y, r) =>
  `<circle cx='${n1(x)}' cy='${n1(y)}' r='${n1(r)}' fill='#fff' fill-opacity='.14' stroke='none'/>`;

const onde = i => {
    const y0 = 8 + i * 21,
      v = (y0 - Y) / 85;
    let d = '';
    for (let x = 0; x <= L; x += 4) {
      const u = (x - X) / 46,
        y = y0 - 24 * Math.exp(-v * v - (u * u) / 1.6) * Math.cos((x - X) / 9.5);
      d += `${d ? 'L' : 'M'}${x} ${n1(y)}`;
    }
    return `<path d='${d}'/>`;
  },
  carre = i => {
    const c = 18 * 1.24 ** i;
    return `<rect x='${n1(X - c / 2)}' y='${n1(Y - c / 2)}' width='${n1(c)}' height='${n1(c)}' transform='rotate(${i * 11} ${X} ${Y})'/>`;
  },
  /* graduation d'un rapporteur */
  gradue = i => {
    const a = (i * Math.PI) / 36,
      l = i % 6 ? (i % 3 ? 12 : 20) : 34,
      p = r => `${n1(X + r * Math.cos(a))} ${n1(Y + r * Math.sin(a))}`;
    return [70, 150].map(r => `<path d='M${p(r)}L${p(r + l)}'/>`).join('');
  },
  /* graines de tournesol, à l'angle d'or */
  graine = i => {
    const a = (i + 1) * 2.39996,
      r = 11.5 * Math.sqrt(i + 1);
    return point(X + r * Math.cos(a), Y + r * Math.sin(a), 1 + r / 90);
  };

const MOTIFS = {
  math: entier(suite(18, i => `<circle cx='${X}' cy='${Y}' r='${(i + 1) * 15}'/>`)),
  thm: pave(25, 25, "<path d='M0 0H25M0 0V25'/>"),
  nb: pave(25, 25, point(12.5, 12.5, 3)),
  crb: entier(suite(17, onde)),
  sol: pave(30, 52, "<path d='M0 0L15 26L30 0M15 26L0 52M15 26L30 52M0 26H30M0 0H30'/>", 0.13, 1.2),
  par: entier(suite(13, carre)),
  eni: pave(32, 32, "<path d='M16 0A16 16 0 0 1 0 16M32 16A16 16 0 0 0 16 32'/>", 0.15, 1.8),
  ins: entier(suite(72, gradue), 0.15),
  sym: pave(36, 36, "<path d='M9 4v10M4 9h10M22 27h10'/>", 0.15, 1.8),
  err: pave(20, 20, "<path d='M0 20L20 0'/>", 0.15, 1.6),
  met: pave(28, 28, "<path d='M0 28V14H14V0H28'/>", 0.15, 1.6),
  nat: entier(suite(300, graine)),
  lien: pave(50, 50, "<circle cx='16' cy='25' r='14'/><circle cx='34' cy='25' r='14'/>", 0.13, 1.5),
};
const st = document.createElement('style');
st.textContent = `:root{${Object.entries(MOTIFS)
  .map(([k, m]) => `--mo-${k}:${m}`)
  .join(';')}}`;
document.head.append(st);

export const motif = k => `--mo:var(--mo-${k})`;
