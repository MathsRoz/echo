import { defineConfig } from 'vite';
import verif from './verif/serveur.js';

export default defineConfig({
  // Chemins relatifs : dist/ peut être déposé dans n'importe quel sous-dossier
  // d'un site (par exemple mathsroz.fr/echo/).
  base: './',
  // atelier de vérification des cartes (npm run verif), absent de la version construite
  plugins: [verif()],
  build: {
    // les données (cours, questions, album) pèsent lourd, c'est normal
    chunkSizeWarningLimit: 900,
    rollupOptions: {
      output: {
        // trois fichiers séparés : KaTeX, les données, le code de l'app.
        // Une mise à jour du code ne fait pas retélécharger le reste.
        manualChunks(id) {
          if (id.includes('node_modules/katex')) return 'katex';
          if (id.includes('/src/donnees/')) return 'donnees';
        },
      },
    },
  },
});
