/* Généré automatiquement à partir des cours LaTeX (tools/tex2cartes.py). Ne pas modifier à la main :
   corriger le .tex puis relancer le script. */
export default {
"id": "1s",
"niveau": "Première spécialité",
"chapitres": [
{
"id": "1s-c1",
"n": 1,
"num": "1",
"title": "Fonctions polynômes du second degré",
"cards": [
{
"id": "1s-c1.def1",
"k": "def",
"sec": "Définitions",
"q": "Définition : Forme développée réduite",
"a": [
"On appelle **fonction polynôme du second degré** toute fonction $f$ pouvant s'écrire sous la forme :",
"=\\bm{f(x)=ax^2+bx+c}"
]
},
{
"id": "1s-c1.def2",
"k": "def",
"sec": "Définitions",
"q": "Définition : Discriminant",
"a": [
"Soit $f$ definie par $f(x)=ax^2+bx+c$, on appelle **discriminant** le nombre :",
"=\\bm{\\Delta=b^2-4ac}"
]
},
{
"id": "1s-c1.prop1",
"k": "prop",
"sec": "Forme canonique",
"q": "Propriété : Forme canonique",
"a": [
"Soit $f$ une fonction polynôme du second degré telle que $f(x)=ax^2+bx+c$.",
"$f$ peut s'écrire sous la forme $\\bm{f(x)=a(x-\\alpha)^2+\\beta}$   avec   $\\bm{\\alpha=}\\dfrac{\\bm{-b}}{\\bm{2a}}$   et   $\\bm{\\beta=}\\dfrac{\\bm{-\\Delta}}{\\bm{4a}}$.",
"On appelle cette forme la **forme canonique**."
]
},
{
"id": "1s-c1.def3",
"k": "def",
"sec": "Résolution d'équation du second degré",
"q": "Définition — Résolution d'équation du second degré",
"a": [
"On appelle **équation du second degré à une inconnue** toute équation pouvant s'écrire sous la forme : $ax^2+bx+c=0$"
]
},
{
"id": "1s-c1.thm1",
"k": "thm",
"sec": "Résolution d'équation du second degré",
"q": "Théorème — Résolution d'équation du second degré",
"a": [
"• Si $\\bm{\\Delta<0}$ alors l'équation $ax^2+bx+c=0$ n'admet **aucune** solution réelle.",
"• Si $\\bm{\\Delta=0}$ alors l'équation $ax^2+bx+c=0$ admet une unique solution réelle : $\\bm{r_0=\\alpha=}\\dfrac{\\bm{-b}}{\\bm{2a}}$",
"• Si $\\bm{\\Delta>0}$ alors l'équation $ax^2+bx+c=0$ admet deux solutions réelles distinctes :",
"=\\bm{r_1=}\\dfrac{\\bm{-b-\\sqrt{\\Delta}}}{\\bm{2a}}\\text{~~~~et~~~~}\\bm{r_2=}\\dfrac{\\bm{-b+\\sqrt{\\Delta}}}{\\bm{2a}}"
]
},
{
"id": "1s-c1.def4",
"k": "def",
"sec": "Résolution d'équation du second degré",
"q": "Définition : Racines",
"a": [
"Les solutions de l'équation $ax^2+bx+c=0$, si elles existent, sont appelées les **racines** du trinôme $ax^2+bx+c$."
]
},
{
"id": "1s-c1.prop2",
"k": "prop",
"sec": "Factorisation",
"q": "Propriété : Factorisation",
"a": [
"Soit $f$ une fonction définie par $f(x)=ax^2+bx+c$.",
"• Si $\\bm{\\Delta<0}$, $f(x)$ n'admet pas de racine et n'est donc pas factorisable.",
"• Si $\\bm{\\Delta=0}$, $f(x)$ admet une racine double $r_0$ et est factorisable :",
"=\\bm{f(x)=a(x-r_0)^2}",
"• Si $\\bm{\\Delta>0}$, $f(x)$ admet deux racines $r_1$ et $r_2$ et est factorisable :",
"=\\bm{f(x)=a(x-r_1)(x-r_2)}"
]
},
{
"id": "1s-c1.prop3",
"k": "prop",
"sec": "Factorisation",
"q": "Propriété : Somme et produit des racines",
"a": [
"Si le trinôme $ax^2+bx+c$ admet deux racines $r_1$ et $r_2$, alors :",
"=r_1+r_2=\\dfrac{-b}{a} \\text{~~~~~~et~~~~~~} r_1r_2=\\dfrac{c}{a}"
]
},
{
"id": "1s-c1.meth1",
"k": "meth",
"sec": "Résolution d'inéquation du second degré",
"q": "Méthode — Résolution d'inéquation du second degré",
"a": [
"On considère une équation du type $ax^2+bx+c\\geqslant0$,",
"$\\bullet$ Définissons $f$ telle que $f(x)=ax^2+bx+c$, résoudre l'équation revient à déterminer le signe de $f$. $\\bullet$ Si $f(x)$ admet deux racines $r_1$ et $r_2$ (éventuellement égales entre elles), $f(x)$ est donc factorisable telle que pour tout $x\\in\\R$, $f(x)=a(x-r_1)(x-r_2)$. $\\bullet$ On peut ainsi étudier le signe de $f(x)$ en étudiant le signe des facteurs $a$, $(x-r_1)$ et $(x-r_2)$ puis en appliquant la règle des signes dans un tableau de signes."
]
}
]
},
{
"id": "1s-c2",
"n": 2,
"num": "2",
"title": "Dérivation - Partie 1",
"cards": [
{
"id": "1s-c2.def1",
"k": "def",
"sec": "Taux de variation",
"q": "Définition — Taux de variation",
"a": [
"Soit $f$ une fonction définie sur un intervalle I et $a$ et $b$ deux réels appartenant à I tels que $a\\neq b$.",
"Le **taux de variation** de $f$ entre $a$ et $b$ est le nombre :",
"=\\bm{\\tau(a;b)=}\\dfrac{\\bm{f(b)-f(a)}}{\\bm{b-a}}"
]
},
{
"id": "1s-c2.def2",
"k": "def",
"sec": "Nombre dérivé et tangente",
"q": "Définition — Nombre dérivé et tangente",
"a": [
"Soit $\\mathcal{C}$ une courbe et $A$ le point de la courbe d'abscisse $a$.",
"La **tangente** de $\\mathcal{C}$ au point $A$ est la droite passant par $A$, position limite des sécantes à la courbe $\\mathcal{C}$ passant par $A$."
]
},
{
"id": "1s-c2.def3",
"k": "def",
"sec": "Nombre dérivé et tangente",
"q": "Définition : Nombre dérivé",
"a": [
"Soit $f$ une fonction définie sur un intervalle I et $a$ un réel appartenant à I et $h$ un réel différent de 0. On appelle **nombre dérivé** de $f$ en $a$, la limite du taux de variation entre $a$ et $a+h$ lorsque $h$ se rapproche de 0.",
"On le note $f'(a)$.",
"=\\bm{f'(a)=\\lim\\limits_{h \\to 0}}\\dfrac{\\bm{f(a+h)-f(a)}}{\\bm{h}}",
"$f'(a)$ n'existe pas toujours, on dit que $f$ n'est pas dérivable en $a$."
]
},
{
"id": "1s-c2.prop1",
"k": "prop",
"sec": "Nombre dérivé et tangente",
"q": "Propriété — Nombre dérivé et tangente",
"a": [
"Le **nombre dérivé** de $f$ en $a$ est le **coefficient directeur** de la **tangente** en $A\\left(a;f(a)\\right)$."
]
},
{
"id": "1s-c2.prop2",
"k": "prop",
"sec": "Nombre dérivé et tangente",
"q": "Propriété — Nombre dérivé et tangente",
"a": [
"Soit $f$ une fonction définie sur un intervalle $I$ et $a$ un réel appartenant à I tels que $f$ est dérivable en $a$.",
"La tangente à la courbe de $f$ au point d'abscisse $A$ d'abscisse $a$ a pour équation :",
"=\\bm{y=f'(a)(x-a)+f(a)}"
]
},
{
"id": "1s-c2.def4",
"k": "def",
"sec": "Définition de la dérivée d'une fonction",
"q": "Définition — Définition de la dérivée d'une fonction",
"a": [
"Soit $f$ une fonction définie sur un intervalle $I$.",
"• $f$ est dite **dérivable** sur I lorsque $f$ admet un nombre dérivé pour tout réel $x$ de I, noté $f’ (x)$.",
"• On appelle **fonction dérivée** de $f$ sur I, notée $f’$, la fonction définie sur I par$ f’ : x \\mapsto f’ (x)$."
]
},
{
"id": "1s-c2.prop3",
"k": "prop",
"sec": "Opérations sur les fonctions dérivées",
"q": "Propriété : Dérivée de $u+v$",
"a": [
"La fonction $u+v$ définie sur I par $x\\mapsto u(x)+v(x)$ est dérivable sur I et, pour tout $x$ de I, on a :",
"$\\bm{(u+v)'(x)=u'(x)+v'(x)}$"
]
},
{
"id": "1s-c2.prop4",
"k": "prop",
"sec": "Opérations sur les fonctions dérivées",
"q": "Propriété : Dérivée de $ku$",
"a": [
"La fonction $ku$ définie sur I par $x\\mapsto k\\times u(x)$ est dérivable sur I et, pour tout $x$ de I, on a :",
"$\\bm{(ku)'(x)=k\\times u'(x)}$"
]
}
]
},
{
"id": "1s-c3",
"n": 3,
"num": "3",
"title": "Suites numériques",
"cards": [
{
"id": "1s-c3.def1",
"k": "def",
"sec": "Définition",
"q": "Définition — Définition",
"a": [
"Une **suite numérique** $u$ est une fonction de $\\N$ dans $\\R$.",
"L'image $u(n)$ d'un entier naturel $n$ par $u$ se note ${u_n}$ , qui est le terme de rang $n$ de la suite.",
"Cette suite se note ${(u_n)}$."
]
},
{
"id": "1s-c3.def2",
"k": "def",
"sec": "Suite définie par une formule explicite",
"q": "Définition — Suite définie par une formule explicite",
"a": [
"Une suite $(u_n)$ est définie par une formule explicite s'il existe une fonction $f$ tel que pour tout entier naturel $n$ on a : $u_n=f(n)$."
]
},
{
"id": "1s-c3.def3",
"k": "def",
"sec": "Suite définie par une relation de récurrence",
"q": "Définition — Suite définie par une relation de récurrence",
"a": [
"Une suite $(u_n)$ est dite définie par **récurrence** si elle est définie par son(ses) **premier(s) terme(s)** et une **relation** permettant de calculer **chaque terme** à partir de **terme(s) précédent(s)**."
]
},
{
"id": "1s-c3.def4",
"k": "def",
"sec": "Cas général",
"q": "Définition — Cas général",
"a": [
"Dans un repère du plan la représentation d'une suite $(u_n)$ est l'ensemble des points $M$ de coordonnées $(n,u_n)$ avec $n$ entier naturel. On obtient alors un **nuage de point**."
]
},
{
"id": "1s-c3.meth1",
"k": "meth",
"sec": "Représentation de termes d'une suite définie par récurrence",
"q": "Méthode — Représentation de termes d'une suite définie par récurrence",
"a": [
"Pour représenter les termes d'une suite $(u_n)$ définie par $u_{n+1}=f(u_n)$, on trace la fonction $f$ et la droite d'équation $y=x$. On commence par placer en abscisse $u_0$, la fonction donne ainsi en ordonnée $u_1$. On s'aide ainsi de la droite pour reporter cette ordonnée en abscisse et on recommence."
]
},
{
"id": "1s-c3.def5",
"k": "def",
"sec": "Variations",
"q": "Définition — Variations",
"a": [
"Soit $(u_n)$ une suite.",
"• $(u_n)$ est **croissante** si pour tout entier naturel $n$, $u_{n+1} \\geqslant u_n$.",
"• $(u_n)$ est **décroissante** si pour tout entier naturel $n$, $u_{n+1} \\leqslant u_n$.",
"• $(u_n)$ est **constante** si pour tout entier naturel $n$, $u_{n+1} = u_n$."
]
},
{
"id": "1s-c3.meth2",
"k": "meth",
"sec": "Etude de variation d'une suite",
"q": "Méthode — Etude de variation d'une suite",
"a": [
"Pour démontrer le sens de variation d'une suite $(u_n)$ on peut étudier **le signe de** $u_{n+1}-u_n$ pour tout $n \\in \\N$.",
"• Si $u_{n+1}-u_n \\geqslant 0$ alors $(u_n)$ est **croissante**.",
"• Si $u_{n+1}-u_n \\leqslant 0$ alors $(u_n)$ est **décroissante**.",
"• Si $u_{n+1}-u_n = 0$ alors $(u_n)$ est **constante**."
]
}
]
},
{
"id": "1s-c4",
"n": 4,
"num": "4",
"title": "Probabilités conditionnelles et indépendance",
"cards": [
{
"id": "1s-c4.def1",
"k": "def",
"sec": "Vocabulaire",
"q": "Définition — Vocabulaire",
"a": [
"Une **expérience aléatoire** est une expérience dont on connaît tous les résultats possibles sans savoir à l’avance celui que l’on obtiendra."
]
},
{
"id": "1s-c4.def2",
"k": "def",
"sec": "Vocabulaire",
"q": "Définition — Vocabulaire",
"a": [
"Une **issue** est un résultat possible d'une expérience aléatoire."
]
},
{
"id": "1s-c4.def3",
"k": "def",
"sec": "Vocabulaire",
"q": "Définition — Vocabulaire",
"a": [
"Soit $\\Omega$ l'ensemble des issues (résultats possibles) d'une expérience aléatoire; $\\Omega$ est appelé l'univers.",
"1. On appelle **événement**, toute sous-partie de $\\Omega$.",
"2. **$\\varnothing$** est une partie de $\\Omega$, c'est un événement, appelé **événement impossible.**",
"3. **$\\Omega$** est une partie de $\\Omega$, c'est un événement, appelé **événement certain.**"
]
},
{
"id": "1s-c4.def4",
"k": "def",
"sec": "Intersection et union",
"q": "Définition : Intersection et réunion",
"a": [
"Soit $\\Omega$ l'univers d'une expérience aléatoire, A et B deux événements.",
"L'**intersection** de A et B, notée $\\bm{A\\cap B}$, est l'événement formé des issues qui appartiennent à la fois à A **et** à B.",
"(Figure : voir le cours.)",
"La **réunion** de A et B, notée $\\bm{A\\cup B}$, est l'événement formé des issues qui appartiennent au moins à un des deux ensembles A **ou** à B.",
"(Figure : voir le cours.)"
]
},
{
"id": "1s-c4.def5",
"k": "def",
"sec": "Événements contraires",
"q": "Définition : Événements contraires et disjoints",
"a": [
"Soit $\\Omega$ l'univers d'une expérience aléatoire, A et B deux événements.",
"• A et B sont dit **contraires ou complémentaires** lorsque A est composé de toutes les issues qui ne sont pas dans B.",
"B est dit l'événement **contraire** de A et est noté $\\overline{\\bm A}$.",
"• A et B sont dit **disjoints** (ou **incompatible**) lorsque qu'ils n'ont aucune issue en commun."
]
},
{
"id": "1s-c4.def6",
"k": "def",
"sec": "Loi de probabilité",
"q": "Définition : Loi de probabilité",
"a": [
"On appelle une loi de probabilité sur un univers $\\Omega$ fini une fonction $P$ à valeurs dans $[0 ; 1]$ telle que:",
"• **P(**$\\bm\\Omega$**) = 1**",
"• La probabilité d’un événement A de $\\Omega$, notée $P(A)$, est **la somme des probabilités des événements élémentaires contenus dans A.** On a alors $0\\leq P(A) \\leq 1$.",
"• **P(**$\\bm\\varnothing$**) = 0**.",
"• Si A est contenu dans B, on a : $P(A) \\leqslant P(B)$."
]
},
{
"id": "1s-c4.prop1",
"k": "prop",
"sec": "Loi de probabilité",
"q": "Propriété : Somme de la probabilité d'un événement et son complémentaire",
"a": [
"Soit $\\Omega$ l'univers d'une expérience aléatoire et A un événement.",
"=\\bm{P(A)+P\\left(\\overline{A}\\right)=1}"
]
},
{
"id": "1s-c4.prop2",
"k": "prop",
"sec": "Loi de probabilité",
"q": "Propriété — Loi de probabilité",
"a": [
"Soit $\\Omega$ l'univers d'une expérience aléatoire, A et B deux événements quelconques.",
"=\\bm{ P(A\\cap B) + P(A\\cup B) = P(A)+P(B) }"
]
},
{
"id": "1s-c4.def7",
"k": "def",
"sec": "Équiprobabilité",
"q": "Définition — Équiprobabilité",
"a": [
"Lors d'une expérience aléatoire, si tous les événements élémentaires ont la même probabilité alors on parle de **situation d'équiprobabilité**.",
"Dans une situation d'équiprobabilité avec un univers à $n$ issues, la probabilité de chaque issue est $\\dfrac{1}{n}$."
]
},
{
"id": "1s-c4.prop3",
"k": "prop",
"sec": "Équiprobabilité",
"q": "Propriété — Équiprobabilité",
"a": [
"Dans une situation d'équiprobabilité sur un univers $\\Omega$.",
"La probabilité d'un événement A est : $\\bm{P(A)=}\\dfrac{\\text{**nombre d'issues réalisant A**}}{\\text{**nombre d'issues de **}\\bm\\Omega}=\\dfrac{\\text{**Card(A)**}}{\\text{**Card**}\\bm{(\\Omega)}}$"
]
},
{
"id": "1s-c4.def8",
"k": "def",
"sec": "Probabilités conditionelles",
"q": "Définition : Probabilité conditionnelle",
"a": [
"La probabilité conditionnelle de $A$ **sachant** $B$, c'est-à-dire la probabilité de l'événement $A$ **sachant** que l'événement $B$ est réalisé est le nombre:",
"$\\bm{P_B(A)= }\\dfrac{\\bm{P(B\\cap A)}}{\\bm{P(B)}}$"
]
},
{
"id": "1s-c4.prop4",
"k": "prop",
"sec": "Probabilités conditionelles",
"q": "Propriété — Probabilités conditionelles",
"a": [
"Si $A$ et $B$ sont deux événements de probabilité non nulle,",
"$\\bm{P(A \\cap B) = P(A) \\times P_A (B)= P(B) \\times P_B (A)}$"
]
},
{
"id": "1s-c4.def9.1",
"k": "def",
"sec": "Arbres pondérés",
"q": "Définition — Arbres pondérés",
"a": [
"• **Une branche** est un segment reliant deux événements. A chaque branche de l’arbre, on associe une probabilité correspondant à l’événement qui y mène."
],
"qa": [
"• …… est un segment reliant deux événements. A chaque branche de l’arbre, on associe une probabilité correspondant à l’événement qui y mène."
]
},
{
"id": "1s-c4.def9.2",
"k": "def",
"sec": "Arbres pondérés",
"q": "Définition — Arbres pondérés",
"a": [
"• Les nombres inscrits sur les branches à la 2ème étape sont les **probabilités conditionnelles**."
],
"qa": [
"• Les nombres inscrits sur les branches à la 2ème étape sont les ……."
]
},
{
"id": "1s-c4.def9.3",
"k": "def",
"sec": "Arbres pondérés",
"q": "Définition — Arbres pondérés",
"a": [
"• **Un nœud** est un croisement entre plusieurs branches."
],
"qa": [
"• …… est un croisement entre plusieurs branches."
]
},
{
"id": "1s-c4.def9.4",
"k": "def",
"sec": "Arbres pondérés",
"q": "Définition — Arbres pondérés",
"a": [
"• ** Un chemin **est une succession de branches du nœud initial à une des extrémités de l’arbre."
],
"qa": [
"• ……est une succession de branches du nœud initial à une des extrémités de l’arbre."
]
},
{
"id": "1s-c4.def9.5",
"k": "def",
"sec": "Arbres pondérés",
"q": "Définition — Arbres pondérés",
"a": [
"• **L’événement bilan**, situé à l’extrémité d’un chemin, est l’intersection de tous les événements qui constituent le chemin."
],
"qa": [
"• ……, situé à l’extrémité d’un chemin, est l’intersection de tous les événements qui constituent le chemin."
]
},
{
"id": "1s-c4.prop5.1",
"k": "prop",
"sec": "Arbres pondérés",
"q": "Propriété — Arbres pondérés",
"a": [
"• **La somme** des probabilités des branches issues d’un même nœud est égale à 1."
],
"qa": [
"• …… des probabilités des branches issues d’un même nœud est égale à 1."
]
},
{
"id": "1s-c4.prop5.2",
"k": "prop",
"sec": "Arbres pondérés",
"q": "Propriété — Arbres pondérés",
"a": [
"• **La probabilité d’un événement** correspondant à un chemin est égale **au produit des probabilités inscrites sur chaque branche de ce chemin**."
],
"qa": [
"• …… correspondant à un chemin est égale ……."
]
},
{
"id": "1s-c4.prop5.3",
"k": "prop",
"sec": "Arbres pondérés",
"q": "Propriété — Arbres pondérés",
"a": [
"• La probabilité d’un événement apparaissant à l’issue de l’étape 2 sur plusieurs chemins est égale à la **somme des probabilités des chemins dans lequel cet événement figure**. On parle de **la formule des probabilités totales**."
],
"qa": [
"• La probabilité d’un événement apparaissant à l’issue de l’étape 2 sur plusieurs chemins est égale à la ……. On parle de ……."
]
},
{
"id": "1s-c4.def10.1",
"k": "def",
"sec": "Partition et formule des probabilités totales",
"q": "Définition : Partition",
"a": [
"• Pour tous $i$ et $j$ (avec $i\\neq j$) de $\\{1 ; 2 ;…n\\}, ~~~~A_i\\cap A_j =\\varnothing$",
"(**les événements sont dits incompatibles deux à deux**)"
],
"qa": [
"• Pour tous $i$ et $j$ (avec $i\\neq j$) de $\\{1 ; 2 ;…n\\}, ~~~~A_i\\cap A_j =\\ ?$"
]
},
{
"id": "1s-c4.def10.2",
"k": "def",
"sec": "Partition et formule des probabilités totales",
"q": "Définition : Partition",
"a": [
"• $A_1\\cup A_2\\cup ...\\cup A_n=\\Omega$",
"(Figure : voir le cours.)"
],
"qa": [
"• $A_1\\cup A_2\\cup ...\\cup A_n=\\ ?$"
]
},
{
"id": "1s-c4.prop6",
"k": "prop",
"sec": "Partition et formule des probabilités totales",
"q": "Propriété : Formule des probabilités totales",
"a": [
"Soient $A_1,A_2,...,A_n$ **une partition de l’univers **$\\Omega$ constituée d’événements de probabilités non nulles et $B$ un événement quelconque contenu dans $\\Omega$. On a :",
"$\\bm{P(B) = P(B \\cap A_1) + P(B \\cap A_2) + ... + P(B \\cap A_n)}$",
"En développant avec la formule des probabilités conditionnelles :",
"$\\bm{P(B) = P(A_1) \\times P_{A_1}(B) + P(A_2) \\times P_{A_2} (B) +...+ P(A_n) \\times P_{A_n}(B)}$",
"(Figure : voir le cours.)"
]
},
{
"id": "1s-c4.prop7",
"k": "prop",
"sec": "Partition et formule des probabilités totales",
"q": "Propriété : Cas particulier",
"a": [
"Si $A$ est un événement de probabilité non nulle, alors pour tout $B$ :",
"$ \\bm{P(B) = P(A \\cap B) + P\\left(\\overline{A} \\cap B\\right)} ~~~~\\text{ou}~~~~ \\bm{P(B) = P(A) \\times P_A (B) + P\\left(\\overline{A}\\right) \\times P_{\\overline{A}} (B)}$"
]
},
{
"id": "1s-c4.def11",
"k": "def",
"sec": "Événements indépendants",
"q": "Définition : Indépendance",
"a": [
"Les événements A et B sont indépendants si, et seulement si :",
"=\\bm{P(A \\cap B) = P(A) \\times P(B)}"
]
},
{
"id": "1s-c4.prop8",
"k": "prop",
"sec": "Événements indépendants",
"q": "Propriété — Événements indépendants",
"a": [
"• Si $A$ est un événement de probabilité non nulle, les événements $A$ et $B$ sont indépendants si, et seulement si, $\\bm{P_A (B) = P(B)}$.",
"• De même, si $B$ est un événement de probabilité non nulle, les événements $A$ et $B$ sont indépendants si, et seulement si, $\\bm{P_B (A) = P(A)}$."
]
},
{
"id": "1s-c4.cor1",
"k": "cor",
"sec": "Événements indépendants",
"q": "Corollaire — Événements indépendants",
"a": [
"Si deux évènements $A$ et $B$ sont indépendants, alors :",
"• les évènements $\\overline{A}$ et $B$ sont indépendants.",
"• les évènements A et $\\overline{B}$ sont indépendants.",
"• les évènements $\\overline{A}$ et $\\overline{B}$ sont indépendants."
]
}
]
},
{
"id": "1s-c5",
"n": 5,
"num": "5",
"title": "Dérivation - Partie 2",
"cards": [
{
"id": "1s-c5.prop1",
"k": "prop",
"sec": "Signe de la dérivée et sens de variation d'une fonction",
"q": "Propriété — Signe de la dérivée et sens de variation d'une fonction",
"a": [
"Soit $f$ une fonction dérivable sur un intervalle I.",
"• $f$ est **croissante **sur I si est seulement si, pour tout $x\\in I$, $\\bm{f'(x)\\geqslant 0}$.",
"• $f$ est **décroissante** sur I si est seulement si, pour tout $x\\in I$, $\\bm{f'(x)\\leqslant 0}$.",
"• $f$ est **constante** sur I si est seulement si, pour tout $x\\in I$, $\\bm{f'(x)= 0}$."
]
},
{
"id": "1s-c5.def1.1",
"k": "def",
"sec": "Extremums d'une fonction",
"q": "Définition — Extremums d'une fonction",
"a": [
"Soit $f$ une fonction définie sur un intervalle I.",
"• Le réel M est le **maximum** de $f$ s'il existe $a\\in I$ tel que $f(a)=M$ et, pour tout $x\\in I$, $f(x)\\leqslant M$."
],
"qa": [
"Soit $f$ une fonction définie sur un intervalle I.",
"• Le réel M est le …… de $f$ s'il existe $a\\in I$ tel que $f(a)=M$ et, pour tout $x\\in I$, $f(x)\\leqslant M$."
]
},
{
"id": "1s-c5.def1.2",
"k": "def",
"sec": "Extremums d'une fonction",
"q": "Définition — Extremums d'une fonction",
"a": [
"Soit $f$ une fonction définie sur un intervalle I.",
"• Le réel m est le **minimum** de $f$ s'il existe $a\\in I$ tel que $f(a)=m$ et, pour tout $x\\in I$, $f(x)\\geqslant m$."
],
"qa": [
"Soit $f$ une fonction définie sur un intervalle I.",
"• Le réel m est le …… de $f$ s'il existe $a\\in I$ tel que $f(a)=m$ et, pour tout $x\\in I$, $f(x)\\geqslant m$."
]
},
{
"id": "1s-c5.def1.3",
"k": "def",
"sec": "Extremums d'une fonction",
"q": "Définition — Extremums d'une fonction",
"a": [
"Soit $f$ une fonction définie sur un intervalle I.",
"• On appelle **extremum** de $f$ sur I le maximum ou minimum de $f$ sur I."
],
"qa": [
"Soit $f$ une fonction définie sur un intervalle I.",
"• On appelle …… de $f$ sur I le maximum ou minimum de $f$ sur I."
]
},
{
"id": "1s-c5.def1.4",
"k": "def",
"sec": "Extremums d'une fonction",
"q": "Définition — Extremums d'une fonction",
"a": [
"Soit $f$ une fonction définie sur un intervalle I.",
"• Le réel $\\alpha$ est un **extremum local** de $f$ s'il existe un intervalle ouvert $J\\subset I$ tel que $\\alpha$ soit un extremum de $f$ sur $J$."
],
"qa": [
"Soit $f$ une fonction définie sur un intervalle I.",
"• Le réel $\\alpha$ est un …… de $f$ s'il existe un intervalle ouvert $J\\subset I$ tel que $\\alpha$ soit un extremum de $f$ sur $J$."
]
},
{
"id": "1s-c5.prop2",
"k": "prop",
"sec": "Extremums d'une fonction",
"q": "Propriété — Extremums d'une fonction",
"a": [
"Soient $f$ une fonction définie et dérivable sur un intervalle I et $a$ un réel de l'intervalle I qui n'est pas une borne de I.",
"• Si $f$ admet un extremum local en $a$, alors $f'(a)=0$.",
"• Si la fonction dérivée $f'$ **s'annule en** $\\bm a$ **en changeant de signe** de part et d'autre de $a$, alors $f$ admet un extremum local en $a$."
]
},
{
"id": "1s-c5.meth1",
"k": "meth",
"sec": "Application à l'étude des variations d'une fonction",
"q": "Méthode : Etude des variations et extremums d'une fonction",
"a": [
"Soit $f$ une fonction définie et dérivable sur un intervalle I.",
"Pour étudier les variations et extremums de $f$, il suffit d'étudier le signe de sa dérivée.",
"On a donc trois étapes :",
"1. Calculer la dérivée de la fonction $f$.",
"2. Déterminer le signe de la dérivée (inéquation, propriétés...)",
"3. En déduire le tableau de variations."
]
}
]
},
{
"id": "1s-c6",
"n": 6,
"num": "6",
"title": "Trigonométrie",
"cards": [
{
"id": "1s-c6.def1",
"k": "def",
"sec": "Cercle trigonométrique",
"q": "Définition — Cercle trigonométrique",
"a": [
"Dans un repère $\\Oij$, le **cercle trigonométrique** est le cercle de centre O et de rayon 1.",
"Dans ce cercle, on appelle **sens trigonométrique** ou **sens direct** le sens contraire des aiguilles d'une montre."
]
},
{
"id": "1s-c6.def2",
"k": "def",
"sec": "Angle en radian",
"q": "Définition — Angle en radian",
"a": [
"Soit un point M du cercle trigonométrique, associé à un nombre réel $x$. On dit que $x$ est une mesure en radian de l'angle $\\left(\\vect{\\imath}~;~\\vect{OM}\\right)$, orienté de I vers M."
]
},
{
"id": "1s-c6.def3",
"k": "def",
"sec": "Angle en radian",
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
"id": "1s-c6.prop1",
"k": "prop",
"sec": "Angle en radian",
"q": "Propriété — Angle en radian",
"a": [
"Pour tout nombre réel $x$, on a :",
"• $-1\\leqslant\\cos(x)\\leqslant 1$",
"• $-1\\leqslant\\sin(x)\\leqslant 1$",
"• $\\cos^2(x)+\\sin^2(x)=1$"
]
}
]
},
{
"id": "1s-c7",
"n": 7,
"num": "7",
"title": "Dérivation - Partie 3",
"cards": [
{
"id": "1s-c7.prop1",
"k": "prop",
"sec": "Rappels",
"q": "Propriété — Rappels",
"a": [
"Soit $f$ une fonction définie sur un intervalle $I$ et $a$ un réel appartenant à I tels que $f$ est dérivable en $a$.",
"La tangente à la courbe de $f$ au point d'abscisse $A$ d'abscisse $a$ a pour équation :",
"=\\bm{y=f'(a)(x-a)+f(a)}"
]
},
{
"id": "1s-c7.prop2",
"k": "prop",
"sec": "Produit",
"q": "Propriété : Dérivée d'un produit",
"a": [
"Soit $u$ et $v$ deux fonctions définie et dérivables sur un intervalle I.",
"=\\bm{(u  v)' = u'  v +  v' u }"
]
},
{
"id": "1s-c7.prop3",
"k": "prop",
"sec": "Inverse",
"q": "Propriété : Dérivée d'un inverse",
"a": [
"Soit $v$ une fonction définie et dérivable sur un intervalle I, lorsque $v(x)\\neq 0$.",
"=\\left(\\dfrac{1}{v}\\right)' = -\\dfrac{v'}{v^{2}}"
]
},
{
"id": "1s-c7.prop4",
"k": "prop",
"sec": "Quotient",
"q": "Propriété : Dérivée d'un quotient",
"a": [
"Soit $u$ et $v$ deux fonctions définies et dérivables sur un intervalle I, lorsque $v(x)\\neq 0$.",
"=\\left(\\dfrac{u}{v}\\right)' = \\dfrac{u'v - v'u}{v^{2}}"
]
}
]
},
{
"id": "1s-c8",
"n": 8,
"num": "8",
"title": "Suites arithmétiques",
"cards": [
{
"id": "1s-c8.def1",
"k": "def",
"sec": "Deux types de définition d'une suite arithmétique",
"q": "Définition : relation de récurrence",
"a": [
"Une suite $(u_n)$ de premier terme $u_0$ est dite **arithmétique** s'il existe un réel $r$, tel que pour tout entier naturel $n$, $\\bm{u_{n+1}=u_n + r}$.",
"Le réel $r$ est alors appelé la **raison** de la suite $(u_n)$."
]
},
{
"id": "1s-c8.prop1",
"k": "prop",
"sec": "Deux types de définition d'une suite arithmétique",
"q": "Propriété : forme explicite",
"a": [
"Soit $(u_n)$ une suite arithmétique de premier terme $u_0$ et de raison $r$.",
"Pour tout $n\\in\\N$, on a $\\bm{u_n=u_0+n\\times r}$"
]
},
{
"id": "1s-c8.prop2",
"k": "prop",
"sec": "Déterminer si une suite est arithmétique et sa raison",
"q": "Propriété — Déterminer si une suite est arithmétique et sa raison",
"a": [
"Soit $(u_n)$ une suite et $r$ un réel,",
"Si $\\forall n\\in\\N$, $\\bm{u_{n+1}-u_n=r}$ alors $ (u_n)$ est suite arithmétique de raison $r$"
]
},
{
"id": "1s-c8.prop3",
"k": "prop",
"sec": "Sens de variation",
"q": "Propriété — Sens de variation",
"a": [
"Le sens de variation d'une suite arithmétique $(u_n)$ dépend de sa raison $r$:",
"• Si $r>0$ alors $(u_n)$ est **strictement croissante**.",
"• Si $r<0$ alors $(u_n)$ est **strictement décroissante**.",
"• Si $r=0$ alors $(u_n)$ est **constante**."
]
},
{
"id": "1s-c8.prop4",
"k": "prop",
"sec": "Représentation graphique",
"q": "Propriété — Représentation graphique",
"a": [
"La représentation graphique d'une suite arithmétique est un **nuage de points alignés**."
]
},
{
"id": "1s-c8.prop5",
"k": "prop",
"sec": "Somme de termes consécutifs",
"q": "Propriété : somme des $n$ premiers entiers naturels",
"a": [
"Pour tout entier $n$ non nul,",
"=\\bm{\\sum_{k=0}^nk~=~1+2+...+n~=~}\\dfrac{\\bm{n(n+1)}}{\\bm2}"
]
}
]
},
{
"id": "1s-c9",
"n": 9,
"num": "9",
"title": "Dérivation - Partie 4",
"cards": [
{
"id": "1s-c9.prop1",
"k": "prop",
"sec": "\\'Equation de la tangente",
"q": "Propriété — \\'Equation de la tangente",
"a": [
"Soit $f$ une fonction définie sur un intervalle $I$ et $a$ un réel appartenant à I tels que $f$ est dérivable en $a$.",
"La tangente à la courbe de $f$ au point d'abscisse $A$ d'abscisse $a$ a pour équation :",
"=\\bm{y=f'(a)(x-a)+f(a)}"
]
},
{
"id": "1s-c9.prop2",
"k": "prop",
"sec": "Produit",
"q": "Propriété : Dérivée d'un produit",
"a": [
"Soit $u$ et $v$ deux fonctions définie et dérivables sur un intervalle I.",
"=\\bm{(u  v)' = u'  v +  v' u }"
]
},
{
"id": "1s-c9.prop3",
"k": "prop",
"sec": "Inverse",
"q": "Propriété : Dérivée d'un inverse",
"a": [
"Soit $v$ une fonction définie et dérivable sur un intervalle I, lorsque $v(x)\\neq 0$.",
"=\\left(\\dfrac{1}{v}\\right)' = -\\dfrac{v'}{v^{2}}"
]
},
{
"id": "1s-c9.prop4",
"k": "prop",
"sec": "Quotient",
"q": "Propriété : Dérivée d'un quotient",
"a": [
"Soit $u$ et $v$ deux fonctions définies et dérivables sur un intervalle I, lorsque $v(x)\\neq 0$.",
"=\\left(\\dfrac{u}{v}\\right)' = \\dfrac{u'v - v'u}{v^{2}}"
]
},
{
"id": "1s-c9.def1",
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
"id": "1s-c9.prop5",
"k": "prop",
"sec": "Dérivée d'une composée de fonction",
"q": "Propriété : Dérivée d'une composée de fonction",
"a": [
"Soient $u$ une fonction définie et dérivable sur $I$ à valeurs dans $J$, et $v$ une fonction définie et dérivable sur $J$.",
"Alors la fonction $u \\circ v$ est dérivable sur $I$ et",
"=(u \\circ v)' = v' \\times (u' \\circ v)"
]
}
]
},
{
"id": "1s-c10",
"n": 10,
"num": "10",
"title": "Suites géométriques",
"cards": [
{
"id": "1s-c10.def1",
"k": "def",
"sec": "Définition d'une suite géométrique",
"q": "Définition : Suite géométrique définie par une relation de récurrence",
"a": [
"Une suite **géométrique** est une suite pour laquelle chaque terme (autre que le premier) est obtenu en multipliant le précédent par un réel $q$, appelé **raison**.",
"Soit $(u_n)$ une suite géométrique de premier terme $u_0\\in \\R$ et de raison $q\\in \\R$.",
"On peut la définir par : $\\begin{cases}\\bm{u_0\\in\\R}\\\\\\bm{u_{n+1}=u_n\\times q}\\text{ pour tout }n\\in\\N\\end{cases}$"
]
},
{
"id": "1s-c10.prop1",
"k": "prop",
"sec": "Définition d'une suite géométrique",
"q": "Propriété : Forme explicite",
"a": [
"Soit $(u_n)$ une suite géométrique de raison $q$ et de premier terme $u_0$.",
"Pour tous entiers naturels $n$ et $p$ :",
"$\\bullet$ $\\bm{u_n=u_0\\times q^n}$",
"$\\bullet$ $\\bm{u_n=u_p\\times q^{n-p}}$"
]
},
{
"id": "1s-c10.prop2",
"k": "prop",
"sec": "Sens de variation",
"q": "Propriété : Sens de variation",
"a": [
"Soit $(u_n)$ une suite géométrique de raison $q\\neq0$ et de premier terme $u_0\\neq0$.",
"=\\begin{array}{c|c|c}\\, & \\bm{u_0>0} & \\bm{u_0<0}\\\\ \\hline \\bm{q<0} & (u_n)\\text{ n'est pas monotone} & (u_n)\\text{ n'est pas monotone}\\\\ \\hline \\bm{0<q<1} & (u_n)\\text{ est strictement décroissante} & (u_n)\\text{ est strictement croissante}\\\\ \\hline \\bm{q=1} & (u_n)\\text{ est constante} & (u_n)\\text{ est constante}\\\\ \\hline \\bm{q>1} & (u_n)\\text{ est strictement croissante} & (u_n)\\text{ est strictement décroissante}\\end{array}"
]
},
{
"id": "1s-c10.prop3",
"k": "prop",
"sec": "Somme de termes d'une suite géométrique",
"q": "Propriété : Somme des $n+1$ premières puissances de $q$",
"a": [
"Soit $q\\in\\R$.",
"Si $q\\neq0$ et $q\\neq1$, alors $\\bm{ \\sum_{k=0}^{n}q^n= 1+q+q^2+...+q^n=}\\dfrac{\\bm{1-q^{n+1}}}{\\bm{1-q}}$"
]
}
]
},
{
"id": "1s-c11",
"n": 11,
"num": "11",
"title": "Fonction exponentielle",
"cards": [
{
"id": "1s-c11.prop1",
"k": "prop",
"sec": "Propriétés",
"q": "Propriété : relation fonctionnelle",
"a": [
"Pour tous nombres réels $x$ et $y$,",
"=\\bm{\\exp(x+y)=\\exp(x)\\times \\exp(y)}"
]
},
{
"id": "1s-c11.cor1",
"k": "cor",
"sec": "Propriétés",
"q": "Corollaire — Propriétés",
"a": [
"Pour tous nombres réels $x$ et $y$ et $n$ un entier relatif,",
"1. $\\exp(-x)=\\dfrac{1}{\\exp(x)}$",
"2. $\\exp(x-y)=\\dfrac{\\exp(x)}{\\exp(y)}$",
"3. $[\\exp(x)]^n=\\exp(nx)$"
]
},
{
"id": "1s-c11.prop2",
"k": "prop",
"sec": "Le nombre  $e$",
"q": "Propriété — Le nombre  $e$",
"a": [
"Pour tout nombre entier relatif $n$, $\\exp(n)=\\exp(n\\times 1)=[\\exp(1)]^n=e^n$.",
"Par extension, pour tout nombre réel $x$,",
"=\\bm{\\exp(x)=e^x}"
]
},
{
"id": "1s-c11.prop3.1",
"k": "prop",
"sec": "Le nombre  $e$",
"q": "Propriété — Le nombre  $e$",
"a": [
"Pour tous nombres réels $x$ et $y$ et $n$ un entier relatif,",
"1. $e^0=1$"
],
"qa": [
"Pour tous nombres réels $x$ et $y$ et $n$ un entier relatif,",
"1. $e^0=\\ ?$"
]
},
{
"id": "1s-c11.prop3.2",
"k": "prop",
"sec": "Le nombre  $e$",
"q": "Propriété — Le nombre  $e$",
"a": [
"Pour tous nombres réels $x$ et $y$ et $n$ un entier relatif,",
"2. $e^1=e$"
],
"qa": [
"Pour tous nombres réels $x$ et $y$ et $n$ un entier relatif,",
"2. $e^1=\\ ?$"
]
},
{
"id": "1s-c11.prop3.3",
"k": "prop",
"sec": "Le nombre  $e$",
"q": "Propriété — Le nombre  $e$",
"a": [
"Pour tous nombres réels $x$ et $y$ et $n$ un entier relatif,",
"3. $e^{x+y}=e^x\\times e^y$"
],
"qa": [
"Pour tous nombres réels $x$ et $y$ et $n$ un entier relatif,",
"3. $e^{x+y}=\\ ?$"
]
},
{
"id": "1s-c11.prop3.4",
"k": "prop",
"sec": "Le nombre  $e$",
"q": "Propriété — Le nombre  $e$",
"a": [
"Pour tous nombres réels $x$ et $y$ et $n$ un entier relatif,",
"4. $e^{-x}=\\dfrac{1}{e^x}$"
],
"qa": [
"Pour tous nombres réels $x$ et $y$ et $n$ un entier relatif,",
"4. $e^{-x}=\\ ?$"
]
},
{
"id": "1s-c11.prop3.5",
"k": "prop",
"sec": "Le nombre  $e$",
"q": "Propriété — Le nombre  $e$",
"a": [
"Pour tous nombres réels $x$ et $y$ et $n$ un entier relatif,",
"5. $e^{x-y}=\\dfrac{e^x}{e^y}$"
],
"qa": [
"Pour tous nombres réels $x$ et $y$ et $n$ un entier relatif,",
"5. $e^{x-y}=\\ ?$"
]
},
{
"id": "1s-c11.prop3.6",
"k": "prop",
"sec": "Le nombre  $e$",
"q": "Propriété — Le nombre  $e$",
"a": [
"Pour tous nombres réels $x$ et $y$ et $n$ un entier relatif,",
"6. $(e^x)^n=e^{nx}$"
],
"qa": [
"Pour tous nombres réels $x$ et $y$ et $n$ un entier relatif,",
"6. $(e^x)^n=\\ ?$"
]
},
{
"id": "1s-c11.prop4",
"k": "prop",
"sec": "Signe et variation de la fonction exponentielle",
"q": "Propriété : Dérivée de $x\\mapsto e^x$",
"a": [
"Soit $f$ définie sur $\\R$ par $f(x)=e^x$ alors $f$ est dérivable et $\\bm{f'(x)=e^x}$."
]
},
{
"id": "1s-c11.prop5",
"k": "prop",
"sec": "Signe et variation de la fonction exponentielle",
"q": "Propriété — Signe et variation de la fonction exponentielle",
"a": [
"Pour tout $x\\in\\R$,",
"=\\bm{e^x>0}",
"La fonction exponentielle est **strictement positive**."
]
},
{
"id": "1s-c11.prop6",
"k": "prop",
"sec": "Signe et variation de la fonction exponentielle",
"q": "Propriété — Signe et variation de la fonction exponentielle",
"a": [
"La fonction exponentielle est **strictement croissante** sur $\\R$."
]
},
{
"id": "1s-c11.prop7",
"k": "prop",
"sec": "\\'Equations et inéquations",
"q": "Propriété — \\'Equations et inéquations",
"a": [
"Pour tous réels $a$ et $b$, on a :",
"1. $\\bm{e^a = e^b \\iff a = b}$",
"2. $\\bm{e^a< e^b \\iff a < b}$"
]
},
{
"id": "1s-c11.prop8",
"k": "prop",
"sec": "Dérivation de  $x e^u(x)$",
"q": "Propriété — Dérivation de  $x e^u(x)$",
"a": [
"Soit $u$ une fonction définie et dérivable sur un intervalle $I$. On pose pour tout $x$ dans $I$, $\\bm{f(x)=e^{u(x)}}$.",
"Alors $f$ est définie et dérivable sur $I$ et on a,",
"=\\bm{f'(x)=u'(x)e^{u(x)}}"
]
},
{
"id": "1s-c11.prop9",
"k": "prop",
"sec": "Dérivation de  $x e^u(x)$",
"q": "Propriété : Cas particulier",
"a": [
"Pour tous réels $a$ et $b$ fixés, la fonction $f$ définie sur $\\mathbb{R}$ par $\\bm{f(x)=e^{ax+b}}$ est dérivable sur $\\R$ et, pour tout réel $x$,",
"=\\bm{f'(x)=a e^{ax+b}}."
]
},
{
"id": "1s-c11.prop10",
"k": "prop",
"sec": "$e^an$  et suite géométrique",
"q": "Propriété — $e^an$  et suite géométrique",
"a": [
"Pour tout réel $a$, on a : $e^{an} = (e^a)^n$.",
"La suite $(e^{an})$ est une suite géométrique de raison $\\bm{e^a}$."
]
}
]
},
{
"id": "1s-c12",
"n": 12,
"num": "12",
"title": "Produit scalaire",
"cards": [
{
"id": "1s-c12.def1.1",
"k": "def",
"sec": "Rappels sur les vecteurs",
"q": "Définition — Rappels sur les vecteurs",
"a": [
"Pour toute translation transformant $A$ en $B$, avec $B$ différent de $A$, on associe le vecteur $\\overrightarrow{AB}$.",
"Le vecteur $\\overrightarrow{AB}$ a trois caractéristiques :",
"• Une **direction** ( la droite $(AB)$ )"
],
"qa": [
"Pour toute translation transformant $A$ en $B$, avec $B$ différent de $A$, on associe le vecteur $\\overrightarrow{AB}$.",
"Le vecteur $\\overrightarrow{AB}$ a trois caractéristiques :",
"• Une …… ( la droite $(AB)$ )"
]
},
{
"id": "1s-c12.def1.2",
"k": "def",
"sec": "Rappels sur les vecteurs",
"q": "Définition — Rappels sur les vecteurs",
"a": [
"Pour toute translation transformant $A$ en $B$, avec $B$ différent de $A$, on associe le vecteur $\\overrightarrow{AB}$.",
"Le vecteur $\\overrightarrow{AB}$ a trois caractéristiques :",
"• Un **sens** ( de $A$ vers $B$ )"
],
"qa": [
"Pour toute translation transformant $A$ en $B$, avec $B$ différent de $A$, on associe le vecteur $\\overrightarrow{AB}$.",
"Le vecteur $\\overrightarrow{AB}$ a trois caractéristiques :",
"• Un …… ( de $A$ vers $B$ )"
]
},
{
"id": "1s-c12.def1.3",
"k": "def",
"sec": "Rappels sur les vecteurs",
"q": "Définition — Rappels sur les vecteurs",
"a": [
"Pour toute translation transformant $A$ en $B$, avec $B$ différent de $A$, on associe le vecteur $\\overrightarrow{AB}$.",
"Le vecteur $\\overrightarrow{AB}$ a trois caractéristiques :",
"• Une **norme** notée $\\left\\Vert\\overrightarrow{AB}\\right\\Vert$ ( la longueur $AB$ )",
"(Figure : voir le cours.)"
],
"qa": [
"Pour toute translation transformant $A$ en $B$, avec $B$ différent de $A$, on associe le vecteur $\\overrightarrow{AB}$.",
"Le vecteur $\\overrightarrow{AB}$ a trois caractéristiques :",
"• Une …… notée $\\left\\Vert\\overrightarrow{AB}\\right\\Vert$ ( la longueur $AB$ )"
]
},
{
"id": "1s-c12.prop1",
"k": "prop",
"sec": "Rappels sur les vecteurs",
"q": "Propriété : Relation de Chasles",
"a": [
"Pour tous point $A,B$ et $C$, on a : $\\overrightarrow{A\\mathbf{B}}+\\overrightarrow{\\mathbf{B}C}=\\overrightarrow{AC}$",
"(Figure : voir le cours.)"
]
},
{
"id": "1s-c12.def2",
"k": "def",
"sec": "Définitions",
"q": "Définition : Angle de vecteurs",
"a": [
"Soit $\\vect{u}$ et $\\vect{v}$ deux vecteurs du plan. L'angle formé par deux représentants de même origine de $\\vect{u}$ et $\\vect{v}$ est noté $\\left(\\vect{u},\\vect{v}\\right)$",
"(Figure : voir le cours.)"
]
},
{
"id": "1s-c12.def3",
"k": "def",
"sec": "Définitions",
"q": "Définition : Produit scalaire",
"a": [
"Soient deux vecteurs $\\vect{u}$ et $\\vect{v}$.",
"Le produit scalaire des vecteurs $\\vect{u}$ et $\\vect{v}$, noté $\\vect{u}\\cdot\\vect{v}$, est le nombre réel défini par :",
"• $\\bm{\\vect{u}\\cdot\\vect{v}=0}$, si $\\vect{u}$ ou $\\vect{v}$ est nul",
"• $\\bm{\\vect{u}\\cdot\\vect{v}=\\norme{\\vect{u}}\\times\\norme{\\vect{v}}\\times\\cos\\left(\\vect{u},\\vect{v}\\right)}$, sinon"
]
},
{
"id": "1s-c12.prop2",
"k": "prop",
"sec": "Propriété du produit scalaire",
"q": "Propriété : Bilinéarité et symétrie",
"a": [
"Pour tout vecteurs $\\vect{u}$, $\\vect{v}$ et $\\vect{w}$ et pour tout réel $k$,",
"• $\\vect{u}\\cdot\\left(\\vect{v}+\\vect{w}\\right)=\\vect{u}\\cdot\\vect{v}+\\vect{u}\\cdot\\vect{w}$",
"• $\\vect{u}\\cdot\\left(k\\vect{v}\\right)=k\\left(\\vect{u}\\cdot\\vect{v}\\right)$",
"• $\\vect{u}\\cdot\\vect{v}=\\vect{v}\\cdot\\vect{u}$"
]
},
{
"id": "1s-c12.def4",
"k": "def",
"sec": "Projeté orthogonal",
"q": "Définition — Projeté orthogonal",
"a": [
"Soit $d$ une droite du plan et M un point n'appartenant pas à $d$.",
"Le projeté orthogonal de M sur $d$ est le point d'intersection H de $d$ avec la droite perpendiculaire à $d$ passant par M.",
"(Figure : voir le cours.)"
]
},
{
"id": "1s-c12.prop3",
"k": "prop",
"sec": "Projeté orthogonal",
"q": "Propriété — Projeté orthogonal",
"a": [
"Soient A, B et C trois points distincts non alignés et H le projeté orthogonal du point C sur la droit (AB). Alors,",
"$\\bm{\\vect{AB}\\cdot\\vect{AC}=\\vect{AB}\\cdot\\vect{AH}}$",
"(Figure : voir le cours.)",
"Si $H\\in [AB)$, alors $\\vect{AB}\\cdot\\vect{AC}=AB\\times AH$",
"(Figure : voir le cours.)",
"Si $H\\notin [AB)$, alors $\\vect{AB}\\cdot\\vect{AC}=-AB\\times AH$"
]
},
{
"id": "1s-c12.def5",
"k": "def",
"sec": "Critère d'orthogonalité",
"q": "Définition : Orthogonalité",
"a": [
"Deux vecteurs $\\vect{u}$ et $\\vect{v}$ sont dit **orthogonaux** lorsque $\\bm{\\vect{u}\\cdot\\vect{v}=0}$"
]
},
{
"id": "1s-c12.prop4",
"k": "prop",
"sec": "Critère d'orthogonalité",
"q": "Propriété — Critère d'orthogonalité",
"a": [
"Soient A, B et C trois points distincts.",
"$\\vect{AB}$ et $\\vect{AC}$ sont orthogonaux $\\Leftrightarrow$ (AB) et (AC) sont perpendiculaires"
]
},
{
"id": "1s-c12.prop5",
"k": "prop",
"sec": "Propriétés du produit scalaire",
"q": "Propriété — Propriétés du produit scalaire",
"a": [
"Soit $\\vect{u}$ et $\\vect{v}$ deux vecteurs.",
"• $\\left(\\vect{u}+\\vect{v}\\right)^2=\\norme{\\vect{u}+\\vect{v}}^2=\\norme{\\vect{u}}^2+2\\vect{u}\\cdot\\vect{v}+\\norme{\\vect{v}}^2$",
"• $\\left(\\vect{u}-\\vect{v}\\right)^2=\\norme{\\vect{u}-\\vect{v}}^2=\\norme{\\vect{u}}^2-2\\vect{u}\\cdot\\vect{v}+\\norme{\\vect{v}}^2$"
]
},
{
"id": "1s-c12.def6",
"k": "def",
"sec": "Rappels",
"q": "Définition : Repère orthonormé",
"a": [
"Soit $\\Oij$ un repère du plan,",
"il est dit orthonormé si $\\norme{\\vect{\\imath}}=\\norme{\\vect{\\jmath}}=1$ et $\\vect{\\imath}$ est orthogonal à $\\vect{\\jmath}$."
]
},
{
"id": "1s-c12.def7",
"k": "def",
"sec": "Rappels",
"q": "Définition : Coordonnées d'un vecteur",
"a": [
"Soit $\\Oij$ un repère du plan,",
"Pour tout vecteur $\\vect{u}$, il existe un unique couple $(x; y)$ tel que :",
"=\\vect{u}=x\\times\\vect{\\imath} + y\\times \\vect{\\jmath}",
"On dit que le vecteur $\\vect{u}$ a pour coordonnées $\\Coord{x}{y}$ dans la base $(\\vect{\\imath},\\vect{\\jmath})$."
]
},
{
"id": "1s-c12.def8",
"k": "def",
"sec": "Rappels",
"q": "Définition : Calcul de coordonnées d'un vecteur",
"a": [
"Soit $\\Oij$ un repère du plan, $A(x_A;y_A)$ et $B(x_B;y_B)$;     $\\vect{AB}\\left(\\begin{array}{l} x_B-x_A\\\\ y_B-y_A \\end{array}\\right)$."
]
},
{
"id": "1s-c12.def9",
"k": "def",
"sec": "Rappels",
"q": "Définition : norme d'un vecteur",
"a": [
"Soit $\\Oij$ un repère du plan et $\\vect{u}\\Coord{x}{y}$ un vecteur;     $\\norme{\\vect{u}}=\\sqrt{x^2+y^2}$."
]
},
{
"id": "1s-c12.def10",
"k": "def",
"sec": "Rappels",
"q": "Définition : Coordonnées de la somme et du produit par un scalaire",
"a": [
"Soit $\\Oij$ un repère du plan, $\\vect{u}\\Coord{x}{y}$, $\\vect{v}\\Coord{x'}{y'}$ et $k\\in\\R$.",
"• $\\vect{u}+\\vect{v}$ a pour coordonnées $\\Coord{x+x'}{y+y'}$",
"• $k\\times\\vect{u}$ a pour coordonnées $\\Coord{k\\times x}{k\\times y}$"
]
},
{
"id": "1s-c12.prop6",
"k": "prop",
"sec": "Produit scalaire dans un repère orthonormé",
"q": "Propriété — Produit scalaire dans un repère orthonormé",
"a": [
"Soit $\\Oij$ un repère orthonormé du plan, $\\vect{u}\\Coord{x}{y}$ et $\\vect{v}\\Coord{x'}{y'}$ deux vecteurs.",
"=\\bm{\\vect{u}\\cdot\\vect{v}=xx'+yy'}"
]
}
]
},
{
"id": "1s-c13",
"n": 13,
"num": "13",
"title": "Variable aléatoire sur un ensemble fini",
"cards": [
{
"id": "1s-c13.def1",
"k": "def",
"sec": "Variable aléatoire",
"q": "Définition — Variable aléatoire",
"a": [
"On considère une expérience aléatoire dont l'univers est un ensemble fini noté $\\Omega$. Une **variable aléatoire** $X$ est une fonction définie sur $\\Omega$ et à valeurs dans $\\mathbb{R}$."
]
},
{
"id": "1s-c13.def2",
"k": "def",
"sec": "Loi de probabilité d'une variable aléatoire",
"q": "Définition — Loi de probabilité d'une variable aléatoire",
"a": [
"Soit $X$ une variable aléatoire définie sur $\\Omega$. Définir la **loi de probabilité** de la variable aléatoire $X$, c'est associer à chaque valeur $x_i$ prise par $X$ la probabilité de l'évènement $\\{X = x_i\\}$.",
"On présente souvent la loi de probabilité de $X$ sous la forme d'un tableau.",
"=\\begin{array}{c|c|c|c|c}\\bm{x_i} & x_1 & x_2 & \\ldots & x_n\\\\ \\hline \\bm{P(X = x_i)} & p_1 & p_2 & \\ldots & p_n\\end{array}",
"Les probabilités obtenues sont telles que : $p_1 + p_2 + \\ldots + p_n = 1$."
]
},
{
"id": "1s-c13.def3",
"k": "def",
"sec": "Espérance, variance et écart-type",
"q": "Définition : Espérance",
"a": [
"L'**espérance** de la variable aléatoire $X$ est le réel noté $E(X)$ défini par :",
"=E(X) = p_1 \\times x_1 + p_2 \\times x_2 + \\ldots + p_n \\times x_n.",
"Ce que l'on peut noter :",
"=E(X) = \\sum_{i=1}^{n} p_i \\times x_i."
]
},
{
"id": "1s-c13.prop1",
"k": "prop",
"sec": "Espérance, variance et écart-type",
"q": "Propriété : Linéarité de l'espérance",
"a": [
"Soit $X$ une variable aléatoire et soient $a$ et $b$ des réels. Alors :",
"=E(aX + b) = a \\times E(X) + b."
]
},
{
"id": "1s-c13.def4",
"k": "def",
"sec": "Espérance, variance et écart-type",
"q": "Définition : Variance et écart-type",
"a": [
"La **variance** de la variable aléatoire $X$ est le réel **positif** noté $V(X)$ défini par :",
"=V(X) = p_1 \\times (x_1 - E(X))^2 + \\ldots + p_n \\times (x_n - E(X))^2",
"Ce que l'on peut noter :",
"=V(X) = \\sum_{i=1}^{n} p_i \\times (x_i - E(X))^2.",
"**L'écart type**, noté $\\sigma(X)$, est égal à la racine carrée de la variance :",
"=\\sigma(X) = \\sqrt{V(X)}"
]
}
]
},
{
"id": "1s-c14",
"n": 14,
"num": "14",
"title": "Géométrie repérée",
"cards": [
{
"id": "1s-c14.def1",
"k": "def",
"sec": "Vecteur directeur d'une droite (Rappels)",
"q": "Définition — Vecteur directeur d'une droite (Rappels)",
"a": [
"On considère une droite $d$ et deux points distincts $A$ et $B$ de la droite. On appelle vecteur directeur de $d$ tout vecteur $\\overrightarrow{u}$ colinéaire au vecteur $\\overrightarrow{AB}$.",
"$\\overrightarrow{AB}$ et $\\overrightarrow{u}$ ont la même direction."
]
},
{
"id": "1s-c14.prop1",
"k": "prop",
"sec": "\\'Equation cartésienne de droite (Rappels)",
"q": "Propriété — \\'Equation cartésienne de droite (Rappels)",
"a": [
"Toute droite du plan admet une équation cartésienne de la forme $ax + by + c = 0$ où l’un au moins des nombres réels $a$ ou $b$ n’est pas nul."
]
},
{
"id": "1s-c14.prop2",
"k": "prop",
"sec": "\\'Equation cartésienne de droite (Rappels)",
"q": "Propriété — \\'Equation cartésienne de droite (Rappels)",
"a": [
"Soit $d : ax+by+c=0$ avec $a,b$ et $c$ des réels avec $(a;b)\\neq(0;0)$, un vecteur directeur de $d$ est : $\\overrightarrow{u}\\begin{pmatrix} -b \\\\ a \\end{pmatrix}$"
]
},
{
"id": "1s-c14.def2",
"k": "def",
"sec": "Vecteur normal à une droite",
"q": "Définition — Vecteur normal à une droite",
"a": [
"Soit $d$ une droite et $\\vect{u}$ est un vecteur directeur de $d$.",
"On appelle **vecteur normal** à la droite $d$ tout vecteur $\\vect{n}$ non nul, orthogonal à $\\vect{u}$."
]
},
{
"id": "1s-c14.prop3",
"k": "prop",
"sec": "Vecteur normal à une droite",
"q": "Propriété — Vecteur normal à une droite",
"a": [
"Soient $a$, $b$ et $c$ trois réels tels que $a$ et $b$ ne sont pas nuls simultanément et $d$ une droite.",
"$d$ a pour équation cartésienne $ax + by + c = 0$ si et seulement si $\\vect{n}\\begin{pmatrix} a \\\\ b \\end{pmatrix}$ est un vecteur normal à $d$."
]
},
{
"id": "1s-c14.prop4",
"k": "prop",
"sec": "Vecteur normal à une droite",
"q": "Propriété — Vecteur normal à une droite",
"a": [
"$A$ est un point n'appartenant pas à la droite $(d)$.",
"Si $H$ est le **projeté orthogonal de** $A$ sur $(d)$, alors le vecteur $\\overrightarrow{AH}$ est **normal** à la droite $(d)$."
]
},
{
"id": "1s-c14.prop5",
"k": "prop",
"sec": "Équation cartésienne d’un cercle",
"q": "Propriété — Équation cartésienne d’un cercle",
"a": [
"Soit $A(a\\,;\\,b)$ un point et $r$ un nombre réel strictement positif.",
"Une **équation du cercle** $\\mathcal{C}$ de centre $A$ et de rayon $r$ est :",
"=(x-a)^2 + (y-b)^2 = r^2"
]
},
{
"id": "1s-c14.prop6",
"k": "prop",
"sec": "Équation cartésienne d’un cercle",
"q": "Propriété — Équation cartésienne d’un cercle",
"a": [
"$A$ et $B$ étant deux points du plan, le cercle de diamètre $[AB]$ est l'ensemble des points $M$ tels que :",
"=\\overrightarrow{MA} \\cdot \\overrightarrow{MB} = 0"
]
}
]
}
]
};
