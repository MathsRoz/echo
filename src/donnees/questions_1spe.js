/* Allure — questions de révision, Première spécialité.
   Une carte = une vraie question et une réponse courte, tirées du cours.
   k = type (def, prop, thm, meth, form), q = la question, a = la réponse (une ligne qui commence par "=" est un calcul centré).
   Style : pas de deux-points dans les cartes, on utilise des mots ou une virgule.
   Les chapitres listés ici remplacent les cartes générées automatiquement. */
export default {

'1s-c1': [
  { k: "def", q: "Sous quelle forme s’écrit une fonction polynôme du second degré\u00a0?", a: ["=f(x)=ax^2+bx+c\\quad\\text{avec }a\\neq0"] },
  { k: "def", q: "Qu’appelle-t-on équation du second degré à une inconnue\u00a0?", a: ["Une équation qui peut s’écrire $ax^2+bx+c=0$ avec $a\\neq0$."] },
  { k: "form", q: "Quelle est la formule du discriminant de $ax^2+bx+c$\u00a0?", a: ["=\\Delta=b^2-4ac"] },
  { k: "form", q: "Quelle est la forme canonique de $ax^2+bx+c$\u00a0?", a: ["=f(x)=a(x-\\alpha)^2+\\beta","avec $\\alpha=\\dfrac{-b}{2a}$ et $\\beta=\\dfrac{-\\Delta}{4a}$."] },
  { k: "prop", q: "Comment calculer $\\beta$ plus rapidement que $\\dfrac{-\\Delta}{4a}$\u00a0?", a: ["$\\beta=f(\\alpha)$, il suffit de calculer l’image de $\\alpha$."] },
  { k: "prop", q: "Comment s’appelle la courbe d’une fonction polynôme du second degré\u00a0?", a: ["Une **parabole**, de sommet $S(\\alpha\\,;\\beta)$."] },
  { k: "prop", q: "Comment est orientée la parabole selon le signe de $a$\u00a0?", a: ["Vers le haut si $a>0$, vers le bas si $a<0$."] },
  { k: "form", q: "Quelles sont les coordonnées du sommet de la parabole d’équation $y=ax^2+bx+c$\u00a0?", a: ["$S(\\alpha\\,;\\beta)$ avec $\\alpha=\\dfrac{-b}{2a}$ et $\\beta=f(\\alpha)$."] },
  { k: "thm", q: "Combien de solutions a l’équation $ax^2+bx+c=0$ quand $\\Delta<0$\u00a0?", a: ["Aucune solution réelle."] },
  { k: "thm", q: "Quelle est la solution de $ax^2+bx+c=0$ quand $\\Delta=0$\u00a0?", a: ["Une unique solution,","=r_0=\\dfrac{-b}{2a}"] },
  { k: "thm", q: "Quelles sont les solutions de $ax^2+bx+c=0$ quand $\\Delta>0$\u00a0?", a: ["Deux solutions,","=r_1=\\dfrac{-b-\\sqrt{\\Delta}}{2a}\\qquad r_2=\\dfrac{-b+\\sqrt{\\Delta}}{2a}"] },
  { k: "def", q: "Comment appelle-t-on les solutions de l’équation $ax^2+bx+c=0$\u00a0?", a: ["Les **racines** du trinôme $ax^2+bx+c$."] },
  { k: "meth", q: "Quel est le signe de $ax^2+bx+c$ quand il a deux racines $r_1<r_2$\u00a0?", a: ["Du signe de $a$ à l’extérieur des racines, du signe de $-a$ entre les racines."] },
  { k: "meth", q: "Quel est le signe de $ax^2+bx+c$ quand $\\Delta<0$\u00a0?", a: ["Toujours du signe de $a$."] },
  { k: "meth", q: "Quel est le signe de $ax^2+bx+c$ quand $\\Delta=0$\u00a0?", a: ["Du signe de $a$, et il s’annule en $r_0=\\dfrac{-b}{2a}$."] },
  { k: "prop", q: "Peut-on factoriser $ax^2+bx+c$ quand $\\Delta<0$\u00a0?", a: ["Non, il n’a pas de racine donc il n’est pas factorisable."] },
  { k: "prop", q: "Quelle est la forme factorisée de $ax^2+bx+c$ quand $\\Delta>0$\u00a0?", a: ["=f(x)=a(x-r_1)(x-r_2)"] },
  { k: "prop", q: "Quelle est la forme factorisée de $ax^2+bx+c$ quand $\\Delta=0$\u00a0?", a: ["=f(x)=a(x-r_0)^2"] },
  { k: "prop", q: "Que valent la somme et le produit des racines $r_1$ et $r_2$ de $ax^2+bx+c$\u00a0?", a: ["=r_1+r_2=\\dfrac{-b}{a}\\qquad r_1r_2=\\dfrac{c}{a}"] },
  { k: "meth", q: "Si $r_1$ est une racine évidente de $ax^2+bx+c$, comment trouver l’autre racine $r_2$\u00a0?", a: ["Avec le produit des racines, $r_1r_2=\\dfrac{c}{a}$ (ou avec la somme $r_1+r_2=\\dfrac{-b}{a}$)."] },
  { k: "meth", q: "Comment résoudre une inéquation du type $ax^2+bx+c\\geqslant0$\u00a0?", a: ["On cherche les racines, on factorise $a(x-r_1)(x-r_2)$, puis on étudie le signe dans un tableau de signes."] }
],

'1s-c2': [
  { k: "form", q: "Quelle est la formule du taux de variation de $f$ entre $a$ et $b$\u00a0?", a: ["=\\tau(a;b)=\\dfrac{f(b)-f(a)}{b-a}"] },
  { k: "prop", q: "Que représente graphiquement le taux de variation de $f$ entre $a$ et $b$\u00a0?", a: ["Le coefficient directeur de la **sécante** passant par $M(a\\,;f(a))$ et $P(b\\,;f(b))$."] },
  { k: "def", q: "Qu’est-ce que le nombre dérivé de $f$ en $a$\u00a0?", a: ["La limite du taux de variation entre $a$ et $a+h$ quand $h$ tend vers 0. On le note $f'(a)$.","=f'(a)=\\lim_{h\\to0}\\dfrac{f(a+h)-f(a)}{h}"] },
  { k: "def", q: "Qu’est-ce que la tangente à la courbe $\\mathcal{C}$ au point $A$\u00a0?", a: ["La droite passant par $A$, position limite des sécantes à $\\mathcal{C}$ passant par $A$."] },
  { k: "def", q: "Que dit-on de $f$ si le nombre dérivé $f'(a)$ n’existe pas\u00a0?", a: ["Que $f$ n’est pas dérivable en $a$."] },
  { k: "prop", q: "Que représente graphiquement le nombre dérivé $f'(a)$\u00a0?", a: ["Le **coefficient directeur** de la tangente à la courbe au point d’abscisse $a$."] },
  { k: "prop", q: "Comment interpréter le taux de variation et le nombre dérivé en contexte\u00a0?", a: ["Le taux de variation est une évolution **moyenne**, le nombre dérivé une évolution **instantanée** (par exemple une vitesse instantanée)."] },
  { k: "form", q: "Quelle est l’équation de la tangente à la courbe de $f$ au point d’abscisse $a$\u00a0?", a: ["=y=f'(a)(x-a)+f(a)"] },
  { k: "def", q: "Quand dit-on que $f$ est dérivable sur un intervalle $I$\u00a0?", a: ["Lorsque $f$ admet un nombre dérivé en tout réel $x$ de $I$."] },
  { k: "def", q: "Qu’appelle-t-on fonction dérivée de $f$ sur $I$\u00a0?", a: ["La fonction $f'$ qui à tout $x$ de $I$ associe le nombre dérivé $f'(x)$."] },
  { k: "form", q: "Quelle est la dérivée de $f(x)=k$ (constante)\u00a0?", a: ["=f'(x)=0"] },
  { k: "form", q: "Quelle est la dérivée de $f(x)=mx+p$\u00a0?", a: ["=f'(x)=m"] },
  { k: "form", q: "Quelle est la dérivée de $f(x)=x^2$\u00a0?", a: ["=f'(x)=2x"] },
  { k: "form", q: "Quelle est la dérivée de $f(x)=x^n$\u00a0?", a: ["=f'(x)=nx^{n-1}"] },
  { k: "form", q: "Quelle est la dérivée de $f(x)=\\dfrac1x$, et sur quel ensemble\u00a0?", a: ["=f'(x)=-\\dfrac{1}{x^2}","sur $\\R^*$."] },
  { k: "form", q: "Quelle est la dérivée de $f(x)=\\dfrac1{x^n}$\u00a0?", a: ["=f'(x)=-\\dfrac{n}{x^{n+1}}"] },
  { k: "form", q: "Quelle est la dérivée de $f(x)=\\sqrt{x}$, et sur quel ensemble est-elle dérivable\u00a0?", a: ["=f'(x)=\\dfrac{1}{2\\sqrt{x}}","dérivable sur $\\left]0\\,;+\\infty\\right[$ (définie sur $\\left[0\\,;+\\infty\\right[$)."] },
  { k: "form", q: "Quelle est la dérivée de $u+v$\u00a0?", a: ["=(u+v)'=u'+v'"] },
  { k: "form", q: "Quelle est la dérivée de $ku$ ($k$ réel)\u00a0?", a: ["=(ku)'=k\\times u'"] },
  { k: "form", q: "Quelle est la dérivée de $u-v$\u00a0?", a: ["=(u-v)'=u'-v'"] }
],

'1s-c3': [
  { k: "def", q: "Qu’est-ce qu’une suite numérique\u00a0?", a: ["Une fonction de $\\N$ dans $\\R$. L’image de $n$ se note $u_n$, c’est le terme de rang $n$."] },
  { k: "def", q: "Quel est le plus souvent le premier terme d’une suite\u00a0?", a: ["$u_0$, mais une suite peut commencer à un autre rang."] },
  { k: "def", q: "Comment note-t-on le terme qui précède $u_n$ et celui qui le suit\u00a0?", a: ["$u_{n-1}$ est le terme précédent, $u_{n+1}$ le terme suivant."] },
  { k: "def", q: "Que signifie « $(u_n)$ est définie par une formule explicite »\u00a0?", a: ["Il existe une fonction $f$ telle que $u_n=f(n)$ pour tout entier naturel $n$."] },
  { k: "prop", q: "Avec une formule explicite $u_n=f(n)$, comment calcule-t-on n’importe quel terme\u00a0?", a: ["On calcule directement l’image de $n$ par $f$."] },
  { k: "def", q: "Que faut-il donner pour définir une suite par récurrence\u00a0?", a: ["Son (ou ses) **premier(s) terme(s)** et une **relation** qui donne chaque terme à partir du (des) précédent(s)."] },
  { k: "prop", q: "Avec une relation de récurrence seule, que faut-il pour calculer $u_{10}$\u00a0?", a: ["Calculer tous les termes précédents, de $u_0$ à $u_9$."] },
  { k: "def", q: "Comment représente-t-on graphiquement une suite $(u_n)$\u00a0?", a: ["Par le nuage des points de coordonnées $(n\\,;u_n)$."] },
  { k: "meth", q: "Pour représenter $u_{n+1}=f(u_n)$, quelles deux courbes trace-t-on\u00a0?", a: ["La courbe de $f$ et la droite d’équation $y=x$, qui sert à reporter les termes sur l’axe des abscisses."] },
  { k: "def", q: "Quand une suite $(u_n)$ est-elle croissante\u00a0?", a: ["Quand $u_{n+1}\\geqslant u_n$ pour tout entier naturel $n$."] },
  { k: "def", q: "Quand une suite $(u_n)$ est-elle décroissante\u00a0?", a: ["Quand $u_{n+1}\\leqslant u_n$ pour tout entier naturel $n$."] },
  { k: "def", q: "Quand une suite $(u_n)$ est-elle constante\u00a0?", a: ["Quand $u_{n+1}=u_n$ pour tout entier naturel $n$."] },
  { k: "meth", q: "Quelle méthode pour étudier le sens de variation d’une suite $(u_n)$\u00a0?", a: ["Étudier le signe de $u_{n+1}-u_n$. Si la différence est positive, la suite est croissante. Si elle est négative, la suite est décroissante."] }
],

'1s-c4': [
  { k: "def", q: "Qu’est-ce qu’une expérience aléatoire\u00a0?", a: ["Une expérience dont on connaît tous les résultats possibles sans savoir à l’avance celui qu’on obtiendra."] },
  { k: "def", q: "Qu’est-ce qu’une issue\u00a0?", a: ["Un résultat possible d’une expérience aléatoire."] },
  { k: "def", q: "Qu’appelle-t-on l’univers $\\Omega$ d’une expérience aléatoire\u00a0?", a: ["L’ensemble de toutes les issues (résultats possibles)."] },
  { k: "def", q: "Qu’est-ce qu’un événement\u00a0?", a: ["Une partie de l’univers $\\Omega$."] },
  { k: "def", q: "Comment appelle-t-on les événements $\\varnothing$ et $\\Omega$\u00a0?", a: ["$\\varnothing$ est l’événement **impossible**, $\\Omega$ l’événement **certain**."] },
  { k: "def", q: "Qu’est-ce qu’un événement élémentaire\u00a0?", a: ["Un événement composé d’une seule issue."] },
  { k: "def", q: "Qu’est-ce que le cardinal d’un ensemble fini $E$\u00a0?", a: ["Son nombre d’éléments, noté $\\text{Card}(E)$. On pose $\\text{Card}(\\varnothing)=0$."] },
  { k: "def", q: "Que désigne l’événement $A\\cap B$\u00a0?", a: ["Les issues qui sont à la fois dans $A$ **et** dans $B$."] },
  { k: "def", q: "Que désigne l’événement $A\\cup B$\u00a0?", a: ["Les issues qui sont dans $A$ **ou** dans $B$ (ou dans les deux)."] },
  { k: "def", q: "Quand deux événements $A$ et $B$ sont-ils incompatibles (disjoints)\u00a0?", a: ["Quand $A\\cap B=\\varnothing$, c’est-à-dire quand ils ne peuvent pas se réaliser en même temps."] },
  { k: "def", q: "Qu’est-ce que l’événement contraire $\\overline{A}$\u00a0?", a: ["L’événement formé de toutes les issues qui ne sont pas dans $A$."] },
  { k: "prop", q: "Que valent $P(\\Omega)$ et $P(\\varnothing)$\u00a0?", a: ["$P(\\Omega)=1$ et $P(\\varnothing)=0$."] },
  { k: "prop", q: "Comment calcule-t-on $P(A)$ à partir des issues de $A$\u00a0?", a: ["C’est la **somme** des probabilités des événements élémentaires contenus dans $A$."] },
  { k: "prop", q: "Si $A$ est contenu dans $B$, que peut-on dire de $P(A)$ et $P(B)$\u00a0?", a: ["$P(A)\\leqslant P(B)$."] },
  { k: "form", q: "Que vaut $P(A)+P(\\overline{A})$\u00a0?", a: ["=P(A)+P(\\overline{A})=1"] },
  { k: "form", q: "Quelle relation lie $P(A\\cup B)$, $P(A\\cap B)$, $P(A)$ et $P(B)$\u00a0?", a: ["=P(A\\cup B)=P(A)+P(B)-P(A\\cap B)"] },
  { k: "def", q: "En situation d’équiprobabilité avec $n$ issues, quelle est la probabilité de chaque issue\u00a0?", a: ["$\\dfrac1n$."] },
  { k: "def", q: "Quelles expressions signalent une situation d’équiprobabilité\u00a0?", a: ["« Dé équilibré », « pièce équilibrée », « indiscernables au toucher »…"] },
  { k: "form", q: "En situation d’équiprobabilité, comment calcule-t-on $P(A)$\u00a0?", a: ["=P(A)=\\dfrac{\\text{nombre d’issues de }A}{\\text{nombre d’issues de }\\Omega}"] },
  { k: "form", q: "Quelle est la formule de la probabilité de $A$ sachant $B$\u00a0?", a: ["=P_B(A)=\\dfrac{P(A\\cap B)}{P(B)}"] },
  { k: "form", q: "Comment calcule-t-on $P(A\\cap B)$ avec une probabilité conditionnelle\u00a0?", a: ["=P(A\\cap B)=P(A)\\times P_A(B)"] },
  { k: "prop", q: "Dans un arbre pondéré, que vaut la somme des probabilités des branches issues d’un même nœud\u00a0?", a: ["1."] },
  { k: "def", q: "Dans un arbre pondéré, qu’est-ce qu’un chemin\u00a0?", a: ["Une succession de branches du nœud initial jusqu’à une extrémité de l’arbre."] },
  { k: "def", q: "Dans un arbre pondéré, à quel événement correspond l’extrémité d’un chemin\u00a0?", a: ["À l’**intersection** de tous les événements du chemin (événement bilan)."] },
  { k: "prop", q: "Dans un arbre pondéré, comment obtient-on la probabilité d’un chemin\u00a0?", a: ["On **multiplie** les probabilités inscrites sur les branches du chemin."] },
  { k: "prop", q: "Dans un arbre pondéré, que représentent les nombres sur les branches de la 2ème étape\u00a0?", a: ["Des **probabilités conditionnelles**."] },
  { k: "def", q: "Quand les événements $A_1,\\dots,A_n$ forment-ils une partition de $\\Omega$\u00a0?", a: ["Ils sont de probabilités non nulles, incompatibles deux à deux, et leur réunion est $\\Omega$."] },
  { k: "prop", q: "Pour tout événement $A$, que forment $A$ et $\\overline{A}$\u00a0?", a: ["Une partition de l’univers $\\Omega$."] },
  { k: "form", q: "Quelle est la formule des probabilités totales pour une partition $A_1,\\dots,A_n$\u00a0?", a: ["=P(B)=P(A_1)P_{A_1}(B)+\\dots+P(A_n)P_{A_n}(B)"] },
  { k: "form", q: "Quelle est la formule des probabilités totales avec $A$ et $\\overline{A}$\u00a0?", a: ["=P(B)=P(A)\\times P_A(B)+P(\\overline{A})\\times P_{\\overline{A}}(B)"] },
  { k: "def", q: "Quand deux événements $A$ et $B$ sont-ils indépendants\u00a0?", a: ["=P(A\\cap B)=P(A)\\times P(B)"] },
  { k: "prop", q: "Avec une probabilité conditionnelle, comment reconnaître que $A$ et $B$ sont indépendants\u00a0?", a: ["=P_A(B)=P(B)\\quad(\\text{avec }P(A)\\neq0)"] },
  { k: "prop", q: "Si $A$ et $B$ sont indépendants, que peut-on dire de $\\overline{A}$ et $B$\u00a0?", a: ["Ils sont aussi indépendants (de même pour $A$ et $\\overline{B}$, et pour $\\overline{A}$ et $\\overline{B}$)."] }
],

'1s-c5': [
  { k: "prop", q: "Quel lien entre le signe de $f'$ et le sens de variation de $f$\u00a0?", a: ["$f$ est croissante sur $I$ si et seulement si $f'\\geqslant0$ sur $I$.","$f$ est décroissante sur $I$ si et seulement si $f'\\leqslant0$ sur $I$."] },
  { k: "def", q: "Quand dit-on que $M$ est le maximum de $f$ sur $I$\u00a0?", a: ["Quand il existe $a\\in I$ tel que $f(a)=M$ et $f(x)\\leqslant M$ pour tout $x\\in I$."] },
  { k: "def", q: "Qu’est-ce qu’un extremum de $f$\u00a0?", a: ["Un maximum ou un minimum de $f$."] },
  { k: "prop", q: "Si $f$ admet un extremum local en $a$ (intérieur à $I$), que vaut $f'(a)$\u00a0?", a: ["$f'(a)=0$."] },
  { k: "prop", q: "À quelle condition $f$ admet-elle un extremum local en $a$\u00a0?", a: ["Si $f'$ **s’annule en $a$ en changeant de signe**."] },
  { k: "meth", q: "Quelles sont les trois étapes pour étudier les variations de $f$\u00a0?", a: ["1. Calculer $f'(x)$.","2. Étudier le signe de $f'(x)$.","3. En déduire le tableau de variations de $f$."] },
  { k: "prop", q: "À quelle condition sur $f'$ la fonction $f$ est-elle constante sur $I$\u00a0?", a: ["$f'(x)=0$ pour tout $x\\in I$."] },
  { k: "def", q: "Quand dit-on que $m$ est le minimum de $f$ sur $I$\u00a0?", a: ["Quand il existe $a\\in I$ tel que $f(a)=m$ et $f(x)\\geqslant m$ pour tout $x\\in I$."] },
  { k: "def", q: "Qu’est-ce qu’un extremum local\u00a0?", a: ["Un extremum de $f$ sur un intervalle ouvert $J$ contenu dans $I$."] }
],

'1s-c6': [
  { k: "def", q: "Qu’est-ce que le cercle trigonométrique\u00a0?", a: ["Le cercle de centre O et de rayon 1, orienté dans le sens inverse des aiguilles d’une montre (sens direct)."] },
  { k: "def", q: "Quel est le sens trigonométrique (sens direct)\u00a0?", a: ["Le sens contraire des aiguilles d’une montre."] },
  { k: "def", q: "Qu’est-ce qu’une mesure en radian de l’angle $\\left(\\vec{\\imath}\\,;\\vect{OM}\\right)$\u00a0?", a: ["Le réel $x$ associé au point $M$ quand on enroule la droite des réels sur le cercle trigonométrique."] },
  { k: "form", q: "À combien de radians correspond un tour complet (360°)\u00a0?", a: ["$2\\pi$ radians."] },
  { k: "form", q: "Combien valent 180° et 90° en radians\u00a0?", a: ["$180°=\\pi$ et $90°=\\dfrac{\\pi}{2}$."] },
  { k: "form", q: "Combien valent 30°, 45° et 60° en radians\u00a0?", a: ["$30°=\\dfrac{\\pi}{6}$, $45°=\\dfrac{\\pi}{4}$ et $60°=\\dfrac{\\pi}{3}$."] },
  { k: "form", q: "Combien vaut 270° en radians\u00a0?", a: ["$\\dfrac{3\\pi}{2}$."] },
  { k: "def", q: "Si $M$ est le point du cercle trigonométrique associé à $x$, que représentent $\\cos(x)$ et $\\sin(x)$\u00a0?", a: ["$\\cos(x)$ est l’**abscisse** de $M$, $\\sin(x)$ son **ordonnée**."] },
  { k: "prop", q: "Entre quelles valeurs sont compris $\\cos(x)$ et $\\sin(x)$\u00a0?", a: ["=-1\\leqslant\\cos(x)\\leqslant1\\qquad-1\\leqslant\\sin(x)\\leqslant1"] },
  { k: "form", q: "Que vaut $\\cos^2(x)+\\sin^2(x)$\u00a0?", a: ["=\\cos^2(x)+\\sin^2(x)=1"] },
  { k: "meth", q: "Connaissant $\\sin(x)$, comment calculer $\\cos(x)$\u00a0?", a: ["Avec $\\cos^2(x)=1-\\sin^2(x)$, puis on choisit le signe de $\\cos(x)$ selon l’intervalle où se trouve $x$."] },
  { k: "form", q: "Que valent $\\cos(0)$ et $\\sin(0)$\u00a0?", a: ["$\\cos(0)=1$ et $\\sin(0)=0$."] },
  { k: "form", q: "Que valent $\\cos\\left(\\dfrac{\\pi}{6}\\right)$ et $\\sin\\left(\\dfrac{\\pi}{6}\\right)$\u00a0?", a: ["$\\cos\\left(\\dfrac{\\pi}{6}\\right)=\\dfrac{\\sqrt3}{2}$ et $\\sin\\left(\\dfrac{\\pi}{6}\\right)=\\dfrac12$."] },
  { k: "form", q: "Que valent $\\cos\\left(\\dfrac{\\pi}{4}\\right)$ et $\\sin\\left(\\dfrac{\\pi}{4}\\right)$\u00a0?", a: ["Tous les deux valent $\\dfrac{\\sqrt2}{2}$."] },
  { k: "form", q: "Que valent $\\cos\\left(\\dfrac{\\pi}{3}\\right)$ et $\\sin\\left(\\dfrac{\\pi}{3}\\right)$\u00a0?", a: ["$\\cos\\left(\\dfrac{\\pi}{3}\\right)=\\dfrac12$ et $\\sin\\left(\\dfrac{\\pi}{3}\\right)=\\dfrac{\\sqrt3}{2}$."] },
  { k: "form", q: "Que valent $\\cos\\left(\\dfrac{\\pi}{2}\\right)$ et $\\sin\\left(\\dfrac{\\pi}{2}\\right)$\u00a0?", a: ["$\\cos\\left(\\dfrac{\\pi}{2}\\right)=0$ et $\\sin\\left(\\dfrac{\\pi}{2}\\right)=1$."] },
  { k: "form", q: "Que valent $\\cos(\\pi)$ et $\\sin(\\pi)$\u00a0?", a: ["$\\cos(\\pi)=-1$ et $\\sin(\\pi)=0$."] },
  { k: "form", q: "Que valent $\\cos\\left(\\dfrac{3\\pi}{2}\\right)$ et $\\sin\\left(\\dfrac{3\\pi}{2}\\right)$\u00a0?", a: ["$\\cos\\left(\\dfrac{3\\pi}{2}\\right)=0$ et $\\sin\\left(\\dfrac{3\\pi}{2}\\right)=-1$."] },
  { k: "form", q: "Que valent $\\cos(2\\pi)$ et $\\sin(2\\pi)$\u00a0?", a: ["$\\cos(2\\pi)=1$ et $\\sin(2\\pi)=0$, comme pour l’angle $0$."] }
],

'1s-c7': [
  { k: "form", q: "Quelle est la dérivée d’un produit $uv$\u00a0?", a: ["=(uv)'=u'v+uv'"] },
  { k: "form", q: "Quelle est la dérivée de $\\dfrac{1}{v}$\u00a0?", a: ["=\\left(\\dfrac1v\\right)'=-\\dfrac{v'}{v^2}"] },
  { k: "form", q: "Quelle est la dérivée d’un quotient $\\dfrac{u}{v}$\u00a0?", a: ["=\\left(\\dfrac uv\\right)'=\\dfrac{u'v-uv'}{v^2}"] }
],

'1s-c8': [
  { k: "def", q: "Quand une suite $(u_n)$ est-elle arithmétique\u00a0?", a: ["S’il existe un réel $r$ tel que $u_{n+1}=u_n+r$ pour tout $n$. Le réel $r$ est la **raison**."] },
  { k: "form", q: "Quelle est la forme explicite d’une suite arithmétique de premier terme $u_0$ et de raison $r$\u00a0?", a: ["=u_n=u_0+n\\times r"] },
  { k: "meth", q: "Comment montrer qu’une suite est arithmétique\u00a0?", a: ["Montrer que $u_{n+1}-u_n$ est une constante $r$ (indépendante de $n$)."] },
  { k: "prop", q: "Comment le sens de variation d’une suite arithmétique dépend-il de sa raison $r$\u00a0?", a: ["Si $r>0$, elle est strictement croissante.","Si $r<0$, elle est strictement décroissante.","Si $r=0$, elle est constante."] },
  { k: "prop", q: "À quoi ressemble la représentation graphique d’une suite arithmétique\u00a0?", a: ["À un **nuage de points alignés**."] },
  { k: "form", q: "Que vaut $1+2+\\dots+n$\u00a0?", a: ["=1+2+\\dots+n=\\dfrac{n(n+1)}{2}"] },
  { k: "form", q: "Comment exprimer $u_n$ en fonction de $u_p$ pour une suite arithmétique de raison $r$\u00a0?", a: ["=u_n=u_p+(n-p)\\times r","En particulier $u_n=u_1+(n-1)\\times r$."] }
],

'1s-c9': [
  { k: "def", q: "Comment se lit et se définit $(u\\circ v)(x)$\u00a0?", a: ["=(u\\circ v)(x)=u\\big(v(x)\\big)"] },
  { k: "form", q: "Quelle est la dérivée de la composée $u\\circ v$\u00a0?", a: ["=(u\\circ v)'=v'\\times(u'\\circ v)"] },
  { k: "form", q: "Quelle est la dérivée de $x\\mapsto g(ax+b)$\u00a0?", a: ["=\\big(g(ax+b)\\big)'=a\\,g'(ax+b)"] },
  { k: "form", q: "Quelle est la dérivée de $u^2$\u00a0?", a: ["=(u^2)'=2u'u"] },
  { k: "form", q: "Quelle est la dérivée de $u^n$\u00a0?", a: ["=(u^n)'=nu'u^{n-1}"] },
  { k: "form", q: "Quelle est la dérivée de $\\sqrt{u}$ (avec $u>0$)\u00a0?", a: ["=\\left(\\sqrt u\\right)'=\\dfrac{u'}{2\\sqrt u}"] },
  { k: "form", q: "Quelle est la dérivée de $e^{u}$\u00a0?", a: ["=\\left(e^{u}\\right)'=u'e^{u}"] },
  { k: "form", q: "Quelle est la dérivée de $\\dfrac{1}{u}$ (avec $u\\neq0$)\u00a0?", a: ["=\\left(\\dfrac1u\\right)'=-\\dfrac{u'}{u^2}"] },
  { k: "form", q: "Quelle est la dérivée de $\\dfrac{1}{u^n}$ (avec $u\\neq0$)\u00a0?", a: ["=\\left(\\dfrac{1}{u^n}\\right)'=-\\dfrac{nu'}{u^{n+1}}"] }
],

'1s-c10': [
  { k: "def", q: "Quand une suite $(u_n)$ est-elle géométrique\u00a0?", a: ["S’il existe un réel $q$ tel que $u_{n+1}=q\\times u_n$ pour tout $n$. Le réel $q$ est la **raison**."] },
  { k: "form", q: "Quelle est la forme explicite d’une suite géométrique de premier terme $u_0$ et de raison $q$\u00a0?", a: ["=u_n=u_0\\times q^n"] },
  { k: "form", q: "Comment exprimer $u_n$ en fonction de $u_p$ pour une suite géométrique de raison $q$\u00a0?", a: ["=u_n=u_p\\times q^{\\,n-p}"] },
  { k: "prop", q: "Si $u_0>0$ et $q>1$, quel est le sens de variation de la suite géométrique\u00a0?", a: ["Croissante."] },
  { k: "prop", q: "Si $u_0>0$ et $0<q<1$, quel est le sens de variation de la suite géométrique\u00a0?", a: ["Décroissante."] },
  { k: "prop", q: "Si $q<0$, la suite géométrique est-elle monotone\u00a0?", a: ["Non, ses termes changent de signe à chaque rang."] },
  { k: "form", q: "Que vaut $1+q+q^2+\\dots+q^n$ (pour $q\\neq1$)\u00a0?", a: ["=1+q+\\dots+q^n=\\dfrac{1-q^{n+1}}{1-q}"] },
  { k: "prop", q: "Si $u_0<0$ et $0<q<1$, quel est le sens de variation de la suite géométrique\u00a0?", a: ["Strictement croissante."] },
  { k: "prop", q: "Si $u_0<0$ et $q>1$, quel est le sens de variation de la suite géométrique\u00a0?", a: ["Strictement décroissante."] },
  { k: "prop", q: "Que se passe-t-il pour une suite géométrique si $q=1$\u00a0?", a: ["Elle est constante."] },
  { k: "prop", q: "Que valent les termes d’une suite géométrique si $q=0$, ou si $u_0=0$\u00a0?", a: ["Si $q=0$, tous les termes sont nuls sauf le premier. Si $u_0=0$, tous les termes sont nuls."] },
  { k: "form", q: "Que vaut la somme $u_0+u_1+\\dots+u_n$ d’une suite géométrique de raison $q\\neq1$\u00a0?", a: ["=u_0+u_1+\\dots+u_n=u_0\\times\\dfrac{1-q^{n+1}}{1-q}"] }
],

'1s-c11': [
  { k: "form", q: "Quelle est la relation fonctionnelle de l’exponentielle\u00a0?", a: ["=e^{x+y}=e^x\\times e^y"] },
  { k: "form", q: "Que valent $e^0$ et $e^1$\u00a0?", a: ["$e^0=1$ et $e^1=e\\approx2{,}718$."] },
  { k: "form", q: "Comment s’écrit $e^{-x}$\u00a0?", a: ["=e^{-x}=\\dfrac1{e^x}"] },
  { k: "form", q: "Comment s’écrit $e^{x-y}$\u00a0?", a: ["=e^{x-y}=\\dfrac{e^x}{e^y}"] },
  { k: "form", q: "Comment s’écrit $(e^x)^n$\u00a0?", a: ["=(e^x)^n=e^{nx}"] },
  { k: "form", q: "Quelle est la dérivée de $x\\mapsto e^x$\u00a0?", a: ["=(e^x)'=e^x"] },
  { k: "prop", q: "Quel est le signe de $e^x$\u00a0?", a: ["$e^x>0$ pour tout réel $x$, donc l’exponentielle est strictement positive."] },
  { k: "prop", q: "Quel est le sens de variation de la fonction exponentielle\u00a0?", a: ["Strictement croissante sur $\\R$."] },
  { k: "prop", q: "Comment résoudre $e^a=e^b$ et $e^a<e^b$\u00a0?", a: ["=e^a=e^b\\iff a=b\\qquad e^a<e^b\\iff a<b"] },
  { k: "form", q: "Quelle est la dérivée de $x\\mapsto e^{u(x)}$\u00a0?", a: ["=\\left(e^{u}\\right)'=u'e^{u}"] },
  { k: "form", q: "Quelle est la dérivée de $x\\mapsto e^{ax+b}$\u00a0?", a: ["=\\left(e^{ax+b}\\right)'=a\\,e^{ax+b}"] },
  { k: "prop", q: "Quelle est la nature de la suite $(e^{an})$\u00a0?", a: ["Géométrique de raison $e^a$."] },
  { k: "def", q: "Comment est définie la fonction exponentielle\u00a0?", a: ["C’est l’unique fonction dérivable sur $\\R$ telle que $f'=f$ et $f(0)=1$."] },
  { k: "def", q: "Que désigne le nombre $e$, et quelle est sa valeur approchée\u00a0?", a: ["$e=\\exp(1)\\approx2{,}718$."] },
  { k: "prop", q: "Comment s’écrit $\\exp(x)$ avec le nombre $e$\u00a0?", a: ["=\\exp(x)=e^x"] }
],

'1s-c12': [
  { k: "def", q: "Quelles sont les trois caractéristiques d’un vecteur $\\vect{AB}$\u00a0?", a: ["Une **direction** (la droite $(AB)$), un **sens** (de $A$ vers $B$) et une **norme** (la longueur $AB$)."] },
  { k: "form", q: "Que dit la relation de Chasles\u00a0?", a: ["=\\vect{AB}+\\vect{BC}=\\vect{AC}"] },
  { k: "form", q: "Quelle est la formule du produit scalaire avec les normes et l’angle\u00a0?", a: ["=\\vect{u}\\cdot\\vect{v}=\\norme{\\vect{u}}\\times\\norme{\\vect{v}}\\times\\cos\\left(\\vect{u},\\vect{v}\\right)"] },
  { k: "prop", q: "Que vaut $\\vect{u}\\cdot(\\vect{v}+\\vect{w})$\u00a0?", a: ["=\\vect{u}\\cdot\\vect{v}+\\vect{u}\\cdot\\vect{w}"] },
  { k: "def", q: "Qu’est-ce que le projeté orthogonal d’un point $M$ sur une droite $d$\u00a0?", a: ["Le point d’intersection $H$ de $d$ avec la perpendiculaire à $d$ passant par $M$."] },
  { k: "prop", q: "Si $H$ est le projeté orthogonal de $C$ sur $(AB)$, que vaut $\\vect{AB}\\cdot\\vect{AC}$\u00a0?", a: ["=\\vect{AB}\\cdot\\vect{AC}=\\vect{AB}\\cdot\\vect{AH}","soit $AB\\times AH$ si $H\\in[AB)$, et $-AB\\times AH$ sinon."] },
  { k: "def", q: "Quand deux vecteurs $\\vect{u}$ et $\\vect{v}$ sont-ils orthogonaux\u00a0?", a: ["Quand $\\vect{u}\\cdot\\vect{v}=0$."] },
  { k: "form", q: "Comment développer $\\norme{\\vect{u}+\\vect{v}}^2$\u00a0?", a: ["=\\norme{\\vect{u}+\\vect{v}}^2=\\norme{\\vect{u}}^2+2\\,\\vect{u}\\cdot\\vect{v}+\\norme{\\vect{v}}^2"] },
  { k: "def", q: "Quand un repère $\\Oij$ est-il orthonormé\u00a0?", a: ["Quand $\\norme{\\vec{\\imath}}=\\norme{\\vec{\\jmath}}=1$ et $\\vec{\\imath}$ est orthogonal à $\\vec{\\jmath}$."] },
  { k: "form", q: "Quelles sont les coordonnées de $\\vect{AB}$\u00a0?", a: ["=\\vect{AB}\\Coord{x_B-x_A}{y_B-y_A}"] },
  { k: "form", q: "Quelle est la norme du vecteur $\\vect{u}\\Coord{x}{y}$ (repère orthonormé)\u00a0?", a: ["=\\norme{\\vect{u}}=\\sqrt{x^2+y^2}"] },
  { k: "form", q: "Quel est le produit scalaire de $\\vect{u}\\Coord{x}{y}$ et $\\vect{v}\\Coord{x'}{y'}$ en repère orthonormé\u00a0?", a: ["=\\vect{u}\\cdot\\vect{v}=xx'+yy'"] },
  { k: "def", q: "Que vaut $\\vect{u}\\cdot\\vect{v}$ si l’un des deux vecteurs est nul\u00a0?", a: ["$0$."] },
  { k: "prop", q: "Que vaut $\\vect{u}\\cdot\\vect{v}$ si $\\vect{u}$ et $\\vect{v}$ sont colinéaires et de même sens\u00a0?", a: ["$\\norme{\\vect{u}}\\times\\norme{\\vect{v}}$ (et l’opposé s’ils sont de sens contraire)."] },
  { k: "form", q: "Que vaut $\\vect{u}\\cdot\\vect{u}$\u00a0?", a: ["=\\vect{u}\\cdot\\vect{u}=\\vect{u}^2=\\norme{\\vect{u}}^2"] },
  { k: "prop", q: "Que valent $\\vect{u}\\cdot\\vect{v}$ comparé à $\\vect{v}\\cdot\\vect{u}$, et $\\vect{u}\\cdot(k\\vect{v})$\u00a0?", a: ["$\\vect{u}\\cdot\\vect{v}=\\vect{v}\\cdot\\vect{u}$ et $\\vect{u}\\cdot(k\\vect{v})=k\\left(\\vect{u}\\cdot\\vect{v}\\right)$."] },
  { k: "form", q: "Comment développer $\\norme{\\vect{u}-\\vect{v}}^2$\u00a0?", a: ["=\\norme{\\vect{u}-\\vect{v}}^2=\\norme{\\vect{u}}^2-2\\,\\vect{u}\\cdot\\vect{v}+\\norme{\\vect{v}}^2"] },
  { k: "form", q: "Comment calculer $\\vect{u}\\cdot\\vect{v}$ avec les normes seulement\u00a0?", a: ["=\\vect{u}\\cdot\\vect{v}=\\dfrac12\\left(\\norme{\\vect{u}+\\vect{v}}^2-\\norme{\\vect{u}}^2-\\norme{\\vect{v}}^2\\right)"] },
  { k: "form", q: "Comment calculer $\\vect{AB}\\cdot\\vect{AC}$ avec les longueurs du triangle $ABC$\u00a0?", a: ["=\\vect{AB}\\cdot\\vect{AC}=\\dfrac12\\left(AB^2+AC^2-BC^2\\right)"] },
  { k: "prop", q: "Quel lien entre vecteurs orthogonaux et droites perpendiculaires\u00a0?", a: ["$\\vect{AB}$ et $\\vect{AC}$ sont orthogonaux si et seulement si $(AB)$ et $(AC)$ sont perpendiculaires."] },
  { k: "def", q: "Que signifie « $\\vect{u}$ a pour coordonnées $\\Coord{x}{y}$ »\u00a0?", a: ["=\\vect{u}=x\\,\\vec{\\imath}+y\\,\\vec{\\jmath}"] },
  { k: "form", q: "Quelles sont les coordonnées de $\\vect{u}+\\vect{v}$ et de $k\\vect{u}$\u00a0?", a: ["=\\vect{u}+\\vect{v}\\Coord{x+x'}{y+y'}\\qquad k\\vect{u}\\Coord{kx}{ky}"] },
  { k: "meth", q: "Comment montrer que $\\vect{u}\\Coord{x}{y}$ et $\\vect{v}\\Coord{x'}{y'}$ sont orthogonaux en repère orthonormé\u00a0?", a: ["Vérifier que $xx'+yy'=0$."] }
],

'1s-c13': [
  { k: "def", q: "Qu’est-ce qu’une variable aléatoire\u00a0?", a: ["Une fonction définie sur l’univers $\\Omega$ et à valeurs dans $\\R$."] },
  { k: "def", q: "Que signifie « donner la loi de probabilité de $X$ »\u00a0?", a: ["Associer à chaque valeur $x_i$ prise par $X$ la probabilité $P(X=x_i)$, souvent dans un tableau."] },
  { k: "form", q: "Quelle est la formule de l’espérance $E(X)$\u00a0?", a: ["=E(X)=p_1x_1+p_2x_2+\\dots+p_nx_n=\\sum_{i=1}^{n}p_ix_i"] },
  { k: "form", q: "Que vaut $E(aX+b)$\u00a0?", a: ["=E(aX+b)=a\\,E(X)+b"] },
  { k: "form", q: "Quelle est la formule de la variance $V(X)$\u00a0?", a: ["=V(X)=\\sum_{i=1}^{n}p_i\\big(x_i-E(X)\\big)^2"] },
  { k: "form", q: "Comment obtient-on l’écart-type $\\sigma(X)$\u00a0?", a: ["=\\sigma(X)=\\sqrt{V(X)}"] },
  { k: "def", q: "Que désignent les événements $\\{X=a\\}$ et $\\{X\\geqslant a\\}$\u00a0?", a: ["« $X$ prend la valeur $a$ » et « $X$ prend une valeur supérieure ou égale à $a$ »."] },
  { k: "prop", q: "Que vaut la somme des probabilités $p_1+p_2+\\dots+p_n$ d’une loi de probabilité\u00a0?", a: ["$1$."] }
],

'1s-c14': [
  { k: "def", q: "Qu’est-ce qu’un vecteur directeur d’une droite $(AB)$\u00a0?", a: ["Tout vecteur non nul colinéaire à $\\vect{AB}$."] },
  { k: "prop", q: "Quelle est la forme d’une équation cartésienne de droite\u00a0?", a: ["=ax+by+c=0\\quad\\text{avec }(a\\,;b)\\neq(0\\,;0)"] },
  { k: "prop", q: "Donner un vecteur directeur de la droite $ax+by+c=0$.", a: ["=\\vec{u}\\Coord{-b}{a}"] },
  { k: "def", q: "Qu’est-ce qu’un vecteur normal à une droite $d$\u00a0?", a: ["Un vecteur non nul orthogonal à un vecteur directeur de $d$."] },
  { k: "prop", q: "Donner un vecteur normal à la droite $ax+by+c=0$.", a: ["=\\vec{n}\\Coord{a}{b}"] },
  { k: "form", q: "Quelle est l’équation du cercle de centre $A(a\\,;b)$ et de rayon $r$\u00a0?", a: ["=(x-a)^2+(y-b)^2=r^2"] },
  { k: "prop", q: "Comment caractériser les points $M$ du cercle de diamètre $[AB]$\u00a0?", a: ["=\\vect{MA}\\cdot\\vect{MB}=0"] },
  { k: "prop", q: "Combien une droite a-t-elle de vecteurs directeurs\u00a0?", a: ["Une infinité, tous colinéaires entre eux."] },
  { k: "meth", q: "Comment trouver une équation cartésienne d’une droite passant par $A$ et de vecteur normal $\\vec{n}\\Coord{a}{b}$\u00a0?", a: ["On écrit $ax+by+c=0$, puis on trouve $c$ en remplaçant $x$ et $y$ par les coordonnées de $A$."] },
  { k: "meth", q: "Comment savoir si un point appartient au cercle d’équation $(x-a)^2+(y-b)^2=r^2$\u00a0?", a: ["On remplace $x$ et $y$ par ses coordonnées et on vérifie que l’égalité est vraie."] }
]
};
