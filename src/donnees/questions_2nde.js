/* Allure — questions de révision, Seconde.
   k = type (def, prop, thm, meth, form), q = la question, a = la réponse
   (une ligne qui commence par "=" est un calcul centré, une ligne qui commence par ``` est du code).
   Style : pas de deux-points dans les cartes, on utilise des mots ou une virgule. */
export default {

'2d-c1': [
  { k: 'def', q: 'Qu’est-ce qu’une équation\u00a0?', a: ['Une égalité entre deux expressions, appelées membres, qui contient au moins une inconnue.'] },
  { k: 'def', q: 'Que signifie résoudre une équation\u00a0?', a: ['Déterminer l’ensemble des valeurs de l’inconnue qui rendent l’égalité vraie.'] },
  { k: 'def', q: 'Quand deux équations sont-elles équivalentes\u00a0?', a: ['Quand elles ont le même ensemble de solutions. On l’indique avec le symbole $\\iff$.'] },
  { k: 'prop', q: 'Quelles opérations transforment une équation en une équation équivalente\u00a0?', a: ['Ajouter ou soustraire un même nombre aux deux membres, ou multiplier ou diviser les deux membres par un même nombre **non nul**.'] },
  { k: 'meth', q: 'Quelles sont les étapes pour résoudre $ax+b=cx+d$\u00a0?', a: ['On regroupe les constantes dans un membre, les termes en $x$ dans l’autre, puis on divise par le coefficient de $x$.'] },
  { k: 'prop', q: 'Quand un produit de facteurs est-il nul\u00a0?', a: ['Si et seulement si au moins un des facteurs est nul.', '=(ax+b)(cx+d)=0\\iff ax+b=0\\text{ ou }cx+d=0'] },
  { k: 'def', q: 'Qu’est-ce qu’un intervalle de $\\R$\u00a0?', a: ['Une partie de $\\R$ « sans trou », faite d’un seul tenant.'] },
  { k: 'form', q: 'Comment s’écrit $a\\leqslant x<b$ avec un intervalle\u00a0?', a: ['$x\\in[a\\,;b[$'] },
  { k: 'form', q: 'Comment s’écrit $a<x\\leqslant b$ avec un intervalle\u00a0?', a: ['$x\\in]a\\,;b]$'] },
  { k: 'form', q: 'Comment s’écrit $x>a$ avec un intervalle\u00a0?', a: ['$x\\in]a\\,;+\\infty[$'] },
  { k: 'form', q: 'Comment s’écrit $x\\leqslant a$ avec un intervalle\u00a0?', a: ['$x\\in]-\\infty\\,;a]$'] },
  { k: 'prop', q: 'Pourquoi le crochet est-il toujours ouvert du côté de $+\\infty$ ou $-\\infty$\u00a0?', a: ['Parce que l’infini n’est pas un nombre, il ne peut pas être inclus.'] },
  { k: 'def', q: 'Que désigne l’intersection $I\\cap J$ de deux intervalles\u00a0?', a: ['Les réels qui sont à la fois dans $I$ **et** dans $J$. On lit « $I$ inter $J$ ».'] },
  { k: 'def', q: 'Que désigne la réunion $I\\cup J$ de deux intervalles\u00a0?', a: ['Les réels qui sont dans $I$ **ou** dans $J$ (ou dans les deux). On lit « $I$ union $J$ ».'] },
  { k: 'prop', q: 'Quand dit-on que deux intervalles sont disjoints\u00a0?', a: ['Quand leur intersection est vide, notée $\\varnothing$.'] },
  { k: 'prop', q: 'La réunion de deux intervalles est-elle toujours un intervalle\u00a0?', a: ['Non, contrairement à l’intersection.'] },
  { k: 'def', q: 'Que désignent $\\R_+$, $\\R_-$ et $\\R^*$\u00a0?', a: ['Les réels positifs, les réels négatifs, et les réels sauf $0$.'] },
  { k: 'def', q: 'Que signifie résoudre l’inéquation $A(x)\\leqslant B(x)$\u00a0?', a: ['Déterminer l’ensemble de toutes les valeurs de $x$ qui vérifient l’inégalité.'] },
  { k: 'meth', q: 'Que se passe-t-il quand on multiplie ou divise les deux membres d’une inéquation par un nombre négatif\u00a0?', a: ['On **change le sens** de l’inégalité.'] }
],

'2d-c2': [
  { k: 'def', q: 'Qu’est-ce qu’une fonction\u00a0?', a: ['Un procédé qui, à chaque nombre $x$ de l’ensemble de définition, associe un **unique** nombre $f(x)$, appelé image de $x$.'] },
  { k: 'def', q: 'Si $f(x)=y$, comment appelle-t-on $x$\u00a0?', a: ['Un **antécédent** de $y$ par $f$.'] },
  { k: 'meth', q: 'Comment calcule-t-on l’image d’un nombre par $f$\u00a0?', a: ['On remplace $x$ par ce nombre dans l’expression de $f$.'] },
  { k: 'meth', q: 'Comment calcule-t-on les antécédents d’un nombre $k$ par $f$\u00a0?', a: ['On résout l’équation $f(x)=k$.'] },
  { k: 'def', q: 'Qu’est-ce que la courbe représentative de $f$\u00a0?', a: ['L’ensemble des points de coordonnées $\\big(x\\,;f(x)\\big)$.'] },
  { k: 'def', q: 'Quelle est la forme d’une fonction affine\u00a0?', a: ['=f(x)=ax+b'] },
  { k: 'prop', q: 'Quelle est la représentation graphique d’une fonction affine\u00a0?', a: ['Une droite non parallèle à l’axe des ordonnées.'] },
  { k: 'def', q: 'Comment s’appellent $a$ et $b$ dans $f(x)=ax+b$\u00a0?', a: ['$a$ est le **coefficient directeur** et $b$ l’**ordonnée à l’origine**.'] },
  { k: 'prop', q: 'Pourquoi $b$ est-il appelé ordonnée à l’origine\u00a0?', a: ['Parce que $f(0)=b$.'] },
  { k: 'prop', q: 'Comment savoir si le point $M(x_M\\,;y_M)$ est sur la droite d’équation $y=ax+b$\u00a0?', a: ['On vérifie que $y_M=ax_M+b$.'] },
  { k: 'form', q: 'Comment calculer le coefficient directeur $a$ à partir de deux points $M$ et $P$\u00a0?', a: ['=a=\\dfrac{\\Delta y}{\\Delta x}=\\dfrac{y_P-y_M}{x_P-x_M}'] },
  { k: 'form', q: 'Une fois $a$ connu, comment calcule-t-on $b$\u00a0?', a: ['=b=y_M-a\\,x_M'] },
  { k: 'prop', q: 'Que représente une fonction affine avec $a=0$\u00a0?', a: ['Une droite parallèle à l’axe des abscisses (fonction constante).'] },
  { k: 'prop', q: 'Comment le sens de variation de $f(x)=ax+b$ dépend-il de $a$\u00a0?', a: ['Si $a>0$, $f$ est strictement croissante.', 'Si $a<0$, $f$ est strictement décroissante.', 'Si $a=0$, $f$ est constante.'] },
  { k: 'prop', q: 'Pour quelle valeur de $x$ la fonction affine $f(x)=ax+b$ s’annule-t-elle ($a\\neq0$)\u00a0?', a: ['=x=\\dfrac{-b}{a}'] },
  { k: 'prop', q: 'Quel est le signe de $ax+b$ quand $a>0$\u00a0?', a: ['Négatif avant $\\dfrac{-b}{a}$, positif après.'] },
  { k: 'prop', q: 'Quel est le signe de $ax+b$ quand $a<0$\u00a0?', a: ['Positif avant $\\dfrac{-b}{a}$, négatif après.'] },
  { k: 'prop', q: 'Quelle est l’équation réduite d’une droite non parallèle à l’axe des ordonnées\u00a0?', a: ['=y=ax+b'] },
  { k: 'def', q: 'Quand deux droites sont-elles sécantes\u00a0?', a: ['Quand elles ont un seul point d’intersection, c’est-à-dire pas la même direction.'] },
  { k: 'def', q: 'Quand trois droites sont-elles concourantes\u00a0?', a: ['Quand elles ont un seul point en commun.'] },
  { k: 'prop', q: 'Quand les droites $y=ax+b$ et $y=a\'x+b\'$ sont-elles parallèles\u00a0?', a: ['Si et seulement si $a=a\'$ (même coefficient directeur).'] },
  { k: 'meth', q: 'Comment trouver le point d’intersection des droites $y=ax+b$ et $y=a\'x+b\'$\u00a0?', a: ['On résout $ax+b=a\'x+b\'$ pour trouver l’abscisse, puis on calcule l’ordonnée.'] },
  { k: 'meth', q: 'Comment résoudre $f(x)>g(x)$ pour deux fonctions affines\u00a0?', a: ['On résout $f(x)-g(x)>0$. Graphiquement, ce sont les $x$ où la droite de $f$ est au-dessus de celle de $g$.'] },
  { k: 'prop', q: 'Comment montrer que $A$, $B$ et $C$ sont alignés avec les coefficients directeurs\u00a0?', a: ['On vérifie que $(AB)$ et $(AC)$ ont le même coefficient directeur.'] }
],

'2d-c3': [
  { k: 'def', q: 'Qu’est-ce qu’une translation\u00a0?', a: ['Un glissement défini par une direction, un sens et une longueur.'] },
  { k: 'def', q: 'Quelles sont les trois caractéristiques d’un vecteur $\\vect{AB}$\u00a0?', a: ['Une **direction** (la droite $(AB)$), un **sens** (de $A$ vers $B$) et une **norme** (la longueur $AB$).'] },
  { k: 'def', q: 'Quand deux vecteurs sont-ils égaux\u00a0?', a: ['Quand ils ont la même direction, le même sens et la même norme.'] },
  { k: 'prop', q: 'Quel lien entre $\\vect{AB}=\\vect{CD}$ et parallélogramme\u00a0?', a: ['$\\vect{AB}=\\vect{CD}$ si et seulement si $ABDC$ est un parallélogramme (éventuellement plat).'] },
  { k: 'def', q: 'Qu’est-ce que le vecteur nul\u00a0?', a: ['Le vecteur de la translation qui envoie chaque point sur lui-même, noté $\\vec{0}$.'] },
  { k: 'form', q: 'Que dit la relation de Chasles\u00a0?', a: ['=\\vect{AB}+\\vect{BC}=\\vect{AC}'] },
  { k: 'prop', q: 'Quelle égalité de vecteurs caractérise le parallélogramme $ABCD$\u00a0?', a: ['=\\vect{AB}+\\vect{AD}=\\vect{AC}'] },
  { k: 'def', q: 'Qu’est-ce que le vecteur opposé à $\\vect{AB}$\u00a0?', a: ['Le vecteur de même direction et de même norme mais de sens contraire.', '=-\\vect{AB}=\\vect{BA}'] },
  { k: 'def', q: 'Comment définit-on la différence $\\vec{u}-\\vec{v}$\u00a0?', a: ['=\\vec{u}-\\vec{v}=\\vec{u}+\\left(-\\vec{v}\\right)'] },
  { k: 'def', q: 'Que vaut la valeur absolue $|a|$ d’un réel\u00a0?', a: ['La distance de $a$ à zéro.'] },
  { k: 'def', q: 'Quelles sont la direction, le sens et la norme de $k\\vec{u}$\u00a0?', a: ['Même direction que $\\vec{u}$, même sens si $k>0$, sens contraire si $k<0$, et une norme égale à $|k|$ fois celle de $\\vec{u}$.'] },
  { k: 'prop', q: 'Que vaut $0\\times\\vec{u}$\u00a0?', a: ['Le vecteur nul $\\vec{0}$.'] },
  { k: 'prop', q: 'Que valent $k(\\vec{u}+\\vec{v})$ et $k\\vec{u}+k\'\\vec{u}$\u00a0?', a: ['=k(\\vec{u}+\\vec{v})=k\\vec{u}+k\\vec{v}\\qquad k\\vec{u}+k\'\\vec{u}=(k+k\')\\vec{u}'] },
  { k: 'def', q: 'Quand deux vecteurs $\\vec{u}$ et $\\vec{v}$ sont-ils colinéaires\u00a0?', a: ['Quand il existe un réel $k$ tel que $\\vec{u}=k\\vec{v}$, c’est-à-dire quand ils ont la même direction.'] },
  { k: 'prop', q: 'Que traduit la colinéarité de $\\vect{AB}$ et $\\vect{CD}$\u00a0?', a: ['Les droites $(AB)$ et $(CD)$ sont parallèles.'] },
  { k: 'prop', q: 'Que traduit la colinéarité de $\\vect{AB}$ et $\\vect{AC}$\u00a0?', a: ['Les points $A$, $B$ et $C$ sont alignés.'] }
],

'2d-c4': [
  { k: 'def', q: 'Que signifie développer\u00a0?', a: ['Transformer un produit en une somme.'] },
  { k: 'form', q: 'Comment développer $(a+b)(c+d)$\u00a0?', a: ['=(a+b)(c+d)=ac+ad+bc+bd'] },
  { k: 'def', q: 'Que signifie factoriser\u00a0?', a: ['Transformer une somme en un produit.'] },
  { k: 'form', q: 'Comment factoriser $ab+ac$\u00a0?', a: ['=ab+ac=a(b+c)'] },
  { k: 'form', q: 'Que vaut $(a+b)^2$\u00a0?', a: ['=(a+b)^2=a^2+2ab+b^2'] },
  { k: 'form', q: 'Que vaut $(a-b)^2$\u00a0?', a: ['=(a-b)^2=a^2-2ab+b^2'] },
  { k: 'form', q: 'Que vaut $(a+b)(a-b)$\u00a0?', a: ['=(a+b)(a-b)=a^2-b^2'] },
  { k: 'prop', q: 'A-t-on $(a+b)^2=a^2+b^2$\u00a0?', a: ['Non, en général $(a+b)^2\\neq a^2+b^2$. Il manque le double produit $2ab$.'] }
],

'2d-c5': [
  { k: 'def', q: 'Qu’est-ce qu’une base du plan\u00a0?', a: ['Un couple de vecteurs **non colinéaires** $(\\vec{u},\\vec{v})$.'] },
  { k: 'def', q: 'Qu’est-ce qu’un repère du plan\u00a0?', a: ['Un triplet $(O\\,;\\vec{\\imath},\\vec{\\jmath})$ où $O$ est un point et $\\vec{\\imath}$, $\\vec{\\jmath}$ deux vecteurs non colinéaires.'] },
  { k: 'def', q: 'Quand un repère est-il orthogonal\u00a0?', a: ['Quand $\\vec{\\imath}$ et $\\vec{\\jmath}$ ont des directions perpendiculaires.'] },
  { k: 'def', q: 'Quand un repère est-il orthonormé\u00a0?', a: ['Quand il est orthogonal et que $\\vec{\\imath}$ et $\\vec{\\jmath}$ sont de norme 1.'] },
  { k: 'def', q: 'Comment obtient-on les coordonnées d’un vecteur $\\vec{u}$\u00a0?', a: ['Ce sont les coordonnées du point $M$ tel que $\\vect{OM}=\\vec{u}$.'] },
  { k: 'prop', q: 'Que signifie $\\vec{u}\\Coord{x}{y}$ dans la base $(\\vec{\\imath},\\vec{\\jmath})$\u00a0?', a: ['=\\vec{u}=x\\,\\vec{\\imath}+y\\,\\vec{\\jmath}'] },
  { k: 'prop', q: 'Deux vecteurs égaux ont-ils les mêmes coordonnées\u00a0?', a: ['Oui, les coordonnées ne dépendent pas de l’endroit où l’on dessine le vecteur.'] },
  { k: 'form', q: 'Quelles sont les coordonnées de $\\vect{AB}$\u00a0?', a: ['=\\vect{AB}\\Coord{x_B-x_A}{y_B-y_A}'] },
  { k: 'form', q: 'Quelles sont les coordonnées de $\\vec{u}+\\vec{v}$ et de $k\\vec{u}$\u00a0?', a: ['=\\vec{u}+\\vec{v}\\Coord{x+x\'}{y+y\'}\\qquad k\\vec{u}\\Coord{kx}{ky}'] },
  { k: 'form', q: 'Quelle est la norme de $\\vec{u}\\Coord{x}{y}$ dans une base orthonormée\u00a0?', a: ['=\\norme{\\vec{u}}=\\sqrt{x^2+y^2}'] },
  { k: 'meth', q: 'Comment calculer la distance $AB$ dans un repère orthonormé\u00a0?', a: ['On calcule la norme de $\\vect{AB}$.', '=AB=\\sqrt{(x_B-x_A)^2+(y_B-y_A)^2}'] },
  { k: 'prop', q: 'Quand les vecteurs $\\vec{u}\\Coord{x}{y}$ et $\\vec{v}\\Coord{x\'}{y\'}$ sont-ils colinéaires avec les coordonnées\u00a0?', a: ['Quand leurs coordonnées sont **proportionnelles**, c’est-à-dire $x\'=kx$ et $y\'=ky$.'] },
  { k: 'form', q: 'Quelle est la formule du déterminant de $\\vec{u}\\Coord{x}{y}$ et $\\vec{v}\\Coord{x\'}{y\'}$\u00a0?', a: ['=\\det(\\vec{u}\\,;\\vec{v})=xy\'-x\'y'] },
  { k: 'prop', q: 'Comment utiliser le déterminant pour tester la colinéarité\u00a0?', a: ['$\\vec{u}$ et $\\vec{v}$ sont colinéaires si et seulement si $\\det(\\vec{u}\\,;\\vec{v})=0$.'] },
  { k: 'meth', q: 'Comment montrer que $A$, $B$ et $C$ sont alignés avec les coordonnées\u00a0?', a: ['On montre que $\\vect{AB}$ et $\\vect{AC}$ sont colinéaires (déterminant nul).'] },
  { k: 'form', q: 'Quelles sont les coordonnées du milieu $M$ de $[AB]$\u00a0?', a: ['=M\\left(\\dfrac{x_A+x_B}{2}\\,;\\dfrac{y_A+y_B}{2}\\right)'] },
  { k: 'prop', q: 'Quelle égalité de vecteurs caractérise le milieu $M$ de $[AB]$\u00a0?', a: ['=\\vect{AM}=\\vect{MB}'] }
],

'2d-c6': [
  { k: 'def', q: 'Qu’est-ce que l’effectif d’une population\u00a0?', a: ['Son nombre d’individus ou d’éléments.'] },
  { k: 'form', q: 'Quelle est la proportion $p(A)$ d’une sous-population $A$ dans une population $E$\u00a0?', a: ['=p(A)=\\dfrac{n_A}{n_E}'] },
  { k: 'def', q: 'Qu’est-ce que le complémentaire $\\overline{A}$ de $A$ dans $E$\u00a0?', a: ['Les individus de $E$ qui n’appartiennent pas à $A$.'] },
  { k: 'form', q: 'Que vaut $p(A)+p(\\overline{A})$\u00a0?', a: ['$1$.'] },
  { k: 'form', q: 'Quelle relation lie $p(A\\cup B)$, $p(A\\cap B)$, $p(A)$ et $p(B)$\u00a0?', a: ['=p(A\\cup B)+p(A\\cap B)=p(A)+p(B)'] },
  { k: 'prop', q: 'Si $B$ représente une proportion $p$ de $A$, et $A$ une proportion $p\'$ de $E$, quelle est la proportion de $B$ dans $E$\u00a0?', a: ['$p\\times p\'$.'] },
  { k: 'form', q: 'Quelle est la formule de la variation absolue entre $V_i$ et $V_f$\u00a0?', a: ['=\\Delta V=V_f-V_i'] },
  { k: 'form', q: 'Quelle est la formule du taux d’évolution entre $V_i$ et $V_f$\u00a0?', a: ['=t=\\dfrac{V_f-V_i}{V_i}'] },
  { k: 'prop', q: 'Que signifie un taux d’évolution positif, ou négatif\u00a0?', a: ['Positif, la grandeur augmente. Négatif, elle diminue.'] },
  { k: 'form', q: 'Quel est le coefficient multiplicateur associé à une évolution de taux $t$\u00a0?', a: ['=CM=1+t\\qquad V_f=(1+t)\\,V_i'] },
  { k: 'form', q: 'Quel coefficient multiplicateur correspond à une hausse de 20 %, et à une baisse de 20 %\u00a0?', a: ['$1{,}2$ pour la hausse, $0{,}8$ pour la baisse.'] },
  { k: 'prop', q: 'Que signifie un coefficient multiplicateur supérieur à 1, ou inférieur à 1\u00a0?', a: ['Supérieur à 1, c’est une augmentation. Inférieur à 1, c’est une diminution.'] },
  { k: 'form', q: 'Quel est le coefficient multiplicateur global de deux évolutions successives\u00a0?', a: ['=CM_g=CM_1\\times CM_2'] },
  { k: 'form', q: 'Quel est le coefficient multiplicateur de l’évolution réciproque\u00a0?', a: ['=CM\'=\\dfrac{1}{CM}'] }
],

'2d-c7': [
  { k: 'def', q: 'Quels points forment la courbe représentative de $f$\u00a0?', a: ['Les points $M(x\\,;y)$ avec $x$ dans l’ensemble de définition et $y=f(x)$.'] },
  { k: 'def', q: 'Comment s’appelle la relation $y=f(x)$\u00a0?', a: ['L’**équation de la courbe** $\\mathcal{C}_f$.'] },
  { k: 'def', q: 'Que signifie étudier le signe de $f$ sur un intervalle\u00a0?', a: ['Trouver pour quels $x$ $f(x)$ est strictement positif, nul ou strictement négatif.'] },
  { k: 'meth', q: 'Comment résoudre graphiquement $f(x)=0$\u00a0?', a: ['On lit les abscisses des points d’intersection de la courbe avec l’axe des abscisses.'] },
  { k: 'meth', q: 'Comment résoudre graphiquement $f(x)>0$\u00a0?', a: ['On lit les abscisses des points de la courbe situés strictement au-dessus de l’axe des abscisses.'] },
  { k: 'meth', q: 'Que contiennent les deux lignes d’un tableau de signes\u00a0?', a: ['La première, les valeurs de $x$ (bornes et valeurs où $f$ s’annule). La deuxième, le signe de $f(x)$.'] },
  { k: 'meth', q: 'Comment résoudre graphiquement $f(x)=k$\u00a0?', a: ['On lit les abscisses des points de la courbe d’ordonnée $k$. Ce sont les antécédents de $k$.'] },
  { k: 'meth', q: 'Comment résoudre graphiquement $f(x)=g(x)$\u00a0?', a: ['On lit les abscisses des points d’intersection des deux courbes.'] },
  { k: 'meth', q: 'Comment résoudre graphiquement $f(x)\\geqslant k$\u00a0?', a: ['On lit les abscisses des points de la courbe situés au-dessus de la droite d’équation $y=k$.'] },
  { k: 'meth', q: 'Comment résoudre graphiquement $f(x)\\geqslant g(x)$\u00a0?', a: ['On lit les abscisses des points où la courbe de $f$ est au-dessus de celle de $g$.'] },
  { k: 'prop', q: 'Pour une inéquation stricte, garde-t-on les abscisses des points d’intersection\u00a0?', a: ['Non, on les exclut.'] },
  { k: 'meth', q: 'Comment étudier le signe d’un produit\u00a0?', a: ['On étudie le signe de chaque facteur, puis on applique la règle des signes dans un tableau de signes.'] },
  { k: 'meth', q: 'Que faut-il chercher en premier pour étudier le signe d’un quotient\u00a0?', a: ['Les **valeurs interdites**, qui annulent le dénominateur.'] }
],

'2d-c8': [
  { k: 'def', q: 'Qu’est-ce qu’une expérience aléatoire\u00a0?', a: ['Une expérience dont on connaît tous les résultats possibles sans savoir lequel on obtiendra.'] },
  { k: 'def', q: 'Qu’est-ce qu’une issue, et qu’est-ce que l’univers\u00a0?', a: ['Une issue est un résultat possible. L’univers $\\Omega$ est l’ensemble de toutes les issues.'] },
  { k: 'def', q: 'Qu’est-ce qu’un événement\u00a0?', a: ['Une partie de l’univers.'] },
  { k: 'def', q: 'Qu’appelle-t-on événement impossible, élémentaire et certain\u00a0?', a: ['Impossible, il ne contient aucune issue. Élémentaire, une seule issue. Certain, toutes les issues.'] },
  { k: 'def', q: 'Qu’est-ce que l’événement contraire $\\overline{A}$\u00a0?', a: ['L’événement formé de toutes les issues qui ne sont pas dans $A$.'] },
  { k: 'def', q: 'Quand deux événements sont-ils incompatibles\u00a0?', a: ['Quand ils n’ont aucune issue en commun, c’est-à-dire $A\\cap B=\\varnothing$.'] },
  { k: 'def', q: 'Que désignent $A\\cap B$ et $A\\cup B$\u00a0?', a: ['$A\\cap B$, les issues dans $A$ **et** dans $B$. $A\\cup B$, les issues dans $A$ **ou** dans $B$.'] },
  { k: 'def', q: 'Que vaut la somme des probabilités de toutes les issues\u00a0?', a: ['$1$, et chaque probabilité est comprise entre $0$ et $1$.'] },
  { k: 'prop', q: 'Comment calcule-t-on la probabilité d’un événement $A$\u00a0?', a: ['On additionne les probabilités des issues qui forment $A$.'] },
  { k: 'prop', q: 'Que valent $P(\\varnothing)$ et $P(\\Omega)$\u00a0?', a: ['$P(\\varnothing)=0$ et $P(\\Omega)=1$.'] },
  { k: 'def', q: 'En situation d’équiprobabilité avec $n$ issues, quelle est la probabilité de chaque issue\u00a0?', a: ['$\\dfrac1n$.'] },
  { k: 'form', q: 'En situation d’équiprobabilité, comment calculer $P(A)$\u00a0?', a: ['=P(A)=\\dfrac{\\text{nombre d’issues de }A}{\\text{nombre d’issues de }\\Omega}'] },
  { k: 'form', q: 'Que vaut $P(A)+P(\\overline{A})$\u00a0?', a: ['$1$.'] },
  { k: 'form', q: 'Quelle relation lie $P(A\\cup B)$, $P(A\\cap B)$, $P(A)$ et $P(B)$\u00a0?', a: ['=P(A\\cup B)+P(A\\cap B)=P(A)+P(B)'] }
],

'2d-c9': [
  { k: 'def', q: 'Quand dit-on que $f$ est strictement croissante sur $I$\u00a0?', a: ['Quand, pour tous $a$ et $b$ de $I$, $a<b$ implique $f(a)<f(b)$. Les images sont rangées dans le même ordre.'] },
  { k: 'def', q: 'Quand dit-on que $f$ est strictement décroissante sur $I$\u00a0?', a: ['Quand, pour tous $a$ et $b$ de $I$, $a<b$ implique $f(a)>f(b)$. Les images sont rangées dans l’ordre inverse.'] },
  { k: 'def', q: 'Quand dit-on que $f$ est constante sur $I$\u00a0?', a: ['Quand $f(a)=f(b)$ pour tous $a$ et $b$ de $I$.'] },
  { k: 'def', q: 'Que signifie « $f$ est monotone sur $I$ »\u00a0?', a: ['$f$ ne change pas de sens de variation sur $I$.'] },
  { k: 'def', q: 'Qu’est-ce qu’un extremum\u00a0?', a: ['Une valeur extrême prise par la fonction, un maximum ou un minimum.'] },
  { k: 'def', q: 'Qu’est-ce que le maximum $M$ de $f$ sur $I$\u00a0?', a: ['La plus grande image de $f$ sur $I$, on a $f(x)\\leqslant M$ pour tout $x$ de $I$.'] },
  { k: 'def', q: 'Qu’est-ce que le minimum $m$ de $f$ sur $I$\u00a0?', a: ['La plus petite image de $f$ sur $I$, on a $f(x)\\geqslant m$ pour tout $x$ de $I$.'] },
  { k: 'def', q: 'Que résume un tableau de variation\u00a0?', a: ['Les variations de la fonction et ses extremums sur son ensemble de définition.'] }
],

'2d-c10': [
  { k: 'def', q: 'Quand une fonction $f$ est-elle paire\u00a0?', a: ['Quand, pour tout $x$ de $D$, $-x\\in D$ et $f(-x)=f(x)$.'] },
  { k: 'def', q: 'Quand une fonction $f$ est-elle impaire\u00a0?', a: ['Quand, pour tout $x$ de $D$, $-x\\in D$ et $f(-x)=-f(x)$.'] },
  { k: 'prop', q: 'Quelle symétrie a la courbe d’une fonction paire\u00a0?', a: ['L’axe des ordonnées est axe de symétrie.'] },
  { k: 'prop', q: 'Quelle symétrie a la courbe d’une fonction impaire\u00a0?', a: ['L’origine du repère est centre de symétrie.'] },
  { k: 'def', q: 'Comment s’appelle la courbe de la fonction carré\u00a0?', a: ['Une **parabole**.'] },
  { k: 'prop', q: 'La fonction carré est-elle paire ou impaire\u00a0?', a: ['Paire, car $(-x)^2=x^2$.'] },
  { k: 'prop', q: 'Quel est le signe de $x^2$\u00a0?', a: ['$x^2\\geqslant0$ pour tout réel $x$.'] },
  { k: 'prop', q: 'Quelles sont les variations de la fonction carré\u00a0?', a: ['Décroissante sur $\\R_-$, croissante sur $\\R_+$.'] },
  { k: 'def', q: 'Sur quel ensemble est définie la fonction racine carrée\u00a0?', a: ['Sur $\\R_+=[0\\,;+\\infty[$.'] },
  { k: 'prop', q: 'Quel est le signe et le sens de variation de la fonction racine carrée\u00a0?', a: ['$\\sqrt{x}\\geqslant0$, et elle est croissante sur $\\R_+$.'] }
],

'2d-c11': [
  { k: 'prop', q: 'Quelle est l’équation réduite d’une droite non parallèle à l’axe des ordonnées\u00a0?', a: ['$y=mx+p$, avec $m$ le coefficient directeur et $p$ l’ordonnée à l’origine.'] },
  { k: 'def', q: 'Quand deux vecteurs $\\vec{u}$ et $\\vec{v}$ sont-ils colinéaires\u00a0?', a: ['Quand il existe un réel $k$ tel que $\\vec{v}=k\\vec{u}$.'] },
  { k: 'prop', q: 'Le vecteur nul est-il colinéaire aux autres vecteurs\u00a0?', a: ['Oui, à tous, car $\\vec{0}=0\\times\\vec{u}$.'] },
  { k: 'form', q: 'Quelle est la formule du déterminant de $\\vec{u}\\Coord{x}{y}$ et $\\vec{v}\\Coord{x\'}{y\'}$\u00a0?', a: ['=\\det(\\vec{u},\\vec{v})=xy\'-x\'y'] },
  { k: 'prop', q: 'Quelle condition sur le déterminant traduit la colinéarité\u00a0?', a: ['$\\vec{u}$ et $\\vec{v}$ sont colinéaires si et seulement si $\\det(\\vec{u},\\vec{v})=0$.'] },
  { k: 'def', q: 'Qu’est-ce qu’un vecteur directeur de la droite $(AB)$\u00a0?', a: ['Tout vecteur non nul colinéaire à $\\vect{AB}$. Il y en a une infinité.'] },
  { k: 'prop', q: 'Quand un point $M$ appartient-il à la droite passant par $A$ et de vecteur directeur $\\vec{u}$\u00a0?', a: ['Si et seulement si $\\vect{AM}$ et $\\vec{u}$ sont colinéaires.'] },
  { k: 'prop', q: 'Quelle est la forme d’une équation cartésienne de droite\u00a0?', a: ['=ax+by+c=0\\quad\\text{avec }(a\\,;b)\\neq(0\\,;0)'] },
  { k: 'prop', q: 'Donner un vecteur directeur de la droite $ax+by+c=0$.', a: ['=\\vec{u}\\Coord{-b}{a}'] },
  { k: 'prop', q: 'Comment montrer que deux droites sont parallèles avec leurs vecteurs directeurs\u00a0?', a: ['On montre que leurs vecteurs directeurs sont colinéaires.'] },
  { k: 'prop', q: 'Comment montrer que $A$, $B$ et $C$ sont alignés\u00a0?', a: ['On montre que $\\vect{AB}$ et $\\vect{AC}$ sont colinéaires.'] },
  { k: 'meth', q: 'Quelles sont les étapes de la méthode de substitution\u00a0?', a: ['Exprimer une inconnue en fonction de l’autre dans une équation, la remplacer dans l’autre équation, résoudre, puis en déduire l’autre inconnue.'] },
  { k: 'prop', q: 'Combien de solutions peut avoir un système de deux équations linéaires à deux inconnues\u00a0?', a: ['Une seule, aucune ou une infinité.'] },
  { k: 'prop', q: 'Quand le système a-t-il une unique solution, aucune, ou une infinité\u00a0?', a: ['Une unique solution si les droites sont sécantes, aucune si elles sont strictement parallèles, une infinité si elles sont confondues.'] }
],

'2d-c12': [
  { k: 'def', q: 'Qu’est-ce que la médiane d’une série\u00a0?', a: ['Une valeur $m$ telle qu’au moins la moitié des valeurs soient inférieures ou égales à $m$, et au moins la moitié supérieures ou égales.'] },
  { k: 'def', q: 'Qu’est-ce que le premier quartile $Q_1$\u00a0?', a: ['La plus petite valeur de la série telle qu’au moins un quart des données lui soient inférieures ou égales.'] },
  { k: 'def', q: 'Qu’est-ce que le troisième quartile $Q_3$\u00a0?', a: ['La plus petite valeur de la série telle qu’au moins trois quarts des données lui soient inférieures ou égales.'] },
  { k: 'form', q: 'Quelle est la formule de l’écart interquartile\u00a0?', a: ['=I=Q_3-Q_1'] },
  { k: 'prop', q: 'Quelle proportion des valeurs contient l’intervalle $[Q_1\\,;Q_3]$\u00a0?', a: ['Au moins 50 % des valeurs, et il n’est pas influencé par les valeurs extrêmes.'] },
  { k: 'def', q: 'Qu’est-ce que l’étendue d’une série\u00a0?', a: ['La différence entre la plus grande et la plus petite valeur.'] },
  { k: 'prop', q: 'Parmi médiane, quartiles, moyenne, écart interquartile et écart-type, lesquels sont des indicateurs de position\u00a0?', a: ['La médiane, les quartiles et la moyenne. L’écart interquartile et l’écart-type sont des indicateurs de dispersion.'] },
  { k: 'form', q: 'Quelle est la formule de la moyenne pondérée $\\overline{x}$\u00a0?', a: ['=\\overline{x}=\\dfrac{n_1x_1+n_2x_2+\\dots+n_kx_k}{n_1+n_2+\\dots+n_k}'] },
  { k: 'form', q: 'Quelle est la formule de la variance $V$\u00a0?', a: ['=V=\\dfrac{n_1(x_1-\\overline{x})^2+\\dots+n_k(x_k-\\overline{x})^2}{n_1+\\dots+n_k}'] },
  { k: 'form', q: 'Comment obtient-on l’écart-type $\\sigma$\u00a0?', a: ['=\\sigma=\\sqrt{V}'] }
],

'2d-a1': [
  { k: 'def', q: 'Quelle différence entre un algorithme et un programme\u00a0?', a: ['Un algorithme est une suite finie d’instructions écrite en langage naturel. Un programme est sa traduction dans un langage informatique comme Python.'] },
  { k: 'def', q: 'Qu’est-ce qu’une variable\u00a0?', a: ['Une « boîte » de la mémoire, repérée par un **nom**, qui contient une **valeur** pouvant changer.'] },
  { k: 'def', q: 'Quels sont les quatre types de variables vus en Python\u00a0?', a: ['`int` (entier), `float` (flottant), `str` (chaîne de caractères) et `bool` (booléen).'] },
  { k: 'def', q: 'Comment s’écrit le nombre $3{,}5$ en Python\u00a0?', a: ['`3.5`, avec un point.'] },
  { k: 'prop', q: 'Quelle différence entre `12` et `"12"` en Python\u00a0?', a: ['`12` est un entier, `"12"` est une chaîne de caractères, on ne peut pas calculer avec.'] },
  { k: 'def', q: 'Que fait l’affectation `a = a + 1`\u00a0?', a: ['On calcule d’abord $a+1$ (à droite), puis on range le résultat dans $a$ (à gauche). L’ancienne valeur est effacée.'] },
  { k: 'meth', q: 'Comment faire tourner un algorithme à la main\u00a0?', a: ['Avec un tableau de suivi, une colonne par variable, une ligne par instruction, en notant les valeurs après chaque instruction.'] },
  { k: 'form', q: 'Que donnent `17//5` et `17%5` en Python\u00a0?', a: ['`17//5` donne `3` (quotient entier) et `17%5` donne `2` (reste).'] },
  { k: 'form', q: 'Comment écrit-on $2^5$ et $3x$ en Python\u00a0?', a: ['`2**5` et `3*x`.'] },
  { k: 'prop', q: 'Comment tester qu’un entier `n` est pair en Python\u00a0?', a: ['On vérifie que `n%2 == 0`.'] },
  { k: 'prop', q: 'Que donne `6/2` en Python\u00a0?', a: ['`3.0`, la division `/` donne toujours un flottant.'] },
  { k: 'def', q: 'Comment s’écrit une instruction conditionnelle en Python\u00a0?', a: ['```if condition:\n    instructions 1\nelse:\n    instructions 2'] },
  { k: 'prop', q: 'À quoi sert l’indentation en Python\u00a0?', a: ['Le décalage vers la droite indique les instructions qui dépendent de la condition, il remplace le « Fin Si ».'] },
  { k: 'prop', q: 'Que signifie `elif`\u00a0?', a: ['« Sinon si », pour enchaîner plusieurs cas.'] },
  { k: 'form', q: 'Comment s’écrivent $a=b$, $a\\neq b$ et $a\\leqslant b$ comme tests en Python\u00a0?', a: ['`a == b`, `a != b` et `a <= b`.'] },
  { k: 'prop', q: 'Quelle différence entre `a = b` et `a == b`\u00a0?', a: ['`a = b` est une affectation, `a == b` est un test d’égalité qui vaut `True` ou `False`.'] }
],

'2d-a2': [
  { k: 'def', q: 'Qu’est-ce qu’une boucle bornée\u00a0?', a: ['Une boucle qui répète des instructions un nombre de fois **connu à l’avance**.'] },
  { k: 'def', q: 'Comment s’écrit en Python la boucle « Pour $i$ allant de 1 à $n$ »\u00a0?', a: ['```for i in range(1, n + 1):\n    instructions'] },
  { k: 'prop', q: 'Quelles valeurs parcourt `range(n)`\u00a0?', a: ['Les entiers $0, 1, \\dots, n-1$, la boucle fait $n$ tours.'] },
  { k: 'prop', q: 'Quelles valeurs parcourt `range(a, b)`\u00a0?', a: ['Les entiers de $a$ à $b-1$, la valeur $b$ est exclue.'] }
],

'2d-a3': [
  { k: 'def', q: 'Qu’est-ce qu’une boucle non bornée\u00a0?', a: ['Une boucle qui répète des instructions **tant qu’**une condition est vraie, sans savoir à l’avance le nombre de tours.'] },
  { k: 'def', q: 'Comment s’écrit en Python la boucle « Tant que condition »\u00a0?', a: ['```while condition:\n    instructions'] },
  { k: 'prop', q: 'Quand la condition d’une boucle `while` est-elle testée\u00a0?', a: ['Avant chaque tour. Dès qu’elle est fausse, on sort de la boucle.'] },
  { k: 'prop', q: 'Qu’est-ce qu’une boucle infinie, et comment l’éviter\u00a0?', a: ['Une boucle dont la condition reste toujours vraie. Les instructions doivent modifier une variable de la condition.'] },
  { k: 'meth', q: 'Quand utiliser `for`, et quand utiliser `while`\u00a0?', a: ['`for` quand on connaît le nombre de tours, `while` sinon.'] }
],

'2d-a4': [
  { k: 'def', q: 'Qu’est-ce qu’une fonction en Python\u00a0?', a: ['Un morceau de programme qui porte un nom, reçoit des **arguments** et **renvoie** un résultat avec `return`.'] },
  { k: 'def', q: 'Comment s’écrit en Python la fonction $f(x)=x^2-3x+1$\u00a0?', a: ['```def f(x):\n    return x**2 - 3*x + 1'] },
  { k: 'def', q: 'Que signifie appeler une fonction\u00a0?', a: ['L’utiliser avec une valeur précise, par exemple `f(4)`.'] },
  { k: 'prop', q: 'Quelle différence entre `return` et `print`\u00a0?', a: ['`return` renvoie un résultat réutilisable et arrête la fonction. `print` se contente d’afficher.'] },
  { k: 'form', q: 'Que renvoient `random()` et `randint(a, b)`\u00a0?', a: ['`random()` renvoie un flottant au hasard dans $[0\\,;1[$. `randint(a, b)` renvoie un entier au hasard entre $a$ et $b$ inclus.'] }
]
};
