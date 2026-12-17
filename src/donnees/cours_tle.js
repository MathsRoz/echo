/* Généré automatiquement à partir des cours LaTeX (tools/tex2cartes.py). Ne pas modifier à la main :
   corriger le .tex puis relancer le script. */
export default {
"id": "t",
"niveau": "Terminale spécialité",
"chapitres": [
{
"id": "t-c1",
"n": 1,
"num": "1",
"title": "Raisonnement par récurrence",
"cards": [
{
"id": "t-c1.def1",
"k": "def",
"sec": "Rappels : Suites géométriques et arithmétiques",
"q": "Définition : Relation de récurrence",
"a": [
"Une suite $(u_n)$ de premier terme $u_p$ est dite **arithmétique** lorsque chaque terme se déduit du précédent en y ajoutant une constante $r$, appelée **raison**.",
"=\\boxed{u_{n+1} = u_n + r}"
]
},
{
"id": "t-c1.prop1",
"k": "prop",
"sec": "Rappels : Suites géométriques et arithmétiques",
"q": "Propriété : formule explicite",
"a": [
"Pour tout $n$ entier, $n \\geqslant p$ :",
"=\\boxed{u_n = u_p +(n-p)r}",
"Si $p = 0$ :",
"$\\boxed{u_n = u_0 +nr}$",
"Si $p = 1$ :",
"$\\boxed{u_n = u_1 +(n-1)r}$"
]
},
{
"id": "t-c1.prop2",
"k": "prop",
"sec": "Rappels : Suites géométriques et arithmétiques",
"q": "Propriété : Variations",
"a": [
"• Si $r>0$, alors $(u_n)$ est croissante.",
"• Si $r<0$, alors $(u_n)$ est décroissante."
]
},
{
"id": "t-c1.prop3",
"k": "prop",
"sec": "Rappels : Suites géométriques et arithmétiques",
"q": "Propriété : Somme termes consécutifs",
"a": [
"Soit $(u_n)$ une suite arithmétique de raison $r$.",
"=\\underbrace{u_0 + u_1 + \\cdots + u_n}_{(n+1) \\text{ termes}} = (n+1) \\times \\left( \\dfrac{u_0 + u_n}{2} \\right)",
"Cette formule peut se généraliser :",
"=\\boxed{ \\sum_{k=p}^{n} u_k = \\text{nb termes} \\times \\dfrac{1^{\\text{er}} + \\text{dernier}}{2}}"
]
},
{
"id": "t-c1.def2",
"k": "def",
"sec": "Rappels : Suites géométriques et arithmétiques",
"q": "Définition : Relation de récurrence",
"a": [
"Une suite $(u_n)$ de premier terme $u_p$ est dite **géométrique** lorsque chaque terme se déduit du précédent en le multipliant par une constante $q$, appelée **raison**.",
"=\\boxed{u_{n+1} = u_n \\times q}"
]
},
{
"id": "t-c1.prop4",
"k": "prop",
"sec": "Rappels : Suites géométriques et arithmétiques",
"q": "Propriété : Terme général suite géométrique",
"a": [
"Pour tout $n$ entier, $n \\geqslant p$ :",
"=\\boxed{u_n = u_p \\times q^{n-p}}",
"Si $p = 0$ :",
"$\\boxed{u_n = u_0 \\times q^n}$",
"Si $p = 1$ :",
"$\\boxed{u_n = u_1 \\times q^{n-1}}$"
]
},
{
"id": "t-c1.prop5",
"k": "prop",
"sec": "Rappels : Suites géométriques et arithmétiques",
"q": "Propriété : Variations",
"a": [
"=\\begin{array}{c|c|c}\\, & \\bm{u_p>0} & \\bm{u_p<0}\\\\ \\hline \\bm{q<0} & \\text{pas monotone} & \\text{pas monotone}\\\\ \\hline \\bm{0<q<1} & \\text{décroissante} & \\text{croissante}\\\\ \\hline \\bm{q=1} & \\text{constante} & \\text{constante}\\\\ \\hline \\bm{q>1} & \\text{croissante} & \\text{décroissante}\\end{array}"
]
},
{
"id": "t-c1.prop6",
"k": "prop",
"sec": "Rappels : Suites géométriques et arithmétiques",
"q": "Propriété : Somme termes consécutifs",
"a": [
"Soit $(u_n)$ géométrique de raison $q \\neq 1$.",
"=\\underbrace{u_0 + u_1 + \\cdots + u_n}_{(n+1) \\text{ termes}} = u_0 \\times \\left( \\dfrac{1 - q^{n+1}}{1 - q} \\right)",
"Cette formule peut se généraliser :",
"=\\boxed{\\sum_{k=p}^{n} u_k = 1^{\\text{er}} \\text{ terme} \\times \\dfrac{1 - q^{\\text{nb termes}}}{1 - q}}"
]
},
{
"id": "t-c1.def3",
"k": "def",
"sec": "Principe de récurrence",
"q": "Définition : Principe de récurrence",
"a": [
"Soit $\\mathcal{P}_n$ une proposition définie $\\forall n\\in\\N$, et soit $n_0 \\in \\N$.",
"1. **(Initialisation) ** Si $\\mathcal{P}_{n_0}$ est vraie,",
"2. **(Hérédité)** et pour tout entier $k \\geq n_0$, si $\\mathcal{P}_k$ est vraie alors $\\mathcal{P}_{k+1}$ est vraie,",
"3. **(Conclusion)** alors $\\mathcal{P}_n$ est vraie pour tout entier $n \\geq n_0$."
]
},
{
"id": "t-c1.def4",
"k": "def",
"sec": "Exemple et rédaction",
"q": "Définition : Suite géométrique définie par une relation de récurrence",
"a": [
"Une suite **géométrique** est une suite pour laquelle chaque terme (autre que le premier) est obtenu en multipliant le précédent par un réel $q$, appelé **raison**.",
"Soit $(u_n)$ une suite géométrique de premier terme $u_0\\in \\R$ et de raison $q\\in \\R$.",
"On peut la définir par : $\\begin{cases}\\bm{u_0\\in\\R}\\\\\\bm{u_{n+1}=u_n\\times q}\\text{ pour tout }n\\in\\N\\end{cases}$"
]
},
{
"id": "t-c1.def5",
"k": "def",
"sec": "Démontrer la monotonie d'une suite par récurrence",
"q": "Définition — Démontrer la monotonie d'une suite par récurrence",
"a": [
"Soit $(u_n)$ une suite.",
"• $(u_n)$ est **croissante** si $\\forall n\\in\\N$, $u_{n+1} \\geqslant u_n$.",
"• $(u_n)$ est **décroissante** si $\\forall n\\in\\N$, $u_{n+1} \\leqslant u_n$.",
"• $(u_n)$ est **constante** si $\\forall n\\in\\N$, $u_{n+1} = u_n$."
]
},
{
"id": "t-c1.def6.1",
"k": "def",
"sec": "Démontrer une majoration, une minoration ou un encadrement par récurrence",
"q": "Définition — Démontrer une majoration, une minoration ou un encadrement par récurrence",
"a": [
"On dit qu'une suite $(u_n)$ définie sur $\\N$ est :",
"• **majorée** s'il existe un réel $M$ tel que, $\\forall n\\in\\N$, $u_n \\leqslant M$.",
"$M$ est appelé un **majorant** de $(u_n)$."
],
"qa": [
"On dit qu'une suite $(u_n)$ définie sur $\\N$ est :",
"• …… s'il existe un réel $M$ tel que, $\\forall n\\in\\N$, $u_n \\leqslant M$."
]
},
{
"id": "t-c1.def6.2",
"k": "def",
"sec": "Démontrer une majoration, une minoration ou un encadrement par récurrence",
"q": "Définition — Démontrer une majoration, une minoration ou un encadrement par récurrence",
"a": [
"On dit qu'une suite $(u_n)$ définie sur $\\N$ est :",
"• **minorée** s'il existe un réel $m$ tel que, $\\forall n\\in\\N$, $m \\leqslant u_n$.",
"$m$ est appelé un **minorant** de $(u_n)$."
],
"qa": [
"On dit qu'une suite $(u_n)$ définie sur $\\N$ est :",
"• …… s'il existe un réel $m$ tel que, $\\forall n\\in\\N$, $m \\leqslant u_n$."
]
},
{
"id": "t-c1.def6.3",
"k": "def",
"sec": "Démontrer une majoration, une minoration ou un encadrement par récurrence",
"q": "Définition — Démontrer une majoration, une minoration ou un encadrement par récurrence",
"a": [
"On dit qu'une suite $(u_n)$ définie sur $\\N$ est :",
"• **bornée** si elle est à la fois majorée et minorée."
],
"qa": [
"On dit qu'une suite $(u_n)$ définie sur $\\N$ est :",
"• …… si elle est à la fois majorée et minorée."
]
}
]
},
{
"id": "t-c2",
"n": 2,
"num": "2",
"title": "Limites de suites",
"cards": [
{
"id": "t-c2.def1",
"k": "def",
"sec": "Suites tendant vers l'infini",
"q": "Définition — Suites tendant vers l'infini",
"a": [
"La suite $(u_n)$ tend vers $+\\infty$ si, pour tout réel $A$, l'intervalle $\\left\\rbrack A\\,;\\,+\\infty \\right\\lbrack$ contient toutes les valeurs $u_n$ à partir d'un certain rang. On note alors $\\bm{\\displaystyle\\lim_{n \\to +\\infty} u_n = +\\infty}$.",
"Autrement dit, $\\displaystyle\\lim_{n \\to +\\infty} u_n = +\\infty \\iff \\forall A \\in\\R$, $\\exists n_0\\in\\N$ tel que, $\\forall n \\geqslant n_0$, $u_n >A$."
]
},
{
"id": "t-c2.exm1",
"k": "exm",
"sec": "Suites tendant vers l'infini",
"qa": [
"Prenons la suite $(u_n)$ définie pour tout $ n\\in\\N$ par $u_n = n^2$ représentée ci-contre.",
"À partir de quel $n\\in\\N$, $u_n>100$ ?"
],
"a": [
"$u_n>100\\iff n^2>100\\iff n>10$ car $n\\in\\N$."
]
},
{
"id": "t-c2.exm2",
"k": "exm",
"sec": "Suites tendant vers l'infini",
"qa": [
"Prenons la suite $(u_n)$ définie pour tout $ n\\in\\N$ par $u_n = n^2$ représentée ci-contre.",
"À partir de quel $n\\in\\N$, $u_n>10000$ ?"
],
"a": [
"$u_n>10000\\iff n^2>10000\\iff n>100$ car $n\\in\\N$."
]
},
{
"id": "t-c2.exm3",
"k": "exm",
"sec": "Suites tendant vers l'infini",
"qa": [
"Prenons la suite $(u_n)$ définie pour tout $ n\\in\\N$ par $u_n = n^2$ représentée ci-contre.",
"Soit $A\\in\\R^+$, à partir de quel $n\\in\\N$, $u_n>A$ ?",
"Que peut-on en conclure ?"
],
"a": [
"$u_n>A\\iff n^2>A\\iff n>\\sqrt{A}$ car $n\\in\\N$. Peut importe le nombre il existe un rang à partir duquel $u_n$ est plus grand, donc $\\lim\\limits_{n \\to +\\infty} u_n=+\\infty$."
]
},
{
"id": "t-c2.def2",
"k": "def",
"sec": "Suites tendant vers l'infini",
"q": "Définition — Suites tendant vers l'infini",
"a": [
"La suite $(u_n)$ tend vers $-\\infty$ si, pour tout réel $A$, l'intervalle $\\left\\rbrack -\\infty\\,;\\,A \\right\\lbrack$ contient toutes les valeurs $u_n$ à partir d'un certain rang.",
"On note alors $\\bm{\\displaystyle\\lim_{n \\to +\\infty} u_n = -\\infty}$."
]
},
{
"id": "t-c2.exm4",
"k": "exm",
"sec": "Suites tendant vers l'infini",
"qa": [
"On considère la suite $(u_n)$ définie pour tout $n \\in\\N$ par $u_n = -3n+1$.",
"Conjecturer la limite de $(u_n)$ en $+\\infty$."
],
"a": [
"$u_0=1$; $u_1=-2$; $u_2=-5$; $u_{10}=-29$; $u_{100}=-299$; ... Il semble que $(u_n)$ tend vers $-\\infty$"
]
},
{
"id": "t-c2.exm5",
"k": "exm",
"sec": "Suites tendant vers l'infini",
"qa": [
"On considère la suite $(u_n)$ définie pour tout $n \\in\\N$ par $u_n = -3n+1$.",
"Démontrer, à l'aide de la définition, que $\\displaystyle\\lim_{n\\to+\\infty} u_n = -\\infty$."
],
"a": [
"Soit $A\\in\\R$. On cherche à prouver l'existence d'un $n_0\\in\\N$ tel que pour tout $n\\geqslant n_0$, $u_n\\leqslant A$.",
"$u_n\\leqslant A\\iff -3n+1\\leqslant A \\iff -3 n \\leqslant A-1 \\iff n \\geqslant \\dfrac{A-1}{-3}$",
"En posant $n_0$ égale à l'entier positif le plus proche supérieur à $\\dfrac{A-1}{-3}$, on a bien pour tout $n\\geqslant n_0$, $u_n\\leqslant A$ donc $\\lim\\limits_{n \\to +\\infty}u_n=-\\infty$"
]
},
{
"id": "t-c2.def3",
"k": "def",
"sec": "Convergence vers un réel",
"q": "Définition : Limite finie",
"a": [
"Une suite $(u_n)$ a pour **limite le réel** $\\ell$ lorsque tout intervalle ouvert contenant $\\ell$ contient tous les termes de la suite à partir d'un certain rang.",
"Autrement dit, $\\displaystyle\\lim_{n \\to +\\infty} u_n = \\ell \\iff \\forall\\varepsilon > 0$, $\\exists n_0\\in\\N$ tel que, $\\forall n \\geqslant n_0$, $u_n \\in \\,]\\ell - \\varepsilon\\,;\\,\\ell + \\varepsilon[$."
]
},
{
"id": "t-c2.exm6",
"k": "exm",
"sec": "Convergence vers un réel",
"qa": [
"On considère la suite $(u_n)$ définie pour tout $n \\in\\N^*$ par $u_n =\\dfrac{1}{n}$.",
"Conjecturer la limite de $(u_n)$ en $+\\infty$."
],
"a": [
"$u_1=1$; $u_2=0,5$; $u_{10}=0,1$; $u_{100}=0,01$; $u_{1000}=0,001$; ... La suite $(u_n)$ semble tendre vers 0"
]
},
{
"id": "t-c2.def4",
"k": "def",
"sec": "Convergence vers un réel",
"q": "Définition — Convergence vers un réel",
"a": [
"• Une suite **convergente** est une suite qui a pour limite un nombre réel $\\ell$.",
"On dit aussi que **la suite converge vers** $\\ell$.",
"• Une suite **divergente** est une suite qui ne converge pas."
]
},
{
"id": "t-c2.prop1",
"k": "prop",
"sec": "Convergence vers un réel",
"q": "Propriété : Unicité de la limite",
"a": [
"Si une suite converge, sa limite est **unique**."
]
},
{
"id": "t-c2.prop2.1",
"k": "prop",
"sec": "Limites de suites usuelles",
"q": "Propriété — Limites de suites usuelles",
"a": [
"Soit $k\\in\\N^*$",
"1. $ \\lim_{n \\to +\\infty} n = +\\infty$"
],
"qa": [
"Soit $k\\in\\N^*$",
"1. $ \\lim_{n \\to +\\infty} n =\\ ?$"
]
},
{
"id": "t-c2.prop2.2",
"k": "prop",
"sec": "Limites de suites usuelles",
"q": "Propriété — Limites de suites usuelles",
"a": [
"Soit $k\\in\\N^*$",
"2. $ \\lim_{n \\to +\\infty} n^k = +\\infty$"
],
"qa": [
"Soit $k\\in\\N^*$",
"2. $ \\lim_{n \\to +\\infty} n^k =\\ ?$"
]
},
{
"id": "t-c2.prop2.3",
"k": "prop",
"sec": "Limites de suites usuelles",
"q": "Propriété — Limites de suites usuelles",
"a": [
"Soit $k\\in\\N^*$",
"3. $ \\lim_{n \\to +\\infty} \\sqrt{n} = +\\infty.$"
],
"qa": [
"Soit $k\\in\\N^*$",
"3. $ \\lim_{n \\to +\\infty} \\sqrt{n} =\\ ?$"
]
},
{
"id": "t-c2.prop2.4",
"k": "prop",
"sec": "Limites de suites usuelles",
"q": "Propriété — Limites de suites usuelles",
"a": [
"Soit $k\\in\\N^*$",
"4. $\\lim_{n \\to +\\infty} \\frac{1}{n} = 0$"
],
"qa": [
"Soit $k\\in\\N^*$",
"4. $\\lim_{n \\to +\\infty} \\frac{1}{n} =\\ ?$"
]
},
{
"id": "t-c2.prop2.5",
"k": "prop",
"sec": "Limites de suites usuelles",
"q": "Propriété — Limites de suites usuelles",
"a": [
"Soit $k\\in\\N^*$",
"5. $ \\lim_{n \\to +\\infty} \\frac{1}{n^k} = 0$"
],
"qa": [
"Soit $k\\in\\N^*$",
"5. $ \\lim_{n \\to +\\infty} \\frac{1}{n^k} =\\ ?$"
]
},
{
"id": "t-c2.prop2.6",
"k": "prop",
"sec": "Limites de suites usuelles",
"q": "Propriété — Limites de suites usuelles",
"a": [
"Soit $k\\in\\N^*$",
"6. $ \\lim_{n \\to +\\infty} \\frac{1}{\\sqrt{n}} = 0$"
],
"qa": [
"Soit $k\\in\\N^*$",
"6. $ \\lim_{n \\to +\\infty} \\frac{1}{\\sqrt{n}} =\\ ?$"
]
},
{
"id": "t-c2.prop3",
"k": "prop",
"sec": "Limites de suites géométriques",
"q": "Propriété : Comportement de $\\bm{(q^n)}$",
"a": [
"=\\begin{array}{c|c|c|c|c}\\text{Valeur de } q & q \\leqslant -1 & -1 < q < 1 & q = 1 & q > 1\\\\ \\hline \\displaystyle\\lim_{n \\to +\\infty} q^n = & \\text{n'existe pas} & 0 & 1 & +\\infty\\end{array}"
]
},
{
"id": "t-c2.exm7",
"k": "exm",
"sec": "Limites de suites géométriques",
"qa": [
"Déterminer si possible les limites des suites $(u_n)$, $(v_n)$ et $(w_n)$ suivantes :",
"$u_n= 2^n$"
],
"a": [
"$2^n$ est de la forme $q^n$ avec $q>1$ donc $\\lim\\limits_{n \\to +\\infty} u_n=+\\infty$."
]
},
{
"id": "t-c2.exm8",
"k": "exm",
"sec": "Limites de suites géométriques",
"qa": [
"Déterminer si possible les limites des suites $(u_n)$, $(v_n)$ et $(w_n)$ suivantes :",
"$v_n= (-5)^n$"
],
"a": [
"$(-5)^n$ est de la forme $q^n$ avec $q\\leqslant -1$ donc $v_n$ diverge."
]
},
{
"id": "t-c2.exm9",
"k": "exm",
"sec": "Limites de suites géométriques",
"qa": [
"Déterminer si possible les limites des suites $(u_n)$, $(v_n)$ et $(w_n)$ suivantes :",
"$w_n =\\dfrac{4^n}{7^n}$"
],
"a": [
"$\\dfrac{4^n}{7^n}=\\left(\\dfrac{4}{7}\\right)^n$ c'est de la forme $q^n$ avec $-1<q<1$ donc $\\lim\\limits_{n \\to +\\infty} w_n=0$."
]
},
{
"id": "t-c2.prop4",
"k": "prop",
"sec": "Somme",
"q": "Propriété — Somme",
"a": [
"=\\begin{array}{c|c|c|c|c|c|c}\\displaystyle\\lim_{n\\to+\\infty} u_n = & \\ell & \\ell & \\ell & +\\infty & -\\infty & +\\infty\\\\ \\hline \\displaystyle\\lim_{n\\to+\\infty} v_n = & \\ell' & +\\infty & -\\infty & +\\infty & -\\infty & -\\infty\\\\ \\hline \\displaystyle\\lim_{n\\to+\\infty} (u_n+v_n) = & \\ell+\\ell' & +\\infty & -\\infty & +\\infty & -\\infty & \\text{F.I.*}\\end{array}"
]
},
{
"id": "t-c2.exm10",
"k": "exm",
"sec": "Somme",
"qa": [
"Calculer la limite de $(u_n)$ définie par $u_n= n^2 + n$."
],
"a": [
"$\\left.\\begin{array}{l} \\lim_{n \\to +\\infty} n^2 =+\\infty \\\\ \\lim_{n \\to +\\infty} n=+\\infty \\end{array}\\right\\} \\xRightarrow{\\text{somme}} \\lim_{n \\to +\\infty} u_n=+\\infty $"
]
},
{
"id": "t-c2.prop5",
"k": "prop",
"sec": "Produit",
"q": "Propriété — Produit",
"a": [
"$\\infty$ désigne $+\\infty$ ou $-\\infty$.",
"=\\begin{array}{c|c|c|c|c}\\displaystyle\\lim_{n\\to+\\infty} u_n = & \\ell & \\ell\\neq 0 & \\infty & 0\\\\ \\hline \\displaystyle\\lim_{n\\to+\\infty} v_n =  & \\ell' & \\infty & \\infty & \\infty\\\\ \\hline \\displaystyle\\lim_{n\\to+\\infty} (u_n \\times v_n) = & \\ell \\times \\ell' & \\text{}\\infty & \\text{}\\infty & \\text{F.I.*}\\end{array}",
"On utilise la **règle du signe d'un produit** pour déterminer s'il s'agit de $+\\infty$ ou de $-\\infty$."
]
},
{
"id": "t-c2.exm11",
"k": "exm",
"sec": "Produit",
"qa": [
"Calculer la limite de $(v_n)$ définie par $v_n= \\left( \\dfrac{1}{\\sqrt{n}} + 1 \\right)(n^2+3)$."
],
"a": [
"$\\left.\\begin{array}{l} \\lim_{n \\to +\\infty} \\dfrac{1}{\\sqrt{n}} + 1 = 1\\\\ \\lim_{n \\to +\\infty} n^2+3=+\\infty \\end{array}\\right\\} \\xRightarrow{\\text{produit}} \\lim_{n \\to +\\infty} v_n=+\\infty$"
]
},
{
"id": "t-c2.prop6",
"k": "prop",
"sec": "Quotient",
"q": "Propriété — Quotient",
"a": [
"$\\infty$ désigne $+\\infty$ ou $-\\infty$.",
"=\\begin{array}{c|c|c|c|c|c|c}\\displaystyle\\lim_{n\\to+\\infty} u_n = & \\ell & \\ell \\neq 0 & \\ell & \\infty & \\infty & 0\\\\ \\hline \\displaystyle\\lim_{n\\to+\\infty} v_n  = & \\ell' \\neq 0 & 0 & \\infty & \\ell & \\infty & 0\\\\ \\hline \\displaystyle\\lim_{n\\to+\\infty} \\dfrac{u_n}{v_n} = & \\dfrac{\\ell}{\\ell'} & \\text{}\\infty & 0 & \\text{}\\infty & \\text{F.I.*} & \\text{F.I.*}\\end{array}",
"On utilise la **règle du signe d'un produit** pour déterminer s'il s'agit de $+\\infty$ ou de $-\\infty$."
]
},
{
"id": "t-c2.exm12",
"k": "exm",
"sec": "Quotient",
"qa": [
"Calculer la limite de $(w_n)$ définie par $w_n= \\dfrac{2}{-n^2-3}$."
],
"a": [
"$\\left.\\begin{array}{rl} &\\lim_{n \\to +\\infty} 2=2\\\\ \\lim_{n \\to +\\infty} n^2 =+\\infty \\Longrightarrow &\\lim_{n \\to +\\infty} -n^2-3=-\\infty \\end{array}\\right\\} \\xRightarrow{\\text{quotient}} \\lim_{n \\to +\\infty} w_n=0^-$"
]
},
{
"id": "t-c2.meth1",
"k": "meth",
"sec": "Méthode pour lever une indétermination",
"q": "Méthode : Factorisation par facteur dominant",
"a": [
"Pour lever une indétermination lors d'un calcul de limite de suite, il est possible certaines fois de factoriser par le facteur dominant."
]
},
{
"id": "t-c2.exm13",
"k": "exm",
"sec": "Méthode pour lever une indétermination",
"qa": [
"Calculer les limites des suites $(u_n)$ et $(v_n)$ suivantes :",
"$u_n= n^2-n-3$"
],
"a": [
"$\\lim_{n \\to +\\infty} n^2=+\\infty$ et $\\lim_{n \\to +\\infty} -n=-\\infty$ c'est donc une forme indéterminée, il faut donc factoriser",
"$u_n=n^2-n-3=n^2-n^2\\times\\dfrac{1}{n}-n^2\\times \\dfrac{3}{n^2}=n^2\\left(1-\\dfrac{1}{n}-\\dfrac{3}{n^2}\\right)\\quad$ avec $\\quad\\lim_{n \\to +\\infty}\\dfrac{1}{n}=\\lim_{n \\to +\\infty} \\dfrac{3}{n^2}=0$ donc",
"$\\left.\\begin{array}{l} \\lim_{n \\to +\\infty} n^2=+\\infty \\\\ \\lim_{n \\to +\\infty} 1-\\dfrac{1}{n}-\\dfrac{3}{n^2} = 1 \\end{array}\\right\\} \\xRightarrow{\\text{produit}} \\lim_{n \\to +\\infty} n^2\\left(1-\\dfrac{1}{n}-\\dfrac{3}{n^2}\\right)=+\\infty \\Longrightarrow \\lim_{n \\to +\\infty} u_n=+\\infty$."
]
},
{
"id": "t-c2.exm14",
"k": "exm",
"sec": "Méthode pour lever une indétermination",
"qa": [
"Calculer les limites des suites $(u_n)$ et $(v_n)$ suivantes :",
"$v_n=\\dfrac{n^2+n}{n^3-1}$"
],
"a": [
"$v_n=\\dfrac{n^2+n}{n^3-1}=\\dfrac{n^2\\left(1+\\dfrac{1}{n}\\right)}{n^3\\left(1-\\dfrac{1}{n^3}\\right)}=\\dfrac{1}{n}\\times\\dfrac{1+\\dfrac{1}{n}}{1-\\dfrac{1}{n^3}}\\quad$ avec $\\quad\\lim_{n \\to +\\infty}1-\\dfrac{1}{n}=\\lim_{n \\to +\\infty}1-\\dfrac{1}{n^3}=1$",
"$\\left.\\begin{array}{l} \\lim_{n \\to +\\infty} \\dfrac{1}{n}=0 \\\\ \\lim_{n \\to +\\infty} \\dfrac{1+\\dfrac{1}{n}}{1-\\dfrac{1}{n^3}} = 1 \\end{array}\\right\\} \\xRightarrow{\\text{produit}} \\lim_{n \\to +\\infty} v_n =0$"
]
},
{
"id": "t-c2.thm1",
"k": "thm",
"sec": "Théorèmes de comparaison",
"q": "Théorème : Minoration d'une suite par une autre",
"a": [
"Soit deux suites $(u_n)$ et $(v_n)$.",
"Si, à partir d'un certain rang, on a :",
"=\\begin{cases} u_n \\geqslant v_n \\\\[4pt] \\displaystyle\\lim_{n \\to +\\infty} v_n = +\\infty \\end{cases} \\quad \\Longrightarrow  \\quad \\lim_{n \\to +\\infty} u_n = +\\infty"
]
},
{
"id": "t-c2.thm2",
"k": "thm",
"sec": "Théorèmes de comparaison",
"q": "Théorème : Majoration d'une suite par une autre",
"a": [
"Soit deux suites $(u_n)$ et $(v_n)$.",
"Si, à partir d'un certain rang, on a :",
"=\\begin{cases} u_n \\leqslant v_n \\\\[4pt] \\displaystyle\\lim_{n \\to +\\infty} v_n = -\\infty \\end{cases} \\quad \\Longrightarrow  \\quad \\lim_{n \\to +\\infty} u_n = -\\infty"
]
},
{
"id": "t-c2.exm15",
"k": "exm",
"sec": "Théorèmes de comparaison",
"qa": [
"Déterminer la limite de la suite $(u_n)$ définie par $u_n= n^2 - (-1)^n $."
],
"a": [
"Pour tout $n\\in\\N$, $(-1)^n\\leqslant 1 \\implies -(-1)^n\\geqslant -1 \\implies n^2-(-1)^n \\geqslant n^2 - 1 $.",
"=\\begin{rcases} u_n \\geqslant n^2-1 \\\\[4pt] \\displaystyle\\lim_{n \\to +\\infty} n^2-1 = +\\infty \\end{rcases} \\quad \\xRightarrow{\\text{minoration}}  \\quad \\lim_{n \\to +\\infty} u_n = +\\infty"
]
},
{
"id": "t-c2.thm3",
"k": "thm",
"sec": "Théorème des gendarmes",
"q": "Théorème : Théorème des gendarmes",
"a": [
"Soit trois suites $(u_n)$, $(v_n)$ et $(w_n)$ et $\\ell$ un nombre réel.",
"Si, à partir d'un certain rang, on a :",
"=\\begin{cases} u_n \\leqslant v_n \\leqslant w_n \\\\[4pt] \\displaystyle\\lim_{n \\to +\\infty} u_n = \\ell \\\\[4pt] \\displaystyle\\lim_{n \\to +\\infty} w_n = \\ell \\end{cases} \\quad \\Longrightarrow \\quad \\lim_{n \\to +\\infty} v_n = \\ell"
]
},
{
"id": "t-c2.exm16",
"k": "exm",
"sec": "Théorème des gendarmes",
"qa": [
"Déterminer la limite de la suite $(v_n)$ définie sur $\\N^*$ par $v_n= 1 + \\dfrac{\\sin(n)}{n}$."
],
"a": [
"Pour tout entier naturel $n \\geqslant 1$,",
"=-1 \\leqslant \\sin(n) \\leqslant 1 \\quad \\implies \\quad  -\\dfrac{1}{n} \\leqslant \\dfrac{\\sin(n)}{n} \\leqslant \\dfrac{1}{n} \\quad  \\implies \\quad  1-\\dfrac{1}{n} \\leqslant 1+\\dfrac{\\sin(n)}{n} \\leqslant1+ \\dfrac{1}{n}",
"On a $\\begin{cases} 1-\\dfrac{1}{n} \\leqslant v_n\\leqslant 1+\\dfrac{1}{n}\\\\[1em] \\lim_{n \\to +\\infty} 1-\\dfrac{1}{n} = 1\\\\[1em] \\lim_{n \\to +\\infty} 1+\\dfrac{1}{n} = 1 \\end{cases} \\implies \\lim\\limits_{n \\to +\\infty} v_n=1 $ d'après le théorème des gendarmes"
]
},
{
"id": "t-c2.thm4",
"k": "thm",
"sec": "Théorème de convergence monotone",
"q": "Théorème : Théorème de convergence monotone (admis)",
"a": [
"• Si une suite est **croissante** et **majorée** alors elle est **convergente**.",
"• Si une suite est **décroissante** et **minorée** alors elle est **convergente**."
]
},
{
"id": "t-c2.exm17",
"k": "exm",
"sec": "Théorème de convergence monotone",
"qa": [
"On considère la suite $(u_n)$ définie pour tout entier naturel $n$ par $u_{n+1} = \\dfrac{1}{3}u_n + 2$ et $u_0 = 2$.",
"En déduire que la suite $(u_n)$ est convergente."
],
"a": [
"La suite $(u_n)$ est croissante et majorée par 3 donc d'après le théorème de la convergence monotone $(u_n)$ converge."
]
}
]
},
{
"id": "t-c3",
"n": 3,
"num": "3",
"title": "Compléments sur la dérivation",
"cards": [
{
"id": "t-c3.prop1",
"k": "prop",
"sec": "\\'Equation de la tangente",
"q": "Propriété — \\'Equation de la tangente",
"a": [
"La tangente à la courbe de $f$ au point $A$ d'abscisse $a$ a pour équation :",
"=\\bm{y=f'(a)(x-a)+f(a)}"
]
},
{
"id": "t-c3.thm1",
"k": "thm",
"sec": "\\'Equation de la tangente",
"q": "Théorème — \\'Equation de la tangente",
"a": [
"Soit une fonction $f$ définie et dérivable sur un intervalle $I$.",
"• Si $f'(x) \\leqslant 0$, alors $f$ est décroissante sur $I$.",
"• Si $f'(x) \\geqslant 0$, alors $f$ est croissante sur $I$."
]
},
{
"id": "t-c3.exm1",
"k": "exm",
"sec": "\\'Equation de la tangente",
"qa": [
"Soit la fonction $f$ définie sur $\\R$ par $f(x) = 2x^3+9x^2+12x-7 $.",
"Déterminer $f'(x)$"
],
"a": [
"$f'(x)=2\\times3x^2+9\\times 2x+12\\times1+0=6x^2+18x+12$"
]
},
{
"id": "t-c3.exm2",
"k": "exm",
"sec": "\\'Equation de la tangente",
"qa": [
"Soit la fonction $f$ définie sur $\\R$ par $f(x) = 2x^3+9x^2+12x-7 $.",
"En déduire le tableau de variation complet de la fonction $f$.",
"(Figure : voir le cours.)"
],
"a": [
"$f(-2)=2(-2)^3+9(-2)^2+12\\times(-2)-7=-11\\quad$ et $\\quad f(-1)=2(-1)^3+9(-1)^2+12\\times(-1)-7=-12$"
]
},
{
"id": "t-c3.exm3",
"k": "exm",
"sec": "\\'Equation de la tangente",
"qa": [
"Soit la fonction $f$ définie sur $\\R$ par $f(x) = 2x^3+9x^2+12x-7 $.",
"Déterminer l'équation de la tangente $T$ à la courbe représentative de $f$ au point d'abscisse $0$."
],
"a": [
"$f(0)=2\\times0^3+9\\times0^2+12\\times0-7=-7 \\quad$ et $\\quad f'(0)=6\\times0^2+18\\times0+12=12$",
"$T:y=f'(0)(x-0)+f(0)=12x-7$"
]
},
{
"id": "t-c3.exm4",
"k": "exm",
"sec": "\\'Equation de la tangente",
"qa": [
"Déterminer la dérivée des fonctions suivantes :",
"$f(x) = (x^2-1)e^x$"
],
"a": [
"$f=u\\times v \\quad$ avec $\\quad\\begin{array}{lll} u(x)=x^2-1& & u'(x)=2x\\\\ v(x)=e^x & & v'(x)=e^x \\end{array}\\quad$ et $\\quad f'=u'v+v'u$",
"[1em]",
"donc $f'(x)=2xe^x+e^x(x^2-1)=(x^2+2x-1)e^x$"
]
},
{
"id": "t-c3.exm5",
"k": "exm",
"sec": "\\'Equation de la tangente",
"qa": [
"Déterminer la dérivée des fonctions suivantes :",
"$f(x)=\\dfrac{2}{1-4x}$"
],
"a": [
"$f=2\\times\\dfrac{1}{v}\\quad$ avec $ \\quad v(x)=1-4x \\quad v'(x)=-4\\quad$ et $\\quad f'=2\\times\\dfrac{-v'}{v^2}$",
"[1em]",
"donc $f'(x)=2\\times\\dfrac{-(-4)}{(1-4x)^2}=\\dfrac{8}{(1-4x)^2}$"
]
},
{
"id": "t-c3.exm6",
"k": "exm",
"sec": "\\'Equation de la tangente",
"qa": [
"Déterminer la dérivée des fonctions suivantes :",
"$f(x) = \\dfrac{3x+5}{2x-10}$"
],
"a": [
"$f=\\dfrac{u}{v}\\quad$ avec $\\quad\\begin{array}{lll} u(x)=3x+5& & u'(x)=3\\\\ v(x)=2x-10 & & v'(x)=2 \\end{array}\\quad$ et $\\quad f'=2\\times\\dfrac{u'v-v'u}{v^2}$",
"[1em]",
"donc $f'(x)=\\dfrac{3(2x-10)-2(3x+5)}{(2x-10)^2}=\\dfrac{6x-30-6x-10}{(2x-10)^2}=\\dfrac{-40}{(2x-10)^2}$"
]
},
{
"id": "t-c3.def1",
"k": "def",
"sec": "Dérivée d'une composée de fonction",
"q": "Définition — Dérivée d'une composée de fonction",
"a": [
"Soient $u$ une fonction définie sur un intervalle $I$ à valeurs dans un intervalle $J$ et $v$ une fonction définie sur l’intervalle $J$.",
"La composée de $v$ par $u$, notée $u \\circ v$, est la fonction définie sur $I$ par :",
"=(u \\circ v)(x) = u(v(x))."
]
},
{
"id": "t-c3.exm7",
"k": "exm",
"sec": "Dérivée d'une composée de fonction",
"qa": [
"Pour chaque paire de fonctions $f$ et $g$, exprimer $(f\\circ g)(x)$ et $(g\\circ f)(x)$.",
"$f(x)=x^4$ et $g(x)=4x+2$"
],
"a": [
"$(f \\circ g)(x) = f(g(x)) = f(4x+2) = (4x+2)^4\\quad$",
"[2em] $\\quad (g \\circ f)(x) = g(f(x)) = g(x^4) = 4x^4 + 2$"
]
},
{
"id": "t-c3.exm8",
"k": "exm",
"sec": "Dérivée d'une composée de fonction",
"qa": [
"Pour chaque paire de fonctions $f$ et $g$, exprimer $(f\\circ g)(x)$ et $(g\\circ f)(x)$.",
"$f(x)=\\cos(x)$ et $g(x)=\\sqrt{x}$"
],
"a": [
"$(f \\circ g)(x) = f(g(x)) = f\\left(\\sqrt{x}\\right) = \\cos\\left(\\sqrt{x}\\right)\\quad$",
"[2em] $\\quad (g \\circ f)(x) = g(f(x)) = g(\\cos(x)) = \\sqrt{\\cos(x)} $"
]
},
{
"id": "t-c3.exm9",
"k": "exm",
"sec": "Dérivée d'une composée de fonction",
"qa": [
"Pour chaque paire de fonctions $f$ et $g$, exprimer $(f\\circ g)(x)$ et $(g\\circ f)(x)$.",
"$f(x)=\\dfrac{-3}{x}$ et $g(x)=2x^2-3$"
],
"a": [
"$(f \\circ g)(x) = f(g(x)) = f\\left(2x^2-3\\right) = \\dfrac{-3}{2x^2-3}\\quad$",
"[2em] $\\quad (g \\circ f)(x) = g(f(x)) = g\\left(\\dfrac{-3}{x}\\right) = 2\\left(\\dfrac{-3}{x}\\right)^2 - 3 = \\dfrac{18}{x^2} - 3 $"
]
},
{
"id": "t-c3.prop2",
"k": "prop",
"sec": "Dérivée d'une composée de fonction",
"q": "Propriété : Dérivée d'une composée de fonction",
"a": [
"Soient $u$ une fonction définie et dérivable sur $I$ à valeurs dans $J$, et $v$ une fonction définie et dérivable sur $J$.",
"Alors la fonction $u \\circ v$ est dérivable sur $I$ et",
"=(u \\circ v)' = v' \\times (u' \\circ v)"
]
},
{
"id": "t-c3.exm10",
"k": "exm",
"sec": "Dérivée d'une composée de fonction",
"qa": [
"Soit $f$ la fonction définie sur $\\R$ par $f(x) = \\sqrt{x^2+1}$.",
"Déterminer $f'(x)$."
],
"a": [
"On écrit $f = u \\circ v\\quad$ avec $\\quad \\begin{array}{ll} u(x) = \\sqrt{x} & u'(x) = \\dfrac{1}{2\\sqrt{x}}\\\\ v(x) = x^2+1 & v'(x) = 2x \\end{array}\\quad $, de sorte que $f(x) = u(v(x))$.",
"$f = v' \\times (u' \\circ v)\\quad$ donc $\\quad f'(x) = v'(x) \\times u'(v(x)) = 2x \\times \\dfrac{1}{2\\sqrt{x^2+1}} = \\dfrac{x}{\\sqrt{x^2+1}}$"
]
},
{
"id": "t-c3.exm11",
"k": "exm",
"sec": "Dérivée d'une composée de fonction",
"qa": [
"Pour chaque fonction $f$ donner sa fonction dérivée.",
"$f(x) = \\mathrm{e}^{x^{2}+5x+7}$"
],
"a": [
"$f=e^u\\quad $ avec $\\quad u(x) = x^2+5x+7\\quad $ et $\\quad u'(x) = 2x+5$.",
"D'après la formule $f' = u'\\mathrm{e}^u$, on obtient $f'(x) = (2x+5)\\,\\mathrm{e}^{x^2+5x+7}$"
]
},
{
"id": "t-c3.exm12",
"k": "exm",
"sec": "Dérivée d'une composée de fonction",
"qa": [
"Pour chaque fonction $f$ donner sa fonction dérivée.",
"$f(x) = \\left(x^{2}+6x+8\\right)^{5}$"
],
"a": [
"$f=u^5 \\quad$ avec $\\quad u(x) = x^2+6x+8\\quad $ et $\\quad u'(x) = 2x+6$.",
"D'après la formule $f' = 5u'u^{5-1}$, on obtient $f'(x) = 5(2x+6)\\left(x^2+6x+8\\right)^4$."
]
},
{
"id": "t-c3.def2",
"k": "def",
"sec": "Dérivée seconde",
"q": "Définition — Dérivée seconde",
"a": [
"Soit $f$ une fonction dérivable sur un intervalle $I$. On note $f'$ sa fonction dérivée.",
"Lorsque $f'$ est dérivable sur $I$, on note $f''$ sa dérivée. $f''$ est appelée la **dérivée seconde** de $f$ sur $I$."
]
},
{
"id": "t-c3.exm13",
"k": "exm",
"sec": "Dérivée seconde",
"qa": [
"Soit $f$ la fonction définie sur $\\R$ par $f(x) = x^3 + 5x + \\mathrm{e}^x$.",
"Déterminer $f'(x)$."
],
"a": [
"$f'(x)=3x^2 + 5 + \\mathrm{e}^x$"
]
},
{
"id": "t-c3.exm14",
"k": "exm",
"sec": "Dérivée seconde",
"qa": [
"Soit $f$ la fonction définie sur $\\R$ par $f(x) = x^3 + 5x + \\mathrm{e}^x$.",
"Déterminer $f''(x)$."
],
"a": [
"$f''(x)=6x + \\mathrm{e}^x$"
]
},
{
"id": "t-c3.def3",
"k": "def",
"sec": "Fonction convexe et fonction concave",
"q": "Définition — Fonction convexe et fonction concave",
"a": [
"Une **corde** est un segment reliant deux points d'une courbe."
]
},
{
"id": "t-c3.def4",
"k": "def",
"sec": "Fonction convexe et fonction concave",
"q": "Définition — Fonction convexe et fonction concave",
"a": [
"Soit une fonction $f$ définie sur un intervalle $I$.",
"• La fonction $f$ est **convexe** sur $I$, si sa courbe est située en dessous de chacune de ses cordes.",
"• La fonction $f$ est **concave** sur $I$, si sa courbe est située au-dessus de chacune de ses cordes."
]
},
{
"id": "t-c3.prop3.1",
"k": "prop",
"sec": "Fonction convexe et fonction concave",
"q": "Propriété — Fonction convexe et fonction concave — Fonction convexe",
"a": [
"Soit $f$ une fonction deux fois dérivable sur un intervalle $I$.",
"Les proposition suivantes sont équivalentes :",
"1. $f$ est convexe sur $I$.",
"2. $f'$ est croissante sur $I$.",
"3. $f''$ est positive sur $I$.",
"4. La courbe $\\mathcal{C}_f$ est située au-dessus de ses tangentes."
]
},
{
"id": "t-c3.prop3.2",
"k": "prop",
"sec": "Fonction convexe et fonction concave",
"q": "Propriété — Fonction convexe et fonction concave — Fonction concave",
"a": [
"Soit $f$ une fonction deux fois dérivable sur un intervalle $I$.",
"Les proposition suivantes sont équivalentes :",
"1. $f$ est concave sur $I$.",
"2. $f'$ est décroissante sur $I$.",
"3. $f''$ est négative sur $I$.",
"4. La courbe $\\mathcal{C}_f$ est située en-dessous de ses tangentes."
]
},
{
"id": "t-c3.exm15",
"k": "exm",
"sec": "Fonction convexe et fonction concave",
"qa": [
"Soit $f$ la fonction définie sur $\\R^*$ par $f(x)=\\dfrac{1}{x}$.",
"Déterminer $f'(x)$ et $f''(x)$"
],
"a": [
"$f'(x)=-\\dfrac{1}{x^2}\\quad $ et $\\quad f''(x)=-\\dfrac{-2x}{(x^2)^2}=\\dfrac{2x}{x^4}$"
]
},
{
"id": "t-c3.exm16",
"k": "exm",
"sec": "Fonction convexe et fonction concave",
"qa": [
"Soit $f$ la fonction définie sur $\\R^*$ par $f(x)=\\dfrac{1}{x}$.",
"Déterminer le signe de $f''(x)$."
],
"a": [
"$x^4>0$ pour tout $x\\in\\R^*$ donc $f''(x)$ est du signe de $2x$ et donc du signe de $x$."
]
},
{
"id": "t-c3.def5",
"k": "def",
"sec": "Point d'inflexion",
"q": "Définition — Point d'inflexion",
"a": [
"Soit une fonction $f$ dérivable sur un intervalle $I$.",
"Un **point d'inflexion** est un point où la courbe traverse sa tangente."
]
},
{
"id": "t-c3.prop4",
"k": "prop",
"sec": "Point d'inflexion",
"q": "Propriété — Point d'inflexion",
"a": [
"Soient $f$ une fonction définie et deux fois dérivable sur un intervalle $I$, $\\mathcal{C}_f$ sa courbe représentative et $a$ un réel appartenant à $I$.",
"• Si $f'$ change de sens de variation en $a$, alors $\\mathcal{C}_f$ admet un point d'inflexion au point d'abscisse $a$.",
"• Si $f''$ s'annule et change de signe en $a$, alors $\\mathcal{C}_f$ admet un point d'inflexion au point d'abscisse $a$."
]
},
{
"id": "t-c3.exm17",
"k": "exm",
"sec": "Point d'inflexion",
"qa": [
"Soit $f$ la fonction définie sur $\\R$ par $f(x)=x^3$.",
"Déterminer $f'(x)$ et $f''(x)$."
],
"a": [
"$f'(x)=3x^2\\quad $ et $ \\quad f''(x)=6x$"
]
},
{
"id": "t-c3.exm18",
"k": "exm",
"sec": "Point d'inflexion",
"qa": [
"On considère la fonction $f$ définie sur $\\R$ par $f(x)=\\mathrm{e}^x$",
"Déterminer $f'(x)$ et $f''(x)$."
],
"a": [
"$f'(x)=\\mathrm{e}^x$ et $f''(x)=\\mathrm{e}^x$"
]
},
{
"id": "t-c3.exm19",
"k": "exm",
"sec": "Point d'inflexion",
"qa": [
"On considère la fonction $f$ définie sur $\\R$ par $f(x)=\\mathrm{e}^x$",
"En déduire la convexité de $f$."
],
"a": [
"$\\forall x\\in\\R,~~\\mathrm{e}^x>0$ donc $f''(x)>0$ sur $\\R$ et $f$ est convexe sur $\\R$"
]
},
{
"id": "t-c3.exm20",
"k": "exm",
"sec": "Point d'inflexion",
"qa": [
"On considère la fonction $f$ définie sur $\\R$ par $f(x)=\\mathrm{e}^x$",
"Déterminer l'équation de tangente à la courbe de $f$ au point d'abscisse 0."
],
"a": [
"$y=f'(0)(x-0)+f(0)=\\mathrm{e}^0(x-0)+\\mathrm{e}^0=1x+1=x+1$"
]
},
{
"id": "t-c3.exm21",
"k": "exm",
"sec": "Point d'inflexion",
"qa": [
"On considère la fonction $f$ définie sur $\\R$ par $f(x)=\\mathrm{e}^x$",
"En déduire que pour tout nombre réel $x$, $\\mathrm{e}^x \\geqslant x+1$."
],
"a": [
"$f$ est convexe donc elle est toujours au dessus de ses tangentes en particulier celle au point d'abscisse 0 donc $\\mathrm{e}^x\\geqslant x+1$"
]
}
]
},
{
"id": "t-c4",
"n": 4,
"num": "4",
"title": "Limites de fonctions",
"cards": [
{
"id": "t-c4.def1",
"k": "def",
"sec": "Limites infinie en l'infini",
"q": "Définition — Limites infinie en l'infini",
"a": [
"La fonction $f$ admet pour limite $+\\infty$ lorsque $x$ tend vers $+\\infty$ si, pour tout réel $A$, l'intervalle $\\left\\rbrack A\\,;\\,+\\infty \\right\\lbrack$ contient toutes les valeurs $f(x)$ dès que $x$ est suffisamment grand. On note alors $\\bm{\\displaystyle\\lim_{x \\to +\\infty} f(x) = +\\infty}$.",
"Autrement dit, $\\displaystyle\\lim_{x \\to +\\infty} f(x) = +\\infty \\iff \\forall A \\in\\R$, $\\exists x_0\\in\\R$ tel que, $\\forall x \\geqslant x_0$, $f(x) >A$."
]
},
{
"id": "t-c4.exm1",
"k": "exm",
"sec": "Limites infinie en l'infini",
"qa": [
"Prenons la fonction $f$ définie pour tout $ x\\in\\R_+$ par $f(x) = x^2$ représentée ci-contre.",
"À partir de quel $x\\in\\R_+$, $f(x)>100$ ?"
],
"a": [
"$f(x)>100\\iff x^2>100\\iff x>\\sqrt{100}\\iff x>10$"
]
},
{
"id": "t-c4.exm2",
"k": "exm",
"sec": "Limites infinie en l'infini",
"qa": [
"Prenons la fonction $f$ définie pour tout $ x\\in\\R_+$ par $f(x) = x^2$ représentée ci-contre.",
"À partir de quel $x\\in\\R_+$, $f(x)>10000$ ?"
],
"a": [
"$f(x)>10000\\iff x^2>10000\\iff x>\\sqrt{10000}\\iff x>100$"
]
},
{
"id": "t-c4.exm3",
"k": "exm",
"sec": "Limites infinie en l'infini",
"qa": [
"Prenons la fonction $f$ définie pour tout $ x\\in\\R_+$ par $f(x) = x^2$ représentée ci-contre.",
"Soit $A\\in\\R^+$, à partir de quel $x\\in\\R$, $f(x)>A$ ?",
"Que peut-on en conclure ?"
],
"a": [
"$f(x)>A\\iff x^2>A\\iff x>\\sqrt{A}$",
"Donc pour tout $A\\in\\R$ en prenant $x_0=\\sqrt{A}$ on a $f(x)>A$ si $x>x_0$, d'où $\\lim\\limits_{x \\to +\\infty}f(x)=+\\infty$"
]
},
{
"id": "t-c4.def2",
"k": "def",
"sec": "Limite finie en l'infini",
"q": "Définition : Limite finie",
"a": [
"Une fonction $f$ a pour **limite le réel** $\\ell$ en $+\\infty$ lorsque tout intervalle ouvert contenant $\\ell$ contient $f(x)$ dès que $x$ est suffisamment grand.",
"Autrement dit, $\\displaystyle\\lim_{x \\to +\\infty} f(x) = \\ell \\iff \\forall\\varepsilon > 0$, $\\exists x_0\\in\\R$ tel que, $\\forall x \\geqslant x_0$, $f(x) \\in \\,]\\ell - \\varepsilon\\,;\\,\\ell + \\varepsilon[$."
]
},
{
"id": "t-c4.def3",
"k": "def",
"sec": "Limite finie en l'infini",
"q": "Définition — Limite finie en l'infini",
"a": [
"Lorsqu'une fonction $f$ a pour limite un réel $\\ell$ en $+\\infty$, on dit que sa courbe représentative admet pour **asymptote horizontale** en $+\\infty$ la droite d'équation $y = \\ell$."
]
},
{
"id": "t-c4.exm4",
"k": "exm",
"sec": "Limite finie en l'infini",
"qa": [
"On considère la fonction $f$, représentée ci-dessous, définie pour tout $x \\in\\R^*$ par $f(x) =\\dfrac{1}{x}+1$.",
"(Figure : voir le cours.)",
"Conjecturer la limite de $f(x)$ en $+\\infty$."
],
"a": [
"La limite de $f$ semble être 1. La courbe se rapprochant par le haut de 1 en ordonnée."
]
},
{
"id": "t-c4.exm5",
"k": "exm",
"sec": "Limite finie en l'infini",
"qa": [
"On considère la fonction $f$, représentée ci-dessous, définie pour tout $x \\in\\R^*$ par $f(x) =\\dfrac{1}{x}+1$.",
"(Figure : voir le cours.)",
"La courbe de la fonction $f$ admet-elle une asymptote horizontale en $+\\infty$.",
"Si oui, donner son équation et tracer l'asymptote."
],
"a": [
"La courbe de la fonction $f$ admet une asymptote horizontale en $+\\infty$ et son équation est $y=1$."
]
},
{
"id": "t-c4.def4.1",
"k": "def",
"sec": "Limite en un réel",
"q": "Définition — Limite en un réel",
"a": [
"Soit $a$ un réel, $f$ une fonction définie au voisinage de $a$ (éventuellement pas en $a$).",
"• Une fonction $f$ a pour limite $+\\infty$ **à droite** en $a$ si tout intervalle de la forme $\\left\\rbrack A\\,;\\,+\\infty \\right\\lbrack$ contient toutes les valeurs de $f(x)$ pour $x$ suffisamment proche de $a$ en restant plus grand que $a$.",
"On note $\\displaystyle\\lim_{x \\to a^{+}} f(x) = +\\infty$ ou $\\displaystyle\\lim_{\\substack{x \\to a \\\\ x > a}} f(x) = +\\infty$."
],
"qa": [
"Soit $a$ un réel, $f$ une fonction définie au voisinage de $a$ (éventuellement pas en $a$).",
"• Une fonction $f$ a pour limite $+\\infty$ …… en $a$ si tout intervalle de la forme $\\left\\rbrack A\\,;\\,+\\infty \\right\\lbrack$ contient toutes les valeurs de $f(x)$ pour $x$ suffisamment proche de $a$ en restant plus grand que $a$."
]
},
{
"id": "t-c4.def4.2",
"k": "def",
"sec": "Limite en un réel",
"q": "Définition — Limite en un réel",
"a": [
"Soit $a$ un réel, $f$ une fonction définie au voisinage de $a$ (éventuellement pas en $a$).",
"• Une fonction $f$ a pour limite $+\\infty$ **à gauche** en $a$ si tout intervalle de la forme $\\left\\rbrack A\\,;\\,+\\infty \\right\\lbrack$ contient toutes les valeurs de $f(x)$ pour $x$ suffisamment proche de $a$ en restant plus petit que $a$.",
"On note $\\displaystyle\\lim_{x \\to a^{-}} f(x) = +\\infty$ ou $\\displaystyle\\lim_{\\substack{x \\to a \\\\ x < a}} f(x) = +\\infty$."
],
"qa": [
"Soit $a$ un réel, $f$ une fonction définie au voisinage de $a$ (éventuellement pas en $a$).",
"• Une fonction $f$ a pour limite $+\\infty$ …… en $a$ si tout intervalle de la forme $\\left\\rbrack A\\,;\\,+\\infty \\right\\lbrack$ contient toutes les valeurs de $f(x)$ pour $x$ suffisamment proche de $a$ en restant plus petit que $a$."
]
},
{
"id": "t-c4.def5",
"k": "def",
"sec": "Limite en un réel",
"q": "Définition — Limite en un réel",
"a": [
"Lorsque la limite de $f$ à droite ou à gauche en un réel $a$ est $+\\infty$ ou $-\\infty$, on dit que la droite d'équation $x = a$ est une **asymptote verticale** à la courbe $\\mathcal{C}_f$."
]
},
{
"id": "t-c4.exm6",
"k": "exm",
"sec": "Limite en un réel",
"qa": [
"Soit $f$ la fonction définie par $f(x)=\\dfrac{1}{x-2}$.",
"Conjecturer les limites à droite et à gauche de $f$ en 2."
],
"a": [
"$ \\lim\\limits_{x \\to 2^-}f(x)=-\\infty \\quad \\text{et} \\quad \\lim\\limits_{x \\to 2^+}f(x)=+\\infty$"
]
},
{
"id": "t-c4.exm7",
"k": "exm",
"sec": "Limite en un réel",
"qa": [
"Soit $f$ la fonction définie par $f(x)=\\dfrac{1}{x-2}$.",
"$\\mathcal{C}_f$ admet-elle une asymptote verticale ?",
"Si oui, donner son équation et tracer l'asymptote."
],
"a": [
"$\\mathcal{C}_f$ admet une asymptote verticale d'équation $x=2$"
]
},
{
"id": "t-c4.prop1",
"k": "prop",
"sec": "Limite en un réel",
"q": "Propriété — Limite en un réel",
"a": [
"Si $f$ admet une même limite $+\\infty$ à gauche et à droite en $a$, c'est-à-dire si",
"=\\lim_{x \\to a^{-}} f(x) = \\lim_{x \\to a^{+}} f(x) = +\\infty",
"alors $f$ admet une limite en $+\\infty$, égale à $\\ell$, et on peut simplifier la notation en écrivant simplement",
"=\\lim_{x \\to a} f(x) = +\\infty."
]
},
{
"id": "t-c4.exm8",
"k": "exm",
"sec": "Limite en un réel",
"qa": [
"On donne ci-dessous la représentation graphique de la fonction $f$.",
"(Figure : voir le cours.)",
"Lire graphiquement les limites en $-\\infty$, en $-4$, en $3$ et en $+\\infty$ et tracer les éventuelles asymptotes."
],
"a": [
"$\\lim\\limits_{x \\to -\\infty}f(x)=2 \\qquad \\lim\\limits_{x \\to -4}f(x)=+\\infty \\qquad \\lim\\limits_{x \\to 3^-}f(x)=-\\infty \\qquad \\lim\\limits_{x \\to 3^+}f(x)=+\\infty \\qquad \\lim\\limits_{x \\to +\\infty}f(x)=2 $"
]
},
{
"id": "t-c4.prop2",
"k": "prop",
"sec": "Limites de fonctions usuelles",
"q": "Propriété — Limites de fonctions usuelles",
"a": [
"=\\begin{array}{c|c|c|c}f(x)= & \\displaystyle\\lim_{x \\to -\\infty} f(x) = & \\displaystyle\\lim_{x \\to +\\infty} f(x) = & \\mathcal{D}_f\\\\ \\hline x & -\\infty & +\\infty & \\R\\\\ \\hline x^2 & +\\infty   & +\\infty & \\R\\\\ \\hline x^n\\text{ (}n\\text{ impair)} & -\\infty   & +\\infty & \\R\\\\ \\hline x^n\\text{ (}n\\text{ pair)} & +\\infty   & +\\infty & \\R\\\\ \\hline \\dfrac{1}{x} & 0^- & 0^+ & \\R^*\\\\ \\hline \\dfrac{1}{x^2} & 0^+   & 0^+ & \\R^*\\\\ \\hline \\dfrac{1}{x^n}\\text{ (}n\\text{ impair)} & 0^-   & 0^+ & \\R^*\\\\ \\hline \\dfrac{1}{x^n}\\text{ (}n\\text{ pair)} & 0^+   & 0^+ & \\R^*\\\\ \\hline \\sqrt{x} & \\text{pas définie} & +\\infty & \\R_+\\\\ \\hline e^x & 0^+ & +\\infty & \\R\\end{array}"
]
},
{
"id": "t-c4.prop3",
"k": "prop",
"sec": "Somme",
"q": "Propriété — Somme",
"a": [
"=\\begin{array}{c|c|c|c|c|c|c}\\displaystyle\\lim_{x\\to\\alpha} f(x) = & \\ell & \\ell & \\ell & +\\infty & -\\infty & +\\infty\\\\ \\hline \\displaystyle\\lim_{x\\to\\alpha} g(x) = & \\ell' & +\\infty & -\\infty & +\\infty & -\\infty & -\\infty\\\\ \\hline \\displaystyle\\lim_{x\\to\\alpha} (f(x)+g(x)) = & \\ell+\\ell' & +\\infty & -\\infty & +\\infty & -\\infty & \\text{F.I.*}\\end{array}"
]
},
{
"id": "t-c4.exm9",
"k": "exm",
"sec": "Somme",
"qa": [
"Déterminer $\\lim\\limits_{x \\to +\\infty} \\left(x^2 + \\dfrac{1}{x}\\right)$."
],
"a": [
"$\\begin{rcases} \\lim\\limits_{x \\to +\\infty} x^2 = +\\infty\\\\ \\lim\\limits_{x \\to +\\infty} \\dfrac{1}{x} =0 \\end{rcases}\\xRightarrow{\\text{Somme}} \\lim\\limits_{x \\to +\\infty} \\left(x^2 + \\dfrac{1}{x}\\right)=+\\infty$"
]
},
{
"id": "t-c4.prop4",
"k": "prop",
"sec": "Produit",
"q": "Propriété — Produit",
"a": [
"$\\infty$ désigne $+\\infty$ ou $-\\infty$.",
"=\\begin{array}{c|c|c|c|c}\\displaystyle\\lim_{x\\to\\alpha} f(x) = & \\ell & \\ell\\neq 0 & \\infty & 0\\\\ \\hline \\displaystyle\\lim_{x\\to\\alpha} g(x) =  & \\ell' & \\infty & \\infty & \\infty\\\\ \\hline \\displaystyle\\lim_{x\\to\\alpha} (f(x) \\times g(x)) = & \\ell \\times \\ell' & \\text{}\\infty & \\text{}\\infty & \\text{F.I.*}\\end{array}",
"On utilise la **règle du signe d'un produit** pour déterminer s'il s'agit de $+\\infty$ ou de $-\\infty$."
]
},
{
"id": "t-c4.exm10",
"k": "exm",
"sec": "Produit",
"qa": [
"Déterminer $\\lim\\limits_{x \\to -\\infty} \\left(-3x \\times (x^2+1)\\right)$."
],
"a": [
"$\\lim\\limits_{x \\to -\\infty} x = -\\infty \\xRightarrow{\\text{Produit}} \\lim\\limits_{x \\to -\\infty} -3x = +\\infty $",
"$\\begin{rcases} \\lim\\limits_{x \\to -\\infty} -3x = +\\infty \\\\ \\lim\\limits_{x \\to -\\infty} x^2+1 = +\\infty \\end{rcases}\\xRightarrow{\\text{Produit}} \\lim\\limits_{x \\to -\\infty} \\left(-3x \\times (x^2+1)\\right) = +\\infty $"
]
},
{
"id": "t-c4.prop5",
"k": "prop",
"sec": "Quotient",
"q": "Propriété — Quotient",
"a": [
"$\\infty$ désigne $+\\infty$ ou $-\\infty$.",
"=\\begin{array}{c|c|c|c|c|c|c}\\displaystyle\\lim_{x\\to\\alpha} f(x) = & \\ell & \\ell \\neq 0 & \\ell & \\infty & \\infty & 0\\\\ \\hline \\displaystyle\\lim_{x\\to\\alpha} g(x)= & \\ell' \\neq 0 & 0 & \\infty & \\ell & \\infty & 0\\\\ \\hline \\displaystyle\\lim_{x\\to\\alpha} \\dfrac{f(x)}{g(x)} = & \\dfrac{\\ell}{\\ell'} & \\text{}\\infty & 0 & \\text{}\\infty & \\text{F.I.*} & \\text{F.I.*}\\end{array}",
"On utilise la **règle du signe d'un produit** pour déterminer s'il s'agit de $+\\infty$ ou de $-\\infty$."
]
},
{
"id": "t-c4.exm11",
"k": "exm",
"sec": "Quotient",
"qa": [
"Déterminer $\\lim\\limits_{x \\to +\\infty} \\dfrac{-5}{x^2-3}$."
],
"a": [
"$\\begin{rcases} \\lim\\limits_{x \\to +\\infty} -5=-5 \\\\ \\lim\\limits_{x \\to +\\infty} x^2-3=+\\infty \\end{rcases}\\xRightarrow{\\text{Quotient}} \\lim\\limits_{x \\to +\\infty} \\dfrac{-5}{x^2-3}=0^-$"
]
},
{
"id": "t-c4.meth1",
"k": "meth",
"sec": "Méthode pour lever une indétermination",
"q": "Méthode : Factorisation par facteur dominant",
"a": [
"Pour lever une indétermination lors d'un calcul de limite de fonction, il est possible certaines fois de factoriser par le facteur dominant."
]
},
{
"id": "t-c4.exm12",
"k": "exm",
"sec": "Méthode pour lever une indétermination",
"qa": [
"Déterminer les limites suivantes :",
"$\\displaystyle\\lim_{x \\to +\\infty} (3x^2 - 2x + 1)$"
],
"a": [
"$ 3x^2-2x+1= x^2\\times 3 -x^2\\times\\dfrac{2}{x} +x^2\\times\\dfrac{1}{x^2}=x^2\\left(3-\\dfrac{2}{x}+\\dfrac{1}{x^2}\\right)$",
"$\\begin{rcases} \\lim\\limits_{x \\to +\\infty} x^2 = +\\infty \\\\ \\lim\\limits_{x \\to +\\infty} \\left(3-\\dfrac{2}{x}+\\dfrac{1}{x^2}\\right) =3 \\end{rcases}\\xRightarrow{\\text{Produit}} \\lim_{x \\to +\\infty} (3x^2 - 2x + 1)=+\\infty $"
]
},
{
"id": "t-c4.exm13",
"k": "exm",
"sec": "Méthode pour lever une indétermination",
"qa": [
"Déterminer les limites suivantes :",
"$\\displaystyle\\lim_{x \\to -\\infty} \\dfrac{x^2 - 2x + 1}{x - 1} $"
],
"a": [
"$\\dfrac{x^2 - 2x + 1}{x - 1} = \\dfrac{x^2\\left(1-\\dfrac{2}{x}+\\dfrac{1}{x^2}\\right)}{x\\left(1-\\dfrac{1}{x}\\right)} =\\dfrac{x^2}{x}\\times \\dfrac{1-\\dfrac{2}{x}+\\dfrac{1}{x^2}}{1-\\dfrac{1}{x}}=x\\times\\dfrac{1-\\dfrac{2}{x}+\\dfrac{1}{x^2}}{1-\\dfrac{1}{x}} $",
"$\\begin{rcases} \\lim\\limits_{x \\to -\\infty} x = -\\infty \\\\[1em] \\begin{rcases} \\lim_{x \\to -\\infty}\\left(1-\\dfrac{2}{x}+\\dfrac{1}{x^2}\\right)=1 \\\\ \\lim_{x \\to -\\infty}\\left(1-\\dfrac{1}{x}\\right)=1 \\end{rcases} \\xRightarrow{\\text{Quotient}} \\lim_{x \\to -\\infty} \\dfrac{1-\\dfrac{2}{x}+\\dfrac{1}{x^2}}{1-\\dfrac{1}{x}}=1 \\end{rcases} \\xRightarrow{\\text{Produit}} \\lim_{x \\to -\\infty} \\dfrac{x^2 - 2x + 1}{x - 1}=-\\infty$"
]
},
{
"id": "t-c4.thm1",
"k": "thm",
"sec": "Théorèmes de comparaison",
"q": "Théorème : Théorème de minoration",
"a": [
"Soit $f$ et $g$ deux fonctions et $I=[A;+\\infty[$.",
"Si pour tout $x\\in I$ on a :",
"=\\begin{cases} f(x) \\geqslant g(x) \\\\[4pt] \\displaystyle\\lim_{x \\to +\\infty} g(x) = +\\infty \\end{cases} \\quad \\Longrightarrow  \\quad \\lim_{x \\to +\\infty} f(x) = +\\infty"
]
},
{
"id": "t-c4.thm2",
"k": "thm",
"sec": "Théorèmes de comparaison",
"q": "Théorème : Théorème de majoration",
"a": [
"Soit $f$ et $g$ deux fonctions et $I=[A;+\\infty[$.",
"Si pour tout $x\\in I$ on a :",
"=\\begin{cases} f(x) \\leqslant g(x) \\\\[4pt] \\displaystyle\\lim_{x \\to +\\infty} g(x) = -\\infty \\end{cases} \\quad \\Longrightarrow  \\quad \\lim_{x \\to +\\infty} f(x) = -\\infty"
]
},
{
"id": "t-c4.thm3",
"k": "thm",
"sec": "Théorème des gendarmes",
"q": "Théorème : Théorème des gendarmes",
"a": [
"Soit $\\ell$ et A des réels et trois fonctions $f$, $g$ et $h$.",
"Si pour tout $x\\in [A;+\\infty[$ on a :",
"=\\begin{cases} f(x) \\leqslant g(x) \\leqslant h(x)\\\\[4pt] \\displaystyle\\lim_{x \\to +\\infty} f(x) = \\ell \\\\[4pt] \\displaystyle\\lim_{x \\to +\\infty} h(x) = \\ell \\end{cases} \\quad \\Longrightarrow \\quad \\lim_{x \\to +\\infty} g(x) = \\ell"
]
},
{
"id": "t-c4.exm14",
"k": "exm",
"sec": "Théorème des gendarmes",
"qa": [
"Déterminer la limite en $+\\infty$ de la fonction définie sur $\\R$ par $f(x) =\\dfrac{2\\cos(x) + 1}{x^2 + 1}$."
],
"a": [
"Pour tout $x\\in\\R$,",
"=-1\\leqslant \\cos(x) \\leqslant 1\\iff -2\\leqslant 2\\cos(x) \\leqslant 2\\iff -1\\leqslant 2\\cos(x)+1 \\leqslant 3\\iff \\dfrac{-1}{x^2 + 1} \\leqslant f(x) \\leqslant \\dfrac{3}{x^2 + 1}",
"$\\begin{rcases} \\dfrac{-1}{x^2 + 1} \\leqslant f(x) \\leqslant \\dfrac{3}{x^2 + 1}\\\\[1em] \\displaystyle\\lim_{x \\to +\\infty} \\dfrac{-1}{x^2 + 1} = 0\\\\[1em] \\displaystyle\\lim_{x \\to +\\infty} \\dfrac{3}{x^2 + 1} = 0 \\end{rcases} \\implies \\lim_{x \\to +\\infty} f(x)=0$ d'après le théorème des gendarmes."
]
},
{
"id": "t-c4.prop6",
"k": "prop",
"sec": "Limite par croissance comparée",
"q": "Propriété — Limite par croissance comparée",
"a": [
"Pour tout $n \\in \\N^*$,",
"1. $\\displaystyle\\lim_{x \\to +\\infty} \\dfrac{\\mathrm{e}^x}{x^n} = +\\infty$",
"2. $\\displaystyle\\lim_{x \\to -\\infty} x^n \\mathrm{e}^x = 0 \\phantom{ \\dfrac{\\mathrm{e}^x}{x^n}}$"
]
},
{
"id": "t-c4.exm15",
"k": "exm",
"sec": "Limite par croissance comparée",
"qa": [
"Déterminer la limite en $+\\infty$ de la fonction définie sur $\\R$ par $g(x) =\\mathrm{e}^x - x$"
],
"a": [
"Pour tout $x\\in\\R$,",
"=g(x)=\\mathrm{e}^x - x =x\\times\\dfrac{\\mathrm{e}^x}{x} - x=x\\left(\\dfrac{\\mathrm{e}^x}{x} -1\\right)",
"$\\begin{rcases} \\lim\\limits_{x \\to +\\infty} x = +\\infty \\\\ \\lim\\limits_{x \\to +\\infty} \\left(\\dfrac{\\mathrm{e}^x}{x} -1\\right) = +\\infty \\end{rcases}\\xRightarrow{\\text{Produit}} \\lim\\limits_{x \\to +\\infty} g(x) = +\\infty $"
]
}
]
},
{
"id": "t-c5",
"n": 5,
"num": "5",
"title": "Variables aléatoires",
"cards": [
{
"id": "t-c5.def1",
"k": "def",
"sec": "Rappels",
"q": "Définition : Probabilité conditionnelle",
"a": [
"La probabilité conditionnelle de $A$ **sachant** $B$, c'est-à-dire la probabilité de l'événement $A$ **sachant** que l'événement $B$ est réalisé est le nombre:",
"$\\bm{P_B(A)= }\\dfrac{\\bm{P(B\\cap A)}}{\\bm{P(B)}}$"
]
},
{
"id": "t-c5.prop1",
"k": "prop",
"sec": "Rappels",
"q": "Propriété : Probabilité totale",
"a": [
"Si $A$ est un événement de probabilité non nulle, alors pour tout $B$ :",
"$ \\bm{P(B) = P(A \\cap B) + P\\left(\\overline{A} \\cap B\\right)} ~~~~\\text{ou}~~~~ \\bm{P(B) = P(A) \\times P_A (B) + P\\left(\\overline{A}\\right) \\times P_{\\overline{A}} (B)}$"
]
},
{
"id": "t-c5.def2",
"k": "def",
"sec": "Succession d'épreuves indépendantes",
"q": "Définition : Succession d'épreuves indépendantes",
"a": [
"On considère une succession de $n$ épreuves. On dit que ces épreuves sont **indépendantes** lorsque la probabilité d'une issue $(x_1\\,;\\,x_2\\,;\\,\\dots\\,;\\,x_n)$ est égale au produit des probabilités de chaque composante $x_i$."
]
},
{
"id": "t-c5.exm1",
"k": "exm",
"sec": "Succession d'épreuves indépendantes",
"qa": [
"Une urne contient 3 boules rouges et 2 boules noires. On tire une boule, on note sa couleur, on la remet dans l'urne, puis on tire une seconde boule.",
"Calculer la probabilité de tirer deux boules rouges."
],
"a": [
"Les tirages étant indépendants : $P(R_1 \\cap R_2) = P(R_1) \\times P(R_2) = \\dfrac{3}{5} \\times \\dfrac{3}{5} = \\dfrac{9}{25}$",
"La probabilité de tirer deux boules rouges est $\\dfrac{9}{25}$."
]
},
{
"id": "t-c5.exm2",
"k": "exm",
"sec": "Succession d'épreuves indépendantes",
"qa": [
"On reprend la même urne (3 boules rouges, 2 boules noires), mais cette fois on ne remet pas la première boule tirée avant le second tirage.",
"Calculer la probabilité de tirer deux boules rouges."
],
"a": [
"$P(R_1 \\cap R_2) = P(R_1) \\times P_{R_1}(R_2) = \\dfrac{3}{5} \\times \\dfrac{2}{4} = \\dfrac{6}{20}=\\dfrac{3}{10}$",
"La probabilité de tirer deux boules rouges est $\\dfrac{3}{10}$."
]
},
{
"id": "t-c5.def3",
"k": "def",
"sec": "\\'Epreuve de Bernoulli",
"q": "Définition : \\'Epreuve de Bernoulli",
"a": [
"Une épreuve de Bernoulli est une expérience aléatoire à deux issues.",
"On attribue généralement les noms suivant aux deux issues :",
"$\\bullet$ Le succès S de probabilité $P(S)=p$.",
"$\\bullet$ L'échec E de probabilité $P(E)=1-p=q$.",
"(Figure : voir le cours.)"
]
},
{
"id": "t-c5.def4",
"k": "def",
"sec": "\\'Epreuve de Bernoulli",
"q": "Définition : Loi de probabilité",
"a": [
"On considère une épreuve de Bernoulli. Soit $X$ une variable aléatoire qui associe le nombre 1 au succès et le nombre 0 à l'échec.",
"La loi suivie par la variable aléatoire $X$ est appelée loi de Bernoulli de paramètre $p$.",
"=\\begin{array}{c|c|c}\\, & \\text{Succès} & \\text{Échec}\\\\ \\hline x_i & \\text{1} & \\text{0}\\\\ \\hline P(X=x_i) & p & q=1-p\\end{array}"
]
},
{
"id": "t-c5.prop2",
"k": "prop",
"sec": "\\'Epreuve de Bernoulli",
"q": "Propriété — \\'Epreuve de Bernoulli",
"a": [
"Soit $X$ une variable aléatoire qui suit une loi de Bernoulli de paramètre $p$.",
"L'espérance mathématique de $X$ est $E(X) = p$.",
"La variance de $X$ est $V(X) = p(1-p)$."
]
},
{
"id": "t-c5.exm3",
"k": "exm",
"sec": "\\'Epreuve de Bernoulli",
"qa": [
"On considère un lancé de dé équilibré à 6 faces. Le joueur gagne si il obtient 2.",
"Quelle est la probabilité de l'événement \"le joueur gagne\" ?"
],
"a": [
"Le dé étant équilibré à 6 faces, la probabilité d'obtenir un 2 est $\\frac{1}{6}$"
]
},
{
"id": "t-c5.exm4",
"k": "exm",
"sec": "\\'Epreuve de Bernoulli",
"qa": [
"On considère un lancé de dé équilibré à 6 faces. Le joueur gagne si il obtient 2.",
"Quelle est la probabilité de l'événement \"le joueur perd\" ?"
],
"a": [
"L'événement « le joueur perd » est l'événement contraire d'obtenir 2 donc sa probabilité est $ 1 - \\dfrac{1}{6} = \\dfrac{5}{6}$"
]
},
{
"id": "t-c5.exm5",
"k": "exm",
"sec": "\\'Epreuve de Bernoulli",
"qa": [
"On considère un lancé de dé équilibré à 6 faces. Le joueur gagne si il obtient 2.",
"Représenter la situation par un arbre de probabilités."
],
"a": [
"(Figure : voir le cours.)"
]
},
{
"id": "t-c5.def5",
"k": "def",
"sec": "Loi binomiale",
"q": "Définition : Schéma de Bernoulli",
"a": [
"Un **schéma de Bernoulli** est la répétition de $n$ épreuves de Bernoulli identiques et indépendantes pour lesquelles la probabilité du succès est $p$."
]
},
{
"id": "t-c5.def6",
"k": "def",
"sec": "Loi binomiale",
"q": "Définition : Loi binomiale",
"a": [
"Soient $n$ un entier naturel non nul et $p$ un réel de l'intervalle $[0\\,;\\,1]$.",
"On note $X$ la variable aléatoire comptant le nombre de succès obtenu lors de $n$ répétitions identiques et indépendantes d'un schéma de Bernoulli dont $p$ est la probabilité du succès.",
"On dit alors que $X$ suit la **loi binomiale** de paramètres $n$ et $p$."
]
},
{
"id": "t-c5.exm6",
"k": "exm",
"sec": "Loi binomiale",
"qa": [
"Un dé à 4 faces non truqué est jeté trois fois de suite.",
"La variable aléatoire $X$ compte le nombre d'apparitions de la face 1.",
"Quelle est la loi suivie par la variable $X$ ?"
],
"a": [
"$X$ la variable aléatoire compte le nombre de succès obtenu lors de $3$ répétitions identiques et indépendantes d'un schéma de Bernoulli dont la probabilité du succès est $\\dfrac{1}{4}=0,25$. Donc $X\\sim\\mtc{B}(3~;~0,25)$"
]
},
{
"id": "t-c5.def7",
"k": "def",
"sec": "Loi binomiale",
"q": "Définition : Coefficient binomial",
"a": [
"On réalise une expérience suivant un schéma de Bernoulli de paramètres $n$ et $p$.",
"Soit un entier naturel $k$ tel que $0 \\leqslant k \\leqslant n$.",
"On appelle **coefficient binomial** ou **combinaison de $k$ parmi $n$**, le nombre de chemins conduisant à $k$ succès parmi $n$ épreuves sur l'arbre représentant l'expérience.",
"Ce nombre se note : $\\binom{n}{k}$"
]
},
{
"id": "t-c5.exm7",
"k": "exm",
"sec": "Loi binomiale",
"qa": [
"Déterminer $\\binom{3}{2}$ grâce à l'exemple précédent."
],
"a": [
"$\\binom{3}{2}$ correspond au nombre de chemins conduisant à 2 succès parmi 3 épreuves.",
"Dans l'exemple précédent, consigne **3.**, on a vu qu'il y avait 3 chemins donc $\\binom{3}{2}=3$."
]
},
{
"id": "t-c5.prop3",
"k": "prop",
"sec": "Loi binomiale",
"q": "Propriété : Loi binomiale et\\boldmath $(X=k)$ \\unboldmath",
"a": [
"Soient $k$ un entier naturel inférieur ou égal à $n$ et $X$ une variable aléatoire qui suit la loi binomiale de paramètres $n$ et $p$. Alors :",
"=\\bm{P(X=k) =} \\binom{\\bm n}{\\bm k} \\bm{p^k (1-p)^{n-k}}"
]
},
{
"id": "t-c5.exm8",
"k": "exm",
"sec": "Loi binomiale",
"qa": [
"On considère $X$ une variable aléatoire suivant une loi binomiale de paramètre $n=6$ et $p=0,2$.",
"Calculer $P(X=4)$."
],
"a": [
"=P(X=4) = \\binom{6}{ 4}\\times 0,2^4\\times (1-0,2)^{6-4}=15\\times 0,2^4\\times 0,8^2=0,01536"
]
},
{
"id": "t-c5.exm9",
"k": "exm",
"sec": "Loi binomiale",
"qa": [
"On considère $X$ une variable aléatoire suivant une loi binomiale de paramètre $n=6$ et $p=0,2$.",
"Calculer $P(X\\leqslant2)$."
],
"a": [
"=\\begin{aligned} P(X\\leqslant2)&=P(X=0)+P(X=1)+P(X=2)\\\\[.5em] & =\\binom{6}{ 0}\\times 0,2^0\\times 0,8^6+\\binom{6}{ 1}\\times 0,2^1\\times 0,8^5+\\binom{6}{ 2}\\times 0,2^2\\times 0,8^4\\\\[.5em] &=0,90112  \\end{aligned}"
]
},
{
"id": "t-c5.prop4",
"k": "prop",
"sec": "Loi binomiale",
"q": "Propriété : Indicateurs",
"a": [
"Soient $n$ un entier naturel strictement positif et $p$ un nombre réel de l'intervalle $[0\\,;\\,1]$.",
"On note $X$ une variable aléatoire qui suit la loi binomiale de paramètres $n$ et $p$.",
"1. L'espérance de $X$ est $\\bm{\\mathbf{E}(X) = np}$.",
"2. La variance de $X$ est $\\bm{\\mathbf{V}(X) = np(1-p)}$.",
"3. L'écart type de $X$ est $\\bm{\\sigma(X) = \\sqrt{np(1-p)}}$."
]
},
{
"id": "t-c5.exm10",
"k": "exm",
"sec": "Loi binomiale",
"qa": [
"On reprend l'exemple précédent.",
"Déterminer $\\E(X)$."
],
"a": [
"$\\E(X)=np=6\\times0,2=1,2$"
]
},
{
"id": "t-c5.exm11",
"k": "exm",
"sec": "Loi binomiale",
"qa": [
"On reprend l'exemple précédent.",
"Déterminer $\\V(X)$."
],
"a": [
"$\\V(X)=np(1-p)=6\\times0,2\\times(1-0,2)=6\\times0,2\\times0,8=0,96$"
]
},
{
"id": "t-c5.exm12",
"k": "exm",
"sec": "Loi binomiale",
"qa": [
"On reprend l'exemple précédent.",
"Déterminer $\\sigma(X)$."
],
"a": [
"$\\sigma(X)=\\sqrt{\\V(X)}=\\sqrt{0,96}\\approx0,98$"
]
}
]
},
{
"id": "t-c6",
"n": 6,
"num": "6",
"title": "Continuité",
"cards": [
{
"id": "t-c6.def1",
"k": "def",
"sec": "Définition continuité",
"q": "Définition : Intuitive",
"a": [
"Une fonction est continue sur un intervalle, si sa courbe représentative peut se tracer sans lever le crayon."
]
},
{
"id": "t-c6.def2",
"k": "def",
"sec": "Définition continuité",
"q": "Définition — Définition continuité",
"a": [
"Soit $f$ une fonction définie sur un intervalle $I$.",
"• Soit $a \\in I$. On dit que $f$ est **continue en $a$** lorsque $\\displaystyle\\lim_{x \\to a} f(x) = f(a)$.",
"• La fonction $f$ est **continue sur $I$** si, pour tout réel $a$ appartenant à $I$, $f$ est continue en $a$."
]
},
{
"id": "t-c6.exm1",
"k": "exm",
"sec": "Définition continuité",
"qa": [
"La fonction $f$ est définie sur $\\R$ par",
"=f(x) =  \\begin{cases} x+6 & \\text{si } x \\leqslant 3 \\\\ x^2 & \\text{si } x > 3 \\end{cases}",
"Cette fonction est-elle continue en $3$ ?"
],
"a": [
"$\\lim\\limits_{x \\to 3^-}x+6=9 \\et \\lim\\limits_{x \\to 3^+}x^2=9 \\et f(3)=3+6=9 \\quad$ donc $f$ est continue en 3"
]
},
{
"id": "t-c6.prop1",
"k": "prop",
"sec": "Définition continuité",
"q": "Propriété — Définition continuité",
"a": [
"Toute fonction **dérivable** sur un intervalle $I$ est **continue** sur $I$."
]
},
{
"id": "t-c6.prop2",
"k": "prop",
"sec": "Définition continuité",
"q": "Propriété — Définition continuité",
"a": [
"Les fonctions usuelles sont continues sur leur intervalle de définition."
]
},
{
"id": "t-c6.prop3",
"k": "prop",
"sec": "Définition continuité",
"q": "Propriété — Définition continuité",
"a": [
"$u$ et $v$ sont deux fonctions continues sur un intervalle $I$.",
"• $\\bm{u+v}$, $\\quad \\bm{u \\times v}$, $\\quad \\bm{u^n}$ ($n \\in \\N$) et $\\bm{e^u}$ sont continues sur $I$.",
"• Si $v$ ne s'annule pas sur $I$, alors $\\dfrac{\\bm u}{\\bm v}$ est continue sur $I$.",
"• Si $u$ est positive sur $I$, alors $\\bm{\\sqrt{u}}$ est continue sur $I$."
]
},
{
"id": "t-c6.exm2",
"k": "exm",
"sec": "Définition continuité",
"qa": [
"Soit $f$ la fonction définie sur $\\left[0\\,;\\,+\\infty\\right[$ par $f(x) = x^2\\sqrt{x}$.",
"Montrer que $f$ est continue sur $\\left[0\\,;\\,+\\infty\\right[$."
],
"a": [
"$f$ est le produit de $x\\mapsto x^2$ et $x\\mapsto\\sqrt{x}$ qui sont des fonctions continues sur $\\R_+$ donc $f$ est continue sur $\\R_+$."
]
},
{
"id": "t-c6.thm1",
"k": "thm",
"sec": "Théorème des valeurs intermédiaires",
"q": "Théorème : Théorème des valeurs intermédiaires",
"a": [
"Si $f$ est continue sur $[a\\,;\\,b]$ alors, pour tout réel $k$ compris entre $f(a)$ et $f(b)$, l'équation $f(x) = k$ admet **au moins** une solution dans $[a\\,;\\,b]$."
]
},
{
"id": "t-c6.exm3",
"k": "exm",
"sec": "Théorème des valeurs intermédiaires",
"qa": [
"On considère la fonction $f$ définie sur $\\R$ par $f(x)=x^3-4x^2+6$.",
"Démontrer que l'équation $f(x)=2$ admet au moins une solution sur $\\intervalleff{-1}{4}$."
],
"a": [
"$f(-1)=(-1)^3-4\\times(-1)^2+6=-1-4+6=1 \\et f(4)=4^3-4\\times4^2+6=64-64+6=6$",
"$f$ est continue sur $[-1;4]$ et $f(-1)<2<f(4)$ donc d'après le théorème des valeurs intermédiaires $f(x)=2$ admet au moins une solution."
]
},
{
"id": "t-c6.cor1",
"k": "cor",
"sec": "Théorème des valeurs intermédiaires",
"q": "Corollaire : Théorème de la bijection",
"a": [
"Si $f$ est continue et strictement monotone sur $[a\\,;\\,b]$ alors, pour tout réel $k$ compris entre $f(a)$ et $f(b)$, l'équation $f(x) = k$ admet une **unique** solution dans $[a\\,;\\,b]$."
]
},
{
"id": "t-c6.exm4",
"k": "exm",
"sec": "Théorème des valeurs intermédiaires",
"qa": [
"Soit $f$ la fonction définie sur $\\R$ par $f(x) = \\mathrm{e}^x - 2$.",
"Calculer $f'(x)$."
],
"a": [
"$f'(x)=\\e^x$"
]
},
{
"id": "t-c6.exm5",
"k": "exm",
"sec": "Théorème des valeurs intermédiaires",
"qa": [
"Soit $f$ la fonction définie sur $\\R$ par $f(x) = \\mathrm{e}^x - 2$.",
"En déduire le sens de variation de $f$."
],
"a": [
"$\\forall x\\in\\R$, $\\e^x>0$ donc $f$ strictement croissante sur $\\R$."
]
},
{
"id": "t-c6.exm6",
"k": "exm",
"sec": "Théorème des valeurs intermédiaires",
"qa": [
"Soit $f$ la fonction définie sur $\\R$ par $f(x) = \\mathrm{e}^x - 2$.",
"Déterminer avec la calculatrice un encadrement décimal de $\\alpha$ à $10^{-2}$ près."
],
"a": [
"À la calculatrice on a $0,69<\\alpha<0,70$"
]
},
{
"id": "t-c6.prop4",
"k": "prop",
"sec": "Application aux suites",
"q": "Propriété — Application aux suites",
"a": [
"Si la suite $(u_n)$ converge vers $\\ell$ et si la fonction $f$ est continue en $\\ell$, alors :",
"=\\bm{\\lim_{n \\to +\\infty} f(u_n) = f(\\ell)}"
]
},
{
"id": "t-c6.thm2",
"k": "thm",
"sec": "Application aux suites",
"q": "Théorème : Théorème du point fixe",
"a": [
"Soient $f$ une fonction définie et **continue** sur un intervalle I dans lui-même et $(u_n)$ la suite définie par un réel $u_0 \\in \\text{I}$ et, pour tout $n \\in \\N$, $\\bm{u_{n+1} = f(u_n)}$.",
"Si $(u_n)$ **converge** vers $\\ell \\in \\text{I}$, alors $\\bm{\\ell=f(\\ell)}$."
]
},
{
"id": "t-c6.exm7",
"k": "exm",
"sec": "Application aux suites",
"qa": [
"Soit $(u_n)$ la suite définie pour tout $n\\in\\N$ par $u_{n+1}=0,5u_n+3$ avec $u_0=1$.",
"La fonction $f$ définie sur $\\R$ par $f(x)=0,5x+3$ est représentée ci-contre.",
"Quelle semble être la limite de $(u_n)$ ?"
],
"a": [
"La limite de $u_n$ semble être 6."
]
}
]
},
{
"id": "t-c7",
"n": 7,
"num": "7",
"title": "Logarithme népérien",
"cards": [
{
"id": "t-c7.prop1",
"k": "prop",
"sec": "Rappels",
"q": "Propriété — Rappels",
"a": [
"La fonction exponentielle est définie, continue, dérivable, strictement croissante et convexe sur $\\R$.",
"On a :",
"=(\\mathrm{e}^x)' = \\mathrm{e}^x"
]
},
{
"id": "t-c7.prop2.1",
"k": "prop",
"sec": "Rappels",
"q": "Propriété — Rappels",
"a": [
"• $\\mathrm{e}^0 = 1$"
],
"qa": [
"• $\\mathrm{e}^0 =\\ ?$"
]
},
{
"id": "t-c7.prop2.2",
"k": "prop",
"sec": "Rappels",
"q": "Propriété — Rappels",
"a": [
"• $ \\mathrm{e}^1 = \\mathrm{e}$"
],
"qa": [
"• $ \\mathrm{e}^1 =\\ ?$"
]
},
{
"id": "t-c7.prop2.3",
"k": "prop",
"sec": "Rappels",
"q": "Propriété — Rappels",
"a": [
"• $\\mathrm{e}^{x+y} = \\mathrm{e}^x \\mathrm{e}^y $"
],
"qa": [
"• $\\mathrm{e}^{x+y} =\\ ?$"
]
},
{
"id": "t-c7.prop2.4",
"k": "prop",
"sec": "Rappels",
"q": "Propriété — Rappels",
"a": [
"• $ \\mathrm{e}^{x-y} = \\dfrac{\\mathrm{e}^x}{\\mathrm{e}^y} $"
],
"qa": [
"• $ \\mathrm{e}^{x-y} =\\ ?$"
]
},
{
"id": "t-c7.prop2.5",
"k": "prop",
"sec": "Rappels",
"q": "Propriété — Rappels",
"a": [
"• $ \\mathrm{e}^{-x} = \\dfrac{1}{\\mathrm{e}^x} $"
],
"qa": [
"• $ \\mathrm{e}^{-x} =\\ ?$"
]
},
{
"id": "t-c7.prop2.6",
"k": "prop",
"sec": "Rappels",
"q": "Propriété — Rappels",
"a": [
"• $ (\\mathrm{e}^x)^n = \\mathrm{e}^{nx}, \\text{ avec } n \\in \\N$"
],
"qa": [
"• $ (\\mathrm{e}^x)^n =\\ ?$"
]
},
{
"id": "t-c7.prop2.7",
"k": "prop",
"sec": "Rappels",
"q": "Propriété — Rappels",
"a": [
"• $\\mathrm{e}^a = \\mathrm{e}^b \\Leftrightarrow a = b $"
],
"qa": [
"• $\\mathrm{e}^a = \\mathrm{e}^b \\Leftrightarrow a =\\ ?$"
]
},
{
"id": "t-c7.def1",
"k": "def",
"sec": "Définition du logarithme népérien",
"q": "Définition : Logarithme népérien",
"a": [
"Pour tout nombre $a$ strictement positif, on appelle **logarithme népérien** de $a$ l'unique solution réelle de l'équation $\\mathrm{e}^x = a$. Autrement dit,",
"=\\mathbf{e}^x = a \\iff x = \\ln(a)"
]
},
{
"id": "t-c7.exm1",
"k": "exm",
"sec": "Définition du logarithme népérien",
"qa": [
"Déterminer les valeurs suivantes :",
"$\\ln(1)$"
],
"a": [
"$x=\\ln(1)\\iff\\e^x=1\\iff \\e^x=\\e^0\\iff x=0 \\donc \\ln(1)=0$"
]
},
{
"id": "t-c7.exm2",
"k": "exm",
"sec": "Définition du logarithme népérien",
"qa": [
"Déterminer les valeurs suivantes :",
"$\\ln(\\mathrm{e})$"
],
"a": [
"$x=\\ln(\\e)\\iff\\e^x=\\e\\iff \\e^x=\\e^1\\iff x=1 \\donc \\ln(\\e)=1$"
]
},
{
"id": "t-c7.def2",
"k": "def",
"sec": "Définition du logarithme népérien",
"q": "Définition — Définition du logarithme népérien",
"a": [
"On appelle **fonction logarithme népérien** la fonction $f$ définie, pour tout $x \\in \\left\\rbrack 0\\,;\\,+\\infty \\right\\lbrack$, par $f(x) = \\ln(x)$."
]
},
{
"id": "t-c7.prop3",
"k": "prop",
"sec": "Définition du logarithme népérien",
"q": "Propriété — Définition du logarithme népérien",
"a": [
"1. Pour tout $x \\in \\left\\rbrack 0\\,;\\,+\\infty \\right\\lbrack$, on a:",
"=\\mathbf{e}^{\\ln(x)} = x",
"2. Pour tout $x \\in \\R$, on a :",
"=\\ln\\left(\\mathbf{e}^x\\right) = x"
]
},
{
"id": "t-c7.exm3",
"k": "exm",
"sec": "Définition du logarithme népérien",
"qa": [
"Résoudre dans $\\R$ l'équation $\\mathrm{e}^{3x+5} = 2$."
],
"a": [
"$\\mathrm{e}^{3x+5} = 2 \\iff \\ln\\left(\\mathrm{e}^{3x+5}\\right)=\\ln(2)\\iff3x+5=\\ln(2)\\iff3x=\\ln(2)-5\\iff x=\\dfrac{\\ln(2)-5}{3}$"
]
},
{
"id": "t-c7.prop4",
"k": "prop",
"sec": "Propriétés algébriques",
"q": "Propriété : relation fonctionnelle",
"a": [
"Pour tous nombres réels $x$ et $y$ strictement positifs :",
"=\\ln(x \\times y) = \\ln(x) + \\ln(y)"
]
},
{
"id": "t-c7.prop5",
"k": "prop",
"sec": "Propriétés algébriques",
"q": "Propriété — Propriétés algébriques",
"a": [
"Pour tous nombres réels $x$ et $y$ strictement positifs et pour tout nombre entier relatif $n$, on a :",
"• $\\ln\\left(\\dfrac{1}{x}\\right) = -\\ln(x)$",
"• $\\ln\\left(\\dfrac{x}{y}\\right) = \\ln(x) - \\ln(y)$",
"• $\\ln\\left(\\sqrt{x}\\right) = \\dfrac{1}{2}\\ln(x)$",
"• $\\ln\\left(x^n\\right) = n\\ln(x)$"
]
},
{
"id": "t-c7.exm4",
"k": "exm",
"sec": "Propriétés algébriques",
"qa": [
"Exprimer en fonction de $\\ln(2)$ chacun des nombres réels suivants.",
"1. $\\ln(4)$",
"2. $\\ln\\left(\\dfrac{1}{2}\\right)$"
],
"a": [
"$\\ln(4)=\\ln(2\\times2)=\\ln(2)+\\ln(2)=2\\ln(2)$",
"$\\ln\\left(\\dfrac{1}{2}\\right)=-\\ln(2)$"
]
},
{
"id": "t-c7.prop6",
"k": "prop",
"sec": "Étude de la fonction logarithme népérien",
"q": "Propriété : Dérivée",
"a": [
"La fonction logarithme népérien est dérivable sur $\\left\\rbrack 0\\,;\\,+\\infty \\right\\lbrack$.",
"=(\\ln(x))' = \\dfrac{1}{x}"
]
},
{
"id": "t-c7.prop7",
"k": "prop",
"sec": "Étude de la fonction logarithme népérien",
"q": "Propriété — Étude de la fonction logarithme népérien",
"a": [
"La fonction logarithme népérien est **continue** et **strictement croissante** sur $\\left\\rbrack 0\\,;\\,+\\infty \\right\\lbrack$."
]
},
{
"id": "t-c7.prop8",
"k": "prop",
"sec": "Étude de la fonction logarithme népérien",
"q": "Propriété — Étude de la fonction logarithme népérien",
"a": [
"La fonction logarithme népérien est **concave** sur $\\left\\rbrack 0\\,;\\,+\\infty \\right\\lbrack$."
]
},
{
"id": "t-c7.prop9",
"k": "prop",
"sec": "Étude de la fonction logarithme népérien",
"q": "Propriété — Étude de la fonction logarithme népérien",
"a": [
"Si $u$ est une fonction dérivable et strictement positive sur un intervalle $I$, alors la fonction $\\ln(u)$ est dérivable sur $I$.",
"=\\bigl(\\ln(u)\\bigr)' = \\dfrac{u'}{u}"
]
},
{
"id": "t-c7.exm5",
"k": "exm",
"sec": "Étude de la fonction logarithme népérien",
"qa": [
"Résoudre $4^n>10000$ avec $n\\in\\N$."
],
"a": [
"$4^n>10000\\iff \\ln(4^n)>\\ln(10000)$ car ln est strictement croissante",
"donc $ n\\ln(4)>\\ln(10000) \\iff n > \\dfrac{\\ln(10000)}{\\ln(4)}\\approx6,64$ car $\\quad \\ln(4)>0$",
"donc $n\\geqslant7$."
]
},
{
"id": "t-c7.exm6",
"k": "exm",
"sec": "Étude de la fonction logarithme népérien",
"qa": [
"Soit la fonction $f$ définie, pour tout $x \\in \\left\\rbrack 0\\,;\\,+\\infty \\right\\lbrack$, par $f(x) = x\\ln(x)$.",
"Déterminer $f'(x)$."
],
"a": [
"$f=uv \\avec \\begin{array}{ll} u(x)=x & u'(x)=1\\\\ v(x)=\\ln(x)& v'(x)=\\dfrac{1}{x} \\end{array} \\et f'=u'v+v'u$",
"$f'(x)=1\\ln(x)+x\\times\\dfrac{1}{x}=\\ln(x)+1$"
]
},
{
"id": "t-c7.exm7",
"k": "exm",
"sec": "Étude de la fonction logarithme népérien",
"qa": [
"Soit la fonction $f$ définie, pour tout $x \\in \\left\\rbrack 0\\,;\\,+\\infty \\right\\lbrack$, par $f(x) = x\\ln(x)$.",
"Déterminer le signe de $f'(x)$ sur $\\R^*_+$."
],
"a": [
"$f'(x)\\geqslant0 \\iff \\ln(x)+1\\geqslant0 \\iff \\ln(x)\\geqslant-1 \\iff \\e^{\\ln(x)}\\geqslant\\e^{-1} \\iff x\\geqslant\\e^{-1}$",
"$f'(x)$ est négatif sur $\\intervalleoo{0}{\\e^{-1}}$ et positif sur $\\intervallefo{\\e^{-1}}{+\\infty}$."
]
},
{
"id": "t-c7.exm8",
"k": "exm",
"sec": "Étude de la fonction logarithme népérien",
"qa": [
"Soit la fonction $f$ définie, pour tout $x \\in \\left\\rbrack 0\\,;\\,+\\infty \\right\\lbrack$, par $f(x) = x\\ln(x)$.",
"Dresser le tableau de variations de $f$."
],
"a": [
"$f\\left(\\e^{-1}\\right)=\\e^{-1}\\ln\\left(\\e^{-1}\\right)=\\e^{-1}\\times(-1)=-\\e^{-1}$"
]
},
{
"id": "t-c7.prop10",
"k": "prop",
"sec": "Étude de la fonction logarithme népérien",
"q": "Propriété : Limites",
"a": [
"• $\\displaystyle\\lim_{x \\to 0^+} \\ln(x) = -\\infty$",
"• $\\displaystyle\\lim_{x \\to +\\infty} \\ln(x) = +\\infty$"
]
},
{
"id": "t-c7.prop11.1",
"k": "prop",
"sec": "Étude de la fonction logarithme népérien",
"q": "Propriété : Croissances comparées",
"a": [
"Pour tout entier naturel $n$ strictement positif :",
"• $\\displaystyle\\lim_{x \\to 0^+} x^n \\ln(x) = 0$"
],
"qa": [
"Pour tout entier naturel $n$ strictement positif :",
"• $\\displaystyle\\lim_{x \\to 0^+} x^n \\ln(x) =\\ ?$"
]
},
{
"id": "t-c7.prop11.2",
"k": "prop",
"sec": "Étude de la fonction logarithme népérien",
"q": "Propriété : Croissances comparées",
"a": [
"Pour tout entier naturel $n$ strictement positif :",
"• $\\displaystyle\\lim_{x \\to +\\infty} \\dfrac{\\ln(x)}{x^n} = 0$"
],
"qa": [
"Pour tout entier naturel $n$ strictement positif :",
"• $\\displaystyle\\lim_{x \\to +\\infty} \\dfrac{\\ln(x)}{x^n} =\\ ?$"
]
},
{
"id": "t-c7.prop11.3",
"k": "prop",
"sec": "Étude de la fonction logarithme népérien",
"q": "Propriété : Croissances comparées",
"a": [
"Pour tout entier naturel $n$ strictement positif :",
"• $\\displaystyle\\lim_{x \\to 0^+} x \\ln(x) = 0$"
],
"qa": [
"Pour tout entier naturel $n$ strictement positif :",
"• $\\displaystyle\\lim_{x \\to 0^+} x \\ln(x) =\\ ?$"
]
},
{
"id": "t-c7.prop11.4",
"k": "prop",
"sec": "Étude de la fonction logarithme népérien",
"q": "Propriété : Croissances comparées",
"a": [
"Pour tout entier naturel $n$ strictement positif :",
"• $\\displaystyle\\lim_{x \\to +\\infty} \\dfrac{\\ln(x)}{x} = 0$"
],
"qa": [
"Pour tout entier naturel $n$ strictement positif :",
"• $\\displaystyle\\lim_{x \\to +\\infty} \\dfrac{\\ln(x)}{x} =\\ ?$"
]
}
]
},
{
"id": "t-c8",
"n": 8,
"num": "8",
"title": "Géométrie vectorielle dans l’espace",
"cards": [
{
"id": "t-c8.prop1",
"k": "prop",
"sec": "Positions relatives de droites",
"q": "Propriété — Positions relatives de droites",
"a": [
"Deux droites de l'espace sont soit coplanaires (dans un même plan) soit non coplanaires."
]
},
{
"id": "t-c8.prop2",
"k": "prop",
"sec": "Positions relatives d'une droite et d'un plan",
"q": "Propriété — Positions relatives d'une droite et d'un plan",
"a": [
"Une droite et un plan de l'espace sont soit sécants soit parallèles."
]
},
{
"id": "t-c8.prop3",
"k": "prop",
"sec": "Positions relatives de plans",
"q": "Propriété — Positions relatives de plans",
"a": [
"Deux plans de l'espace sont soit sécants soit parallèles."
]
},
{
"id": "t-c8.def1",
"k": "def",
"sec": "Définitions",
"q": "Définition : Vecteur de l'espace",
"a": [
"À tout couple de points $(A\\,;\\,B)$ de l'espace, on associe un vecteur $\\vect{AB}$ caractérisé par :",
"• une **direction** (celle de la droite $(AB)$) ;",
"• un **sens** (de $A$ vers $B$) ;",
"• une **norme**, notée $\\left\\|\\vect{AB}\\right\\|$, égale à la longueur $AB$.",
"Comme dans le plan, deux vecteurs $\\vect{u}$ et $\\vect{v}$ sont égaux s'ils ont même direction, même sens et même norme."
]
},
{
"id": "t-c8.def2",
"k": "def",
"sec": "Définitions",
"q": "Définition : Translation",
"a": [
"La translation de vecteur $\\vect{u}$ est l'application qui, à tout point $M$ de l'espace, associe le point $M'$ tel que $\\vect{MM'} = \\vect{u}$."
]
},
{
"id": "t-c8.exm1",
"k": "exm",
"sec": "Définitions",
"qa": [
"On considère le cube $\\mathit{ABCDEFGH}$ représenté ci-contre.",
"Représenter deux vecteurs égaux."
],
"a": [
"$\\vect{AB}=\\vect{EF}$ comme représentés.",
"$\\vect{AH}$ et $\\vect{BG}$ auraient pu être un autre choix ou encore $\\vect{BD}$ et $\\vect{FH}$.",
"Il y a encore d'autres couples de vecteurs possibles."
]
},
{
"id": "t-c8.def3",
"k": "def",
"sec": "Opérations et colinéarité",
"q": "Définition — Opérations et colinéarité",
"a": [
"$\\vect{AB}$ est un représentant de $\\vect{u}$ et $\\vect{AC}$ est un représentant de $\\vect{v}$.",
"La **somme** $\\vect{u} + \\vect{v}$ est un vecteur $\\vect{w}$ de représentant $\\vect{AD}$ tel que $\\mathit{ABDC}$ est un parallélogramme."
]
},
{
"id": "t-c8.exm2",
"k": "exm",
"sec": "Opérations et colinéarité",
"qa": [
"Représenter $\\vect{u}+\\vect{v}$."
],
"a": [
"On met bout à bout les vecteurs $\\vect{u}$ et $\\vect{v}$ pour former la somme.",
"Ici $AB=BD$ et $CD=AB$, donc $\\mathit{ABDC}$ est un parallèlogramme"
]
},
{
"id": "t-c8.def4",
"k": "def",
"sec": "Opérations et colinéarité",
"q": "Définition — Opérations et colinéarité",
"a": [
"$\\vect{u}$ est un vecteur non nul de l'espace et $k$ est un nombre réel non nul.",
"Le **produit du vecteur $\\vect{u}$ par le nombre réel $k$** est le vecteur $k\\vect{u}$ de l'espace, tel que :",
"• $\\vect{u}$ et $k\\vect{u}$ ont la même direction ;",
"• $\\vect{u}$ et $k\\vect{u}$ ont le même sens si $k > 0$, sont de sens contraire si $k < 0$ ;",
"• la norme de $k\\vect{u}$ est $|k| \\times \\left\\|\\vect{u}\\right\\|$."
]
},
{
"id": "t-c8.def5",
"k": "def",
"sec": "Opérations et colinéarité",
"q": "Définition — Opérations et colinéarité",
"a": [
"Soient $\\vect{u}$ et $\\vect{v}$ deux vecteurs de l'espace.",
"On dit que $\\vect{u}$ et $\\vect{v}$ sont **colinéaires** s'il existe un réel $k$ tel que $\\vect{u} = k\\vect{v}$ ou $\\vect{v} = k\\vect{u}$."
]
},
{
"id": "t-c8.prop4",
"k": "prop",
"sec": "Opérations et colinéarité",
"q": "Propriété : Relation de Chasles",
"a": [
"Si $A$, $B$ et $C$ sont des points de l'espace, alors",
"=\\vect{AB} + \\vect{BC} = \\vect{AC}"
]
},
{
"id": "t-c8.prop5",
"k": "prop",
"sec": "Opérations et colinéarité",
"q": "Propriété : Règles de calcul",
"a": [
"$\\vect{u}$ et $\\vect{v}$ sont des vecteurs de l'espace ; $k$ et $h$ sont des nombres réels.",
"• $k(\\vect{u} + \\vect{v}) = k\\vect{u} + k\\vect{v}$",
"• $k\\vect{u} + h\\vect{u} = (k+h)\\vect{u}$",
"• $k(h\\vect{u}) = k \\times h\\vect{u}$"
]
},
{
"id": "t-c8.def6",
"k": "def",
"sec": "Combinaison linéaire et vecteurs coplanaires",
"q": "Définition : Combinaison linéaire",
"a": [
"Soient $\\vect{u_1}, \\vect{u_2}, \\ldots, \\vect{u_n}$ des vecteurs de l'espace et $k_1, k_2, \\ldots, k_n$ des réels.",
"Le vecteur $ \\vect{v} = k_1\\vect{u_1} + k_2\\vect{u_2} + \\cdots + k_n\\vect{u_n} $ est appelé combinaison linéaire des vecteurs $\\vect{u_1}, \\ldots, \\vect{u_n}$."
]
},
{
"id": "t-c8.def7",
"k": "def",
"sec": "Combinaison linéaire et vecteurs coplanaires",
"q": "Définition : Vecteurs coplanaires",
"a": [
"$\\vect{u}$, $\\vect{v}$ et $\\vect{w}$ sont des vecteurs de l'espace.",
"$O$, $A$, $B$ et $C$ sont des points tels que $\\vect{u} = \\vect{OA}$, $\\vect{v} = \\vect{OB}$ et $\\vect{w} = \\vect{OC}$.",
"Les vecteurs $\\vect{u}$, $\\vect{v}$ et $\\vect{w}$ sont dits **coplanaires** si les points $O$, $A$, $B$ et $C$ sont coplanaires (c'est-à-dire dans un même plan)."
]
},
{
"id": "t-c8.prop6",
"k": "prop",
"sec": "Combinaison linéaire et vecteurs coplanaires",
"q": "Propriété — Combinaison linéaire et vecteurs coplanaires",
"a": [
"$\\vect{u}$ et $\\vect{v}$ sont deux vecteurs de l'espace non colinéaires.",
"Les vecteurs $\\vect{u}$, $\\vect{v}$ et $\\vect{w}$ sont **coplanaires** si et seulement si $\\vect{w}$ est combinaison linéaire de $\\vect{u}$ et $\\vect{v}$, autrement dit, si et seulement s'il existe des nombres réels $a$ et $b$ tels que $\\vect{w} = a\\vect{u} + b\\vect{v}$."
]
},
{
"id": "t-c8.exm3",
"k": "exm",
"sec": "Combinaison linéaire et vecteurs coplanaires",
"qa": [
"Soit $\\mathit{ABCDEFGH}$ le cube représenté ci-contre et $M$ le milieu de $[AC]$.",
"Montrer que $\\vect{u}$, $\\vect{v}$ et $\\vect{w}$ sont coplanaires."
],
"a": [
"$\\vect{w}=\\vect{CE}=\\vect{CA}+\\vect{AE}=2\\vect{MA}+\\vect{AE}=-2\\vect{AM}+\\vect{BF}=-2\\vect{u}+\\vect{v}$",
"$\\vect{w}$ est une combinaison linéaire de $\\vect{u}$ et $\\vect{v}$ donc $\\vect{u}$, $\\vect{v}$ et $\\vect{w}$ sont coplanaires."
]
},
{
"id": "t-c8.def8",
"k": "def",
"sec": "Droites de l'espace",
"q": "Définition : Caractérisation d'une droite",
"a": [
"Soient $A$ et $B$ deux points distincts de l'espace.",
"La droite $(AB)$ est l'ensemble des points $M$ tels que $\\vect{AM} = k\\vect{AB}$, où $k \\in \\R$.",
"On dit que $\\vect{AB}$ est un **vecteur directeur** de la droite $(AB)$."
]
},
{
"id": "t-c8.prop7",
"k": "prop",
"sec": "Droites de l'espace",
"q": "Propriété — Droites de l'espace",
"a": [
"Soit $\\mathcal{D}$ et $\\mathcal{D}'$ deux droites de l'espace de vecteurs directeurs respectifs $\\vect{u}$ et $\\vect{v}$.",
"$\\mathcal{D}$ et $\\mathcal{D}'$ sont parallèles $\\iff$ $\\vect{u}$ et $\\vect{v}$ sont colinéaires"
]
},
{
"id": "t-c8.prop8",
"k": "prop",
"sec": "Plans de l'espace",
"q": "Propriété — Plans de l'espace",
"a": [
"Deux vecteurs non nuls et non colinéaires déterminent la direction d’un plan."
]
},
{
"id": "t-c8.def9",
"k": "def",
"sec": "Plans de l'espace",
"q": "Définition : Caractérisation d'un plan",
"a": [
"Soient $\\vect{u}$ et $\\vect{v}$ deux vecteurs non colinéaires de l'espace. On appelle plan de direction $\\left(\\vect{u}\\,;\\,\\vect{v}\\right)$ passant par un point $A$ l'ensemble des points $M$ tels que $\\vect{AM}$ soit une combinaison linéaire de $\\vect{u}$ et $\\vect{v}$.",
"Autrement dit :",
"=\\vect{AM} = x\\vect{u} + y\\vect{v}, \\quad \\text{avec } x \\text{ et } y \\text{ des réels}",
"On note alors le plan $\\mathcal{P}(A\\,;\\,\\vect{u}\\,;\\,\\vect{v})$."
]
},
{
"id": "t-c8.prop9",
"k": "prop",
"sec": "Plans de l'espace",
"q": "Propriété — Plans de l'espace",
"a": [
"Deux plans déterminés par le même couple de vecteurs non colinéaires sont parallèles."
]
},
{
"id": "t-c8.def10",
"k": "def",
"sec": "Base de l'espace",
"q": "Définition — Base de l'espace",
"a": [
"Une **base de l'espace** est formée d'un triplet de vecteurs $\\ijk$ non coplanaires."
]
},
{
"id": "t-c8.prop10",
"k": "prop",
"sec": "Base de l'espace",
"q": "Propriété — Base de l'espace",
"a": [
"Soit $\\ijk$ une base de l'espace.",
"Pour tout vecteur $\\vect{u}$ de l'espace, il existe un unique triplet $(x\\,;\\,y\\,;\\,z)$ tel que $\\vect{u} = x\\vect{\\imath} + y\\vect{\\jmath} + z\\vect{k}$.",
"$(x\\,;\\,y\\,;\\,z)$ sont les **coordonnées** de $\\vect{u}$ dans cette base. On note $\\vect{u}\\begin{pmatrix} x \\\\ y \\\\ z \\end{pmatrix}$."
]
},
{
"id": "t-c8.def11",
"k": "def",
"sec": "Repère de l'espace",
"q": "Définition — Repère de l'espace",
"a": [
"Un **repère de l'espace** est formé d'un point donné $O$ et d'une base $\\ijk$.",
"On note $\\Oijk$ un tel repère. $O$ est l'**origine** du repère."
]
},
{
"id": "t-c8.prop11",
"k": "prop",
"sec": "Repère de l'espace",
"q": "Propriété — Repère de l'espace",
"a": [
"Soit $\\Oijk$ un repère de l'espace.",
"Pour tout point $M$ de l'espace, il existe un unique triplet $(x\\,;\\,y\\,;\\,z)$ tel que $\\vect{OM} = x\\vect{\\imath} + y\\vect{\\jmath} + z\\vect{k}$.",
"$(x\\,;\\,y\\,;\\,z)$ sont les **coordonnées** de $M$ dans le repère $(O\\,;\\,\\vect{\\imath}, \\vect{\\jmath}, \\vect{k})$.",
"On note $M(x\\,;\\,y\\,;\\,z)$."
]
},
{
"id": "t-c8.prop12",
"k": "prop",
"sec": "Repère de l'espace",
"q": "Propriété — Repère de l'espace",
"a": [
"Soit un repère $\\Oijk$ de l'espace. Soit $k$ et $k'$ des réels et les vecteurs $\\vect{u}\\begin{pmatrix} x \\\\ y \\\\ z \\end{pmatrix}$ et $\\vect{v}\\begin{pmatrix} x' \\\\ y' \\\\ z' \\end{pmatrix}$.",
"1. Le vecteur somme $\\vect{w} = \\vect{u} + \\vect{v}$ est de coordonnées $\\vect{w}\\begin{pmatrix} x + x' \\\\ y + y' \\\\ z + z' \\end{pmatrix}$.",
"2. Le vecteur $\\vect{w} = k\\vect{u}$ est de coordonnées $\\vect{w}\\begin{pmatrix} kx \\\\ ky \\\\ kz \\end{pmatrix}$.",
"3. Deux vecteurs sont colinéaires si et seulement si leurs coordonnées sont proportionnelles."
]
},
{
"id": "t-c8.prop13",
"k": "prop",
"sec": "Repère de l'espace",
"q": "Propriété — Repère de l'espace",
"a": [
"1. Si $A(x_A\\,;\\,y_A\\,;\\,z_A)$ et $B(x_B\\,;\\,y_B\\,;\\,z_B)$ alors $\\vect{AB}\\begin{pmatrix} x_B - x_A \\\\ y_B - y_A \\\\ z_B - z_A \\end{pmatrix}$.",
"2. Le milieu $I$ du segment $[AB]$ est de coordonnées, la moyenne de celles de $A$ et de $B$ soit",
"=I\\left(\\dfrac{x_A + x_B}{2}\\,;\\,\\dfrac{y_A + y_B}{2}\\,;\\,\\dfrac{z_A + z_B}{2}\\right)"
]
},
{
"id": "t-c8.exm4",
"k": "exm",
"sec": "Repère de l'espace",
"qa": [
"On considère les points $A(1\\,;\\,4\\,;\\,-2)$ et $B(5\\,;\\,-1\\,;\\,3)$.",
"Déterminer les coordonnées du milieu $I$ du segment $[AB]$."
],
"a": [
"$I\\left( \\dfrac{1+5}{2}\\,;\\,\\dfrac{4+(-1)}{2} \\,;\\, \\dfrac{-2+3}{2}\\right)=\\left( \\dfrac{6}{2}\\,;\\,\\dfrac{3}{2} \\,;\\, \\dfrac{1}{2}\\right)=\\left( 3\\,;\\,\\dfrac{3}{2} \\,;\\, \\dfrac{1}{2}\\right)$"
]
}
]
},
{
"id": "t-c9",
"n": 9,
"num": "9",
"title": "Orthogonalité et distances dans l'espace",
"cards": [
{
"id": "t-c9.def1",
"k": "def",
"sec": "Produit scalaire de deux vecteurs de l'espace",
"q": "Définition — Produit scalaire de deux vecteurs de l'espace",
"a": [
"Soient $\\vect{u}$ et $\\vect{v}$ deux vecteurs de l'espace, et $A$, $B$, $C$ des points tels que $\\vect{u} = \\vect{AB}$ et $\\vect{v} = \\vect{AC}$. Le **produit scalaire** de $\\vect{u}$ et $\\vect{v}$, noté $\\vect{u} \\cdot \\vect{v}$, est le produit scalaire de $\\vect{AB}$ et $\\vect{AC}$ calculé dans le plan $(ABC)$.",
"=\\vect{u} \\cdot \\vect{v} = \\left\\|\\vect{u}\\right\\| \\times \\left\\|\\vect{v}\\right\\| \\times \\cos\\left(\\widehat{BAC}\\right) = AB \\times AC \\times \\cos\\left(\\widehat{BAC}\\right)"
]
},
{
"id": "t-c9.prop1",
"k": "prop",
"sec": "Produit scalaire de deux vecteurs de l'espace",
"q": "Propriété : Projeté orthogonal et produit scalaire",
"a": [
"Soient $A$, $B$ et $C$ trois points de l'espace distincts non alignés et H le projeté orthogonal du point $C$ sur la droite $(AB)$. Alors,",
"$\\vect{AB}\\cdot\\vect{AC}=\\vect{AB}\\cdot\\vect{AH}$",
"(Figure : voir le cours.)",
"Si $H\\in [AB)$, alors $\\vect{AB}\\cdot\\vect{AC}=AB\\times AH$",
"(Figure : voir le cours.)",
"Si $H\\notin [AB)$, alors $\\vect{AB}\\cdot\\vect{AC}=-AB\\times AH$"
]
},
{
"id": "t-c9.exm1",
"k": "exm",
"sec": "Produit scalaire de deux vecteurs de l'espace",
"qa": [
"On considère le cube $\\mathit{ABCDEFGH}$ de côté $a$.",
"Le point $I$ est le milieu du segment $[BF]$.",
"Le point $J$ est le milieu du segment $[DH]$.",
"Déterminer les produits scalaires suivants.",
"$\\vect{AD} \\cdot \\vect{AJ}$"
],
"a": [
"$D$ est le projeté orthogonal de $J$ sur $(AD)$.",
"$\\prodscal{AD}{AJ}=\\prodscal{AD}{AD}=AD\\times AD=a\\times a=a^2$"
]
},
{
"id": "t-c9.exm2",
"k": "exm",
"sec": "Produit scalaire de deux vecteurs de l'espace",
"qa": [
"On considère le cube $\\mathit{ABCDEFGH}$ de côté $a$.",
"Le point $I$ est le milieu du segment $[BF]$.",
"Le point $J$ est le milieu du segment $[DH]$.",
"Déterminer les produits scalaires suivants.",
"$\\vect{AI} \\cdot \\vect{DH}$"
],
"a": [
"$\\prodscal{AI}{DH}=\\prodscal{AI}{AE}$",
"Soit $K$ le projeté orthogonal de $I$ sur $(AE)$ alors $K$ est le milieu de $(AE)$. $\\vect{AI} \\cdot \\vect{AE} = AE \\times AK = a \\times \\dfrac{a}{2} = \\dfrac{a^2}{2}$"
]
},
{
"id": "t-c9.prop2",
"k": "prop",
"sec": "Produit scalaire de deux vecteurs de l'espace",
"q": "Propriété : Symétrie et bilinéarité",
"a": [
"Soient $\\vect{u}$, $\\vect{v}$ et $\\vect{w}$ des vecteurs de l'espace et $k$ un nombre réel.",
"• $\\vect{u} \\cdot \\vect{v} = \\vect{v} \\cdot \\vect{u}$",
"• $\\vect{u} \\cdot \\left(\\vect{v} + \\vect{w}\\right) = \\vect{u} \\cdot \\vect{v} + \\vect{u} \\cdot \\vect{w}$",
"• $\\left(k\\vect{u}\\right) \\cdot \\vect{v} = k\\left(\\vect{u} \\cdot \\vect{v}\\right) = \\vect{u} \\cdot \\left(k\\vect{v}\\right)$",
"• $\\vect{u} \\cdot \\vect{u} = \\left\\|\\vect{u}\\right\\|^2$"
]
},
{
"id": "t-c9.prop3",
"k": "prop",
"sec": "Produit scalaire de deux vecteurs de l'espace",
"q": "Propriété : Identités remarquables",
"a": [
"Soient $\\vect{u}$ et $\\vect{v}$ deux vecteurs de l'espace.",
"• $\\left\\|\\vect{u}+\\vect{v}\\right\\|^2 = \\left\\|\\vect{u}\\right\\|^2 + 2\\,\\vect{u} \\cdot \\vect{v} + \\left\\|\\vect{v}\\right\\|^2$",
"• $\\left\\|\\vect{u}-\\vect{v}\\right\\|^2 = \\left\\|\\vect{u}\\right\\|^2 - 2\\,\\vect{u} \\cdot \\vect{v} + \\left\\|\\vect{v}\\right\\|^2$"
]
},
{
"id": "t-c9.prop4",
"k": "prop",
"sec": "Produit scalaire de deux vecteurs de l'espace",
"q": "Propriété : Formules de polarisation",
"a": [
"Pour tous vecteurs $\\vect{u}$ et $\\vect{v}$ de l'espace :",
"• $\\vect{u} \\cdot \\vect{v} = \\dfrac{1}{2}\\left(\\left\\|\\vect{u} + \\vect{v}\\right\\|^2 - \\left\\|\\vect{u}\\right\\|^2 - \\left\\|\\vect{v}\\right\\|^2\\right)$",
"• $\\vect{u} \\cdot \\vect{v} = \\dfrac{1}{2}\\left(\\left\\|\\vect{u}\\right\\|^2 + \\left\\|\\vect{v}\\right\\|^2 - \\left\\|\\vect{u} - \\vect{v}\\right\\|^2\\right)$"
]
},
{
"id": "t-c9.def2",
"k": "def",
"sec": "Orthogonalité de deux vecteurs",
"q": "Définition — Orthogonalité de deux vecteurs",
"a": [
"Deux vecteurs $\\vect{u}$ et $\\vect{v}$ de l'espace sont **orthogonaux** lorsque $\\vect{u} = \\vect{0}$, ou $\\vect{v} = \\vect{0}$, ou lorsque des représentants de $\\vect{u}$ et $\\vect{v}$ de même origine forment un angle droit."
]
},
{
"id": "t-c9.prop5",
"k": "prop",
"sec": "Orthogonalité de deux vecteurs",
"q": "Propriété — Orthogonalité de deux vecteurs",
"a": [
"Soit $\\vect{u}$ et $\\vect{v}$ des vecteurs de l'espace.",
"=\\vect{u} \\textbf{ et } \\vect{v} \\textbf{ sont orthogonaux } \\iff \\vect{u} \\cdot \\vect{v} = 0"
]
},
{
"id": "t-c9.exm3",
"k": "exm",
"sec": "Orthogonalité de deux vecteurs",
"qa": [
"$\\mathit{ABCDEFGH}$ est un pavé droit avec $AB=5$, $AD=4$ et $AE=3$.",
"Calculer $\\prodscal{EB}{FG}$ et interpréter le résultat."
],
"a": [
"$\\prodscal{EB}{FG}=\\left( \\vect{EA}+\\vect{AB} \\right)\\cdot\\vect{FG}=\\prodscal{EA}{FG}+\\prodscal{AB}{FG}=\\prodscal{EA}{EH}+\\prodscal{AB}{AD}=0+0=0$",
"[.5em]",
"$\\prodscal{EB}{FG}=0$ donc $\\vect{EB}$ et $\\vect{FG}$ sont orthogonaux"
]
},
{
"id": "t-c9.exm4",
"k": "exm",
"sec": "Orthogonalité de deux vecteurs",
"qa": [
"$\\mathit{ABCDEFGH}$ est un pavé droit avec $AB=5$, $AD=4$ et $AE=3$.",
"Les vecteurs $\\vect{AB}$ et $\\vect{AG}$ sont-ils orthogonaux ?"
],
"a": [
"$\\prodscal{AB}{AG}=\\vect{AB}\\cdot\\left( \\vect{AB}+\\vect{BC}+\\vect{CG} \\right)=\\prodscal{AB}{AB}+\\prodscal{AB}{BC}+\\prodscal{AB}{CG}$ $\\phantom{\\prodscal{AB}{AG}}=AB^2+\\prodscal{AB}{AD}+\\prodscal{AB}{AE}=5^2+0+0=25$",
"[.5em]",
"$\\prodscal{AB}{AG}\\neq0$ donc $\\vect{AB}$ et $\\vect{AG}$ ne sont pas orthogonaux"
]
},
{
"id": "t-c9.def3",
"k": "def",
"sec": "Base et repère orthonormés",
"q": "Définition — Base et repère orthonormés",
"a": [
"Une base $\\ijk$ de l'espace est **orthonormée** si :",
"• les vecteurs $\\vect{\\imath}$, $\\vect{\\jmath}$ et $\\vect{k}$ sont deux à deux orthogonaux,",
"• les vecteurs $\\vect{\\imath}$, $\\vect{\\jmath}$ et $\\vect{k}$ sont unitaires, soit : $\\left\\|\\vect{\\imath}\\right\\| = 1$, $\\left\\|\\vect{\\jmath}\\right\\| = 1$ et $\\left\\|\\vect{k}\\right\\| = 1$.",
"Un repère $\\Oijk$ de l'espace est **orthonormé**, si sa base $\\ijk$ est orthonormée."
]
},
{
"id": "t-c9.prop6",
"k": "prop",
"sec": "Base et repère orthonormés",
"q": "Propriété : Norme et distance",
"a": [
"L'espace est muni d'un repère orthonormé $\\Oijk$.",
"Soient $\\vect{u}\\begin{pmatrix} x \\\\ y \\\\ z \\end{pmatrix}$ un vecteur et $A(x_A\\,;\\,y_A\\,;\\,z_A)$, $B(x_B\\,;\\,y_B\\,;\\,z_B)$ deux points.",
"1. $\\left\\|\\vect{u}\\right\\| = \\sqrt{x^2+y^2+z^2}$",
"2. $AB = \\left\\|\\vect{AB}\\right\\| = \\sqrt{(x_B-x_A)^2 + (y_B-y_A)^2 + (z_B-z_A)^2}$"
]
},
{
"id": "t-c9.prop7",
"k": "prop",
"sec": "Base et repère orthonormés",
"q": "Propriété : Produit scalaire dans un repère orthonormé",
"a": [
"Dans un repère orthonormé $\\Oijk$, pour tous vecteurs $\\vect{u}\\begin{pmatrix} x \\\\ y \\\\ z \\end{pmatrix}$ et $\\vect{v}\\begin{pmatrix} x' \\\\ y' \\\\ z' \\end{pmatrix}$, on a :",
"=\\vect{u} \\cdot \\vect{v} = xx' + yy' + zz'"
]
},
{
"id": "t-c9.exm5",
"k": "exm",
"sec": "Base et repère orthonormés",
"qa": [
"$\\mathit{ABCDEFGH}$ est un cube d'arête $1$ et $I$ le milieu de $[BF]$. On munit l'espace du repère $\\left(A\\,;\\,\\vect{AB},\\vect{AD},\\vect{AE}\\right)$.",
"Le repère $\\left(A\\,;\\,\\vect{AB},\\vect{AD},\\vect{AE}\\right)$ est-il orthonormé ?"
],
"a": [
"$\\mathit{ABCDEFGH}$ est un cube d'arête $1$ donc $AB=AD=AE=1$ et les vecteurs $\\vect{AB}$, $\\vect{AD}$ et $\\vect{AE}$ sont deux à deux orthogonaux.",
"Donc le repère $\\left(A\\,;\\,\\vect{AB},\\vect{AD},\\vect{AE}\\right)$ est orthonormé."
]
},
{
"id": "t-c9.def4",
"k": "def",
"sec": "Orthogonalité de deux droites",
"q": "Définition — Orthogonalité de deux droites",
"a": [
"Soit $\\mathcal{D}$ et $\\mathcal{D'}$ deux droites de l'espace de vecteurs directeurs respectifs $\\vect{u}$ et $\\vect{v}$.",
"=\\mathcal{D} \\text{ et } \\mathcal{D'} \\text{ sont orthogonales } \\iff \\vect{u} \\cdot \\vect{v} = 0"
]
},
{
"id": "t-c9.exm6",
"k": "exm",
"sec": "Orthogonalité de deux droites",
"qa": [
"Le cube $\\mathit{ABCDEFGH}$ a pour arête $1$,",
"dans le repère orthonormé $\\left(A\\,;\\,\\vect{AB},\\vect{AD},\\vect{AE}\\right)$.",
"Démontrer que les droites $(AG)$ et $(BD)$ sont orthogonales."
],
"a": [
"En reprenant le dernier exemple $\\vect{AG}$ et $\\vect{BD}$ sont orthogonaux donc $(AG)$ et $(BD)$ sont orthogonales."
]
},
{
"id": "t-c9.exm7",
"k": "exm",
"sec": "Orthogonalité de deux droites",
"qa": [
"Le cube $\\mathit{ABCDEFGH}$ a pour arête $1$,",
"dans le repère orthonormé $\\left(A\\,;\\,\\vect{AB},\\vect{AD},\\vect{AE}\\right)$.",
"Sont-elles perpendiculaires ?"
],
"a": [
"$(AG)$ et $(BD)$ ne sont pas coplanaires, elle ne sont donc pas perpendiculaires, il n'y a pas de point d'intersection."
]
},
{
"id": "t-c9.exm8",
"k": "exm",
"sec": "Orthogonalité de deux droites",
"qa": [
"Le cube $\\mathit{ABCDEFGH}$ a pour arête $1$,",
"dans le repère orthonormé $\\left(A\\,;\\,\\vect{AB},\\vect{AD},\\vect{AE}\\right)$.",
"Donner deux droites perpendiculaires."
],
"a": [
"$(EF)$ et $(FG)$ sont perpendiculaires."
]
},
{
"id": "t-c9.def5",
"k": "def",
"sec": "Orthogonalité d'une droite et d'un plan",
"q": "Définition : Droite orthogonale à un plan",
"a": [
"Une droite est **orthogonale à un plan** si elle est orthogonale à toutes les droites de ce plan."
]
},
{
"id": "t-c9.prop8",
"k": "prop",
"sec": "Orthogonalité d'une droite et d'un plan",
"q": "Propriété : Caractérisation vectorielle",
"a": [
"Soit $\\mathcal{D}$ une droite de vecteur directeur $\\vect{u}$ et $\\mathcal{P}$ un plan de direction $\\left(\\vect{v}\\,;\\,\\vect{w}\\right)$.",
"=\\mathcal{D} \\text{ est orthogonale à } \\mathcal{P} \\iff \\vect{u} \\cdot \\vect{v} = 0 \\quad \\text{et} \\quad \\vect{u} \\cdot \\vect{w} = 0"
]
},
{
"id": "t-c9.exm9",
"k": "exm",
"sec": "Orthogonalité d'une droite et d'un plan",
"qa": [
"On reprend le cube $\\mathit{ABCDEFGH}$.",
"Démontrer que la droite $(DH)$ est orthogonale au plan $(\\mathit{ABC})$."
],
"a": [
"$(DH)$ est orthogonale à $(AD)$ et $(CD)$ deux droites sécantes du plan $(\\mathit{ABC})$ donc $(DH)$ est orthogonale à $(\\mathit{ABC})$."
]
},
{
"id": "t-c9.def6",
"k": "def",
"sec": "Vecteur normal à un plan",
"q": "Définition — Vecteur normal à un plan",
"a": [
"On appelle **vecteur normal au plan** $\\mathcal{P}$ dirigé par $\\left(\\vect{u}, \\vect{v}\\right)$, tout vecteur $\\vect{n}$ non nul, orthogonal à $\\vect{u}$ et à $\\vect{v}$."
]
},
{
"id": "t-c9.prop9",
"k": "prop",
"sec": "Vecteur normal à un plan",
"q": "Propriété — Vecteur normal à un plan",
"a": [
"Soient $A$ un point de l'espace et $\\vect{n}$ un vecteur non nul.",
"L'ensemble des points $M$ tels que $\\vect{AM} \\cdot \\vect{n} = 0$ est le plan $\\mathcal{P}$ passant par $A$ et de vecteur normal $\\vect{n}$."
]
},
{
"id": "t-c9.def7",
"k": "def",
"sec": "Projeté orthogonal sur une droite",
"q": "Définition — Projeté orthogonal sur une droite",
"a": [
"Soit un point $M$ et une droite $\\mathcal{D}$ de l'espace.",
"Le **projeté orthogonal du point $M$ sur la droite $\\mathcal{D}$** est le point $H$ appartenant à $\\mathcal{D}$ tel que la droite $(\\mathit{MH})$ soit perpendiculaire à la droite $\\mathcal{D}$."
]
},
{
"id": "t-c9.def8",
"k": "def",
"sec": "Projeté orthogonal sur une droite",
"q": "Définition : Distance d'un point à une droite",
"a": [
"Soit un point $M$ et une droite $\\mathcal{D}$ de l'espace, et $H$ le projeté orthogonal de $M$ sur $\\mathcal{D}$.",
"La **distance du point $M$ à la droite $\\mathcal{D}$** est la longueur $MH$."
]
},
{
"id": "t-c9.def9",
"k": "def",
"sec": "Projeté orthogonal sur un plan",
"q": "Définition — Projeté orthogonal sur un plan",
"a": [
"Soit un point $M$ et un plan $\\mathcal{P}$ de l'espace.",
"Le **projeté orthogonal du point $M$ sur le plan $\\mathcal{P}$** est le point $H$ appartenant à $\\mathcal{P}$ tel que la droite $(\\mathit{MH})$ soit orthogonale au plan $\\mathcal{P}$."
]
},
{
"id": "t-c9.def10",
"k": "def",
"sec": "Projeté orthogonal sur un plan",
"q": "Définition : Distance d'un point à un plan",
"a": [
"La **distance** du point $M$ au plan $\\mathcal{P}$ est la longueur $\\mathit{MH}$, où $H$ est le projeté orthogonal de $M$ sur $\\mathcal{P}$."
]
},
{
"id": "t-c9.prop10",
"k": "prop",
"sec": "Projeté orthogonal sur un plan",
"q": "Propriété : Propriété du projeté orthogonal",
"a": [
"Le projeté orthogonal $H$ d'un point $M$ sur une droite $\\mathcal{D}$ (resp. sur un plan $\\mathcal{P}$) est le point de $\\mathcal{D}$",
"(resp. de $\\mathcal{P}$) le plus proche de M."
]
},
{
"id": "t-c9.exm10",
"k": "exm",
"sec": "Projeté orthogonal sur un plan",
"qa": [
"Soit $\\mathit{ABCDEFGH}$ un cube.",
"On considère le repère orthonormé $\\left(A\\,;\\,\\vect{AB}, \\vect{AD}, \\vect{AE}\\right)$ et $I$ le projeté orthogonal du point $E$ sur le plan $(\\mathit{BDG})$",
"Donner les coordonnées des points $B$, $D$, $E$ et $G$."
],
"a": [
"$B(1~;~0~;~0)$, $D(0~;~1~;~0)$, $E(0~;~0~;~1)$ et $G(1~;~1~;~1)$."
]
}
]
},
{
"id": "t-c10",
"n": 10,
"num": "10",
"title": "Représentations paramétriques et équations cartésiennes",
"cards": [
{
"id": "t-c10.prop1",
"k": "prop",
"sec": "Représentation paramétrique d'une droite",
"q": "Propriété : Représentation paramétrique d'une droite",
"a": [
"L'espace est muni d'un repère $\\Oijk$.",
"Soit une droite $\\mathcal{D}$ passant par un point $A(x_A~;~ y_A ~;~ z_A )$ et de vecteur directeur $\\vect{u}\\begin{pmatrix} a \\\\ b \\\\ c \\end{pmatrix}$.",
"On a : $M(x~;~y~;~ z) \\in \\mathcal{D} \\iff$ Il existe un réel $t$ tel que $\\begin{cases} x = x_A + at \\\\ y = y_A + bt \\\\ z = z_A + ct \\end{cases}$",
"Ce système s'appelle une **représentation paramétrique** de la droite $\\mathcal{D}$."
]
},
{
"id": "t-c10.exm1",
"k": "exm",
"sec": "Représentation paramétrique d'une droite",
"qa": [
"L'espace est muni d'un repère $\\Oijk$.",
"Soit $\\Delta$ la droite dont une représentation paramétrique est $\\begin{cases} x = 1 + 3t \\\\ y = 8 - 2t \\\\ z = 6t \\end{cases}$, où $t\\in\\R$.",
"Déterminer les coordonnées d'un point et d'un vecteur directeur de cette droite."
],
"a": [
"En lisant la représentation paramétrique,",
"on peut définir $M(1~;~8~;~0)\\in\\Delta$ et $\\vect{u}\\vcoord{3\\\\-2\\\\6}$ un vecteur directeur de $\\Delta$"
]
},
{
"id": "t-c10.prop2",
"k": "prop",
"sec": "\\'Equation cartésienne d'un plan",
"q": "Propriété — \\'Equation cartésienne d'un plan",
"a": [
"Soit $\\mathcal{P}$ un plan de l'espace. Soient $A$ un point de $P$ et $\\vect{n}$ un vecteur normal à $\\mathcal{P}$.",
"=M\\in \\mathcal{P} \\iff\\overrightarrow{AM} \\cdot \\vect{n} = 0."
]
},
{
"id": "t-c10.prop3",
"k": "prop",
"sec": "\\'Equation cartésienne d'un plan",
"q": "Propriété : \\'Equation cartésienne d'un plan",
"a": [
"Soit $\\mathcal{P}$ le plan passant par le point $A$ et de vecteur normal $\\vect{n}\\begin{pmatrix} a \\\\ b \\\\ c \\end{pmatrix}$ non nul.",
"Il existe un réel $d$ tel que $\\mathcal{P}$ soit l'ensemble des points $M(x\\,;\\,y\\,;\\,z)$ vérifiant :",
"=ax + by + cz + d = 0",
"Cette équation est appelée **équation cartésienne** du plan $\\mathcal{P}$."
]
},
{
"id": "t-c10.prop4",
"k": "prop",
"sec": "\\'Equation cartésienne d'un plan",
"q": "Propriété — \\'Equation cartésienne d'un plan",
"a": [
"Pour tous nombres réels $a$, $b$, $c$ non tous nuls et pour tout nombre réel $d$, l'ensemble des points $M(x~;~y~;~z)$ vérifiant l'équation $ax + by + cz + d = 0$ est un plan de vecteur normal $\\vect{n}\\begin{pmatrix} a \\\\ b \\\\ c \\end{pmatrix}$."
]
},
{
"id": "t-c10.exm2",
"k": "exm",
"sec": "\\'Equation cartésienne d'un plan",
"qa": [
"L'espace est muni d'un repère orthonormé $\\Oijk$.",
"On considère le plan $\\mathcal{P}$ d'équation cartésienne $2x + y + 3z - 3 = 0$.",
"Donner un vecteur normal à $\\mathcal{P}$."
],
"a": [
"$\\vect{n}\\vcoord{2\\\\1\\\\3}$ est un vecteur normal du plan $\\mathcal{P}$."
]
},
{
"id": "t-c10.exm3",
"k": "exm",
"sec": "\\'Equation cartésienne d'un plan",
"qa": [
"L'espace est muni d'un repère orthonormé $\\Oijk$.",
"On considère le plan $\\mathcal{P}$ d'équation cartésienne $2x + y + 3z - 3 = 0$.",
"Le point $B(-1~;~2~;~1)$ appartient-il à $\\mathcal{P}$ ?"
],
"a": [
"Si $B$ appartient à $\\mathcal{P}$ alors ses coordonnées vérifient $2x+y+3z-3=0$.",
"=2\\times(-1)+2+3\\times1-3=-2+2+3-3=0",
"Donc $B$ appartient $\\mathcal{P}$."
]
},
{
"id": "t-c10.prop5",
"k": "prop",
"sec": "\\'Equation cartésienne d'un plan",
"q": "Propriété : Plans perpendiculaires",
"a": [
"Soient $\\mathcal{P}_1$ et $\\mathcal{P}_2$ deux plans de vecteurs normaux respectifs $\\vect{n_1}$ et $\\vect{n_2}$.",
"$\\mathcal{P}_1$ et $\\mathcal{P}_2$ sont perpendiculaires $\\iff$ $\\vect{n_1} \\cdot \\vect{n_2} = 0$"
]
}
]
},
{
"id": "t-c11",
"n": 11,
"num": "11",
"title": "Fonctions cosinus et sinus",
"cards": [
{
"id": "t-c11.def1",
"k": "def",
"sec": "Définitions et propriétés du cosinus et du sinus",
"q": "Définition : Cosinus et sinus",
"a": [
"Soit $x\\in\\R$ et M l'image de $x$ sur le cercle trigonométrique.",
"• L'abscisse du point $M$ est appelée **cosinus** de $x$.",
"On la note $\\text{**cos**}\\bm{(x)}$.",
"• L'ordonnée du point $M$ est appelée **sinus** de $x$.",
"On la note $\\text{**sin**}\\bm{(x)}$."
]
},
{
"id": "t-c11.prop1",
"k": "prop",
"sec": "Définitions et propriétés du cosinus et du sinus",
"q": "Propriété — Définitions et propriétés du cosinus et du sinus",
"a": [
"Pour tout nombre réel $x$, on a :",
"• $-1\\leqslant\\cos(x)\\leqslant 1$",
"• $-1\\leqslant\\sin(x)\\leqslant 1$",
"• $\\cos^2(x)+\\sin^2(x)=1$"
]
},
{
"id": "t-c11.exm1",
"k": "exm",
"sec": "Définitions et propriétés du cosinus et du sinus",
"qa": [
"Donner le signe de $\\cos(x)$ en sachant que $x\\in\\left[\\dfrac{\\pi}{2};\\pi\\right]$."
],
"a": [
"$\\cos(x)$ est négatif sur $\\left[\\dfrac{\\pi}{2};\\pi\\right]$.",
"(Figure : voir le cours.)"
]
},
{
"id": "t-c11.exm2",
"k": "exm",
"sec": "Définitions et propriétés du cosinus et du sinus",
"qa": [
"Donner le signe de $\\sin(x)$ en sachant que $x\\in\\left[0;\\pi\\right]$."
],
"a": [
"$\\sin(x)$ est positif sur $\\left[0;\\pi\\right]$.",
"(Figure : voir le cours.)"
]
},
{
"id": "t-c11.exm3",
"k": "exm",
"sec": "Définitions et propriétés du cosinus et du sinus",
"qa": [
"Calculer $\\cos(x)$ en sachant que $x\\in\\left[-\\dfrac{\\pi}{2};\\dfrac{\\pi}{2}\\right]$ et que $\\sin(x)=-0,6$."
],
"a": [
"=\\begin{aligned} \\cos^2(x)+\\sin^2(x)=1&\\iff \\cos^2(x)=1-\\sin^2(x)=1-0,6^2=0,64\\\\ &\\iff \\cos(x)=\\sqrt{0,64}=0,8 \\car x\\in\\left[-\\dfrac{\\pi}{2};\\dfrac{\\pi}{2}\\right] \\end{aligned}",
"(Figure : voir le cours.)"
]
},
{
"id": "t-c11.def2",
"k": "def",
"sec": "Fonctions cosinus et sinus",
"q": "Définition — Fonctions cosinus et sinus",
"a": [
"• La **fonction cosinus** est la fonction définie sur $\\R$ qui, à tout réel $x$, associe $\\cos(x)$.",
"• La **fonction sinus**, est la fonction définie sur $\\R$ qui, à tout réel $x$, associe $\\sin(x)$."
]
},
{
"id": "t-c11.prop2",
"k": "prop",
"sec": "Fonctions cosinus et sinus",
"q": "Propriété : Périodicité",
"a": [
"• $\\cos(x) = \\cos(x + 2k\\pi)$ où $k$ entier relatif.",
"• $\\sin(x) = \\sin(x + 2k\\pi)$ où $k$ entier relatif."
]
},
{
"id": "t-c11.def3",
"k": "def",
"sec": "Fonctions cosinus et sinus",
"q": "Définition : Parité",
"a": [
"Soit $f$ une fonction définie sur un ensemble $\\mathcal{D}_f$.",
"• $f$ est une fonction **paire** lorsque $\\mathcal{D}_f$ est centré en $0$ et, pour tout réel $x$ de $\\mathcal{D}_f$, $f(-x) = f(x)$.",
"• $f$ est une fonction **impaire** lorsque $\\mathcal{D}_f$ est centré en $0$ et, pour tout réel $x$ de $\\mathcal{D}_f$, $f(-x) = -f(x)$."
]
},
{
"id": "t-c11.prop3",
"k": "prop",
"sec": "Fonctions cosinus et sinus",
"q": "Propriété : Parité des fonctions cosinus et sinus",
"a": [
"• La fonction cosinus est paire et on a :",
"=\\cos(-x) = \\cos(x)",
"• La fonction sinus est impaire et on a :",
"=\\sin(-x) = -\\sin(x)"
]
},
{
"id": "t-c11.prop4",
"k": "prop",
"sec": "Variations des fonctions cosinus et sinus",
"q": "Propriété : Fonctions dérivées",
"a": [
"Les fonctions sinus et cosinus sont dérivables sur $\\R$ et, pour tout réel $x$ :",
"• $\\left(\\cos(x)\\right)' = -\\sin(x)$",
"• $\\left(\\sin(x)\\right)' = \\cos(x)$"
]
},
{
"id": "t-c11.prop5",
"k": "prop",
"sec": "Variations des fonctions cosinus et sinus",
"q": "Propriété : Cas d'une fonction composée",
"a": [
"Soit $u$ une fonction dérivable sur un intervalle $I$ de $\\R$.",
"• $(\\cos(u))'=-u' \\times \\sin(u)$.",
"• $(\\sin(u))'=u' \\times \\cos(u)$."
]
},
{
"id": "t-c11.exm4",
"k": "exm",
"sec": "Variations des fonctions cosinus et sinus",
"qa": [
"Déterminer la fonction dérivée de chacune des fonctions suivantes, définies sur $\\R$.",
"$f(x) = x + 2\\sin(x)$"
],
"a": [
"$f'(x)=1+2\\cos(x)$"
]
},
{
"id": "t-c11.exm5",
"k": "exm",
"sec": "Variations des fonctions cosinus et sinus",
"qa": [
"Déterminer la fonction dérivée de chacune des fonctions suivantes, définies sur $\\R$.",
"$g(x) = \\sin\\left(2x - \\dfrac{\\pi}{4}\\right)$"
],
"a": [
"$g=\\sin(u)\\avec u(x)=2x-\\dfrac{\\pi}{4} \\et u'(x)=2$ donc :",
"[1em]",
"$g'(x)=2\\cos\\left(2x - \\dfrac{\\pi}{4}\\right)$"
]
},
{
"id": "t-c11.exm6",
"k": "exm",
"sec": "Variations des fonctions cosinus et sinus",
"qa": [
"Déterminer la fonction dérivée de chacune des fonctions suivantes, définies sur $\\R$.",
"$h(x) = \\cos(3x)$"
],
"a": [
"$h'(x)=-3\\sin(3x)$"
]
}
]
},
{
"id": "t-c12",
"n": 12,
"num": "12",
"title": "Primitives et équations différentielles",
"cards": [
{
"id": "t-c12.def1",
"k": "def",
"sec": "Définition",
"q": "Définition — Définition",
"a": [
"Soit $f$ une fonction définie sur un intervalle $I$.",
"On appelle **primitive** de $f$ sur $I$ toute fonction $F$ dérivable sur $I$ telle que, pour tout $x \\in I$ :",
"=F'(x) = f(x)"
]
},
{
"id": "t-c12.exm1",
"k": "exm",
"sec": "Définition",
"qa": [
"Soit $f$ la fonction définie sur $\\R$ par $f(x) = 2x + 3$.",
"Vérifier que la fonction $F$ définie par $F(x) = x^2 + 3x$ est une primitive de $f$ sur $\\R$."
],
"a": [
"$F'(x)=2x+3\\times1=2x+3=f(x)$ donc $F$ est bien une primitive de $f$."
]
},
{
"id": "t-c12.exm2",
"k": "exm",
"sec": "Définition",
"qa": [
"Soit $f$ la fonction définie sur $\\R$ par $f(x) = 2x + 3$.",
"Les fonctions $G : x \\mapsto x^2 + 3x + 7$ et $H : x \\mapsto x^2 + 3x - 1$ sont-elles aussi des primitives de $f$ ?"
],
"a": [
"$G'(x)=2x+3=f(x)$ et $H'(x)=2x+3=f(x)$ donc $G$ et $H$ sont aussi des primitives de $f$."
]
},
{
"id": "t-c12.prop1",
"k": "prop",
"sec": "Définition",
"q": "Propriété : Existence",
"a": [
"Toute fonction **continue** sur un intervalle $I$ admet des primitives sur $I$."
]
},
{
"id": "t-c12.prop2",
"k": "prop",
"sec": "Ensemble des primitives",
"q": "Propriété — Ensemble des primitives",
"a": [
"Soit $f$ une fonction continue sur un intervalle $I$ et $F$ une primitive de $f$ sur $I$.",
"Les primitives de $f$ sur $I$ sont exactement les fonctions de la forme :",
"=x \\mapsto F(x) + k, \\quad \\text{avec } k \\in \\R",
"Autrement dit, deux primitives d'une même fonction sur un intervalle **diffèrent d'une constante**."
]
},
{
"id": "t-c12.prop3",
"k": "prop",
"sec": "Ensemble des primitives",
"q": "Propriété : Primitive vérifiant une condition initiale",
"a": [
"Soit $f$ une fonction continue sur un intervalle $I$, $x_0 \\in I$ et $y_0 \\in \\R$.",
"Il existe une **unique** primitive $F$ de $f$ sur $I$ telle que $F(x_0) = y_0$."
]
},
{
"id": "t-c12.exm3",
"k": "exm",
"sec": "Primitives des fonctions de référence",
"qa": [
"Soit $f$ la fonction définie sur $\\R$ par $f(x) = 3x^2 - 4x + 5$.",
"Déterminer l'ensemble des primitives de $f$ sur $\\R$."
],
"a": [
"$x \\mapsto x^3-2x^2+5x$ est une primitive de $f$.",
"Les primitives de $f$ sont donc de la forme $F(x)= x^3-2x^2+5x+k$ avec $k\\in\\R$."
]
},
{
"id": "t-c12.exm4",
"k": "exm",
"sec": "Primitives des fonctions de référence",
"qa": [
"Soit $f$ la fonction définie sur $\\R$ par $f(x) = 3x^2 - 4x + 5$.",
"Déterminer l'unique primitive $F$ de $f$ telle que $F(1) = 2$."
],
"a": [
"$F(1)=2\\iff 1^3-2\\times1^2+5\\times1+k=2\\iff1-2+5+k=2\\iff k=-2$",
"L'unique primitive $F$ de $f$ telle que $F(1)=2$ est $F(x)= x^3-2x^2+5x-2$"
]
},
{
"id": "t-c12.prop4",
"k": "prop",
"sec": "Linéarité des primitives",
"q": "Propriété — Linéarité des primitives",
"a": [
"Si $F$ est une primitive de $f$ et $G$ est une primitive de $g$ alors :",
"• $F + G$ est une primitive de $f + g$,",
"• $kF$ est une primitive de $kf$, avec $k$ réel."
]
},
{
"id": "t-c12.exm5",
"k": "exm",
"sec": "Linéarité des primitives",
"qa": [
"Dans chaque cas, déterminer les primitives de la fonction $f$ en précisant un intervalle.",
"$f(x) = \\dfrac{3}{x}$"
],
"a": [
"$f(x)=3\\times\\dfrac{1}{x}$",
"[.5em]",
"$F(x)=3\\ln(x)+k$ sur $\\R^*_+$"
]
},
{
"id": "t-c12.exm6",
"k": "exm",
"sec": "Linéarité des primitives",
"qa": [
"Dans chaque cas, déterminer les primitives de la fonction $f$ en précisant un intervalle.",
"$f(x) = -\\sin(x)$"
],
"a": [
"$F(x)=\\cos(x)+k$ sur $\\R$"
]
},
{
"id": "t-c12.exm7",
"k": "exm",
"sec": "Linéarité des primitives",
"qa": [
"Dans chaque cas, déterminer les primitives de la fonction $f$ en précisant un intervalle.",
"$f(x) = x^2 - \\dfrac{10}{x^2}$"
],
"a": [
"$f(x) = \\dfrac{1}{3}\\times3 x^2 +10 \\times\\left(- \\dfrac{1}{x^2}\\right)$",
"$F(x)=\\dfrac{1}{3}\\times x^3 +10\\times\\dfrac{1}{x}+k=\\dfrac{x^3}{3}+\\dfrac{10}{x}+k$ sur $\\R^*$"
]
},
{
"id": "t-c12.exm8",
"k": "exm",
"sec": "Linéarité des primitives",
"qa": [
"Dans chaque cas, déterminer les primitives de la fonction $f$ en précisant un intervalle.",
"$f(x) = \\dfrac{2}{\\sqrt{x}}$"
],
"a": [
"$f(x) = \\dfrac{2}{\\sqrt{x}}=4\\dfrac{1}{2\\sqrt{x}}$",
"$F(x)=4\\sqrt{x}+k$ sur $\\R^*_+$"
]
},
{
"id": "t-c12.exm9",
"k": "exm",
"sec": "Primitive d'une fonction composée",
"qa": [
"Déterminer une primitive de chacune des fonctions suivantes sur l'intervalle indiqué.",
"$f(x) = 3x^2\\left(x^3 + 1\\right)^4$ \\ sur $\\R$"
],
"a": [
"$f=u'u^4$ avec $u(x) = x^3+1$ et $u'(x) = 3x^2$.",
"Une primitive de $u'u^4$ est $\\dfrac{u^5}{5}$ donc :",
"=F(x) = \\frac{(x^3+1)^5}{5}"
]
},
{
"id": "t-c12.exm10",
"k": "exm",
"sec": "Primitive d'une fonction composée",
"qa": [
"Déterminer une primitive de chacune des fonctions suivantes sur l'intervalle indiqué.",
"$g(x) = 2x\\,\\mathrm{e}^{x^2}$ \\ sur $\\R$"
],
"a": [
"$g = u'\\mathrm{e}^u$ avec $u(x) = x^2$ et $u'(x) = 2x$.",
"Une primitive de $u'\\mathrm{e}^u$ est $\\mathrm{e}^u$ donc :",
"=G(x) = \\mathrm{e}^{x^2}"
]
},
{
"id": "t-c12.exm11",
"k": "exm",
"sec": "Primitive d'une fonction composée",
"qa": [
"Déterminer une primitive de chacune des fonctions suivantes sur l'intervalle indiqué.",
"$h(x) = \\dfrac{2x}{x^2 + 1}$ \\ sur $\\R$"
],
"a": [
"$h = \\dfrac{u'}{u}$ avec $u(x) = x^2+1$ et $u'(x) = 2x$, et $u(x) > 0$ sur $\\R$.",
"Une primitive de $\\dfrac{u'}{u}$ est $\\ln(u)$ donc :",
"=H(x) = \\ln(x^2+1)"
]
},
{
"id": "t-c12.exm12",
"k": "exm",
"sec": "Primitive d'une fonction composée",
"qa": [
"Déterminer une primitive de chacune des fonctions suivantes sur l'intervalle indiqué.",
"$j(x) = \\dfrac{1}{x^2} + \\cos(3x)$ \\ sur $\\left]0\\,;\\,+\\infty\\right[$"
],
"a": [
"$j = \\dfrac{1}{x^2} + \\cos(3x)$ sur $]0\\,;\\,+\\infty[$.",
"Une primitive de $\\dfrac{1}{x^2}$ est $-\\dfrac{1}{x}$ et une primitive de $\\cos(3x)$ est $\\dfrac{1}{3}\\sin(3x)$ donc :",
"=J(x) = -\\frac{1}{x} + \\frac{1}{3}\\sin(3x)"
]
},
{
"id": "t-c12.def2",
"k": "def",
"sec": "Définition",
"q": "Définition — Définition",
"a": [
"Une **équation différentielle** est une équation dont l'inconnue est une fonction et qui fait intervenir cette fonction et ses dérivées.",
"**Résoudre** une équation différentielle sur un intervalle $I$, c'est déterminer toutes les fonctions dérivables sur $I$ qui la vérifient."
]
},
{
"id": "t-c12.prop5",
"k": "prop",
"sec": "Équation différentielle $y' = ay$",
"q": "Propriété : Solutions de $y' = ay$",
"a": [
"Soit $a$ un nombre réel.",
"Les solutions sur $\\R$ de l'équation différentielle $y' = ay$ sont les fonctions de la forme :",
"=x \\mapsto C\\,\\textbf{e}^{ax}, \\quad \\text{avec }\\text{C} \\in \\R"
]
},
{
"id": "t-c12.prop6",
"k": "prop",
"sec": "Équation différentielle $y' = ay$",
"q": "Propriété : Solution vérifiant une condition initiale",
"a": [
"Soient $a$, $x_0$ et $y_0$ des nombres réels.",
"L'équation différentielle $y' = ay$ admet une **unique** solution $f$ telle que $f(x_0) = y_0$."
]
},
{
"id": "t-c12.prop7",
"k": "prop",
"sec": "Équation différentielle $y' = ay + b$",
"q": "Propriété : Solution particulière constante",
"a": [
"Soient $a$ et $b$ deux réels avec $a \\neq 0$.",
"La fonction constante $x \\mapsto -\\dfrac{b}{a}$ est une solution de l'équation différentielle $y' = ay + b$."
]
},
{
"id": "t-c12.prop8",
"k": "prop",
"sec": "Équation différentielle $y' = ay + b$",
"q": "Propriété — Équation différentielle $y' = ay + b$",
"a": [
"Soient $a$ et $b$ deux réels avec $a \\neq 0$.",
"Les solutions sur $\\R$ de l'équation différentielle $y' = ay + b$ sont les fonctions de la forme :",
"=x \\mapsto C\\,\\textbf{e}^{ax} - \\dfrac{b}{a}, \\quad \\text{avec  C} \\in \\R"
]
},
{
"id": "t-c12.prop9",
"k": "prop",
"sec": "Équation différentielle $y' = ay + b$",
"q": "Propriété : Solution vérifiant une condition initiale",
"a": [
"Soient $a$, $b$, $x_0$ et $y_0$ des nombres réels.",
"L'équation différentielle $y' = ay+b$ admet une **unique** solution $f$ telle que $f(x_0) = y_0$."
]
},
{
"id": "t-c12.meth1",
"k": "meth",
"sec": "Équation différentielle $y' = ay + b$",
"q": "Méthode — Équation différentielle $y' = ay + b$",
"a": [
"En pratique, on procède en trois étapes :",
"1. on cherche une solution particulière **constante** $g$, en résolvant $0 = ag + b$ ;",
"2. on résout l'équation **sans second membre** $y' = ay$, dont les solutions sont $x \\mapsto C\\,\\mathrm{e}^{ax}$ ;",
"3. les solutions de $y' = ay + b$ sont les sommes des deux, et la condition initiale donne $C$."
]
},
{
"id": "t-c12.prop10",
"k": "prop",
"sec": "Équation différentielle $y' = ay + f$",
"q": "Propriété — Équation différentielle $y' = ay + f$",
"a": [
"Soient $a$ un nombre réel, $f$ une fonction continue sur un intervalle $I$ et $g$ une solution particulière de l'équation différentielle $(E) : y' = ay + f$ sur $I$.",
"Les solutions de $(E)$ sur $I$ sont les fonctions :",
"=x \\mapsto   C\\,\\textbf{e}^{ax}+g(x), \\quad \\text{avec  C} \\in \\R"
]
}
]
},
{
"id": "t-c13",
"n": 13,
"num": "13",
"title": "Combinatoire et dénombrement",
"cards": [
{
"id": "t-c13.def1",
"k": "def",
"sec": "Ensemble fini, cardinal",
"q": "Définition — Ensemble fini, cardinal",
"a": [
"Soit $E$ un ensemble. On dit que $E$ est un **ensemble fini** lorsqu'il admet un nombre fini d'éléments. Ce nombre est appelé le **cardinal** de $E$, noté $\\text{Card}(E)$."
]
},
{
"id": "t-c13.def2",
"k": "def",
"sec": "Ensembles disjoints, principe additif",
"q": "Définition — Ensembles disjoints, principe additif",
"a": [
"Deux ensembles $A$ et $B$ sont dits **disjoints** lorsque $A \\cap B = \\varnothing$."
]
},
{
"id": "t-c13.prop1",
"k": "prop",
"sec": "Ensembles disjoints, principe additif",
"q": "Propriété : Principe additif",
"a": [
"Soient $A_1, A_2, \\dots, A_n$, $n$ ensembles finis deux à deux disjoints. Alors :",
"=\\text{Card}(A_1 \\cup A_2 \\cup \\dots \\cup A_n) = \\text{Card}(A_1) + \\text{Card}(A_2) + \\dots + \\text{Card}(A_n)"
]
},
{
"id": "t-c13.def3.1",
"k": "def",
"sec": "Couple, triplet, $k$-uplet",
"q": "Définition — Couple, triplet, $k$-uplet",
"a": [
"Soient $E$, $F$ et $G$ trois ensembles.",
"• Le **produit cartésien** de $E$ par $F$, noté $E \\times F$, est l'ensemble des **couples** $(x\\,;\\,y)$ où $x \\in E$ et $y \\in F$."
],
"qa": [
"Soient $E$, $F$ et $G$ trois ensembles.",
"• Le …… de $E$ par $F$, noté $E \\times F$, est l'ensemble des …… $(x\\,;\\,y)$ où $x \\in E$ et $y \\in F$."
]
},
{
"id": "t-c13.def3.2",
"k": "def",
"sec": "Couple, triplet, $k$-uplet",
"q": "Définition — Couple, triplet, $k$-uplet",
"a": [
"Soient $E$, $F$ et $G$ trois ensembles.",
"• Le produit cartésien $E \\times F \\times G$ est l'ensemble des **triplets** $(x\\,;\\,y\\,;\\,z)$ où $x \\in E$, $y \\in F$ et $z \\in G$."
],
"qa": [
"Soient $E$, $F$ et $G$ trois ensembles.",
"• Le produit cartésien $E \\times F \\times G$ est l'ensemble des …… $(x\\,;\\,y\\,;\\,z)$ où $x \\in E$, $y \\in F$ et $z \\in G$."
]
},
{
"id": "t-c13.prop2",
"k": "prop",
"sec": "Principe multiplicatif",
"q": "Propriété — Principe multiplicatif",
"a": [
"Soient $E_1, E_2, \\dots, E_p$, $p$ ensembles finis. Alors :",
"=\\text{Card}(E_1 \\times E_2 \\times \\dots \\times E_p) = \\text{Card}(E_1) \\times \\text{Card}(E_2) \\times \\dots \\times \\text{Card}(E_p)"
]
},
{
"id": "t-c13.prop3",
"k": "prop",
"sec": "$k$-uplets d'un ensemble à $n$ éléments",
"q": "Propriété — $k$-uplets d'un ensemble à $n$ éléments",
"a": [
"Soit $E$ un ensemble fini de cardinal $n$ et $k$ un entier naturel non nul.",
"Le nombre de $k$-uplets d'éléments de $E$ est égal à :",
"=\\text{Card}\\left(E^k\\right) = n^k"
]
},
{
"id": "t-c13.def4",
"k": "def",
"sec": "factorielle",
"q": "Définition : Factorielle",
"a": [
"On appelle **factorielle $n$** le produit de tous les entiers de 1 à $n$, noté :",
"=n! = 1 \\times 2 \\times 3 \\times \\dots \\times n",
"Par convention, $0! = 1$."
]
},
{
"id": "t-c13.def5",
"k": "def",
"sec": "Arrangement",
"q": "Définition — Arrangement",
"a": [
"Soit $E$ un ensemble fini de cardinal $n$ et $k$ un entier naturel tel que $k \\leqslant n$.",
"Un $k$-uplet d'éléments distincts de $E$ est appelé **arrangement** de $k$ éléments parmi $n$."
]
},
{
"id": "t-c13.prop4",
"k": "prop",
"sec": "Arrangement",
"q": "Propriété — Arrangement",
"a": [
"Soit $E$ un ensemble fini de cardinal $n$ et $k$ un entier naturel tel que $1 \\leqslant k \\leqslant n$.",
"Le nombre de $k$-uplets d'éléments deux à deux distincts de $E$ est :",
"=A_n^k =n \\times (n-1) \\times \\dots \\times (n-k+1) = \\dfrac{n!}{(n-k)!}"
]
},
{
"id": "t-c13.def6",
"k": "def",
"sec": "Permutations d'un ensemble fini",
"q": "Définition — Permutations d'un ensemble fini",
"a": [
"Soit $E$ un ensemble fini à $n$ éléments. Une **permutation** de $E$ est un $n$-uplet d'éléments deux à deux distincts de $E$ (c'est-à-dire un arrangement des $n$ éléments de $E$)."
]
},
{
"id": "t-c13.prop5",
"k": "prop",
"sec": "Permutations d'un ensemble fini",
"q": "Propriété — Permutations d'un ensemble fini",
"a": [
"Le nombre de permutations d'un ensemble fini à $n$ éléments ($n \\geqslant 1$) est :",
"=A_n^n=n!"
]
},
{
"id": "t-c13.def7",
"k": "def",
"sec": "Parties d'un ensemble à $n$ éléments",
"q": "Définition — Parties d'un ensemble à $n$ éléments",
"a": [
"Soit $E$ un ensemble.",
"Une **partie** de $E$ (ou un **sous-ensemble**) est un ensemble $F$ tel que tout élément de $F$ appartient à $E$. On note $F \\subset E$ pour $F$ inclue dans $E$."
]
},
{
"id": "t-c13.def8",
"k": "def",
"sec": "Combinaisons",
"q": "Définition — Combinaisons",
"a": [
"Soient $n$ et $k$ deux entiers naturels tels que $0 \\leqslant k \\leqslant n$, et $E$ un ensemble fini de cardinal $n$.",
"On appelle **combinaison de $k$ éléments** de $E$ toute partie de $E$ ayant $k$ éléments."
]
},
{
"id": "t-c13.prop6",
"k": "prop",
"sec": "Combinaisons",
"q": "Propriété — Combinaisons",
"a": [
"Soient $n$ et $k$ deux entiers naturels tels que $0 \\leqslant k \\leqslant n$.",
"Le nombre de combinaisons de $k$ éléments d'un ensemble à $n$ éléments, noté $\\dbinom{n}{k}$, est donné par :",
"=\\binom{n}{k} = \\frac{n(n-1)\\dots(n-k+1)}{k!} = \\frac{n!}{(n-k)!\\,k!}"
]
},
{
"id": "t-c13.prop7",
"k": "prop",
"sec": "Combinaisons",
"q": "Propriété : Cas particuliers",
"a": [
"Pour tout entier naturel $n$ :",
"=\\binom{n}{0} = 1 \\qquad \\qquad \\qquad \\binom{n}{1} = n \\qquad \\qquad \\qquad \\binom{n}{n} = 1"
]
},
{
"id": "t-c13.prop8",
"k": "prop",
"sec": "Combinaisons",
"q": "Propriété : Symétrie",
"a": [
"Pour tous entiers naturels $n$ et $k$ tels que $0 \\leqslant k \\leqslant n$ :",
"=\\binom{n}{k} = \\binom{n}{n-k}"
]
},
{
"id": "t-c13.prop9",
"k": "prop",
"sec": "Relation et triangle de Pascal",
"q": "Propriété : Relation de Pascal",
"a": [
"Pour tous entiers naturels $n$ et $k$ tels que $1 \\leqslant k \\leqslant n-1$ :",
"=\\binom{n-1}{k-1} + \\binom{n-1}{k} = \\binom{n}{k}"
]
},
{
"id": "t-c13.prop10",
"k": "prop",
"sec": "Nombre de parties d'un ensemble",
"q": "Propriété — Nombre de parties d'un ensemble",
"a": [
"Soit $n$ un entier naturel. Le nombre de parties d'un ensemble à $n$ éléments soit $\\Card{\\mathcal{P}(E)}$ est égal à :",
"=\\sum_{k=0}^{n} \\binom{n}{k} = \\binom{n}{0} + \\binom{n}{1} + \\dots + \\binom{n}{n} = 2^n"
]
}
]
},
{
"id": "t-c14",
"n": 14,
"num": "14",
"title": "Sommes de variables aléatoires",
"cards": [
{
"id": "t-c14.def1",
"k": "def",
"sec": "Somme de deux variables aléatoires",
"q": "Définition — Somme de deux variables aléatoires",
"a": [
"Soit $X$ et $Y$ deux variables aléatoires. La **loi de probabilité** de la variable aléatoire somme $X+Y$ est donnée par :",
"=P(X+Y=k) = \\sum_{i+j=k} P\\bigl((X=i) \\cap (Y=j)\\bigr)",
"Si, de plus, les évènements $(X=i)$ et $(Y=j)$ sont indépendants, alors on a :",
"=P(X+Y=k) = \\sum_{i+j=k} P(X=i) \\times P(Y=j)",
"On dit dans ce cas que les **variables aléatoires $\\bm X$ et $\\bm Y$ sont indépendantes**."
]
},
{
"id": "t-c14.prop1",
"k": "prop",
"sec": "Espérance et variance",
"q": "Propriété — Espérance et variance",
"a": [
"Pour toutes variables aléatoires $X$ et $Y$ définies sur le même univers, et pour tous réels $a$ et $b$ :",
"=\\textbf{E}(X+Y) = \\textbf{E}(X) + \\textbf{E}(Y) \\qquad \\text{et} \\qquad \\textbf{E}(aX+b) = a\\,\\textbf{E}(X) + b."
]
},
{
"id": "t-c14.prop2",
"k": "prop",
"sec": "Espérance et variance",
"q": "Propriété — Espérance et variance",
"a": [
"Si $X$ et $Y$ sont deux variables aléatoires **indépendantes**, et si $a$ est un réel, alors :",
"=\\textbf{V}(X+Y) = \\textbf{V}(X) + \\textbf{V}(Y) \\qquad \\text{et} \\qquad \\textbf{V}(aX+b) = a^2\\,\\textbf{V}(X)."
]
},
{
"id": "t-c14.def2",
"k": "def",
"sec": "Application à la loi binomiale",
"q": "Définition — Application à la loi binomiale",
"a": [
"Soit $X$ une variable aléatoire suivant la loi binomiale $\\mathcal{B}(n,p)$. On peut écrire :",
"=X = X_1 + X_2 + \\dots + X_n,",
"où $X_1, X_2, \\dots, X_n$ sont $n$ variables aléatoires indépendantes, suivant chacune la loi de Bernoulli de paramètre $p$ ($X_i$ vaut $1$ si l'épreuve $i$ est un succès, $0$ sinon)."
]
},
{
"id": "t-c14.prop3",
"k": "prop",
"sec": "Application à la loi binomiale",
"q": "Propriété : Espérance et variance de la loi binomiale",
"a": [
"Si $X$ suit la loi binomiale $\\mathcal{B}(n,p)$, alors :",
"=\\textbf{E}(X) = np, \\qquad \\textbf{V}(X) = np(1-p), \\qquad \\sigma(X) = \\sqrt{np(1-p)}."
]
},
{
"id": "t-c14.def3",
"k": "def",
"sec": "Échantillon de taille $n$",
"q": "Définition : Somme et moyenne",
"a": [
"Soit $X$ une variable aléatoire. On appelle **échantillon de taille $n$** de la loi de $X$ une liste $(X_1, X_2, \\dots, X_n)$ de $n$ variables aléatoires indépendantes, suivant toutes la même loi que $X$.",
"On définit la somme $S_n$ et la moyenne $M_n$ de cet échantillon par :",
"=S_n = X_1+X_2+\\dots+X_n \\qquad \\text{et} \\qquad M_n = \\frac{S_n}{n}"
]
},
{
"id": "t-c14.prop4",
"k": "prop",
"sec": "Échantillon de taille $n$",
"q": "Propriété — Échantillon de taille $n$",
"a": [
"Si $(X_1,\\dots,X_n)$ est un échantillon de taille $n$ de la loi de $X$, alors :",
"=\\textbf{E}(S_n) = n\\,\\textbf{E}(X) \\qquad \\qquad \\qquad \\qquad \\textbf{V}(S_n) = n\\,\\textbf{V}(X)"
]
},
{
"id": "t-c14.prop5",
"k": "prop",
"sec": "Échantillon de taille $n$",
"q": "Propriété — Échantillon de taille $n$",
"a": [
"Si $(X_1,\\dots,X_n)$ est un échantillon de taille $n$ de la loi de $X$, alors :",
"=\\textbf{E}(M_n) = \\textbf{E}(X) \\qquad \\qquad \\qquad \\qquad \\textbf{V}(M_n) = \\frac{\\textbf{V}(X)}{n}"
]
}
]
},
{
"id": "t-c15",
"n": 15,
"num": "15",
"title": "Concentration, loi des grands nombres",
"cards": [
{
"id": "t-c15.prop1",
"k": "prop",
"sec": "Inégalité de Bienaymé-Tchebychev",
"q": "Propriété : Inégalité de Bienaymé-Tchebychev",
"a": [
"Soit $X$ une variable aléatoire d'espérance $\\mathrm{E}(X)$ et de variance $\\mathrm{V}(X)$. Pour tout réel $\\delta > 0$ :",
"=\\mathrm{P}\\big(|X - \\mathrm{E}(X)| \\geqslant \\delta\\big) \\leqslant \\dfrac{\\mathrm{V}(X)}{\\delta^2}"
]
},
{
"id": "t-c15.prop2",
"k": "prop",
"sec": "Inégalité de concentration",
"q": "Propriété : Inégalité de concentration",
"a": [
"Soit $M_n$ la variable aléatoire moyenne d'un échantillon de taille $n$ d'une variable aléatoire d'espérance $\\mathrm{E}(X)$ et de variance $\\mathrm{V}(X)$. Alors, pour tout $\\delta > 0$ :",
"=\\mathrm{P}\\big(|M_n - \\mathrm{E}(X)| \\geqslant \\delta\\big) \\leqslant \\dfrac{\\mathrm{V}(X)}{n\\,\\delta^2}"
]
},
{
"id": "t-c15.prop3",
"k": "prop",
"sec": "Loi des grands nombres",
"q": "Propriété : Loi des grands nombres",
"a": [
"Soit $M_n$ la variable aléatoire moyenne d'un échantillon de taille $n$ d'une variable aléatoire d'espérance $\\mathrm{E}(X)$ et de variance $\\mathrm{V}(X)$. Alors, pour tout $\\delta > 0$ :",
"=\\lim\\limits_{n \\to +\\infty} \\mathrm{P}\\big(|M_n - \\mathrm{E}(X)| \\geqslant \\delta\\big) = 0."
]
}
]
},
{
"id": "t-c16",
"n": 16,
"num": "16",
"title": "Calcul intégral",
"cards": [
{
"id": "t-c16.def1",
"k": "def",
"sec": "Intégrale d'une fonction continue positive",
"q": "Définition : Unité d'aire",
"a": [
"Dans un repère orthogonal $(O\\,;\\,\\vec{\\imath}\\,,\\,\\vec{\\jmath})$, on appelle **unité d'aire** (notée u.a.) l'aire du rectangle construit à partir des vecteurs $\\vec{\\imath}$ et $\\vec{\\jmath}$."
]
},
{
"id": "t-c16.def2",
"k": "def",
"sec": "Aire sous une courbe, intégrale d'une fonction continue positive",
"q": "Définition : Intégrale d'une fonction continue positive",
"a": [
"Soit $f$ une fonction continue et positive sur un intervalle $[a\\,;\\,b]$ et $\\mathcal{C}_f$ sa courbe représentative dans un repère orthogonal. L'aire du domaine délimité par la courbe $\\mathcal{C}_f$, l'axe des abscisses et les droites d'équations $x = a$ et $x = b$, exprimée en unité d'aire, est appelée intégrale de $a$ à $b$ de la fonction $f$. Elle est notée :",
"=\\displaystyle\\int_a^b f(x)\\,dx"
]
},
{
"id": "t-c16.prop1",
"k": "prop",
"sec": "Intégrale et primitive",
"q": "Propriété — Intégrale et primitive",
"a": [
"Soit $f$ une fonction continue et positive sur un intervalle $[a\\,;\\,b]$. La fonction $F$ définie sur $[a\\,;\\,b]$ par :",
"=F(x) = \\int_a^x f(t)\\,dt",
"$F$ est alors la primitive de $f$ sur $[a\\,;\\,b]$ qui s'annule en $a$."
]
},
{
"id": "t-c16.prop2",
"k": "prop",
"sec": "Intégrale et primitive",
"q": "Propriété — Intégrale et primitive",
"a": [
"Soit $f$ une fonction continue et positive sur $[a\\,;\\,b]$ et $F$ une primitive quelconque de $f$ sur $[a\\,;\\,b]$. Alors",
"=\\int_a^b f(x)\\,dx =\\big[F(x)\\big]_a^b= F(b)-F(a)"
]
},
{
"id": "t-c16.def3",
"k": "def",
"sec": "Intégrale d'une fonction de signe quelconque",
"q": "Définition — Intégrale d'une fonction de signe quelconque",
"a": [
"Soit $f$ une fonction continue sur un intervalle $I$ contenant $a$ et $b$, de signe quelconque, et $F$ une primitive de $f$ sur $I$. On pose encore",
"=\\int_a^b f(x)\\,dx =\\big[F(x)\\big]_a^b= F(b)-F(a)"
]
},
{
"id": "t-c16.prop3",
"k": "prop",
"sec": "Propriétés de l'intégrale",
"q": "Propriété : Linéarité",
"a": [
"Soient $f$ et $g$ deux fonctions continues sur un intervalle $I$, $a,b \\in I$ et $k \\in \\R$. Alors :",
"=\\int_a^b \\big(f(x)+g(x)\\big)\\,dx = \\int_a^b f(x)\\,dx + \\int_a^b g(x)\\,dx \\qquad \\text{et} \\qquad \\int_a^b k\\times\\,f(x)\\,dx = k\\times\\int_a^b f(x)\\,dx"
]
},
{
"id": "t-c16.prop4",
"k": "prop",
"sec": "Propriétés de l'intégrale",
"q": "Propriété — Propriétés de l'intégrale",
"a": [
"Soient $f$ une fonction continues sur un intervalle $I$, $a,b \\in I$ et $k \\in \\R$. Alors :",
"=\\int_a^a f(x)\\,dx = 0  \\qquad \\text{et} \\qquad \\int_a^b f(x)\\,dx = -\\int_b^a f(x)\\,dx"
]
},
{
"id": "t-c16.prop5",
"k": "prop",
"sec": "Propriétés de l'intégrale",
"q": "Propriété : Relation de Chasles",
"a": [
"Soit $f$ une fonction continue sur un intervalle $I$ et $a,b,c \\in I$. Alors :",
"=\\int_a^b f(x)\\,dx + \\int_b^c f(x)\\,dx = \\int_a^c f(x)\\,dx"
]
},
{
"id": "t-c16.prop6",
"k": "prop",
"sec": "Propriétés de l'intégrale",
"q": "Propriété : Signe de l'intégrale",
"a": [
"Soit $f$ une fonction continue sur $[a\\,;\\,b]$ avec $a \\leqslant b$.",
"• Si $f \\geqslant 0$ sur $[a\\,;\\,b]$ alors $ \\displaystyle\\int_a^b f(x)\\,dx \\geqslant 0$.",
"• Si $f \\leqslant 0$ sur $[a\\,;\\,b]$ alors $\\displaystyle\\int_a^b f(x)\\,dx \\leqslant 0$."
]
},
{
"id": "t-c16.prop7",
"k": "prop",
"sec": "Propriétés de l'intégrale",
"q": "Propriété : Comparaison d'intégrale",
"a": [
"Soient $f$ et $g$ deux fonctions continues sur un intervalle $I$ avec $a,b \\in I$.",
"Si $f \\leqslant g$ sur $[a\\,;\\,b]$, alors $\\displaystyle\\int_a^b f(x)\\,dx \\leqslant \\int_a^b g(x)\\,dx$."
]
},
{
"id": "t-c16.prop8",
"k": "prop",
"sec": "Intégration par parties",
"q": "Propriété : Intégration par parties",
"a": [
"Soient $u$ et $v$ deux fonctions dérivables sur $[a\\,;\\,b]$, dont les dérivées $u'$ et $v'$ sont continues sur $[a\\,;\\,b]$. Alors :",
"=\\int_a^b u'(x)\\,v(x)\\,dx = \\Big[u(x)\\,v(x)\\Big]_a^b - \\int_a^b u(x)\\,v'(x)\\,dx"
]
},
{
"id": "t-c16.def4",
"k": "def",
"sec": "Valeur moyenne d'une fonction",
"q": "Définition : Valeur moyenne",
"a": [
"Soit $f$ une fonction continue sur $[a\\,;\\,b]$, avec $a \\neq b$.",
"On appelle valeur moyenne de $f$ sur $[a\\,;\\,b]$ le nombre :",
"=\\mu = \\frac{1}{b-a}\\int_a^b f(x)\\,dx"
]
}
]
}
]
};
