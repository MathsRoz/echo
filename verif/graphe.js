/* Le graphique d'une seule carte, dessiné par le code de l'app, dans un cadre de l'atelier.
   La page est celle de l'app (voir serveur.js), réduite à son graphique. */
import '@fontsource/figtree/400.css';
import '@fontsource/figtree/500.css';
import '@fontsource/figtree/700.css';
import 'katex/dist/katex.min.css';
import '../src/styles/base.css';
import '../src/styles/graphique.css';
import '../src/styles/fiches.css';
import '../src/styles/revision.css';
import '../src/styles/theme.css';
import '../src/styles/sans-contours.css';
import './graphe.css';
import '../src/js/app.js';
import { chCards, setScene } from '../src/js/cartes.js';
import { S } from '../src/js/etat.js';
import { renderFx, renderParam } from '../src/js/fonctions/curseurs.js';
import { draw } from '../src/js/fonctions/graphique.js';

const d = new URLSearchParams(location.search),
  L = chCards(d.get('ch')),
  i = L.findIndex(c => c.id === d.get('id'));
/* comme une carte ouverte dans l'onglet Chapitres : illustration et point attendu visibles */
Object.assign(S, { top: 'chap', chap: d.get('ch'), cc: i });
setScene(L[i]);
if (S.scnF) {
  renderParam();
  renderFx();
  draw();
}

/* la molette fait défiler la liste ; avec Ctrl, elle zoome */
addEventListener('wheel', e => e.ctrlKey || e.stopImmediatePropagation(), { capture: true });
/* après un geste, la carte reprend la main, pour garder les raccourcis clavier de l'atelier */
addEventListener('pointerup', () =>
  setTimeout(() => parent.postMessage('graphe', location.origin)),
);

/* une correction de texte ne change pas le graphique : inutile de le recharger */
import.meta.hot?.on('vite:beforeFullReload', p => {
  if (/src\/donnees\//.test((p.triggeredBy || '').replace(/\\/g, '/'))) p.path = '/aucune.html';
});
