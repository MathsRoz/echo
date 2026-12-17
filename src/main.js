/* Écho, point d'entrée : styles, modules de l'app, puis premier affichage. */

/* polices et formules */
import '@fontsource/figtree/400.css';
import '@fontsource/figtree/500.css';
import '@fontsource/figtree/700.css';
import 'katex/dist/katex.min.css';

/* styles, dans l'ordre de la cascade (les derniers complètent les premiers) */
import './styles/base.css';
import './styles/entete.css';
import './styles/graphique.css';
import './styles/fiches.css';
import './styles/revision.css';
import './styles/theme.css';
import './styles/ordinateur.css';
import './styles/serie.css';
import './styles/sans-contours.css';
import './styles/album.css';

/* modules ; chacun branche ses propres événements à son chargement */
import { S, FN, avail } from './js/etat.js';
import { render, applyHash } from './js/app.js';
import { list } from './js/fonctions/fiche.js';
import './js/fonctions/graphique.js';
import './js/aujourdhui.js';
import './js/chapitres.js';
import './js/album/rendu.js';

/* premier affichage, en tenant compte d'un lien direct (#…) */
if (FN[S.fi].lv > S.lv) S.fi = FN.indexOf(avail()[0]);
applyHash();
render();
const a0 = list.querySelector('.prop.on');
if (a0) a0.scrollIntoView({ block: 'center' });
