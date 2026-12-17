/* Point d'entrée des données : rassemble les fichiers de contenu pour le reste de l'app. */
import contenu from './contenu.js';
import programme from './programme.js';
import cours2de from './cours_2nde.js';
import cours1re from './cours_1spe.js';
import coursTle from './cours_tle.js';
import questions2de from './questions_2nde.js';
import questions1re from './questions_1spe.js';
import questionsTle from './questions_tle.js';
import questionsPlus from './questions_plus.js';
import album from './album.js';

/* fonctions usuelles (onglet Fonctions) */
export const FN = contenu.FN;
/* cartes interactives de Terminale (QCM, vrai/faux, ordre, graphique) */
export const PG = programme;
/* niveaux et chapitres, générés à partir des cours LaTeX */
export const NIVEAUX = [cours2de, cours1re, coursTle];

/* cartes rédigées, par niveau puis par chapitre ; les cartes d'application
   (questions_plus.js) s'ajoutent à la fin du chapitre correspondant */
export const QUESTIONS = { '2d': questions2de, '1s': questions1re, t: questionsTle };
for (const [n, chs] of Object.entries(questionsPlus)) {
  QUESTIONS[n] ||= {};
  for (const [c, cartes] of Object.entries(chs)) QUESTIONS[n][c] = (QUESTIONS[n][c] || []).concat(cartes);
}

/* cartes à collectionner */
export const ALBUM = album;
