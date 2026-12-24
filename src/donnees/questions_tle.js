/* Allure — questions de révision, Terminale spécialité.
   k = type (def, prop, thm, meth, form), q = la question, a = la réponse
   (une ligne qui commence par "=" est un calcul centré).
   Style : pas de deux-points dans les cartes, on utilise des mots ou une virgule. */
import { tirDroite, tirInter, tirPlan } from './hasard.js';

/* illustrations communes aux cartes de suites et de fonctions */
const nb = v => String(v).replace('.', ',');
const rec = n => { let u = 0; for (let i = 0; i < Math.round(n); i++) u = 0.5 * u + 2; return n < 0 ? NaN : u; };
const suite = (f, fx, view, il, plus) => ({ rep: 1, disc: 1, f: n => n < 0 ? NaN : f(Math.round(n)), fx, view, il, ...plus });
const puissances = (nom, legende) => ({ rep: 1, disc: 1, fP: P => n => n < 0 ? NaN : P.q ** Math.round(n),
  fx: P => nom + '=' + (P.q < 0 ? '(' : '') + nb(P.q).replace(',', '{,}') + (P.q < 0 ? ')' : '') + '^n',
  view: { cx: 4, cy: 1.5, span: 10 }, params: [{ k: 'q', sym: 'q', lab: 'Raison q', min: -1.5, max: 2, step: 0.25, def: 1.5 }],
  il: P => [{ t: 'ro', s: legende(P.q) }] });

