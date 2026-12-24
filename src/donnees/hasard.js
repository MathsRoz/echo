/* Cartes à nombres tirés au hasard. Une telle carte porte une fonction `al` qui rend des valeurs ;
   dans sa question et sa réponse, <nom> est remplacé par la valeur de ce nom.
   L'app fait un nouveau tirage à chaque passage de la carte. */
export const remplir = (t, v) => t.replace(/<(\w+)>/g, (m, k) => (k in v ? v[k] : m));

/* entier entre a et b ; nz : jamais nul */
export const ent = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
export const nz = (a, b) => ent(a, b) || nz(a, b);

/* somme bien écrite : [[2, 'x'], [-1, 'y'], [3, '']] donne 2x-y+3 */
export const somme = L =>
  L.filter(([c]) => c)
    .map(([c, x], i) => {
      const n = Math.abs(c);
      return (c < 0 ? '-' : i ? '+' : '') + (n === 1 && x ? '' : n) + x;
    })
    .join('') || '0';
export const scal = (u, v) => u[0] * v[0] + u[1] * v[1] + u[2] * v[2];
export const plan = (n, d) => somme([[n[0], 'x'], [n[1], 'y'], [n[2], 'z'], [d, '']]);
export const point = A => `(${A.join('\\,;')})`;
export const vec = u => `\\vcoord{${u.join('\\\\')}}`;
const ligne = (p, q) => somme([[p, ''], [q, 't']]);
export const droite = (A, u) =>
  `\\begin{cases}x=${ligne(A[0], u[0])}\\\\y=${ligne(A[1], u[1])}\\\\z=${ligne(A[2], u[2])}\\end{cases}`;

/* ---------- tirages des cartes ---------- */
const trois = f => [f(), f(), f()];
export const tirDroite = () => {
  const A = trois(() => ent(-5, 5)),
    u = [nz(-5, 5), nz(-5, 5), ent(-5, 5)];
  return { A: point(A), u: vec(u), D: droite(A, u) };
};
export const tirPlan = () => {
  const n = trois(() => nz(-6, 6));
  return { n: vec(n), P: plan(n, nz(-9, 9)) };
};
/* intersection : t et les coordonnées tombent sur des entiers */
export const tirInter = () => {
  const n = trois(() => nz(-1, 1)),
    u = trois(() => nz(-2, 2)),
    k = scal(n, u);
  if (!k) return tirInter();
  const A = trois(() => ent(-3, 3)),
    t = nz(-2, 2),
    I = A.map((a, i) => a + t * u[i]),
    d = -scal(n, I);
  return {
    D: droite(A, u),
    P: plan(n, d),
    subst:
      n.map((c, i) => (c < 0 ? '-' : i ? '+' : '') + `(${ligne(A[i], u[i])})`).join('') +
      (d ? (d > 0 ? '+' : '') + d : ''),
    red: somme([[k, 't'], [-k * t, '']]),
    t,
    I: point(I),
  };
};
/* le point est dans le plan une fois sur deux */
export const tirAppart = () => {
  const n = trois(() => nz(-3, 3)),
    A = trois(() => ent(-4, 4)),
    r = Math.random() < 0.5 ? 0 : nz(-4, 4),
    d = r - scal(n, A);
  return {
    A: point(A),
    P: plan(n, d),
    calc:
      n
        .map((c, i) => (c < 0 ? '-' : i ? '+' : '') + `${Math.abs(c)}\\times${A[i] < 0 ? `(${A[i]})` : A[i]}`)
        .join('') + (d ? (d > 0 ? '+' : '') + d : ''),
    r,
    concl: r ? 'Le résultat n’est pas nul, donc $A$ **n’appartient pas** au plan.' : 'Le résultat est nul, donc $A$ **appartient** au plan.',
  };
};
