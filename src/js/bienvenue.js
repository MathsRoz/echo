/* Première ouverture : la classe, les chapitres vus en ce moment, le principe, puis la première séance. */
import { packH } from './album/paquet.js';
import { NIV, actCh, basculer, duJour, reviserJour } from './cartes.js';
import { S, saveSrs } from './etat.js';
import { domaine, jeuH, nomCourt, rayons } from './jeux.js';
import { RETOUR, esc } from './util.js';

/* étape affichée ; S.srs.bv vaut 0 pendant le parcours, 1 quand il est fini */
let etape = 1;
/* jamais révisé et rien choisi : les élèves qui utilisent déjà Écho ne voient pas ce parcours */
export const nouveau = () =>
  S.srs.bv !== 1 &&
  !Object.keys(S.srs.st).length &&
  !Object.keys(S.srs.jours || {}).length &&
  (S.srs.bv === 0 || !Object.values(S.srs.act || {}).some(l => l.length));

const icone = d =>
    `<svg viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${d}</svg>`,
  LIRE = icone(
    '<rect x="9" y="6" width="30" height="36" rx="6"/><path d="M19 19a5 5 0 1 1 7 4.5c-1.500.8-2 1.700-2 3.500M24 33v.2"/>',
  ),
  RETOURNER = icone(
    '<rect x="6" y="12" width="21" height="28" rx="5"/><path d="M33 40h4a5 5 0 0 0 5-5V17a5 5 0 0 0-5-5h-4M20 6h10l-4-4M30 6l-4 4"/>',
  ),
  REVENIR = icone('<path d="M40 24a16 16 0 1 1-5-11.500M40 7v8h-8M24 15v10l6 4"/>');

/* un jeu d'un domaine différent pour illustrer chaque classe */
const image = n => {
  const d = { '2d': 'g', '1s': 'p', t: 'a' }[n.id];
  return jeuH((n.chapitres.find(c => domaine(c.id) === d) || n.chapitres[0]).id);
};
const suite = n =>
  n ? `Continuer avec ${n} chapitre${n > 1 ? 's' : ''}` : 'Choisissez au moins un chapitre';
const tete = () =>
  `<div class="bvt">${etape > 1 ? `<button class="tog bret" data-bv="retour">${RETOUR}Retour</button>` : ''}<div class="bvp" role="img" aria-label="Étape ${etape} sur 3">${[1, 2, 3].map(i => `<i${i <= etape ? ' class="on"' : ''}></i>`).join('')}</div></div>`;

const ecrans = {
  1: () =>
    `<h2>Révisez les maths, dix cartes par jour</h2><p>Écho choisit chaque jour les bonnes cartes à revoir. Pour commencer, vous êtes en quelle classe ?</p><div class="bvc">${NIV.map(
      n =>
        `<button data-bvn="${n.id}"><span aria-hidden="true">${image(n)}</span>${esc(n.niveau)}</button>`,
    ).join(
      '',
    )}</div><details class="sv"><summary>J’ai déjà un code de sauvegarde</summary><textarea id="imp" aria-label="Code de sauvegarde" placeholder="Collez votre code ici"></textarea><div class="acts"><button class="act" data-imp>Restaurer</button><span id="impm" class="prog" role="status"></span></div></details>`,
  2: () => {
    const T = actCh();
    return `<h2>Que <span class="nc">voyez-vous</span> en classe ?</h2><p>Touchez un ou plusieurs chapitres. Vous pourrez changer à tout moment.</p><div class="bvj${T.length ? ' choix' : ''}">${rayons()
      .flatMap(r => r.chs)
      .map(
        ch =>
          `<button data-bvc="${ch}" aria-pressed="${T.includes(ch)}" aria-label="${esc(nomCourt(ch))}">${jeuH(ch)}<b aria-hidden="true"></b></button>`,
      )
      .join(
        '',
      )}</div><div class="bvf"><button class="big" data-bv="suite"${T.length ? '' : ' disabled'}>${suite(T.length)}</button></div>`;
  },
  3: () =>
    `<h2>Vos ${duJour().nw.length} premières cartes sont prêtes</h2><ol class="bvl"><li>${LIRE}<span>Lisez la question et cherchez la réponse de tête.</span></li><li>${RETOURNER}<span>Retournez la carte et dites si vous saviez.</span></li><li>${REVENIR}<span>Les cartes ratées reviennent vite, les autres plus tard.</span></li><li>${packH({ k: 'j' })}<span>Après dix cartes, vous gagnez un paquet de cartes à collectionner.</span></li></ol><div class="bvf"><button class="big" data-bv="go">Commencer</button></div>`,
};
export function bienvenueH() {
  if (S.srs.bv !== 0) {
    S.srs.bv = 0;
    saveSrs();
  }
  if (etape === 3 && !actCh().length) etape = 2;
  return `<section class="bv bv${etape}">${tete()}${ecrans[etape]()}</section>`;
}
/* clic dans le parcours ; renvoie vrai s'il est traité */
export function clicBienvenue(b, T) {
  const aller = n => {
    etape = n;
    T.innerHTML = bienvenueH();
    scrollTo(0, 0);
    const h = T.querySelector('h2');
    h.tabIndex = -1;
    h.focus({ preventScroll: true });
    return true;
  };
  if (b.dataset.bvn) {
    S.srs.niv = b.dataset.bvn;
    saveSrs();
    return aller(2);
  }
  if (b.dataset.bvc) {
    b.setAttribute('aria-pressed', basculer(b.dataset.bvc));
    const n = actCh().length,
      s = T.querySelector('[data-bv="suite"]');
    b.parentNode.classList.toggle('choix', !!n);
    s.disabled = !n;
    s.textContent = suite(n);
    return true;
  }
  if (b.dataset.bv === 'retour') return aller(etape - 1);
  if (b.dataset.bv === 'suite') return aller(3);
  if (b.dataset.bv === 'go') {
    S.srs.bv = 1;
    saveSrs();
    reviserJour();
    return true;
  }
  return false;
}
