# Écho, fonctionnement de l'application

Écho est une application web de révision des mathématiques pour le lycée (Seconde, Première, Terminale). Elle marche sur téléphone et sur ordinateur, sans compte ni serveur. Toute la progression est enregistrée dans le navigateur de l'élève.

Elle a quatre onglets.

| Onglet | Rôle |
|---|---|
| **Aujourd'hui** | La révision du jour, en répétition espacée, et la série de jours consécutifs |
| **Chapitres** | Toutes les cartes de révision, rangées par niveau et par chapitre du cours |
| **Fonctions** | Les propriétés des fonctions usuelles, illustrées sur la courbe |
| **Album** | Les cartes à collectionner, gagnées en révisant |

---

## 1. Révision du jour (onglet Aujourd'hui)

### Principe
Chaque carte pose une vraie question courte sur une seule notion (définition, propriété, théorème, méthode, formule). L'élève cherche la réponse de tête, retourne la carte, puis note sa réponse.

| Note | Effet |
|---|---|
| **Raté** | La carte revient plus loin dans la même séance, et repart du début |
| **Difficile** | Elle revient bientôt |
| **Bien** | Elle revient plus tard |
| **Facile** | Elle revient beaucoup plus tard |

Sous chaque bouton, l'application affiche dans combien de temps la carte reviendra.

### Types de cartes
- **Carte à retourner** : une question, puis la réponse.
- **Vrai ou faux**.
- **QCM**.
- **Remettre dans l'ordre** : les étapes d'une démonstration.
- **Graphique** : placer un point sur une courbe.

Pour le vrai/faux, le QCM, l'ordre et le graphique, l'application corrige elle-même la réponse.

### Calcul des intervalles (répétition espacée)
L'algorithme est inspiré de SM-2, celui d'Anki.
- **Première révision** : la carte revient dans 1 jour, ou dans 4 jours si elle est notée Facile.
- **Deuxième révision** : Difficile 2 jours, Bien 3 jours, Facile 6 jours.
- **Révisions suivantes** : on multiplie l'intervalle précédent par un facteur de facilité.
  - Le facteur part de 2,5.
  - Il baisse de 0,2 après un Raté et de 0,15 après un Difficile, sans descendre sous 1,3.
  - Il monte de 0,15 après un Facile.
- Une carte est **acquise** quand elle ne revient pas avant 3 semaines.

### Réglages
- **Niveau** : Seconde, Première ou Terminale.
- **Chapitres à réviser** : l'élève coche ceux qu'il veut. Par défaut, ce sont les 6 premiers chapitres du niveau.
- **Nouvelles cartes par jour** : 10 par défaut, entre 5 et 50.

### Raccourcis clavier (ordinateur)
- `Espace` : retourner la carte.
- `1` `2` `3` `4` : noter la carte.
- `V` / `F` : répondre vrai ou faux.
- `Entrée` : continuer.

### Anti-triche
Une carte retournée moins de **1,2 seconde** après son affichage, ou notée moins de **0,7 seconde** après l'affichage de la réponse, **ne compte pas**.
- Elle revient un peu plus loin dans la séance, et sa progression ne change pas.
- Elle ne compte pas pour l'objectif du jour.
- Un message demande de prendre le temps de lire la réponse.

---

## 2. Série de jours consécutifs

Un jour est **validé** quand l'élève a révisé **10 cartes**, ou terminé toute la révision prévue ce jour-là.