export default {

't-c1': [
  { k: 'def', q: 'Que signifient les symboles $\\forall$ et $\\exists$\u00a0?', a: ['$\\forall$ se lit « pour tout », $\\exists$ se lit « il existe ».'] },
  { k: 'def', q: 'Quelle relation de récurrence définit une suite arithmétique de raison $r$\u00a0?', a: ['=u_{n+1}=u_n+r'] },
  { k: 'form', q: 'Quelle est la formule explicite d’une suite arithmétique de premier terme $u_0$\u00a0?', a: ['=u_n=u_0+nr', 'Plus généralement $u_n=u_p+(n-p)r$.'] },
  { k: 'prop', q: 'Comment le signe de la raison $r$ donne-t-il le sens de variation d’une suite arithmétique\u00a0?', a: ['Si $r>0$ elle est croissante, si $r<0$ elle est décroissante.'],
    sc: { rep: 1, disc: 1, fP: P => n => n < 0 ? NaN : 2 + P.r * Math.round(n), fx: P => 'u_n=2' + (P.r ? (P.r > 0 ? '+' : '-') + (Math.abs(P.r) === 1 ? '' : nb(Math.abs(P.r)).replace(',', '{,}')) + 'n' : ''),
      view: { cx: 4, cy: 2, span: 10 }, params: [{ k: 'r', sym: 'r', lab: 'Raison r', min: -1, max: 1, step: 0.25, def: 0.5 }],
      il: P => [{ t: 'ro', s: P.r > 0 ? 'r > 0, la suite est croissante' : P.r < 0 ? 'r < 0, la suite est décroissante' : 'r = 0, la suite est constante' }] } },
  { k: 'form', q: 'Comment calcule-t-on une somme de termes consécutifs d’une suite arithmétique\u00a0?', a: ['=\\text{nombre de termes}\\times\\dfrac{\\text{premier}+\\text{dernier}}{2}'] },
  { k: 'def', q: 'Quelle relation de récurrence définit une suite géométrique de raison $q$\u00a0?', a: ['=u_{n+1}=u_n\\times q'] },
  { k: 'form', q: 'Quelle est la formule explicite d’une suite géométrique de premier terme $u_0$\u00a0?', a: ['=u_n=u_0\\times q^n', 'Plus généralement $u_n=u_p\\times q^{n-p}$.'] },
  { k: 'prop', q: 'Quel est le sens de variation d’une suite géométrique avec $u_0>0$ selon $q$\u00a0?', a: ['Décroissante si $0<q<1$, constante si $q=1$, croissante si $q>1$, pas monotone si $q<0$.', 'Si $u_0<0$, les sens sont inversés.'],
    sc: puissances('u_n', q => q > 1 ? 'q > 1, la suite est croissante' : q === 1 ? 'q = 1, la suite est constante' : q > 0 ? '0 < q < 1, la suite est décroissante' : q === 0 ? 'q = 0, les termes sont nuls à partir du rang 1' : 'q < 0, la suite n’est pas monotone') },
  { k: 'form', q: 'Comment calcule-t-on une somme de termes consécutifs d’une suite géométrique de raison $q\\neq1$\u00a0?', a: ['=\\text{premier terme}\\times\\dfrac{1-q^{\\text{nombre de termes}}}{1-q}'] },
  { k: 'thm', q: 'Quelles sont les trois étapes d’un raisonnement par récurrence\u00a0?', a: ['**Initialisation**, on montre que $\\mathcal{P}_{n_0}$ est vraie.', '**Hérédité**, on suppose $\\mathcal{P}_k$ vraie pour un $k\\geqslant n_0$ et on montre $\\mathcal{P}_{k+1}$.', '**Conclusion**, $\\mathcal{P}_n$ est vraie pour tout $n\\geqslant n_0$.'] },
  { k: 'prop', q: 'Avec quel rang initialise-t-on une récurrence sur $\\N$, et sur $\\N^*$\u00a0?', a: ['Avec $\\mathcal{P}_0$ sur $\\N$, avec $\\mathcal{P}_1$ sur $\\N^*$.'] },
  { k: 'prop', q: 'Vérifier une propriété pour beaucoup de valeurs de $n$ suffit-il à la démontrer\u00a0?', a: ['Non, cela ne prouve rien pour **tous** les entiers.'] },
  { k: 'def', q: 'Quand une suite $(u_n)$ est-elle croissante\u00a0?', a: ['Quand $u_{n+1}\\geqslant u_n$ pour tout $n$.'] },
  { k: 'def', q: 'Quand une suite est-elle dite monotone\u00a0?', a: ['Quand elle est croissante ou décroissante.'] },
  { k: 'def', q: 'Quand une suite $(u_n)$ est-elle majorée\u00a0?', a: ['Quand il existe un réel $M$ tel que $u_n\\leqslant M$ pour tout $n$. $M$ est un majorant.'],
    sc: suite(n => 2 + Math.sin(n) - 0.2 * n, 'u_n=2+\\sin(n)-0{,}2n', { cx: 6, cy: 1.2, span: 13 }, [{ t: 'as', y: 3, l: 'M' }, { t: 'ro', s: 'Aucun terme ne dépasse M = 3' }]) },
  { k: 'def', q: 'Quand une suite $(u_n)$ est-elle minorée\u00a0?', a: ['Quand il existe un réel $m$ tel que $m\\leqslant u_n$ pour tout $n$. $m$ est un minorant.'],
    sc: suite(n => 1 + Math.sin(n) + 0.2 * n, 'u_n=1+\\sin(n)+0{,}2n', { cx: 6, cy: 2, span: 13 }, [{ t: 'as', y: 0.5, l: 'm' }, { t: 'ro', s: 'Aucun terme n’est en dessous de m = 0,5' }]) },
  { k: 'def', q: 'Qu’est-ce qu’une suite bornée\u00a0?', a: ['Une suite à la fois majorée et minorée.'],
    sc: suite(n => 2 + 1.5 * Math.sin(n), 'u_n=2+1{,}5\\sin(n)', { cx: 6, cy: 2, span: 13 }, [{ t: 'as', y: 4, l: 'M' }, { t: 'as', y: 0.4, l: 'm' }, { t: 'ro', s: 'Tous les termes sont entre m et M' }]) }
],

't-c2': [
  { k: 'def', q: 'Que signifie $\\lim\\limits_{n\\to+\\infty}u_n=+\\infty$\u00a0?', a: ['Pour tout réel $A$, l’intervalle $]A\\,;+\\infty[$ contient tous les $u_n$ à partir d’un certain rang.'],
    sc: suite(n => 0.6 * 1.35 ** n, 'u_n=0{,}6\\times1{,}35^n', { cx: 5, cy: 3.6, span: 12 }, P => [{ t: 'above', y: P.A }], { params: [{ k: 'A', sym: 'A', lab: 'Seuil A', min: 1, max: 9, step: 0.5, def: 4 }] }) },
  { k: 'def', q: 'Que signifie $\\lim\\limits_{n\\to+\\infty}u_n=\\ell$\u00a0?', a: ['Tout intervalle ouvert contenant $\\ell$ contient tous les termes de la suite à partir d’un certain rang.'],
    sc: suite(rec, 'u_0=0,\\ u_{n+1}=0{,}5\\,u_n+2', { cx: 5, cy: 2.5, span: 12 }, P => [{ t: 'band', y: 4, e: P.e }], { params: [{ k: 'e', sym: 'ε', lab: 'Demi-largeur de l’intervalle', min: 0.05, max: 1.5, step: 0.05, def: 0.5 }] }) },
  { k: 'def', q: 'Quelle différence entre une suite convergente et une suite divergente\u00a0?', a: ['Une suite convergente a pour limite un réel $\\ell$. Une suite divergente ne converge pas.'] },
  { k: 'prop', q: 'Quelles sont les deux façons pour une suite d’être divergente\u00a0?', a: ['Avoir une limite infinie, ou ne pas avoir de limite du tout.'] },
  { k: 'prop', q: 'Une suite convergente peut-elle avoir deux limites\u00a0?', a: ['Non, la limite d’une suite convergente est **unique**.'] },
  { k: 'form', q: 'Quelle est la limite de $n^k$ en $+\\infty$ ($k\\in\\N^*$)\u00a0?', a: ['=\\lim_{n\\to+\\infty}n^k=+\\infty'] },
  { k: 'form', q: 'Quelle est la limite de $\\sqrt{n}$ en $+\\infty$\u00a0?', a: ['=\\lim_{n\\to+\\infty}\\sqrt{n}=+\\infty'] },
  { k: 'form', q: 'Quelle est la limite de $\\dfrac{1}{n^k}$ en $+\\infty$ ($k\\in\\N^*$)\u00a0?', a: ['=\\lim_{n\\to+\\infty}\\dfrac{1}{n^k}=0'] },
  { k: 'form', q: 'Quelle est la limite de $\\dfrac{1}{\\sqrt n}$ en $+\\infty$\u00a0?', a: ['=\\lim_{n\\to+\\infty}\\dfrac{1}{\\sqrt n}=0'] },
  { k: 'prop', q: 'Quelle est la limite de $q^n$ selon la valeur de $q$\u00a0?', a: ['Si $q\\leqslant-1$, pas de limite.', 'Si $-1<q<1$, la limite est $0$.', 'Si $q=1$, la limite est $1$.', 'Si $q>1$, la limite est $+\\infty$.'],
    sc: puissances('q^n', q => q > 1 ? 'q > 1, la limite est +∞' : q === 1 ? 'q = 1, la limite est 1' : q > -1 ? '−1 < q < 1, la limite est 0' : 'q ⩽ −1, pas de limite') },
  { k: 'prop', q: 'Quelle forme indéterminée peut apparaître dans une somme\u00a0?', a: ['=+\\infty+(-\\infty)'] },
  { k: 'prop', q: 'Quelle forme indéterminée peut apparaître dans un produit\u00a0?', a: ['=0\\times\\infty'] },
  { k: 'prop', q: 'Quelles formes indéterminées peuvent apparaître dans un quotient\u00a0?', a: ['=\\dfrac{\\infty}{\\infty}\\qquad\\dfrac{0}{0}'] },
  { k: 'prop', q: 'Si $\\lim\\limits_{n\\to+\\infty}u_n=\\ell\\neq0$ et $\\lim\\limits_{n\\to+\\infty}v_n=0$, que vaut la limite de $\\dfrac{u_n}{v_n}$\u00a0?', a: ['$\\infty$, avec le signe donné par la règle des signes.'] },
  { k: 'meth', q: 'Quelle méthode utilise-t-on souvent pour lever une indétermination\u00a0?', a: ['On factorise par le **terme dominant**.'] },
  { k: 'thm', q: 'Que dit le théorème de comparaison pour une limite $+\\infty$\u00a0?', a: ['Si $u_n\\geqslant v_n$ à partir d’un certain rang et $\\lim\\limits_{n\\to+\\infty}v_n=+\\infty$, alors $\\lim\\limits_{n\\to+\\infty}u_n=+\\infty$.'],
    sc: suite(n => 0.5 * n + 1.5 + Math.sin(n), 'u_n=0{,}5n+1{,}5+\\sin(n)', { cx: 5, cy: 2.4, span: 12 }, [{ t: 'dseq', f: n => 0.5 * n, l: 'vₙ' }, { t: 'ro', s: 'vₙ tend vers +∞ et pousse uₙ vers le haut' }]) },
  { k: 'thm', q: 'Que dit le théorème de comparaison pour une limite $-\\infty$\u00a0?', a: ['Si $u_n\\leqslant v_n$ à partir d’un certain rang et $\\lim\\limits_{n\\to+\\infty}v_n=-\\infty$, alors $\\lim\\limits_{n\\to+\\infty}u_n=-\\infty$.'],
    sc: suite(n => -0.5 * n - 1.5 - Math.sin(n), 'u_n=-0{,}5n-1{,}5-\\sin(n)', { cx: 5, cy: -3, span: 12 }, [{ t: 'dseq', f: n => -0.5 * n, l: 'vₙ' }, { t: 'ro', s: 'vₙ tend vers −∞ et pousse uₙ vers le bas' }]) },
  { k: 'thm', q: 'Que dit le théorème des gendarmes\u00a0?', a: ['Si $u_n\\leqslant v_n\\leqslant w_n$ à partir d’un certain rang, et si $\\lim\\limits_{n\\to+\\infty}u_n=\\lim\\limits_{n\\to+\\infty}w_n=\\ell$, alors $\\lim\\limits_{n\\to+\\infty}v_n=\\ell$.'],
    sc: suite(n => 2 + 2 * Math.sin(1.7 * n) / (n + 1), 'v_n=2+\\dfrac{2\\sin(1{,}7n)}{n+1}', { cx: 6, cy: 2, span: 13 }, [{ t: 'dseq', f: n => 2 - 3 / (n + 1), l: 'uₙ' }, { t: 'dseq', f: n => 2 + 3 / (n + 1), l: 'wₙ' }, { t: 'as', y: 2 }, { t: 'ro', s: 'uₙ et wₙ tendent vers ℓ = 2, donc vₙ aussi' }]) },
  { k: 'thm', q: 'Que dit le théorème de convergence monotone\u00a0?', a: ['Une suite croissante et majorée converge.', 'Une suite décroissante et minorée converge.'],
    sc: suite(rec, 'u_0=0,\\ u_{n+1}=0{,}5\\,u_n+2', { cx: 5, cy: 2.5, span: 12 }, [{ t: 'as', y: 5, l: 'M' }, { t: 'as', y: 4, l: 'ℓ', bas: 1 }, { t: 'ro', s: 'Croissante et majorée par M, la suite converge' }]) },
  { k: 'prop', q: 'Le théorème de convergence monotone donne-t-il la valeur de la limite\u00a0?', a: ['Non, il assure seulement la convergence.'],
    sc: suite(rec, 'u_0=0,\\ u_{n+1}=0{,}5\\,u_n+2', { cx: 5, cy: 2.5, span: 12 }, [{ t: 'as', y: 5, l: 'M' }, { t: 'as', y: 4, l: 'ℓ', bas: 1 }, { t: 'ro', s: 'Majorée par 5, mais la limite est 4' }]) }
],

't-c3': [
  { k: 'form', q: 'Quelle est la dérivée de $x^n$ ($n\\in\\N^*$)\u00a0?', a: ['=(x^n)\'=nx^{n-1}'] },
  { k: 'form', q: 'Quelle est la dérivée de $\\dfrac1x$\u00a0?', a: ['=\\left(\\dfrac1x\\right)\'=-\\dfrac{1}{x^2}'] },
  { k: 'form', q: 'Quelle est la dérivée de $\\sqrt{x}$\u00a0?', a: ['=(\\sqrt x)\'=\\dfrac{1}{2\\sqrt x}'] },
  { k: 'form', q: 'Quelle est la dérivée de $\\dfrac{1}{x^n}$\u00a0?', a: ['=-\\dfrac{n}{x^{n+1}}'] },
  { k: 'form', q: 'Quelle est la dérivée d’un produit $uv$\u00a0?', a: ['=(uv)\'=u\'v+uv\''] },
  { k: 'form', q: 'Quelle est la dérivée d’un quotient $\\dfrac{u}{v}$\u00a0?', a: ['=\\left(\\dfrac uv\\right)\'=\\dfrac{u\'v-uv\'}{v^2}'] },
  { k: 'form', q: 'Quelle est l’équation de la tangente à $\\mathcal{C}_f$ au point d’abscisse $a$\u00a0?', a: ['=y=f\'(a)(x-a)+f(a)'] },
  { k: 'thm', q: 'Quel lien entre le signe de $f\'$ et les variations de $f$\u00a0?', a: ['Si $f\'\\geqslant0$ sur $I$, $f$ est croissante. Si $f\'\\leqslant0$, $f$ est décroissante.'] },
  { k: 'def', q: 'Comment est définie la composée $u\\circ v$\u00a0?', a: ['=(u\\circ v)(x)=u\\big(v(x)\\big)'] },
  { k: 'form', q: 'Quelle est la dérivée de la composée $u\\circ v$\u00a0?', a: ['=(u\\circ v)\'=v\'\\times(u\'\\circ v)', 'Autrement dit, si $f(x)=u(v(x))$ alors $f\'(x)=v\'(x)\\times u\'\\big(v(x)\\big)$.'] },
  { k: 'form', q: 'Quelle est la dérivée de $\\e^{u}$\u00a0?', a: ['=\\left(\\e^{u}\\right)\'=u\'\\e^{u}'] },
  { k: 'form', q: 'Quelle est la dérivée de $u^n$\u00a0?', a: ['=(u^n)\'=nu\'u^{n-1}'] },
  { k: 'form', q: 'Quelle est la dérivée de $\\sqrt{u}$ (avec $u>0$)\u00a0?', a: ['=\\left(\\sqrt u\\right)\'=\\dfrac{u\'}{2\\sqrt u}'] },
  { k: 'form', q: 'Quelle est la dérivée de $x\\mapsto g(ax+b)$\u00a0?', a: ['=\\big(g(ax+b)\\big)\'=a\\,g\'(ax+b)'] },
  { k: 'form', q: 'Quelle est la dérivée de $\\dfrac{1}{u}$ (avec $u\\neq0$)\u00a0?', a: ['=\\left(\\dfrac1u\\right)\'=-\\dfrac{u\'}{u^2}'] },
  { k: 'form', q: 'Quelle est la dérivée de $\\dfrac{1}{u^n}$ (avec $u\\neq0$)\u00a0?', a: ['=\\left(\\dfrac{1}{u^n}\\right)\'=-\\dfrac{nu\'}{u^{n+1}}'] },
  { k: 'def', q: 'Qu’est-ce que la dérivée seconde $f\'\'$\u00a0?', a: ['La dérivée de $f\'$, quand $f\'$ est dérivable.'] },
  { k: 'prop', q: 'Donner trois caractérisations d’une fonction convexe sur $I$.', a: ['$f\'$ est croissante sur $I$.', '$f\'\'$ est positive sur $I$.', 'La courbe est au-dessus de ses tangentes.'] },
  { k: 'prop', q: 'Donner trois caractérisations d’une fonction concave sur $I$.', a: ['$f\'$ est décroissante sur $I$.', '$f\'\'$ est négative sur $I$.', 'La courbe est en dessous de ses tangentes.'] },
  { k: 'def', q: 'Qu’est-ce qu’un point d’inflexion\u00a0?', a: ['Un point où la courbe **traverse** sa tangente. C’est un point qui marque un changement de convexité.'] },
  { k: 'prop', q: 'Comment repérer un point d’inflexion avec $f\'\'$\u00a0?', a: ['$f\'\'$ s’annule **et change de signe** en $a$ (ou $f\'$ change de sens de variation en $a$).'] }
],

't-c4': [
  { k: 'def', q: 'Que signifie $\\lim\\limits_{x\\to+\\infty}f(x)=+\\infty$\u00a0?', a: ['Pour tout réel $A$, $f(x)$ est dans $]A\\,;+\\infty[$ dès que $x$ est assez grand.'] },
  { k: 'def', q: 'Que signifie $\\lim\\limits_{x\\to+\\infty}f(x)=\\ell$\u00a0?', a: ['Tout intervalle ouvert contenant $\\ell$ contient $f(x)$ dès que $x$ est assez grand.'] },
  { k: 'def', q: 'Quand la courbe de $f$ admet-elle une asymptote horizontale en $+\\infty$\u00a0?', a: ['Quand la fonction $f$ admet une limite finie en $+\\infty$, $\\lim\\limits_{x\\to+\\infty}f(x)=\\ell$. L’asymptote a pour équation $y=\\ell$.'] },
  { k: 'def', q: 'Que signifie la notation $\\lim\\limits_{x\\to a^+}f(x)$\u00a0?', a: ['La limite quand $x$ tend vers $a$ en restant **plus grand** que $a$ (limite à droite).'] },
  { k: 'def', q: 'Quand la courbe de $f$ admet-elle une asymptote verticale\u00a0?', a: ['Quand la limite à gauche ou à droite en un réel $a$ est infinie. L’asymptote a pour équation $x=a$.'] },
  { k: 'form', q: 'Quelles sont les limites de $\\dfrac1x$ en $-\\infty$ et en $+\\infty$\u00a0?', a: ['=\\lim_{x\\to-\\infty}\\dfrac1x=0^-\\qquad\\lim_{x\\to+\\infty}\\dfrac1x=0^+'] },
  { k: 'form', q: 'Quelles sont les limites de $x^n$ en $-\\infty$\u00a0?', a: ['Si $n$ est pair, $\\lim\\limits_{x\\to-\\infty}x^n=+\\infty$.', 'Si $n$ est impair, $\\lim\\limits_{x\\to-\\infty}x^n=-\\infty$.'] },
  { k: 'form', q: 'Quelles sont les limites de $\\e^x$ en $-\\infty$ et en $+\\infty$\u00a0?', a: ['=\\lim_{x\\to-\\infty}\\e^x=0^+\\qquad\\lim_{x\\to+\\infty}\\e^x=+\\infty'] },
  { k: 'form', q: 'Quelle est la limite de $\\sqrt{x}$ en $+\\infty$\u00a0?', a: ['=\\lim\\limits_{x\\to +\\infty}\\sqrt{x}=+\\infty'] },
  { k: 'prop', q: 'Quelles sont les quatre formes indéterminées\u00a0?', a: ['=+\\infty-\\infty\\qquad0\\times\\infty\\qquad\\dfrac{\\infty}{\\infty}\\qquad\\dfrac00'] },
  { k: 'meth', q: 'Comment lever une indétermination pour un polynôme ou une fraction rationnelle en l’infini\u00a0?', a: ['On factorise par le terme de plus haut degré (terme dominant).'] },
  { k: 'thm', q: 'Que dit le théorème de minoration en $+\\infty$\u00a0?', a: ['Si $f(x)\\geqslant g(x)$ pour $x$ assez grand et $\\lim\\limits_{x\\to+\\infty}g(x)=+\\infty$, alors $\\lim\\limits_{x\\to+\\infty}f(x)=+\\infty$.'] },
  { k: 'thm', q: 'Que dit le théorème de majoration en $+\\infty$\u00a0?', a: ['Si $f(x)\\leqslant g(x)$ pour $x$ assez grand et $\\lim\\limits_{x\\to+\\infty}g(x)=-\\infty$, alors $\\lim\\limits_{x\\to+\\infty}f(x)=-\\infty$.'] },
  { k: 'thm', q: 'Que dit le théorème des gendarmes pour les fonctions\u00a0?', a: ['Si $f(x)\\leqslant g(x)\\leqslant h(x)$ pour $x$ assez grand, et si $\\lim\\limits_{x\\to+\\infty}f(x)=\\lim\\limits_{x\\to+\\infty}h(x)=\\ell$, alors $\\lim\\limits_{x\\to+\\infty}g(x)=\\ell$.'] },
  { k: 'form', q: 'Que valent $\\lim\\limits_{x\\to+\\infty}\\dfrac{\\e^x}{x^n}$ et $\\lim\\limits_{x\\to-\\infty}x^n\\e^x$\u00a0?', a: ['=\\lim_{x\\to+\\infty}\\dfrac{\\e^x}{x^n}=+\\infty\\qquad\\lim_{x\\to-\\infty}x^n\\e^x=0', 'C’est la croissance comparée, l’exponentielle l’emporte.'] }
],

't-c5': [
  { k: 'form', q: 'Quelle est la formule de la probabilité conditionnelle $P_B(A)$\u00a0?', a: ['=P_B(A)=\\dfrac{P(A\\cap B)}{P(B)}'] },
  { k: 'form', q: 'Que dit la formule des probabilités totales avec $A$ et $\\overline{A}$\u00a0?', a: ['=P(B)=P(A)P_A(B)+P(\\overline{A})P_{\\overline{A}}(B)'] },
  { k: 'def', q: 'Quand deux événements $A$ et $B$ sont-ils indépendants\u00a0?', a: ['Quand $P(A\\cap B)=P(A)\\times P(B)$, ou encore $P_B(A)=P(A)$.'] },
  { k: 'def', q: 'Qu’est-ce qu’une épreuve de Bernoulli\u00a0?', a: ['Une expérience aléatoire à deux issues, le succès de probabilité $p$ et l’échec de probabilité $1-p$.'] },
  { k: 'form', q: 'Quelles sont l’espérance et la variance d’une loi de Bernoulli de paramètre $p$\u00a0?', a: ['=E(X)=p\\qquad V(X)=p(1-p)'] },
  { k: 'def', q: 'Qu’est-ce qu’un schéma de Bernoulli\u00a0?', a: ['La répétition de $n$ épreuves de Bernoulli **identiques et indépendantes**.'] },
  { k: 'def', q: 'Que compte une variable aléatoire qui suit la loi binomiale $\\mathcal{B}(n,p)$\u00a0?', a: ['Le nombre de succès lors des $n$ épreuves d’un schéma de Bernoulli.'] },
  { k: 'def', q: 'Que représente $\\dbinom{n}{k}$ dans un arbre de Bernoulli\u00a0?', a: ['Le nombre de chemins menant à $k$ succès parmi $n$ épreuves.'] },
  { id: 'fl4khc', k: 'form', q: 'Si $X$ suit $\\mathcal{B}(n,p)$, que vaut $P(X=k)$\u00a0?', a: ['=P(X=k)=\\dbinom nk p^k(1-p)^{n-k}'] },
  { id: 'af680t', k: 'form', q: 'Quelles sont l’espérance, la variance et l’écart-type de $X$ suit $\\mathcal{B}(n,p)$\u00a0?', a: ['=E(X)=np\\qquad V(X)=np(1-p)\\qquad\\sigma(X)=\\sqrt{np(1-p)}'] }
],

't-c6': [
  { k: 'def', q: 'Quelle est l’idée intuitive d’une fonction continue sur un intervalle\u00a0?', a: ['Sa courbe se trace sans lever le crayon.'] },
  { k: 'def', q: 'Quand $f$ est-elle continue en $a$\u00a0?', a: ['Quand $\\lim\\limits_{x\\to a}f(x)=f(a)$.'] },
  { k: 'prop', q: 'Quel lien entre dérivabilité et continuité\u00a0?', a: ['Une fonction dérivable sur $I$ est continue sur $I$. La réciproque est fausse.'] },
  { k: 'prop', q: 'Sous quelles conditions $\\dfrac uv$ et $\\sqrt{u}$ sont-elles continues ($u$, $v$ continues)\u00a0?', a: ['$\\dfrac uv$ si $v$ ne s’annule pas, $\\sqrt u$ si $u$ est positive.'] },
  { k: 'thm', q: 'Que dit le théorème des valeurs intermédiaires\u00a0?', a: ['Si $f$ est continue sur $[a\\,;b]$, pour tout $k$ entre $f(a)$ et $f(b)$, l’équation $f(x)=k$ a **au moins** une solution dans $[a\\,;b]$.'],
    sc: { rep: 1, f: x => 0.5 * x ** 3 - 1.5 * x, fx: 'f(x)=0{,}5x^3-1{,}5x', view: { cx: 0, cy: -0.4, span: 7 }, il: [{ t: 'tvi', a: -2.1, b: 2.2, k: 0.5, n: 0 }, { t: 'as', y: 0.5, l: 'k' }, { t: 'pt', p: [[-1.5321, 0.5, ''], [-0.3473, 0.5, ''], [1.8794, 0.5, '']] }, { t: 'ro', s: 'Ici, trois solutions' }] } },
  { k: 'thm', q: 'Que dit le théorème de la bijection\u00a0?', a: ['Si $f$ est continue et **strictement monotone** sur $[a\\,;b]$, pour tout $k$ entre $f(a)$ et $f(b)$, l’équation $f(x)=k$ a une **unique** solution dans $[a\\,;b]$.'],
    sc: { rep: 1, f: x => 0.05 * x ** 3 + 0.25 * x, fx: 'f(x)=0{,}05x^3+0{,}25x', view: { cx: 0.5, cy: 0.2, span: 8 }, il: [{ t: 'tvi', a: -2, b: 3, k: 0.75, n: 0 }, { t: 'as', y: 0.75, l: 'k' }, { t: 'pt', p: [[1.8113, 0.75, '']] }, { t: 'ro', s: 'f est strictement croissante, une seule solution' }] } },
  { k: 'prop', q: 'Si $\\lim\\limits_{n\\to+\\infty}u_n=\\ell$ et $f$ est continue en $\\ell$, que vaut la limite de $f(u_n)$\u00a0?', a: ['=\\lim_{n\\to+\\infty}f(u_n)=f(\\ell)'] },
  { k: 'thm', q: 'Que dit le théorème du point fixe\u00a0?', a: ['Si $u_{n+1}=f(u_n)$ avec $f$ continue sur $I$ à valeurs dans $I$, et si $(u_n)$ converge vers $\\ell\\in I$, alors $f(\\ell)=\\ell$.'],
    sc: { rep: 1, fn: 'recur', pk: 'u0', il: P => [{ t: 'web' }, ...(Math.abs(P.a) < 1 ? [{ t: 'pt', p: [[P.b / (1 - P.a), P.b / (1 - P.a), 'ℓ', 1]] }] : [])] } }
],

't-c7': [
  { k: 'prop', q: 'Quelles sont les propriétés principales de la fonction exponentielle\u00a0?', a: ['Définie, continue, dérivable, strictement croissante et convexe sur $\\R$, avec $(\\e^x)\'=\\e^x$.'] },
  { k: 'form', q: 'Que valent $\\e^0$, $\\e^1$ et le signe de $\\e^x$\u00a0?', a: ['$\\e^0=1$,    $\\qquad \\e^1=\\e\\qquad $    et    $\\qquad \\e^x>0 \\qquad $    pour tout $x$.'] },
  { k: 'form', q: 'Que valent $\\e^{x+y}$, $\\e^{x-y}$ et $\\e^{-x}$\u00a0?', a: ['=\\e^{x+y}=\\e^x\\e^y\\qquad\\e^{x-y}=\\dfrac{\\e^x}{\\e^y}\\qquad\\e^{-x}=\\dfrac1{\\e^x}'] },
  { k: 'def', q: 'Qu’est-ce que $\\ln(a)$ pour $a>0$\u00a0?', a: ['L’unique solution de l’équation $\\e^x=a$.', '=\\e^x=a\\iff x=\\ln(a)'] },
  { k: 'form', q: 'Que valent $\\ln(1)$ et $\\ln(\\e)$\u00a0?', a: ['$\\ln(1)=0\\qquad$ et $\\qquad\\ln(\\e)=1$.'],
    sc: { rep: 1, f: x => x > 0 ? Math.log(x) : NaN, fx: 'f(x)=\\ln x', view: { cx: 2.5, cy: 0.3, span: 8 }, il: [{ t: 'pt', p: [[1, 0, '(1 ; 0)', 1], [Math.E, 1, '(e ; 1)', 1]] }] } },
  { k: 'def', q: 'Sur quel intervalle la fonction $\\ln$ est-elle définie\u00a0?', a: ['Sur $]0\\,;+\\infty[$.'] },
  { k: 'form', q: 'Que valent $\\e^{\\ln(x)}$ et $\\ln(\\e^x)$\u00a0?', a: ['$\\e^{\\ln(x)}=x$ pour $x>0$, et $\\ln(\\e^x)=x$ pour tout réel $x$.'] },
  { k: 'form', q: 'Quelle est la relation fonctionnelle du logarithme\u00a0?', a: ['=\\ln(xy)=\\ln(x)+\\ln(y)'] },
  { k: 'form', q: 'Que valent $\\ln\\left(\\dfrac1x\\right)$ et $\\ln\\left(\\dfrac xy\\right)$\u00a0?', a: ['=\\ln\\left(\\dfrac1x\\right)=-\\ln(x)\\qquad\\ln\\left(\\dfrac xy\\right)=\\ln(x)-\\ln(y)'] },
  { k: 'form', q: 'Que valent $\\ln(x^n)$ et $\\ln(\\sqrt x)$\u00a0?', a: ['=\\ln(x^n)=n\\ln(x)\\qquad\\ln(\\sqrt x)=\\dfrac12\\ln(x)'] },
  { k: 'form', q: 'Quelle est la dérivée de $\\ln(x)$\u00a0?', a: ['=(\\ln x)\'=\\dfrac1x'] },
  { k: 'prop', q: 'Quelles sont les variations et la convexité de $\\ln$\u00a0?', a: ['Continue et strictement croissante sur $]0\\,;+\\infty[$, et **concave**.'] },
  { k: 'form', q: 'Quelle est la dérivée de $\\ln(u)$ pour $u>0$\u00a0?', a: ['=\\big(\\ln(u)\\big)\'=\\dfrac{u\'}{u}'] },
  { k: 'form', q: 'Quelles sont les limites de $\\ln(x)$ en $0^+$ et en $+\\infty$\u00a0?', a: ['=\\lim_{x\\to0^+}\\ln(x)=-\\infty\\qquad\\lim_{x\\to+\\infty}\\ln(x)=+\\infty'] },
  { k: 'form', q: 'Que valent $\\lim\\limits_{x\\to+\\infty}\\dfrac{\\ln(x)}{x}$ et $\\lim\\limits_{x\\to0^+}x\\ln(x)$\u00a0?', a: ['Les deux limites valent $0$ (croissances comparées). Plus généralement avec $x^n$ à la place de $x$.'] }
],

't-c8': [
  { k: 'prop', q: 'Quelles sont les positions relatives possibles de deux droites de l’espace\u00a0?', a: ['Coplanaires (sécantes ou parallèles) ou non coplanaires.', '!droites-secantes **Sécantes**, $(AC)$ et $(BD)$', '!droites-paralleles **Parallèles**, $(EH)$ et $(FG)$', '!droites-confondues **Confondues**, $(AC)$ et $(AI)$', '!droites-non-coplanaires **Non coplanaires**, $(AD)$ et $(CG)$'] },
  { k: 'prop', q: 'Quelles sont les positions relatives d’une droite et d’un plan\u00a0?', a: ['Sécants (un point commun) ou parallèles (droite incluse ou strictement parallèle).', '!droite-plan-secants **Sécants**, $(HI)$ coupe $(ABC)$ en $I$', '!droite-plan-paralleles **Strictement parallèles**, $(EG)$ et $(ABC)$', '!droite-dans-plan **Droite incluse**, $(AC)$ dans $(ABC)$'] },
  { k: 'prop', q: 'Quelles sont les positions relatives de deux plans\u00a0?', a: ['Sécants suivant une droite, ou parallèles (strictement ou confondus).', '!plans-secants **Sécants**, $(ABC)$ et $(EBH)$ se coupent suivant $(BC)$', '!plans-paralleles **Strictement parallèles**, $(ABC)$ et $(EFG)$', '!plans-confondus **Confondus**, $(ABC)$ et $(BCD)$'] },
  { k: 'def', q: 'Qu’est-ce que la translation de vecteur $\\vec u$\u00a0?', a: ['L’application qui à $M$ associe $M\'$ tel que $\\vect{MM\'}=\\vec u$.'] },
  { k: 'def', q: 'Comment construit-on $\\vec u+\\vec v$ avec $\\vect{AB}=\\vec u$ et $\\vect{AC}=\\vec v$\u00a0?', a: ['C’est $\\vect{AD}$ où $ABDC$ est un parallélogramme.', '!somme-vecteurs'] },
  { k: 'def', q: 'Quand deux vecteurs de l’espace sont-ils colinéaires\u00a0?', a: ['Quand il existe un réel $k$ tel que $\\vec u=k\\vec v$ ou $\\vec v=k\\vec u$.'] },
  { k: 'def', q: 'Qu’est-ce qu’une combinaison linéaire de $\\vec{u_1},\\dots,\\vec{u_n}$\u00a0?', a: ['Un vecteur de la forme $k_1\\vec{u_1}+k_2\\vec{u_2}+\\dots+k_n\\vec{u_n}$, avec des réels $k_i$.'] },
  { k: 'def', q: 'Quand trois vecteurs $\\vec u$, $\\vec v$, $\\vec w$ sont-ils coplanaires\u00a0?', a: ['Quand, avec $\\vec u=\\vect{OA}$, $\\vec v=\\vect{OB}$, $\\vec w=\\vect{OC}$, les points $O$, $A$, $B$, $C$ sont dans un même plan.'] },
  { id: '147bhcn', k: 'meth', q: 'Comment montrer que $\\vec w$ est coplanaire à deux vecteurs non colinéaires $\\vec u$ et $\\vec v$\u00a0?', a: ['On cherche deux réels $a$ et $b$ tels que $\\vec w=a\\vec u+b\\vec v$. S’ils existent, les trois vecteurs sont coplanaires, sinon ils ne le sont pas.', '!vecteurs-coplanaires Dans ce cube, $\\vec w=-2\\vec u+\\vec v$, donc $\\vec u$, $\\vec v$ et $\\vec w$ sont coplanaires.'] },
  { k: 'def', q: 'Comment caractériser la droite $(AB)$ avec des vecteurs\u00a0?', a: ['C’est l’ensemble des points $M$ tels que $\\vect{AM}=k\\vect{AB}$, $k\\in\\R$.'] },
  { k: 'prop', q: 'Quand deux droites de l’espace sont-elles parallèles\u00a0?', a: ['Quand leurs vecteurs directeurs sont colinéaires.'] },
  { k: 'def', q: 'Comment caractériser le plan passant par $A$ de direction $(\\vec u\\,;\\vec v)$\u00a0?', a: ['C’est l’ensemble des points $M$ tels que $\\vect{AM}=x\\vec u+y\\vec v$, avec $x$, $y$ réels.'] },
  { k: 'def', q: 'Qu’est-ce qu’une base de l’espace\u00a0?', a: ['Un triplet de vecteurs $(\\vec\\imath,\\vec\\jmath,\\vec k)$ **non coplanaires**.'] },
  { k: 'prop', q: 'Que signifie $\\vec u\\vcoord{x\\\\y\\\\z}$ dans la base $(\\vec\\imath,\\vec\\jmath,\\vec k)$\u00a0?', a: ['=\\vec u=x\\vec\\imath+y\\vec\\jmath+z\\vec k'] },
  { k: 'form', q: 'Quelles sont les coordonnées de $\\vect{AB}$ dans l’espace\u00a0?', a: ['=\\vect{AB}\\vcoord{x_B-x_A\\\\y_B-y_A\\\\z_B-z_A}'] },
  { k: 'form', q: 'Quelles sont les coordonnées du milieu $I$ de $[AB]$ dans l’espace\u00a0?', a: ['=I\\left(\\dfrac{x_A+x_B}{2}\\,;\\dfrac{y_A+y_B}{2}\\,;\\dfrac{z_A+z_B}{2}\\right)'] },
  { k: 'prop', q: 'Comment reconnaître deux vecteurs colinéaires avec leurs coordonnées dans l’espace\u00a0?', a: ['Leurs coordonnées sont proportionnelles.', 'Par exemple, $\\vec u\\vcoord{2\\\\-3\\\\4}$ et $\\vec v\\vcoord{-6\\\\9\\\\-12}$ sont colinéaires, car $\\vec v=-3\\vec u$.'] }
],

't-c9': [
  { k: 'def', q: 'Comment définit-on le produit scalaire $\\vec u\\cdot\\vec v$ dans l’espace\u00a0?', a: ['On se place dans un plan contenant les deux vecteurs, $\\vec u=\\vect{AB}$, $\\vec v=\\vect{AC}$.', '=\\vec u\\cdot\\vec v=AB\\times AC\\times\\cos\\big(\\widehat{BAC}\\big)', '!produit-scalaire-espace On ramène $\\vec u$ et $\\vec v$ à la même origine $A$.'] },
  { k: 'prop', q: 'Comment calculer $\\vect{AB}\\cdot\\vect{AC}$ avec le projeté orthogonal $H$ de $C$ sur $(AB)$\u00a0?', a: ['!!projete-angle-aigu $H\\in[AB)$', '!!projete-angle-obtus $H\\notin[AB)$', '=\\vect{AB}\\cdot\\vect{AC}=\\vect{AB}\\cdot\\vect{AH}', 'Cela vaut $AB\\times AH$ si $H\\in[AB)$, et $-AB\\times AH$ sinon.'] },
  { k: 'form', q: 'Que vaut $\\vec u\\cdot\\vec u$\u00a0?', a: ['=\\vec u\\cdot\\vec u=\\norme{\\vec u}^2'] },
  { k: 'form', q: 'Que vaut $\\norme{\\vec u+\\vec v}^2$\u00a0?', a: ['=\\norme{\\vec u}^2+2\\,\\vec u\\cdot\\vec v+\\norme{\\vec v}^2'] },
  { k: 'form', q: 'Quelle formule de polarisation exprime $\\vec u\\cdot\\vec v$ avec $\\norme{\\vec u+\\vec v}$\u00a0?', a: ['=\\vec u\\cdot\\vec v=\\dfrac12\\left(\\norme{\\vec u+\\vec v}^2-\\norme{\\vec u}^2-\\norme{\\vec v}^2\\right)'] },
  { k: 'prop', q: 'Quelle condition sur le produit scalaire traduit l’orthogonalité de $\\vec u$ et $\\vec v$\u00a0?', a: ['=\\vec u\\cdot\\vec v=0'] },
  { k: 'def', q: 'Quand une base $(\\vec\\imath,\\vec\\jmath,\\vec k)$ est-elle orthonormée\u00a0?', a: ['Quand ses vecteurs sont deux à deux orthogonaux et de norme 1.'] },
  { k: 'form', q: 'Quelle est la norme de $\\vec u\\vcoord{x\\\\y\\\\z}$ dans un repère orthonormé\u00a0?', a: ['=\\norme{\\vec u}=\\sqrt{x^2+y^2+z^2}'] },
  { id: '1h6453', k: 'form', q: 'Dans un repère orthonormé, on donne $\\vec u\\vcoord{x\\\\y\\\\z}$ et $\\vec v\\vcoord{x\'\\\\y\'\\\\z\'}$. Que vaut $\\vec u\\cdot\\vec v$\u00a0?', a: ['=\\vec u\\cdot\\vec v=xx\'+yy\'+zz\''] },
  { k: 'prop', q: 'Deux droites orthogonales sont-elles forcément sécantes\u00a0?', a: ['Non, elles peuvent être non coplanaires. Si elles sont sécantes, on dit qu’elles sont perpendiculaires.', '!droites-orthogonales Dans ce cube, $(AG)$ et $(BD)$ sont orthogonales mais **non sécantes**.', '!droites-perpendiculaires $(EF)$ et $(FG)$ sont **perpendiculaires**, sécantes en $F$.'] },
  { k: 'def', q: 'Quand une droite est-elle orthogonale à un plan\u00a0?', a: ['Quand elle est orthogonale à toutes les droites du plan.', '!droite-orthogonale-plan Dans ce cube, $(DH)$ est orthogonale au plan $(ABC)$.'] },
  { k: 'prop', q: 'Comment montrer qu’une droite de vecteur directeur $\\vec u$ est orthogonale au plan de direction $(\\vec v\\,;\\vec w)$\u00a0?', a: ['On vérifie $\\vec u\\cdot\\vec v=0$ et $\\vec u\\cdot\\vec w=0$, c’est-à-dire l’orthogonalité à deux droites sécantes du plan.', '!droite-orthogonale-vecteurs'] },
  { k: 'def', q: 'Qu’est-ce qu’un vecteur normal à un plan\u00a0?', a: ['Un vecteur non nul orthogonal à deux vecteurs non colinéaires du plan.', '!vecteur-normal $\\vec n$ est orthogonal à $\\vec u$ et à $\\vec v$.'] },
  { k: 'prop', q: 'Quel ensemble de points vérifie $\\vect{AM}\\cdot\\vec n=0$\u00a0?', a: ['Le plan passant par $A$ et de vecteur normal $\\vec n$.'] },
  { k: 'def', q: 'Qu’est-ce que le projeté orthogonal de $M$ sur un plan $\\mathcal{P}$\u00a0?', a: ['Le point $H$ de $\\mathcal{P}$ tel que $(MH)$ soit orthogonale à $\\mathcal{P}$.', '!projete-sur-plan'] },
  { k: 'prop', q: 'Que représente la distance $MH$ quand $H$ est le projeté orthogonal de $M$\u00a0?', a: ['La distance de $M$ à la droite (ou au plan). $H$ est le point le plus proche de $M$.', '!projete-sur-droite Distance de $M$ à la droite $\\mathcal{D}$', '!projete-sur-plan Distance de $M$ au plan'] }
],

't-c10': [
  { id: '1nerdze', k: 'ex', q: 'Donner une représentation paramétrique de la droite passant par $A<A>$ et de vecteur directeur $\\vec u<u>$.', a: ['=<D>\\quad t\\in\\R'], al: tirDroite },
  { k: 'prop', q: 'Une droite a-t-elle une seule représentation paramétrique\u00a0?', a: ['Non, une infinité, en changeant de point ou de vecteur directeur.'] },
  { id: 'vy23k4', k: 'ex', q: 'Quel vecteur directeur lit-on dans la représentation paramétrique $<D>\\quad t\\in\\R$\u00a0?', a: ['=\\vec u<u>', 'Ce sont les coefficients de $t$.'], al: tirDroite },
  { k: 'prop', q: 'Quelle est la forme d’une équation cartésienne de plan\u00a0?', a: ['=ax+by+cz+d=0'] },
  { id: 'dckzv9', k: 'ex', q: 'Quel vecteur normal lit-on dans l’équation de plan $<P>=0$\u00a0?', a: ['=\\vec n<n>'], al: tirPlan },
  { k: 'meth', q: 'Comment trouve-t-on $d$ dans l’équation $ax+by+cz+d=0$\u00a0?', a: ['On remplace $x$, $y$, $z$ par les coordonnées d’un point du plan.'] },
  { k: 'prop', q: 'Quand deux plans sont-ils perpendiculaires\u00a0?', a: ['Quand leurs vecteurs normaux sont orthogonaux, $\\vec{n_1}\\cdot\\vec{n_2}=0$.'] },
  { k: 'meth', q: 'Comment savoir si une droite et un plan sont sécants\u00a0?', a: ['Ils sont sécants si le vecteur directeur de la droite n’est **pas** orthogonal au vecteur normal du plan.', '!droite-plan-u-n **Sécants**, $\\vec u\\cdot\\vec n\\neq0$', '!droite-plan-u-n-paralleles **Parallèles**, $\\vec u\\cdot\\vec n=0$'] },
  { id: '1oh723x', k: 'ex', q: 'Déterminer le point d’intersection de la droite $<D>$ \net du plan d’équation $<P>=0$.', a: ['On remplace $x$, $y$ et $z$ dans l’équation du plan.', '=<subst>=0', '=<red>=0\\iff t=<t>', 'On remplace $t$ par $<t>$, le point d’intersection est $<I>$.'], al: tirInter }
],

't-c11': [
  { k: 'def', q: 'Comment sont définis $\\cos(x)$ et $\\sin(x)$ sur le cercle trigonométrique\u00a0?', a: ['Ce sont l’abscisse et l’ordonnée du point $M$ image de $x$.', '!cercle-cos-sin'] },
  { k: 'form', q: 'Quels encadrements et quelle relation vérifient $\\cos(x)$ et $\\sin(x)$\u00a0?', a: ['$-1\\leqslant\\cos(x)\\leqslant1$, $-1\\leqslant\\sin(x)\\leqslant1$ et', '=\\cos^2(x)+\\sin^2(x)=1'] },
  { k: 'form', q: 'Que valent $\\cos\\left(\\dfrac\\pi6\\right)$ et $\\sin\\left(\\dfrac\\pi6\\right)$\u00a0?', a: ['=\\cos\\dfrac\\pi6=\\dfrac{\\sqrt3}{2}\\qquad\\sin\\dfrac\\pi6=\\dfrac12', '!cercle-pi-6'] },
  { k: 'form', q: 'Que valent $\\cos\\left(\\dfrac\\pi4\\right)$ et $\\sin\\left(\\dfrac\\pi4\\right)$\u00a0?', a: ['=\\cos\\dfrac\\pi4=\\sin\\dfrac\\pi4=\\dfrac{\\sqrt2}{2}', '!cercle-pi-4'] },
  { k: 'form', q: 'Que valent $\\cos\\left(\\dfrac\\pi3\\right)$ et $\\sin\\left(\\dfrac\\pi3\\right)$\u00a0?', a: ['=\\cos\\dfrac\\pi3=\\dfrac12\\qquad\\sin\\dfrac\\pi3=\\dfrac{\\sqrt3}{2}', '!cercle-pi-3'] },
  { id: '1azabnj', k: 'form', q: 'Donner le cosinus et le sinus de $\\dfrac\\pi2$, de $\\pi$ et de $\\dfrac{3\\pi}2$.', a: ['=\\cos\\dfrac\\pi2=0\\qquad\\sin\\dfrac\\pi2=1', '=\\cos\\pi=-1\\qquad\\sin\\pi=0', '=\\cos\\dfrac{3\\pi}2=0\\qquad\\sin\\dfrac{3\\pi}2=-1', '!cercle-axes'] },
  { k: 'prop', q: 'Quelle est la période des fonctions cosinus et sinus\u00a0?', a: ['$2\\pi$, car $\\cos(x+2k\\pi)=\\cos(x)$ et $\\sin(x+2k\\pi)=\\sin(x)$.'] },
  { k: 'def', q: 'Quand une fonction est-elle paire, et quand est-elle impaire\u00a0?', a: ['$\\mathcal{D}_f$ centré en 0, et $f(-x)=f(x)$ pour paire, $f(-x)=-f(x)$ pour impaire.'] },
  { k: 'prop', q: 'Quelles symétries ont les courbes d’une fonction paire et d’une fonction impaire\u00a0?', a: ['Paire, symétrie par rapport à l’axe des ordonnées. Impaire, symétrie par rapport à l’origine.'] },
  { k: 'prop', q: 'La fonction cosinus est-elle paire ou impaire ? Et sinus\u00a0?', a: ['Cosinus est paire, $\\cos(-x)=\\cos(x)$. Sinus est impaire, $\\sin(-x)=-\\sin(x)$.'] },
  { k: 'form', q: 'Quelles sont les dérivées de $\\cos$ et de $\\sin$\u00a0?', a: ['=(\\cos x)\'=-\\sin x\\qquad(\\sin x)\'=\\cos x'] },
  { k: 'form', q: 'Quelles sont les dérivées de $\\cos(u)$ et de $\\sin(u)$\u00a0?', a: ['=(\\cos u)\'=-u\'\\sin u\\qquad(\\sin u)\'=u\'\\cos u'] }
],

't-c12': [
  { k: 'def', q: 'Qu’est-ce qu’une primitive de $f$ sur $I$\u00a0?', a: ['Une fonction $F$ dérivable sur $I$ telle que $F\'=f$.'] },
  { k: 'meth', q: 'Comment vérifier que $F$ est une primitive de $f$\u00a0?', a: ['On dérive $F$ et on vérifie qu’on obtient $f$.'] },
  { k: 'prop', q: 'Quelles fonctions admettent des primitives\u00a0?', a: ['Toute fonction **continue** sur un intervalle.'] },
  { k: 'prop', q: 'Comment s’écrivent toutes les primitives de $f$ si $F$ en est une\u00a0?', a: ['=x\\mapsto F(x)+k,\\quad k\\in\\R', 'Deux primitives diffèrent d’une constante.'] },
  { k: 'prop', q: 'Combien de primitives de $f$ vérifient $F(x_0)=y_0$\u00a0?', a: ['Une seule.'] },
  { k: 'form', q: 'Quelle est une primitive de $x^n$\u00a0?', a: ['=\\dfrac{x^{n+1}}{n+1}'] },
  { k: 'form', q: 'Quelle est une primitive de $\\dfrac1{x^n}$ ($n\\geqslant2$)\u00a0?', a: ['=\\dfrac{-1}{(n-1)x^{n-1}}'] },
  { k: 'form', q: 'Quelle est une primitive de $\\dfrac1x$ sur $]0\\,;+\\infty[$\u00a0?', a: ['=\\ln(x)'] },
  { k: 'form', q: 'Quelle est une primitive de $\\dfrac1{\\sqrt x}$ sur $]0\\,;+\\infty[$\u00a0?', a: ['=2\\sqrt x'] },
  { k: 'form', q: 'Quelles sont des primitives de $\\cos(x)$ et de $\\sin(x)$\u00a0?', a: ['Une primitive de $\\cos(x)$ est $\\sin(x)$.', 'Une primitive de $\\sin(x)$ est $-\\cos(x)$.'] },
  { k: 'form', q: 'Quelle est une primitive de $u\'u^n$\u00a0?', a: ['=\\dfrac{u^{n+1}}{n+1}'] },
  { k: 'form', q: 'Quelle est une primitive de $\\dfrac{u\'}{u^2}$\u00a0?', a: ['=-\\dfrac1u'] },
  { k: 'form', q: 'Quelle est une primitive de $\\dfrac{u\'}{u}$ (avec $u>0$)\u00a0?', a: ['=\\ln(u)'] },
  { k: 'form', q: 'Quelle est une primitive de $\\dfrac{u\'}{\\sqrt u}$\u00a0?', a: ['=2\\sqrt u'] },
  { k: 'form', q: 'Quelle est une primitive de $u\'\\e^u$\u00a0?', a: ['=\\e^u'] },
  { k: 'form', q: 'Quelles sont des primitives de $u\'\\cos(u)$ et de $u\'\\sin(u)$\u00a0?', a: ['Une primitive de $u\'\\cos(u)$ est $\\sin(u)$.', 'Une primitive de $u\'\\sin(u)$ est $-\\cos(u)$.'] },
  { k: 'form', q: 'Quelle est une primitive de $u\'\\times v\'\\circ u$\u00a0?', a: ['=v\\circ u'] },
  { k: 'def', q: 'Qu’est-ce qu’une équation différentielle\u00a0?', a: ['Une équation dont l’inconnue est une fonction, et qui fait intervenir cette fonction et ses dérivées.'] },
  { k: 'form', q: 'Quelles sont les solutions de $y\'=ay$\u00a0?', a: ['=x\\mapsto C\\e^{ax},\\quad C\\in\\R'] },
  { k: 'prop', q: 'Quelle est la solution constante de $y\'=ay+b$ ($a\\neq0$)\u00a0?', a: ['=x\\mapsto-\\dfrac ba'] },
  { k: 'form', q: 'Quelles sont les solutions de $y\'=ay+b$ ($a\\neq0$)\u00a0?', a: ['=x\\mapsto C\\e^{ax}-\\dfrac ba,\\quad C\\in\\R'] },
  { k: 'prop', q: 'Combien de solutions de $y\'=ay+b$ vérifient $f(x_0)=y_0$\u00a0?', a: ['Une seule, la condition initiale fixe $C$.'] },
  { k: 'prop', q: 'Comment s’écrivent les solutions de $y\'=ay+f$ si $g$ est une solution particulière\u00a0?', a: ['=x\\mapsto C\\e^{ax}+g(x)', 'Solutions de l’équation homogène plus une solution particulière.'] },
  { k: 'def', q: 'Quelle est l’équation homogène associée à $y\'=ay+b$\u00a0?', a: ['$y\'=ay$, l’équation sans second membre.'] }
],

't-c13': [
  { k: 'def', q: 'Qu’est-ce que le cardinal d’un ensemble fini\u00a0?', a: ['Son nombre d’éléments, noté $\\Card(E)$. On a $\\Card(\\varnothing)=0$.'] },
  { k: 'prop', q: 'Que dit le principe additif\u00a0?', a: ['Si $A$ et $B$ sont **disjoints**, $\\Card(A\\cup B)=\\Card(A)+\\Card(B)$.'] },
  { k: 'def', q: 'Qu’est-ce que le produit cartésien $E\\times F$\u00a0?', a: ['L’ensemble des couples $(x\\,;y)$ avec $x\\in E$ et $y\\in F$.'] },
  { k: 'prop', q: 'Dans un $k$-uplet, l’ordre compte-t-il\u00a0?', a: ['Oui, $(x\\,;y)\\neq(y\\,;x)$ en général.'] },
  { k: 'prop', q: 'Que dit le principe multiplicatif\u00a0?', a: ['=\\Card(E_1\\times\\dots\\times E_p)=\\Card(E_1)\\times\\dots\\times\\Card(E_p)'] },
  { k: 'form', q: 'Combien y a-t-il de $k$-uplets d’un ensemble à $n$ éléments (avec répétition)\u00a0?', a: ['=n^k'] },
  { k: 'def', q: 'Comment définit-on $n!$, et que vaut $0!$\u00a0?', a: ['$n!=1\\times2\\times\\dots\\times n$, et par convention $0!=1$.'] },
  { k: 'def', q: 'Qu’est-ce qu’un arrangement de $k$ éléments parmi $n$\u00a0?', a: ['Un $k$-uplet d’éléments **distincts**, ordonné, sans répétition.'] },
  { k: 'form', q: 'Combien y a-t-il d’arrangements de $k$ éléments parmi $n$\u00a0?', a: ['=A_n^k=n(n-1)\\cdots(n-k+1)=\\dfrac{n!}{(n-k)!}'] },
  { k: 'form', q: 'Combien y a-t-il de permutations d’un ensemble à $n$ éléments\u00a0?', a: ['=n!'] },
  { k: 'def', q: 'Qu’est-ce qu’une combinaison de $k$ éléments d’un ensemble $E$\u00a0?', a: ['Une **partie** de $E$ à $k$ éléments, l’ordre ne compte pas.'] },
  { k: 'form', q: 'Quelle est la formule de $\\dbinom nk$\u00a0?', a: ['=\\dbinom nk=\\dfrac{n!}{k!\\,(n-k)!}'] },
  { k: 'form', q: 'Que valent $\\dbinom n0$, $\\dbinom n1$ et $\\dbinom nn$\u00a0?', a: ['=\\dbinom n0=1\\qquad\\dbinom n1=n\\qquad\\dbinom nn=1'] },
  { k: 'form', q: 'Quelle est la propriété de symétrie des coefficients binomiaux\u00a0?', a: ['=\\dbinom nk=\\dbinom n{n-k}'] },
  { k: 'form', q: 'Que dit la relation de Pascal\u00a0?', a: ['=\\dbinom{n-1}{k-1}+\\dbinom{n-1}{k}=\\dbinom nk'] },
  { k: 'form', q: 'Combien un ensemble à $n$ éléments a-t-il de parties\u00a0?', a: ['=\\sum_{k=0}^n\\dbinom nk=2^n'] },
  { k: 'meth', q: 'Quelles deux questions permettent de choisir la bonne formule de dénombrement\u00a0?', a: ['L’ordre compte-t-il ? Peut-il y avoir répétition\u00a0?', 'Ordre et répétition, $n^k$. Ordre sans répétition, $\\dfrac{n!}{(n-k)!}$. Ni ordre ni répétition, $\\dbinom nk$.'] }
],

't-c14': [
  { k: 'form', q: 'Comment calculer $P(X+Y=k)$ si $X$ et $Y$ sont indépendantes\u00a0?', a: ['=P(X+Y=k)=\\sum_{i+j=k}P(X=i)\\times P(Y=j)'] },
  { k: 'form', q: 'Que valent $E(X+Y)$ et $E(aX+b)$\u00a0?', a: ['=E(X+Y)=E(X)+E(Y)\\qquad E(aX+b)=aE(X)+b'] },
  { id: '131emw9', k: 'form', q: 'Que valent $V(X+Y)$  et $V(aX+b)$\u00a0avec $X$ et $Y$ indépendantes?', a: ['=V(X+Y)=V(X)+V(Y)\\qquad V(aX+b)=a^2V(X)'] },
  { k: 'prop', q: 'La formule $V(X+Y)=V(X)+V(Y)$ est-elle toujours vraie\u00a0?', a: ['Non, seulement si $X$ et $Y$ sont **indépendantes**.'] },
  { k: 'def', q: 'Qu’est-ce qu’un échantillon de taille $n$ de la loi de $X$\u00a0?', a: ['Une liste $(X_1,\\dots,X_n)$ de variables **indépendantes** suivant toutes la loi de $X$.'] },
  { k: 'def', q: 'Comment sont définies la somme $S_n$ et la moyenne $M_n$ d’un échantillon\u00a0?', a: ['=S_n=X_1+\\dots+X_n\\qquad M_n=\\dfrac{S_n}{n}'] },
  { k: 'form', q: 'Que valent $E(S_n)$ et $V(S_n)$\u00a0?', a: ['=E(S_n)=nE(X)\\qquad V(S_n)=nV(X)'] },
  { k: 'form', q: 'Que valent $E(M_n)$ et $V(M_n)$\u00a0?', a: ['=E(M_n)=E(X)\\qquad V(M_n)=\\dfrac{V(X)}{n}'] },
  { k: 'prop', q: 'Que se passe-t-il pour $V(M_n)$ quand $n$ augmente\u00a0?', a: ['Elle diminue, la moyenne d’un grand échantillon varie moins.'] }
],

't-c15': [
  { k: 'thm', q: 'Que dit l’inégalité de Bienaymé-Tchebychev\u00a0?', a: ['Pour tout $\\delta>0$,', '=P\\big(|X-E(X)|\\geqslant\\delta\\big)\\leqslant\\dfrac{V(X)}{\\delta^2}'] },
  { k: 'thm', q: 'Que dit l’inégalité de concentration pour la moyenne $M_n$ d’un échantillon\u00a0?', a: ['Pour tout $\\delta>0$,', '=P\\big(|M_n-E(X)|\\geqslant\\delta\\big)\\leqslant\\dfrac{V(X)}{n\\delta^2}'] },
  { k: 'prop', q: 'D’où vient l’inégalité de concentration\u00a0?', a: ['On applique Bienaymé-Tchebychev à $M_n$, d’espérance $E(X)$ et de variance $\\dfrac{V(X)}{n}$.'] },
  { k: 'thm', q: 'Que dit la loi des grands nombres\u00a0?', a: ['Pour tout $\\delta>0$,', '=\\lim_{n\\to+\\infty}P\\big(|M_n-E(X)|\\geqslant\\delta\\big)=0'] },
  { k: 'prop', q: 'Comment interpréter la loi des grands nombres\u00a0?', a: ['Plus l’échantillon est grand, plus il est improbable que la moyenne $M_n$ s’écarte de l’espérance.'] },
  { k: 'meth', q: 'Comment passer de $P(|M_n-\\mu|\\geqslant\\delta)\\leqslant\\alpha$ à une minoration de $P(\\mu-\\delta<M_n<\\mu+\\delta)$\u00a0?', a: ['On passe à l’événement contraire.', '=P(\\mu-\\delta<M_n<\\mu+\\delta)\\geqslant1-\\alpha'] }
],

't-c16': [
  { k: 'def', q: 'Qu’est-ce que l’unité d’aire dans un repère orthogonal\u00a0?', a: ['L’aire du rectangle construit à partir de $\\vec\\imath$ et $\\vec\\jmath$.', '!unite-aire'] },
  { k: 'def', q: 'Que représente $\\displaystyle\\int_a^b f(x)\\,dx$ pour $f$ continue et positive\u00a0?', a: ['L’aire, en u.a., du domaine entre la courbe, l’axe des abscisses et les droites $x=a$ et $x=b$.', '!integrale-positive'] },
  { k: 'prop', q: 'Quelle est la fonction $F(x)=\\displaystyle\\int_a^x f(t)\\,dt$\u00a0?', a: ['La primitive de $f$ qui s’annule en $a$.'] },
  { k: 'form', q: 'Comment calcule-t-on $\\displaystyle\\int_a^b f(x)\\,dx$ avec une primitive $F$\u00a0?', a: ['=\\int_a^b f(x)\\,dx=\\big[F(x)\\big]_a^b=F(b)-F(a)'] },
  { k: 'prop', q: 'Que représente l’intégrale d’une fonction négative sur $[a\\,;b]$\u00a0?', a: ['L’opposé de l’aire du domaine. En général, les aires sous l’axe comptent négativement.', '!integrale-negative $\\displaystyle\\int_a^b f(x)\\,dx=-\\mathcal{A}$', '!integrale-signe $\\displaystyle\\int_a^b f(x)\\,dx=\\mathcal{A}_1-\\mathcal{A}_2$'] },
  { k: 'form', q: 'Que dit la linéarité de l’intégrale\u00a0?', a: ['=\\int_a^b(f+g)=\\int_a^b f+\\int_a^b g\\qquad\\int_a^b kf=k\\int_a^b f'] },
  { k: 'form', q: 'Que valent $\\displaystyle\\int_a^a f(x)\\,dx$ et $\\displaystyle\\int_b^a f(x)\\,dx$\u00a0?', a: ['=\\int_a^a f(x)\\,dx=0\\qquad\\int_b^a f(x)\\,dx=-\\int_a^b f(x)\\,dx'] },
  { k: 'form', q: 'Que dit la relation de Chasles pour les intégrales\u00a0?', a: ['=\\int_a^b f+\\int_b^c f=\\int_a^c f'] },
  { k: 'prop', q: 'Si $f\\geqslant0$ sur $[a\\,;b]$ avec $a\\leqslant b$, quel est le signe de l’intégrale\u00a0?', a: ['$\\displaystyle\\int_a^b f(x)\\,dx\\geqslant0$ (positivité).'] },
  { id: '1px8n8y', k: 'prop', q: 'Soient $f$ et $g$ deux fonctions continues telles que $f\\leqslant g$ sur $[a\\,;b]$. Comment comparer leurs intégrales de $a$ à $b$\u00a0?', a: ['Elles sont rangées dans le même ordre que les fonctions.', '=\\int_a^b f(x)\\,dx\\leqslant\\int_a^b g(x)\\,dx', '!integrales-comparaison Avec $f$ et $g$ positives, l’aire sous $\\mathcal{C}_f$ est contenue dans l’aire sous $\\mathcal{C}_g$.'] },
  { k: 'form', q: 'Quelle est la formule d’intégration par parties\u00a0?', a: ['=\\int_a^b u\'v=\\Big[uv\\Big]_a^b-\\int_a^b uv\''] },
  { k: 'meth', q: 'Comment calculer l’aire entre deux courbes avec $g\\geqslant f$ sur $[a\\,;b]$\u00a0?', a: ['=\\int_a^b\\big(g(x)-f(x)\\big)\\,dx'] },
  { k: 'form', q: 'Quelle est la formule de la valeur moyenne de $f$ sur $[a\\,;b]$\u00a0?', a: ['=\\mu=\\dfrac1{b-a}\\int_a^b f(x)\\,dx', '!valeur-moyenne Avec $f$ positive, le rectangle de hauteur $\\mu$ a la même aire que le domaine sous la courbe.'] }
]
};
