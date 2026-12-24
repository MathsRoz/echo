/* Fonctions dont la courbe illustre des cartes de révision (`sc: { fn: 'ln' }` dans une carte).

   Champs d'une fonction :
   id, name, lv (0 = 2de, 1 = 1re, 2 = Tle), disc (1 pour une suite), params (curseurs),
   formula(P) ou fx(P) (formule affichée), f(P), d(P) (dérivée), view {cx, cy, span, pi},
   vf (vrai/faux) et pts (placer un point) : cartes ajoutées au chapitre par programme.js.
   L'ordre des vf et des pts sert d'identifiant : ne pas les réordonner.
*/
export default (() => {
const fT = v => String(Math.round(v * 100) / 100).replace('.', '{,}');
const cx = (c, v) => c === 1 ? v : c === -1 ? '-' + v : fT(c) + v;
const lin = (a, b, v = 'x') => { const s = a === 0 ? '' : cx(a, v); if (b === 0) return s || '0'; return s ? s + (b > 0 ? '+' : '') + fT(b) : fT(b); };

const FN = [

{ id: 'inverse', name: 'Inverse', lv: 0, params: [],
  formula: () => '\\dfrac{1}{x}',
  f: () => x => x === 0 ? NaN : 1 / x, d: () => x => -1 / (x * x),
  view: { cx: 0, cy: 0, span: 8 }
},

{ id: 'geom', name: 'Suite géométrique', lv: 1, disc: 1,
  params: [{ k: 'u0', sym: 'u₀', lab: 'Premier terme u₀', min: 0.5, max: 3, step: 0.5, def: 1 },
           { k: 'q', sym: 'q', lab: 'Raison q', min: -1.5, max: 2.5, step: 0.25, def: 1.5 }],
  formula: P => (P.u0 === 1 ? '' : fT(P.u0) + '\\times ') + (P.q < 0 ? '(' + fT(P.q) + ')' : fT(P.q)) + '^n',
  fx: P => 'u_n=' + (P.u0 === 1 ? '' : fT(P.u0) + '\\times ') + (P.q < 0 ? '(' + fT(P.q) + ')' : fT(P.q)) + '^n',
  f: P => n => P.u0 * P.q ** n,
  view: { cx: 4, cy: 3, span: 10 }
},

{ id: 'recur', name: 'Suite uₙ₊₁ = f(uₙ)', lv: 1, disc: 1,
  params: [{ k: 'a', sym: 'a', lab: 'Coefficient a de f(x) = ax + b', min: -1.5, max: 1.5, step: 0.25, def: 0.5 },
           { k: 'b', sym: 'b', lab: 'Coefficient b de f(x) = ax + b', min: -2, max: 4, step: 0.5, def: 2 },
           { k: 'u0', sym: 'u₀', lab: 'Premier terme u₀', min: -2, max: 6, step: 0.5, def: 0 }],
  formula: P => lin(P.a, P.b, 'u_n'), fx: P => 'u_0=' + fT(P.u0) + ',\\ u_{n+1}=' + lin(P.a, P.b, 'u_n'),
  f: P => { const m = [P.u0]; return n => { n = Math.round(n); if (n < 0) return NaN; while (m.length <= n && m.length < 3000) m.push(P.a * m[m.length - 1] + P.b); return m[n] ?? NaN; }; },
  g: P => x => P.a * x + P.b,
  view: { cx: 4, cy: 2, span: 11 }
},

{ id: 'ln', name: 'Logarithme', lv: 2,
  params: [{ k: 'a', sym: 'a', lab: 'Point de tangence a', min: 0.25, max: 5, step: 0.25, def: 1 }],
  formula: () => '\\ln x',
  f: () => x => x > 0 ? Math.log(x) : NaN, d: () => x => 1 / x,
  view: { cx: 2.5, cy: 0.3, span: 8 },
  vf: [
  { lv: 2, s: '\\ln(a+b)=\\ln a+\\ln b', ok: false, why: 'Faux : c’est ln(ab) = ln a + ln b.' },
  { lv: 2, s: '\\ln(-2)=-\\ln2', ok: false, why: 'ln n’est défini que sur ]0 ; +∞[ : ln(−2) n’existe pas.' },
  { lv: 2, s: '\\ln\\dfrac1x=-\\ln x', ok: true, why: 'ln(1/x) = ln 1 − ln x = −ln x.' },
  { lv: 2, s: '\\ln x<0 \\iff x<0', ok: false, why: 'ln x < 0 ⇔ 0 < x < 1.' }
  ],
  pts: [{ lv: 2, q: "Touchez le point où la courbe coupe l'axe des abscisses.", p: () => [1, 0] },
        { lv: 2, q: "Touchez le point de la courbe d'ordonnée 1.", p: () => [Math.E, 1] }]
}
];

return { FN };
})();
