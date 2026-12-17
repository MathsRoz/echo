/* Allure — cartes complémentaires pour les chapitres les plus courts.
   Tirées des exemples, applications, exercices et démonstrations des cours.
   Elles s'ajoutent à la fin du chapitre correspondant (fichiers questions_*.js).
   Style : pas de deux-points dans les cartes, limites toujours écrites avec lim. */
export default {

'2d': {
'2d-c4': [
  { k: 'ex', q: 'Développer $(x+3)(2x-7)$.', a: ['=2x^2-7x+6x-21=2x^2-x-21'] },
  { k: 'ex', q: 'Développer $(-3x+4)(x+2)$.', a: ['=-3x^2-6x+4x+8=-3x^2-2x+8'] },
  { k: 'ex', q: 'Factoriser $12x^2+28x$.', a: ['Le facteur commun est $4x$.', '=12x^2+28x=4x(3x+7)'] },
  { k: 'ex', q: 'Factoriser $5(x-2)+(3x+1)(x-2)$.', a: ['Le facteur commun est $(x-2)$.', '=(x-2)(5+3x+1)=(x-2)(3x+6)=3(x-2)(x+2)'] },
  { k: 'ex', q: 'Factoriser $(3x-2)(x+1)-(3x-2)(4x+7)$.', a: ['=(3x-2)\\big[(x+1)-(4x+7)\\big]=(3x-2)(-3x-6)'] },
  { k: 'ex', q: 'Développer $(x+3)^2$ et $(2-x)^2$.', a: ['=(x+3)^2=x^2+6x+9\\qquad(2-x)^2=4-4x+x^2'] },
  { k: 'ex', q: 'Développer $(2x-y)(2x+y)$.', a: ['=4x^2-y^2'] },
  { k: 'ex', q: 'Factoriser $25x^2-36$.', a: ['C’est $a^2-b^2$ avec $a=5x$ et $b=6$.', '=25x^2-36=(5x-6)(5x+6)'] },
  { k: 'ex', q: 'Factoriser $x^2-10x+25$.', a: ['C’est $a^2-2ab+b^2$ avec $a=x$ et $b=5$.', '=x^2-10x+25=(x-5)^2'] },
  { k: 'meth', q: 'Quel est le réflexe pour factoriser une expression\u00a0?', a: ['Chercher d’abord un **facteur commun**, sinon reconnaître une **identité remarquable**.'] }
],
'2d-c9': [
  { k: 'ex', q: '$f$ est croissante sur $[2\\,;8]$. Comparer $f(5)$ et $f(8)$.', a: ['$5<8$ et $f$ est croissante, donc $f(5)\\leqslant f(8)$.'] },
  { k: 'ex', q: '$f$ est décroissante sur $[5\\,;9]$. Comparer $f(7)$ et $f(6)$.', a: ['$6<7$ et $f$ est décroissante, donc $f(7)\\leqslant f(6)$.'] },
  { k: 'prop', q: 'Peut-on toujours comparer $f(a)$ et $f(b)$ à partir du tableau de variation\u00a0?', a: ['Non, seulement si $a$ et $b$ sont dans un même intervalle où $f$ est monotone (ou si les valeurs du tableau suffisent).'] },
  { k: 'meth', q: 'Où lit-on le maximum et le minimum dans un tableau de variation\u00a0?', a: ['Ce sont les valeurs en haut et en bas des flèches, on lit aussi la valeur de $x$ où ils sont atteints.'] },
  { k: 'prop', q: 'Un maximum local est-il forcément le maximum de $f$\u00a0?', a: ['Non, c’est la plus grande valeur seulement sur un intervalle ouvert autour du point.'] },
  { k: 'meth', q: 'Comment compter le nombre d’antécédents de $0$ avec un tableau de variation\u00a0?', a: ['On compte, sur chaque intervalle de monotonie, si $0$ est compris entre les valeurs aux bornes.'] },
  { k: 'def', q: 'Que signifie « les images sont rangées dans le même ordre que les antécédents »\u00a0?', a: ['Que $f$ est croissante, si $a<b$ alors $f(a)<f(b)$.'] }
],
'2d-c10': [
  { k: 'ex', q: 'Compléter le tableau de valeurs de $x^2$ pour $x=-2,-1,0,1,2$.', a: ['On obtient $4$, $1$, $0$, $1$, $4$.'] },
  { k: 'ex', q: 'Compléter le tableau de valeurs de $\\sqrt{x}$ pour $x=0,1,4,9,16$.', a: ['On obtient $0$, $1$, $2$, $3$, $4$.'] },
  { k: 'demo', q: 'Démontrer que la fonction carré est paire.', a: ['Pour tout $x\\in\\R$, $-x\\in\\R$ et $f(-x)=(-x)^2=x^2=f(x)$.'] },
  { k: 'meth', q: 'Comment démontrer qu’une fonction $f$ est impaire\u00a0?', a: ['On vérifie que $D$ est symétrique par rapport à $0$, puis on calcule $f(-x)$ et on montre que $f(-x)=-f(x)$.'] },
  { k: 'ex', q: 'Comparer $(-3)^2$ et $(-2)^2$ sans calcul.', a: ['La fonction carré est décroissante sur $\\R_-$ et $-3<-2$, donc $(-3)^2>(-2)^2$.'] },
  { k: 'ex', q: 'Comparer $\\sqrt{2{,}5}$ et $\\sqrt{2{,}6}$ sans calcul.', a: ['La racine carrée est croissante sur $\\R_+$ et $2{,}5<2{,}6$, donc $\\sqrt{2{,}5}<\\sqrt{2{,}6}$.'] },
  { k: 'prop', q: 'Quelles sont les solutions de $x^2=9$\u00a0?', a: ['$x=3$ ou $x=-3$.'] },
  { k: 'prop', q: 'Quelle est la valeur minimale de $x^2$, et en quel point est-elle atteinte\u00a0?', a: ['Le minimum est $0$, atteint en $x=0$.'] }
],
'2d-c12': [
  { k: 'meth', q: 'Comment calculer la médiane d’une série de $N$ valeurs\u00a0?', a: ['On range les valeurs dans l’ordre croissant. Si $N$ est impair, c’est la valeur du milieu. Si $N$ est pair, c’est la moyenne des deux valeurs du milieu.'] },
  { k: 'ex', q: 'Quelle est la médiane de la série $3\\,;10\\,;12\\,;12\\,;12\\,;13\\,;13\\,;14\\,;14\\,;15$\u00a0?', a: ['10 valeurs, on prend la moyenne de la 5e et de la 6e.', '=m=\\dfrac{12+13}{2}=12{,}5'] },
  { k: 'meth', q: 'Comment trouver $Q_1$ et $Q_3$ d’une série rangée de $N$ valeurs\u00a0?', a: ['$Q_1$ est la valeur de rang $\\dfrac N4$ arrondi à l’entier supérieur, $Q_3$ celle de rang $\\dfrac{3N}{4}$ arrondi à l’entier supérieur.'] },
  { k: 'ex', q: 'Quelle est l’étendue de la série $4\\,;6\\,;7\\,;12\\,;12\\,;17\\,;18\\,;18$\u00a0?', a: ['=18-4=14'] },
  { k: 'ex', q: 'Calculer la moyenne et la variance de la série $8\\,;9\\,;10\\,;13$.', a: ['=\\overline{x}=\\dfrac{8+9+10+13}{4}=10', '=V=\\dfrac{4+1+0+9}{4}=3{,}5\\qquad\\sigma=\\sqrt{3{,}5}\\approx1{,}87'] },
  { k: 'prop', q: 'Quel indicateur est sensible aux valeurs extrêmes, la moyenne ou la médiane\u00a0?', a: ['La **moyenne**. La médiane et l’écart interquartile ne le sont pas.'] },
  { k: 'prop', q: 'Que traduit un petit écart-type\u00a0?', a: ['Des valeurs peu dispersées, regroupées autour de la moyenne.'] },
  { k: 'def', q: 'Que sont les effectifs cumulés croissants\u00a0?', a: ['Pour chaque valeur, le nombre de données inférieures ou égales à cette valeur.'] }
],
'2d-a2': [
  { k: 'ex', q: 'Combien de tours fait `for i in range(2, 7):` et quelles valeurs prend `i`\u00a0?', a: ['5 tours, `i` prend les valeurs $2, 3, 4, 5, 6$.'] },
  { k: 'ex', q: 'Que vaut `s` à la fin de ce programme\u00a0?', a: ['```s = 0\nfor k in range(1, 5):\n    s = s + k * k', '$s=1^2+2^2+3^2+4^2=30$.'] },
  { k: 'ex', q: 'Que calcule ce programme et que vaut `p` à la fin\u00a0?', a: ['```p = 1\nfor i in range(1, 5):\n    p = p * i', 'Le produit $1\\times2\\times3\\times4$, donc $p=24$.'] },
  { k: 'ex', q: 'Que faut-il écrire pour que la boucle calcule $1^2+2^2+\\dots+10^2$\u00a0?', a: ['`for k in range(1, 11):`, la borne $11$ est exclue.'] },
  { k: 'meth', q: 'Avec quelle valeur initialise-t-on une variable qui calcule une somme, et un produit\u00a0?', a: ['$0$ pour une somme, $1$ pour un produit.'] },
  { k: 'ex', q: 'On part de $2$ et on applique 4 fois « multiplier par 3 puis soustraire 1 ». Quel programme écrire\u00a0?', a: ['```a = 2\nfor i in range(4):\n    a = 3 * a - 1', 'On obtient $5$, $14$, $41$ puis $122$.'] },
  { k: 'prop', q: 'Dans une boucle, l’ordre des instructions a-t-il de l’importance\u00a0?', a: ['Oui, inverser `u = u + 4` et `s = s + u` change les valeurs ajoutées à `s`.'] }
],
'2d-a3': [
  { k: 'ex', q: 'Que valent `n` et `s` à la fin de ce programme\u00a0?', a: ['```n = 0\ns = 0\nwhile s < 20:\n    n = n + 1\n    s = s + n', '$s$ prend les valeurs $1, 3, 6, 10, 15, 21$, donc $n=6$ et $s=21$.'] },
  { k: 'ex', q: 'Pourquoi ce programme ne s’arrête-t-il jamais\u00a0?', a: ['```s = 0\nn = 1\nwhile n <= 10:\n    s = s + n', '`n` ne change jamais, la condition reste vraie. Il faut ajouter `n = n + 1` dans la boucle.'] },
  { k: 'ex', q: 'Léa a 500 € et dépose 40 € par mois. Quelle condition écrire pour trouver quand elle aura au moins 700 €\u00a0?', a: ['```while s < 700:\n    s = s + 40\n    n = n + 1', 'On obtient $n=5$ mois.'] },
  { k: 'ex', q: 'Quel est le plus petit entier $n$ tel que $n^2>200$, et quelle boucle l’obtient\u00a0?', a: ['```n = 0\nwhile n * n <= 200:\n    n = n + 1', '$14^2=196$ et $15^2=225$, donc $n=15$.'] },
  { k: 'meth', q: 'Quelle condition écrit-on après `while` pour un algorithme de seuil\u00a0?', a: ['La **négation** de la condition d’arrêt, on continue tant que le seuil n’est pas atteint.'] },
  { k: 'ex', q: 'Réécrire `for i in range(1, 6): s = s + i` avec une boucle `while`.', a: ['```s = 0\ni = 1\nwhile i <= 5:\n    s = s + i\n    i = i + 1', 'Dans les deux cas, $s=15$.'] }
],
'2d-a4': [
  { k: 'ex', q: 'Que renvoie `mystere(7, 3)`, puis `mystere(2, 9)`\u00a0?', a: ['```def mystere(a, b):\n    if a > b:\n        return a - b\n    else:\n        return b - a', '`4` puis `7`. La fonction calcule la distance entre $a$ et $b$.'] },
  { k: 'ex', q: 'Écrire une fonction `parite(n)` qui renvoie `"pair"` ou `"impair"`.', a: ['```def parite(n):\n    if n % 2 == 0:\n        return "pair"\n    else:\n        return "impair"'] },
  { k: 'ex', q: 'Écrire une fonction `maximum(a, b)` qui renvoie le plus grand des deux nombres.', a: ['```def maximum(a, b):\n    if a > b:\n        return a\n    else:\n        return b'] },
  { k: 'ex', q: 'Comment simuler un lancer de dé en Python\u00a0?', a: ['```from random import *\nrandint(1, 6)'] },
  { k: 'ex', q: 'On simule 600 lancers de dé et on compte les 6. Vers quelle valeur s’attend-on à tomber\u00a0?', a: ['Autour de $100$, car $600\\times\\dfrac16=100$.'] },
  { k: 'ex', q: 'Que renvoie `nombre_doublements(50)` si `a` part de $3$ et double tant que `a < 50`\u00a0?', a: ['$a$ prend les valeurs $6, 12, 24, 48, 96$, la fonction renvoie `5`.'] }
]
},

'1s': {
'1s-c5': [
  { k: 'prop', q: 'Si $f\'(a)=0$, la fonction $f$ a-t-elle forcément un extremum en $a$\u00a0?', a: ['Non, il faut que $f\'$ **change de signe** en $a$. Par exemple $x^3$ a une dérivée nulle en $0$ sans extremum.'] },
  { k: 'ex', q: 'Dériver $f(x)=3x^2+18x-5$ et étudier le signe de $f\'(x)$.', a: ['=f\'(x)=6x+18', '$f\'(x)\\geqslant0\\iff x\\geqslant-3$.'] },
  { k: 'ex', q: 'Quelles sont les variations de $f(x)=3x^2+18x-5$\u00a0?', a: ['Décroissante sur $]-\\infty\\,;-3]$, croissante sur $[-3\\,;+\\infty[$.', 'Minimum $f(-3)=-32$.'] },
  { k: 'meth', q: 'Comment lit-on un extremum sur le tableau de signes de $f\'$\u00a0?', a: ['Là où $f\'$ s’annule en changeant de signe. De $+$ à $-$ c’est un maximum, de $-$ à $+$ un minimum.'] },
  { k: 'form', q: 'Quelle est la dérivée de $\\dfrac{1}{x^n}$\u00a0?', a: ['=-\\dfrac{n}{x^{n+1}}'] }
],
'1s-c7': [
  { k: 'form', q: 'Quelle est l’équation de la tangente à la courbe de $f$ au point d’abscisse $a$\u00a0?', a: ['=y=f\'(a)(x-a)+f(a)'] },
  { k: 'ex', q: 'Dériver $f(x)=3x^2+\\dfrac8x$.', a: ['=f\'(x)=6x-\\dfrac{8}{x^2}'] },
  { k: 'ex', q: 'Équation de la tangente à la courbe de $f(x)=3x^2+\\dfrac8x$ au point d’abscisse $2$\u00a0?', a: ['$f(2)=16$ et $f\'(2)=10$.', '=y=10(x-2)+16=10x-4'] },
  { k: 'ex', q: 'Dériver $f(x)=(x^2+1)(3x-5)$.', a: ['On pose $u=x^2+1$ et $v=3x-5$.', '=f\'(x)=2x(3x-5)+3(x^2+1)=9x^2-10x+3'] },
  { k: 'ex', q: 'Dériver $g(x)=\\dfrac{1}{4x^2+3}$.', a: ['=g\'(x)=-\\dfrac{8x}{(4x^2+3)^2}'] },
  { k: 'ex', q: 'Dériver $h(x)=\\dfrac{4x-7}{2x+4}$.', a: ['=h\'(x)=\\dfrac{4(2x+4)-2(4x-7)}{(2x+4)^2}=\\dfrac{30}{(2x+4)^2}'] },
  { k: 'meth', q: 'Dans la dérivée d’un quotient, faut-il développer le dénominateur $v^2$\u00a0?', a: ['Non, on le garde au carré. Il est positif, le signe de la dérivée est celui du numérateur.'] },
  { k: 'prop', q: 'Quelle condition faut-il pour dériver $\\dfrac uv$ ou $\\dfrac1v$\u00a0?', a: ['$v$ dérivable et $v(x)\\neq0$ sur l’intervalle.'] }
],
'1s-c8': [
  { k: 'ex', q: '$u_0=5$ et $u_{n+1}=u_n+7$. Exprimer $u_n$ en fonction de $n$.', a: ['Suite arithmétique de raison $7$.', '=u_n=5+7n'] },
  { k: 'ex', q: 'Montrer que $u_n=4(n+6)$ définit une suite arithmétique.', a: ['$u_{n+1}-u_n=4(n+7)-4(n+6)=4$, constante, donc arithmétique de raison $4$.'] },
  { k: 'ex', q: 'Pourquoi $v_n=n^2-3$ n’est-elle pas arithmétique\u00a0?', a: ['$v_1-v_0=1$ mais $v_2-v_1=3$, la différence n’est pas constante.'] },
  { k: 'ex', q: 'Quel est le sens de variation de $u_n=3n-6$\u00a0?', a: ['$u_{n+1}-u_n=3>0$, la suite est arithmétique de raison $3$, donc strictement croissante.'] },
  { k: 'meth', q: 'Pour montrer qu’une suite n’est pas arithmétique, que suffit-il de faire\u00a0?', a: ['Trouver deux différences $u_{n+1}-u_n$ qui ne sont pas égales, avec les premiers termes.'] },
  { k: 'demo', q: 'Comment démontre-t-on que $1+2+\\dots+n=\\dfrac{n(n+1)}{2}$\u00a0?', a: ['On écrit $S_n$ à l’endroit puis à l’envers et on additionne terme à terme.', '$2S_n$ contient $n$ termes égaux à $n+1$, donc $2S_n=n(n+1)$.'] },
  { k: 'ex', q: 'Calculer $1+2+\\dots+100$.', a: ['=\\dfrac{100\\times101}{2}=5050'] },
  { k: 'ex', q: 'On gagne 10 le premier jour puis 6 de plus chaque jour. Combien au total sur 50 jours\u00a0?', a: ['=10\\times50+6\\times(1+2+\\dots+49)=500+6\\times1225=7850'] }
],
'1s-c9': [
  { k: 'ex', q: 'Avec $f(x)=x^4$ et $g(x)=4x+2$, exprimer $(f\\circ g)(x)$ et $(g\\circ f)(x)$.', a: ['=(f\\circ g)(x)=(4x+2)^4\\qquad(g\\circ f)(x)=4x^4+2'] },
  { k: 'prop', q: 'A-t-on en général $f\\circ g=g\\circ f$\u00a0?', a: ['Non, l’ordre compte. On applique d’abord la fonction de droite.'] },
  { k: 'ex', q: 'Dériver $f(x)=(2x^2+3x+4)^5$.', a: ['=f\'(x)=5(4x+3)(2x^2+3x+4)^4'] },
  { k: 'ex', q: 'Dériver $f(x)=\\sqrt{x+\\dfrac1x}$.', a: ['=f\'(x)=\\dfrac{1-\\frac{1}{x^2}}{2\\sqrt{x+\\frac1x}}'] },
  { k: 'ex', q: 'Dériver $f(x)=\\left(\\dfrac{x-3}{x}\\right)^4$.', a: ['La fonction intérieure $v(x)=1-\\dfrac3x$ a pour dérivée $\\dfrac{3}{x^2}$.', '=f\'(x)=4\\times\\dfrac{3}{x^2}\\times\\left(\\dfrac{x-3}{x}\\right)^3=\\dfrac{12(x-3)^3}{x^5}'] },
  { k: 'meth', q: 'Comment dériver $f(x)=u\\big(v(x)\\big)$ en pratique\u00a0?', a: ['On repère la fonction intérieure $v$ et la fonction extérieure $u$, puis on multiplie $v\'(x)$ par $u\'$ évaluée en $v(x)$.'] },
  { k: 'ex', q: 'Dériver $f(x)=\\sqrt{3x+1}$.', a: ['=f\'(x)=3\\times\\dfrac{1}{2\\sqrt{3x+1}}=\\dfrac{3}{2\\sqrt{3x+1}}'] },
  { k: 'ex', q: 'Dériver $f(x)=(5x-2)^3$.', a: ['=f\'(x)=5\\times3(5x-2)^2=15(5x-2)^2'] }
],
'1s-c10': [
  { k: 'ex', q: 'Suite géométrique de raison $5$ et $u_0=-2$. Exprimer $u_n$.', a: ['=u_n=-2\\times5^n'] },
  { k: 'ex', q: '$w$ est géométrique de raison $2$ avec $w_4=24$. Exprimer $w_n$ et calculer $w_0$.', a: ['=w_n=24\\times2^{n-4}\\qquad w_0=\\dfrac{24}{2^4}=1{,}5'] },
  { k: 'ex', q: 'Quel est le sens de variation de $c_n=-6\\times8^n$\u00a0?', a: ['$q=8>1$ et $c_0=-6<0$, donc la suite est strictement décroissante.'] },
  { k: 'demo', q: 'Comment démontre-t-on la formule de $1+q+\\dots+q^n$\u00a0?', a: ['On calcule $S-qS$, presque tous les termes s’annulent.', '=(1-q)S=1-q^{n+1}\\donc S=\\dfrac{1-q^{n+1}}{1-q}'] },
  { k: 'ex', q: 'Calculer $1-2+4-8+\\dots-2048$.', a: ['C’est $1+(-2)+\\dots+(-2)^{11}$, il y a 12 termes.', '=\\dfrac{1-(-2)^{12}}{1-(-2)}=\\dfrac{1-4096}{3}=-1365'] },
  { k: 'meth', q: 'Une grandeur augmente de $t\\,\\%$ par an. Quelle suite la modélise\u00a0?', a: ['Une suite géométrique de raison $q=1+\\dfrac{t}{100}$.'] },
  { k: 'ex', q: 'Une prime de 1000 € augmente de 2 % par an. Exprimer $u_n$ et calculer la prime au bout de 8 ans.', a: ['=u_n=1000\\times1{,}02^n\\qquad u_8\\approx1171{,}66'] },
  { k: 'meth', q: 'Comment calculer une somme qui ne commence pas au rang $0$, comme $v_6+\\dots+v_{12}$\u00a0?', a: ['On écrit premier terme $\\times\\dfrac{1-q^{\\text{nb termes}}}{1-q}$, ou on soustrait deux sommes depuis le rang $0$.'] }
],
'1s-c13': [
  { k: 'ex', q: 'On lance deux fois une pièce, +5 € par pile, −2 € par face. Quelles valeurs prend le gain $X$\u00a0?', a: ['$10$ (deux piles), $3$ (un pile, un face) et $-4$ (deux faces).'] },
  { k: 'ex', q: 'Quelle est la loi du gain $X$ dans ce jeu à deux lancers de pièce\u00a0?', a: ['=P(X=10)=\\dfrac14\\qquad P(X=3)=\\dfrac12\\qquad P(X=-4)=\\dfrac14'] },
  { k: 'meth', q: 'Comment calcule-t-on $P(X>3)$ à partir de $P(X\\leqslant3)$\u00a0?', a: ['Par l’événement contraire.', '=P(X>3)=1-P(X\\leqslant3)'] },
  { k: 'ex', q: 'Calculer $E(X)$ si $X$ prend $-2$, $1$, $4$ avec les probabilités $0{,}2$, $0{,}5$, $0{,}3$.', a: ['=E(X)=-0{,}4+0{,}5+1{,}2=1{,}3'] },
  { k: 'ex', q: 'Même loi ($-2$, $1$, $4$ avec $0{,}2$, $0{,}5$, $0{,}3$). Calculer $V(X)$ et $\\sigma(X)$.', a: ['=V(X)=0{,}2\\times3{,}3^2+0{,}5\\times0{,}3^2+0{,}3\\times2{,}7^2=4{,}41', '=\\sigma(X)=2{,}1'] },
  { k: 'prop', q: 'Comment interpréter l’espérance d’un gain $X$\u00a0?', a: ['C’est le gain moyen qu’on peut espérer en répétant le jeu un grand nombre de fois.'] },
  { k: 'prop', q: 'Quand dit-on qu’un jeu est équitable\u00a0?', a: ['Quand l’espérance du gain est nulle, $E(X)=0$.'] },
  { k: 'prop', q: 'Que mesurent la variance et l’écart-type\u00a0?', a: ['La dispersion des valeurs de $X$ autour de son espérance.'] }
],
'1s-c14': [
  { k: 'ex', q: 'Avec $A(1\\,;2)$ et $B(7\\,;4)$, le vecteur $\\vec u\\Coord{3}{1}$ dirige-t-il $(AB)$\u00a0?', a: ['$\\vect{AB}\\Coord{6}{2}=2\\vec u$, les vecteurs sont colinéaires, donc oui.'] },
  { k: 'ex', q: 'Donner un vecteur directeur de la droite $2x+3y-1=0$.', a: ['=\\vec u\\Coord{-3}{2}'] },
  { k: 'ex', q: 'Équation cartésienne de la droite passant par $A(1\\,;2)$ et de vecteur directeur $\\vec w\\Coord{3}{4}$\u00a0?', a: ['Elle est de la forme $4x-3y+c=0$, et $A$ donne $c=2$.', '=4x-3y+2=0'] },
  { k: 'meth', q: 'Comment vérifier qu’un vecteur $\\vec n$ est normal à une droite de vecteur directeur $\\vec u$\u00a0?', a: ['On vérifie que $\\vec n\\cdot\\vec u=0$.'] },
  { k: 'ex', q: '$\\vec m\\Coord{-2}{6}$ est-il normal à la droite de vecteur directeur $\\vec u\\Coord{3}{1}$\u00a0?', a: ['$\\vec m\\cdot\\vec u=-6+6=0$, donc oui.'] },
  { k: 'ex', q: 'Équation cartésienne de la droite passant par $A(2\\,;1)$ et de vecteur normal $\\vec n\\Coord{-1}{2}$\u00a0?', a: ['Elle est de la forme $-x+2y+c=0$, et $A$ donne $c=0$.', '=-x+2y=0'] },
  { k: 'prop', q: 'Si $H$ est le projeté orthogonal de $A$ sur $d$, que peut-on dire de $\\vect{AH}$\u00a0?', a: ['$\\vect{AH}$ est un vecteur **normal** à $d$.'] },
  { k: 'meth', q: 'Comment trouver le projeté orthogonal $H$ d’un point $B$ sur une droite $d$\u00a0?', a: ['On écrit la droite passant par $B$ dirigée par un vecteur normal de $d$, puis on résout le système avec $d$.'] },
  { k: 'ex', q: 'Équation du cercle de centre $B(-2\\,;4)$ et de rayon $10$\u00a0?', a: ['=(x+2)^2+(y-4)^2=100'] },
  { k: 'ex', q: 'Le point $A(6\\,;10)$ est-il sur le cercle $(x+2)^2+(y-4)^2=100$\u00a0?', a: ['$8^2+6^2=64+36=100$, donc oui.'] },
  { k: 'meth', q: 'Comment trouver le centre et le rayon du cercle de diamètre $[AB]$\u00a0?', a: ['Le centre est le milieu de $[AB]$ et le rayon vaut $\\dfrac{AB}{2}$.'] }
]
},

't': {
't-c5': [
  { k: 'meth', q: 'Comment justifier qu’une variable aléatoire suit une loi binomiale\u00a0?', a: ['On répète $n$ fois, de façon identique et indépendante, une épreuve à deux issues, et $X$ compte le nombre de succès.'] },
  { k: 'form', q: 'Si $X\\sim\\mathcal{B}(n,p)$, que vaut $P(X=0)$\u00a0?', a: ['=P(X=0)=(1-p)^n'] },
  { k: 'meth', q: 'Comment calculer la probabilité d’obtenir au moins un succès\u00a0?', a: ['Par l’événement contraire.', '=P(X\\geqslant1)=1-P(X=0)=1-(1-p)^n'] },
  { k: 'ex', q: 'Si $X\\sim\\mathcal{B}(10\\,;0{,}3)$, que valent $E(X)$ et $V(X)$\u00a0?', a: ['=E(X)=10\\times0{,}3=3\\qquad V(X)=10\\times0{,}3\\times0{,}7=2{,}1'] },
  { k: 'form', q: 'Comment calculer $P(X>k)$ avec la calculatrice qui donne $P(X\\leqslant k)$\u00a0?', a: ['=P(X>k)=1-P(X\\leqslant k)'] },
  { k: 'meth', q: 'Comment trouver le plus petit $n$ tel que $1-(1-p)^n\\geqslant0{,}99$\u00a0?', a: ['On résout $(1-p)^n\\leqslant0{,}01$ avec le logarithme (attention, $\\ln(1-p)<0$ change le sens), ou on tabule à la calculatrice.'] }
],
't-c6': [
  { k: 'meth', q: 'Comment rédiger que $f(x)=k$ a une unique solution sur $[a\\,;b]$\u00a0?', a: ['$f$ est continue et strictement monotone sur $[a\\,;b]$, et $k$ est compris entre $f(a)$ et $f(b)$. Par le théorème de la bijection, il existe une unique solution.'] },
  { k: 'ex', q: 'Pourquoi $x^3+x-1=0$ a-t-elle une unique solution sur $[0\\,;1]$\u00a0?', a: ['La fonction est continue et strictement croissante (dérivée $3x^2+1>0$), avec $f(0)=-1<0$ et $f(1)=1>0$.'] },
  { k: 'meth', q: 'Comment obtenir un encadrement de la solution $\\alpha$ d’une équation\u00a0?', a: ['Par balayage à la calculatrice (pas de $0{,}1$, puis $0{,}01$…) ou par dichotomie.'] },
  { k: 'meth', q: 'Comment calculer la limite $\\ell$ d’une suite $u_{n+1}=f(u_n)$ qui converge\u00a0?', a: ['Si $f$ est continue, on résout l’équation $f(\\ell)=\\ell$.'] },
  { k: 'ex', q: '$u_{n+1}=0{,}5u_n+3$ converge. Quelle est sa limite\u00a0?', a: ['On résout $\\ell=0{,}5\\ell+3$.', '=\\ell=6'] },
  { k: 'prop', q: 'Une fonction continue est-elle forcément dérivable\u00a0?', a: ['Non, $x\\mapsto|x|$ est continue en $0$ mais pas dérivable en $0$.'] },
  { k: 'prop', q: 'Comment se traduit, dans un tableau de variation, la continuité et la stricte monotonie\u00a0?', a: ['Par convention, une flèche oblique indique que la fonction est continue et strictement monotone sur l’intervalle.'] }
],
't-c10': [
  { k: 'meth', q: 'Comment vérifier qu’un point appartient à une droite donnée par une représentation paramétrique\u00a0?', a: ['On cherche un **même** réel $t$ qui vérifie les trois équations.'] },
  { k: 'ex', q: 'Représentation paramétrique de $(AB)$ avec $A(1\\,;2\\,;-3)$ et $B(7\\,;2\\,;0)$\u00a0?', a: ['$\\vect{AB}\\vcoord{6\\\\0\\\\3}$ est un vecteur directeur.', '=\\begin{cases}x=1+6t\\\\y=2\\\\z=-3+3t\\end{cases}\\quad t\\in\\R'] },
  { k: 'ex', q: 'Donner un vecteur normal au plan $2x-y+3z+2=0$.', a: ['=\\vec n\\vcoord{2\\\\-1\\\\3}'] },
  { k: 'meth', q: 'Comment vérifier qu’un point appartient à un plan d’équation $ax+by+cz+d=0$\u00a0?', a: ['On remplace $x$, $y$, $z$ par ses coordonnées et on vérifie qu’on obtient $0$.'] },
  { k: 'meth', q: 'Comment savoir si une droite est parallèle à un plan\u00a0?', a: ['Son vecteur directeur est orthogonal au vecteur normal du plan, $\\vec u\\cdot\\vec n=0$.'] },
  { k: 'prop', q: 'Quand deux plans sont-ils parallèles\u00a0?', a: ['Quand leurs vecteurs normaux sont colinéaires.'] },
  { k: 'meth', q: 'Quel vecteur normal prend-on pour le plan passant par $A$ et orthogonal à une droite $\\mathcal{D}$\u00a0?', a: ['Un vecteur directeur de $\\mathcal{D}$.'] },
  { k: 'ex', q: 'Équation du plan passant par $A(3\\,;5\\,;4)$ de vecteur normal $\\vec n\\vcoord{2\\\\-1\\\\2}$\u00a0?', a: ['$2x-y+2z+d=0$ et $A$ donne $d=-9$.', '=2x-y+2z-9=0'] }
],
't-c11': [
  { k: 'ex', q: 'Résoudre $\\cos(x)=\\dfrac{\\sqrt3}{2}$ dans $[-\\pi\\,;\\pi]$.', a: ['=x=\\dfrac\\pi6\\quad\\text{ou}\\quad x=-\\dfrac\\pi6'] },
  { k: 'ex', q: 'Résoudre $\\cos(x)>\\dfrac{\\sqrt2}{2}$ dans $[-\\pi\\,;\\pi]$.', a: ['=x\\in\\left]-\\dfrac\\pi4\\,;\\dfrac\\pi4\\right['] },
  { k: 'ex', q: 'Résoudre $\\sin(x)\\leqslant\\dfrac{\\sqrt3}{2}$ dans $[-\\pi\\,;\\pi]$.', a: ['=x\\in\\left[-\\pi\\,;\\dfrac\\pi6\\right]\\cup\\left[\\dfrac{5\\pi}6\\,;\\pi\\right]'] },
  { k: 'prop', q: 'Quelles sont les variations de cosinus sur $[0\\,;\\pi]$ et de sinus sur $\\left[-\\dfrac\\pi2\\,;\\dfrac\\pi2\\right]$\u00a0?', a: ['Cosinus est décroissante sur $[0\\,;\\pi]$, sinus est croissante sur $\\left[-\\dfrac\\pi2\\,;\\dfrac\\pi2\\right]$.'] },
  { k: 'meth', q: 'Pourquoi peut-on étudier cosinus seulement sur $[0\\,;\\pi]$\u00a0?', a: ['Elle est paire, on complète par symétrie sur $[-\\pi\\,;0]$, puis elle est $2\\pi$-périodique.'] },
  { k: 'ex', q: 'Montrer que $f(x)=1+\\cos(2x)$ est $\\pi$-périodique.', a: ['=f(x+\\pi)=1+\\cos(2x+2\\pi)=1+\\cos(2x)=f(x)'] },
  { k: 'ex', q: 'Dériver $f(x)=1+\\cos(2x)$.', a: ['=f\'(x)=-2\\sin(2x)'] },
  { k: 'ex', q: 'Dériver $f(x)=\\sin(3x+1)$.', a: ['=f\'(x)=3\\cos(3x+1)'] }
],
't-c14': [
  { k: 'ex', q: '$E(X)=5$ et $V(X)=4$. Que valent $E(2X+3)$ et $V(2X+3)$\u00a0?', a: ['=E(2X+3)=13\\qquad V(2X+3)=4\\times4=16'] },
  { k: 'prop', q: 'Que valent $V(-X)$ et $V(X+b)$\u00a0?', a: ['$V(-X)=V(X)$ et $V(X+b)=V(X)$, une translation ne change pas la dispersion.'] },
  { k: 'form', q: 'Que vaut $\\sigma(aX+b)$\u00a0?', a: ['=\\sigma(aX+b)=|a|\\,\\sigma(X)'] },
  { k: 'demo', q: 'Comment retrouver $E(X)=np$ pour $X\\sim\\mathcal{B}(n,p)$\u00a0?', a: ['$X=X_1+\\dots+X_n$ avec des $X_i$ de Bernoulli, $E(X_i)=p$, et par linéarité $E(X)=np$.'] },
  { k: 'demo', q: 'Comment retrouver $V(X)=np(1-p)$ pour $X\\sim\\mathcal{B}(n,p)$\u00a0?', a: ['Les $X_i$ sont indépendantes avec $V(X_i)=p(1-p)$, donc les variances s’additionnent.'] },
  { k: 'form', q: 'Que vaut $\\sigma(M_n)$ pour un échantillon de taille $n$\u00a0?', a: ['=\\sigma(M_n)=\\dfrac{\\sigma(X)}{\\sqrt n}'] }
],
't-c15': [
  { k: 'ex', q: '$E(X)=22$ et $V(X)=65$. Que valent $E(M_{50})$ et $V(M_{50})$\u00a0?', a: ['=E(M_{50})=22\\qquad V(M_{50})=\\dfrac{65}{50}=1{,}3'] },
  { k: 'ex', q: 'Avec $V(M_{50})=1{,}3$, majorer $P\\big(|M_{50}-22|\\geqslant3\\big)$.', a: ['Par Bienaymé-Tchebychev appliquée à $M_{50}$.', '=P\\big(|M_{50}-22|\\geqslant3\\big)\\leqslant\\dfrac{1{,}3}{9}=\\dfrac{13}{90}'] },
  { k: 'ex', q: 'En déduire une minoration de $P(19<M_{50}<25)$.', a: ['=P(19<M_{50}<25)\\geqslant1-\\dfrac{13}{90}=\\dfrac{77}{90}\\approx0{,}856'] },
  { k: 'meth', q: 'Comment trouver $n$ pour que $P\\big(|M_n-E(X)|\\geqslant\\delta\\big)<\\alpha$\u00a0?', a: ['On cherche $n$ tel que $\\dfrac{V(X)}{n\\delta^2}<\\alpha$, soit $n>\\dfrac{V(X)}{\\alpha\\,\\delta^2}$.'] },
  { k: 'ex', q: 'Avec $V(X)=65$ et $\\delta=3$, à partir de quel $n$ a-t-on $\\dfrac{V(X)}{n\\delta^2}<0{,}01$\u00a0?', a: ['$n>\\dfrac{65}{0{,}09}\\approx722{,}2$, donc à partir de $n=723$.'] },
  { k: 'prop', q: 'Que donne Bienaymé-Tchebychev avec $\\delta=k\\,\\sigma(X)$\u00a0?', a: ['=P\\big(|X-E(X)|\\geqslant k\\sigma\\big)\\leqslant\\dfrac{1}{k^2}'] },
  { k: 'prop', q: 'L’inégalité de Bienaymé-Tchebychev donne-t-elle une valeur exacte\u00a0?', a: ['Non, seulement une majoration, souvent assez grossière.'] }
]
}
};
