/* Assemblage des cartes de révision, sans affichage : utilisé par l'app (js/cartes.js)
   et par l'atelier de vérification (verif/serveur.js), qui ont ainsi les mêmes cartes et les mêmes identifiants. */

/* noms des types de cartes */
export const KIND = {
  def: 'Définition',
  thm: 'Théorème',
  prop: 'Propriété',
  cor: 'Corollaire',
  form: 'Formule',
  meth: 'Méthode',
  demo: 'Démonstration',
  ex: 'Exercice',
  exm: 'Exemple',
};
export const TYL = {
  vf: 'Vrai ou faux',
  qcm: 'QCM',
  ordre: 'Remettre dans l’ordre',
  pt: 'Graphique',
};

/* les cartes d'application (questions_plus.js) s'ajoutent à la fin du chapitre correspondant */
export function fusionner(base, plus) {
  const Q = Object.fromEntries(Object.entries(base).map(([n, chs]) => [n, { ...chs }]));
  for (const [n, chs] of Object.entries(plus)) {
    Q[n] ||= {};
    for (const [c, cartes] of Object.entries(chs)) Q[n][c] = (Q[n][c] || []).concat(cartes);
  }
  return Q;
}

/* identifiant tiré du texte de la question (ou de l'affirmation d'un vrai/faux) */
export const hsh = t => {
  let h = 5381;
  for (const ch of t) h = ((h << 5) + h + ch.charCodeAt(0)) | 0;
  return (h >>> 0).toString(36);
};
/* une carte peut porter un champ `id` : il fige l'identifiant (donc la progression des élèves)
   quand on corrige le texte de la question */
export const idQ = (ch, x) => ch + '.q.' + (x.id || hsh(x.q || x.s));

/* chapitre du cours où se rangent les cartes interactives de programme.js */
const XMAP = { suites: 't-c2', limites: 't-c4', continuite: 't-c6', ln: 't-c7', integ: 't-c16' },
  XOVR = { 'suites.rec': 't-c1' };

/* `src` dit d'où vient la carte : fichier q (questions), p (programme), c (contenu) */
export function construire({ niveaux, questions, programme, fonctions }) {
  const L = [];
  niveaux.forEach(n =>
    n.chapitres.forEach(c => {
      const Q = questions[n.id] && questions[n.id][c.id];
      if (Q)
        Q.forEach((x, i) =>
          L.push({ ...x, ch: c.id, id: idQ(c.id, x), ty: x.ty || 'flash', own: 1, src: { f: 'q', n: n.id, c: c.id, i } }),
        );
      else c.cards.forEach(k => L.push({ ...k, ch: c.id, ty: 'flash', own: 1 }));
    }),
  );
  /* cartes interactives (QCM, vrai/faux, illustrations…) rangées dans les chapitres du cours */
  for (const [old, def] of Object.entries(programme.CH)) {
    def.cards.forEach(c => {
      if (c.ty === 'flash' && !c.sc && !c.garde) return;
      const ch = XOVR[old + '.' + c.id] || XMAP[old];
      L.push({ ...c, ch, id: ch + '.x.' + old + '.' + c.id, src: { f: 'p', c: old, id: c.id } });
    });
    const ch = XMAP[old];
    (def.gen || []).forEach(g => {
      const F = fonctions.find(f => f.id === g.fn),
        P = Object.fromEntries(F.params.map(p => [p.k, p.def]));
      if (g.vf)
        (F.vf || []).forEach((v, i) =>
          L.push({ ch, id: `${ch}.x.${F.id}.vf${i}`, k: 'ex', ty: 'vf', s: v.s, ok: v.ok, why: v.why, src: { f: 'c', fn: F.id, l: 'vf', i } }),
        );
      if (g.pts)
        (F.pts || []).forEach((q, i) =>
          L.push({ ch, id: `${ch}.x.${F.id}.pt${i}`, k: 'ex', ty: 'pt', q: q.q, p: q.p(P), sc: { fn: F.id, fixe: 1, il: () => [] }, src: { f: 'c', fn: F.id, l: 'pts', i } }),
        );
    });
  }
  return L;
}
