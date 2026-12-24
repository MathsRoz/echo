# Écho

Application de révision gamifiée des mathématiques pour le lycée (Seconde, Première et Terminale spécialité).

Elle marche sur téléphone et sur ordinateur, sans compte ni serveur : la progression est enregistrée dans le navigateur de l'élève.

## Ce que fait l'app

- **Aujourd'hui** : la révision du jour en répétition espacée, inspirée de SM-2 (Anki), avec une série de jours consécutifs.
- **Chapitres** : toutes les cartes de révision, rangées par niveau et par chapitre du cours.
- **Album** : 173 cartes à collectionner, gagnées par la régularité et jamais par les bonnes réponses.

## Démarrer

Il faut [Node.js](https://nodejs.org/).

```
npm install      # une seule fois
npm run dev      # app sur http://localhost:5173, mise à jour à chaque enregistrement
```

| Commande | Rôle |
|---|---|
| `npm run dev` | Lancer l'app pendant le travail |
| `npm run verif` | Ouvrir l'atelier de vérification des cartes de révision |
| `npm run build` | Construire la version à mettre en ligne, dans `dist/` |
| `npm run preview` | Tester la version construite |
| `npm run format` | Remettre le code en forme (Prettier) |

Ouvrir `index.html` par un double-clic ne marche pas : il faut passer par `npm run dev`.

## Mise en ligne

Lancer `npm run build`, puis déposer **le contenu de `dist/`** sur n'importe quel hébergement statique. Les chemins sont relatifs, donc un sous-dossier convient, par exemple `mathsroz.fr/echo/`.

## Organisation

```
index.html        structure de la page
src/main.js       point d'entrée
src/js/           code, en modules ES (onglets, graphique, album…)
src/styles/       styles, un fichier par partie
verif/            atelier de vérification des cartes (absent de la version en ligne)
src/donnees/      contenu : cours, questions, fonctions, cartes de l'album
```

Le fonctionnement détaillé est décrit dans [Écho - fonctionnement.md](Écho%20-%20fonctionnement.md) : règles de révision et de l'album, ajout de contenu, réglages.

## Technique

Vite, JavaScript sans framework, [KaTeX](https://katex.org/) pour les formules.

## Licence

[MIT](LICENSE)