- Le compteur de série (la flamme dans l'en-tête) compte les jours validés d'affilée.
- Le record est conservé.
- La semaine en cours s'affiche jour par jour.
- Les **paliers** sont à 3, 7, 14, 30, 50, 100, 200 et 365 jours.

---

## 3. Chapitres

Les cartes sont rangées dans l'ordre des chapitres du cours. On peut :
- ouvrir un chapitre et consulter toutes ses cartes avec leur réponse ;
- lancer une révision de tout le chapitre (« Réviser les N cartes ») ;
- voir la progression : cartes vues et cartes acquises.

Sur ordinateur, la liste des chapitres du niveau reste affichée à côté de la carte ouverte.

---

## 4. Fonctions

Fiches des fonctions usuelles et des suites :
- affine, carré, inverse, racine, cube ;
- second degré, sous ses trois formes, développée, canonique et factorisée ;
- exponentielle, logarithme, cosinus, sinus, puissances…

Pour chaque fonction :
- On choisit la fonction avec le **menu** (ou les flèches ‹ ›), et le niveau avec 2de / 1re / Tle.
- **Chaque propriété est illustrée sur la courbe** quand on la touche : limites, variations, tableau de variations, tangente, symétries…
- Les **curseurs** modifient les paramètres. Pour le second degré, ils s'adaptent à la forme choisie : $a, b, c$ ; $a, \alpha, \beta$ ; ou $a, x_1, x_2$.
- Le bouton **●** affiche un point mobile sur la courbe, **⟲** recentre la vue. On peut déplacer et zoomer le graphique.
- Certaines fiches proposent des exercices en bas de page.

---

## 5. Album de cartes à collectionner

### Contenu
**159 cartes en 12 séries** :

| Séries |
|---|
| Mathématiciens, Théorèmes, Nombres, Courbes et figures |
| Solides, Paradoxes, Énigmes, Instruments |
| Symboles, Bestiaire des erreurs, Méthodes de démonstration, Maths dans la nature |

Chaque carte a :
- une **illustration**, souvent animée quand on l'ouvre (solides en 3D, constructions du flocon de Koch, de la courbe du dragon et du triangle de Sierpinski, hypercube en 4D…) ;
- un recto avec une courte description ;
- un **dos** avec une anecdote. On le voit en touchant la carte.

**Raretés** : commune, rare (bleu), épique (violet) et légendaire (or). Les épiques et les légendaires ont un reflet holographique et un néon animé.

**Titres** : compléter une série donne un titre, par exemple « Chasseur de monstres » pour le bestiaire.

### Gagner des paquets
Les paquets dépendent de la **régularité**, jamais des bonnes réponses.

| Événement | Récompense |
|---|---|
| Première ouverture de l'album | 1 paquet de bienvenue |
| Objectif du jour atteint | 1 paquet du jour (une seule fois par jour) |
| Tous les 5 jours d'affilée (5, 10, 15… jours) | 1 paquet bonus de série en plus, tiré comme un paquet normal |
| Palier de série atteint (3, 7, 14… jours) | 1 paquet doré en plus (une seule fois par palier) |

Un même jour peut donc rapporter jusqu'à trois paquets, par exemple le 30e jour d'affilée : paquet du jour, paquet bonus et paquet doré. L'encadré de la série indique quand tombe le prochain paquet bonus.

### Contenu d'un paquet
Un paquet contient **4 cartes**. À l'ouverture, elles sont disposées en 2 × 2.

| Paquet | Chances par carte |
|---|---|
| Normal (du jour, bonus, bienvenue, acheté) | 70 % commune, 22 % rare, 7 % épique, 1 % légendaire |
| Doré | La dernière carte est forcément épique (80 %) ou légendaire (20 %). Les trois autres sont tirées avec 40 % commune, 40 % rare, 15 % épique, 5 % légendaire |

Tant qu'il manque des cartes communes, rares ou épiques, **chaque paquet contient au moins une carte nouvelle**. Si les 4 cartes tirées sont déjà possédées, la moins rare est remplacée par une carte manquante, jamais légendaire. Les légendaires ne s'obtiennent que par le tirage ou la fabrication.

### Poussière
| | Commune | Rare | Épique | Légendaire |
|---|---|---|---|---|
| Un doublon rapporte | 5 | 15 | 40 | 100 |
| Fabriquer cette carte coûte | 40 | 100 | 200 | 400 |

Avec **80 poussières**, on achète un paquet. On peut aussi fabriquer une carte manquante précise en la touchant dans l'album.

### Cartes liens
Six cartes spéciales se débloquent toutes seules quand on réunit certaines cartes.

| Carte lien | Cartes à réunir |
|---|---|
| Identité d'Euler | Euler, e, i, π |
| Les cinq solides de Platon | les 5 solides de Platon |
| Les visages de l'infini | Infini, Hôtel de Hilbert, Achille et la tortue, Flocon de Koch |
| La suite de Fibonacci | Fibonacci, Nombre d'or, Tournesol, Spirale logarithmique |
| La tombe d'Archimède | Archimède, Sphère, Cylindre, Pi |
| Naissance de l'informatique | Pascaline, Ada Lovelace, Alan Turing, Machine de Turing |

### Trophées de chapitre
Un trophée par chapitre, obtenu quand **toutes les cartes de révision du chapitre sont acquises**.

### Aperçu
Le bouton **« Aperçu de toutes les cartes »**, en bas de l'album, affiche les 159 cartes et les liens sans modifier la collection.

---

## 6. Enregistrement de la progression

Tout est stocké dans le navigateur, dans le `localStorage`. Le nom de chaque clé commence par `allure.`, l'ancien nom de l'app, pour ne pas perdre la progression déjà enregistrée.

| Clé | Contenu |
|---|---|
| `allure.srs1` | État de chaque carte de révision, réglages du jour, jours validés, record de série |
| `allure.album` | Collection, poussière, paquets en attente, liens, trophées |
| `allure.v2` | Niveau choisi dans l'onglet Fonctions |
| `allure.theme` | Thème clair ou sombre |

**Transférer sa progression.** Dans Aujourd'hui, « Sauvegarder ou transférer ma progression » donne un **code à copier**, qui contient la révision et l'album. On le colle sur un autre appareil ou une autre adresse avec « Restaurer ».

**Limites**
- La progression est liée au navigateur **et** à l'adresse du site. Vider les données du navigateur l'efface.
- Comme tout est local, un élève averti peut modifier ses données. Ce n'est pas gênant pour une collection personnelle, mais ce serait un problème pour des échanges entre élèves.

---

## 7. Fichiers

L'app est un projet **Vite** en JavaScript, sans framework, organisé en modules ES.

```
index.html              la structure de la page (en-tête, graphique, zones des onglets)
vite.config.js          la configuration de Vite
package.json            les dépendances et les commandes
src/
  main.js               le point d'entrée : charge les styles, les modules, puis affiche l'app
  js/                   le code
  styles/               les styles
  donnees/              le contenu (cours, questions, fonctions, album)
```

**Le code, `src/js/`**

| Fichier | Rôle |
|---|---|
| `app.js` | Navigation entre les onglets, mise en page, thème, liens directs (`#…`) |
| `etat.js` | L'état de l'app et son enregistrement dans le navigateur |
| `util.js` | Outils communs : rendu des formules, formats de nombres, dates |
| `serie.js` | Série de jours, objectif du jour, paliers, messages |
| `cartes.js` | Les cartes de révision et la répétition espacée |
| `aujourdhui.js` | L'onglet Aujourd'hui : la séance, la notation, l'anti-triche |
| `chapitres.js` | L'onglet Chapitres |
| `fonctions/fiche.js` | L'onglet Fonctions : menu, curseurs, propriétés |
| `fonctions/graphique.js` | Le graphique : tracé, illustrations, animations, gestes |
| `fonctions/tableau.js` | Les tableaux de signes et de variations |
| `album/collection.js` | L'album : collection, paquets, poussière, liens, trophées |
| `album/rendu.js` | L'album : affichage, grande carte, ouverture des paquets |

**Les styles, `src/styles/`**

Un fichier par partie : `base`, `entete`, `graphique`, `fiches`, `revision`, `theme`, `ordinateur`, `serie`, `sans-contours`, `album`. Ils sont chargés dans cet ordre par `main.js` : un fichier peut compléter les précédents.

**Le contenu, `src/donnees/`**

| Fichier | Rôle |
|---|---|
| `index.js` | Rassemble les fichiers ci-dessous pour le reste de l'app |
| `contenu.js` | Les fonctions usuelles, leurs propriétés, curseurs, exercices |
| `cours_2nde.js`, `cours_1spe.js`, `cours_tle.js` | Les niveaux et chapitres, générés à partir des cours LaTeX |
| `questions_2nde.js`, `questions_1spe.js`, `questions_tle.js` | Les cartes de révision rédigées, par chapitre |
| `questions_plus.js` | Les cartes d'application ajoutées aux chapitres |
| `programme.js` | Les cartes interactives (QCM, vrai/faux, ordre, graphique) |
| `album.js` | Les cartes à collectionner, leurs illustrations, les liens |

Chaque fichier de contenu commence par `export default`. Les fichiers `cours_*.js` sont produits par `tools/tex2cartes.py`. Ce script doit donc écrire `export default {` en tête de fichier et `};` à la fin.

**KaTeX** et la police **Figtree** sont installés avec npm et intégrés à l'app. Aucune connexion n'est nécessaire.

---

## 8. Modifier ou ajouter du contenu

### Une carte de révision
Dans `questions_<niveau>.js`, sous l'identifiant du chapitre :

```js
{ k: 'prop', q: 'Quel est le sens de variation de la fonction carré sur [0 ; +∞[ ?',
  a: ['Elle est strictement croissante sur $[0\\,;+\\infty[$.'] },
```

- `k` est le type : `def`, `prop`, `thm`, `meth`, `form`…
- `q` est la question, `a` la liste des lignes de la réponse.
- Les formules s'écrivent entre `$…$`. Une ligne qui commence par `=` est un calcul centré.
- Règles de style suivies jusqu'ici :
  - une seule notion par carte ;
  - pas de deux-points ;
  - les limites toujours avec la notation lim, jamais avec une flèche ;
  - les suites en notation indicielle $u_n$.
- **Attention** : l'identifiant d'une carte est calculé à partir du texte de sa question. Modifier la question remet sa progression à zéro chez les élèves.

### Une carte de l'album
Dans `album.js`, ajouter un objet à la liste des cartes. Une nouvelle carte se place **à la fin** de la liste, pour ne pas changer les numéros existants.

```js
{t:'nb', r:1, n:'Nom de la carte', f:{tex:R`\sqrt3`, big:1},
 d:R`Texte du recto.`, b:R`Anecdote du dos.`},
```

- `t` est la série : `math`, `thm`, `nb`, `crb`, `sol`, `par`, `eni`, `ins`, `sym`, `err`, `met` ou `nat`.
- `r` est la rareté : 0 commune, 1 rare, 2 épique, 3 légendaire.
- `f` est l'illustration :
  - `tex` : une formule (`big:1` pour la grossir) ;
  - `bad` : une formule fausse, pour le bestiaire ;
  - `svg` : un dessin de la liste des dessins ;
  - `crb` : une courbe ;
  - `sol` : un solide 3D.

### Réglages modifiables

| Constante | Fichier | Valeur | Rôle |
|---|---|---|---|
| `OBJ` | `src/js/serie.js` | 10 | Cartes à réviser pour valider un jour |
| `PAL` | `src/js/serie.js` | 3, 7, 14, 30, 50, 100, 200, 365 | Paliers de série |
| `VITE` | `src/js/aujourdhui.js` | 1200, 700 | Seuils de l'anti-triche, en millisecondes |
| `DUST` | `src/js/album/collection.js` | 5, 15, 40, 100 | Poussière par doublon selon la rareté |
| `CRAFT` | `src/js/album/collection.js` | 40, 100, 200, 400 | Prix de fabrication d'une carte |
| `PACKP` | `src/js/album/collection.js` | 80 | Prix d'un paquet en poussière |
| `NCART` | `src/js/album/collection.js` | 4 | Cartes par paquet |
| `BONUS` | `src/js/album/collection.js` | 5 | Un paquet bonus tous les N jours d'affilée |

---

## 9. Travailler sur l'app et la mettre en ligne

### Sur l'ordinateur
La première fois, installer les dépendances :

```
npm install
```

Puis, pour travailler :

```
npm run dev
```

Pour remettre le code en forme après une modification (Prettier) :

```
npm run format
```

Les fichiers de contenu (`src/donnees/`) ne sont pas touchés par cette commande.

L'app s'ouvre à l'adresse indiquée, par exemple `http://localhost:5173`. Elle se met à jour à chaque enregistrement d'un fichier. Ouvrir `index.html` par un double-clic ne marche plus : il faut passer par `npm run dev`.

### Mise en ligne
1. Construire l'app :
   ```
   npm run build
   ```
   Le résultat est dans le dossier `dist/`. Pour le vérifier avant de le déposer, lancer `npm run preview`.
2. Déposer **le contenu de `dist/`** sur l'hébergement, par exemple dans `mathsroz.fr/echo/`. Les chemins sont relatifs, donc n'importe quel sous-dossier convient.

Il n'y a ni base de données ni réglage serveur. Pour une mise à jour, relancer `npm run build` et remplacer tout le contenu du dossier en ligne par celui de `dist/`. Les noms des fichiers changent à chaque version : les élèves reçoivent toujours la dernière.

La progression des élèves n'est pas touchée, tant que l'adresse du site reste la même.

### Liens directs
On peut partager une adresse qui ouvre directement une partie de l'app.

| Adresse | Ouvre |
|---|---|
| `#aujourdhui` | La révision du jour |
| `#chapitres` | La liste des chapitres |
| `#ch-t-c7` | Un chapitre précis (ici le chapitre 7 de Terminale) |
| `#cartes` | L'album |
| `#ln` ou `#ln-der` | La fiche d'une fonction, ou une de ses propriétés |
