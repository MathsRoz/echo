/* Figures des réponses : un fichier SVG par figure dans src/donnees/figures/.
   Elles viennent des cours en LaTeX ; leurs couleurs suivent le thème de l'app. */
const F = import.meta.glob('../donnees/figures/*.svg', {
  query: '?raw',
  import: 'default',
  eager: true,
});
export const figure = nom => F[`../donnees/figures/${nom}.svg`];
