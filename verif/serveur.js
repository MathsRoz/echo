/* Atelier de vérification des cartes : la partie serveur (greffon Vite, présent seulement avec `vite`,
   jamais dans la version construite).
   - lit les cartes dans src/donnees/ ;
   - écrit les corrections au bon endroit du fichier source, sans toucher au reste ;
   - garde les avis et les commentaires dans verif/suivi.json ;
   - note chaque action dans verif/historique.json, pour pouvoir revenir en arrière. */
import { readFile, stat, writeFile } from 'node:fs/promises';
import { resolve } from 'node:path';
import { pathToFileURL } from 'node:url';
import { isDeepStrictEqual } from 'node:util';
import { parseAst } from 'vite';
import { construire, fusionner, hsh, idQ } from '../src/donnees/assemblage.js';

const QFILES = { '2d': 'questions_2nde.js', '1s': 'questions_1spe.js', t: 'questions_tle.js' },
  NIVF = ['cours_2nde.js', 'cours_1spe.js', 'cours_tle.js'],
  PLUS = 'questions_plus.js';
/* champs que l'atelier peut modifier, par type de carte */
const CHAMPS = {
  flash: ['k', 'q', 'a', 'code'],
  qcm: ['q', 'opts', 'ok', 'why'],
  vf: ['s', 'ok', 'why'],
  ordre: ['q', 'steps'],
  pt: ['q'],
};
const KINDS = ['def', 'thm', 'prop', 'cor', 'form', 'meth', 'demo', 'ex', 'exm'];

class Refus extends Error {
  constructor(message, code = 400) {
    super(message);
    this.code = code;
  }
}

/* ---------- lecture ---------- */
export function atelier(racine) {
  const D = f => resolve(racine, 'src/donnees', f),
    SUIVI = resolve(racine, 'verif/suivi.json'),
    HIST = resolve(racine, 'verif/historique.json');

  /* relit le module à chaque fois qu'il a changé sur le disque */
  const lire = async f => {
    const i = await stat(D(f));
    return (await import(`${pathToFileURL(D(f)).href}?v=${i.mtimeMs}-${i.size}`)).default;
  };

  async function cartes() {
    const [niveaux, qs, plus, programme, contenu] = await Promise.all([
        Promise.all(NIVF.map(lire)),
        Promise.all(Object.values(QFILES).map(lire)),
        lire(PLUS),
        lire('programme.js'),
        lire('contenu.js'),
      ]),
      base = Object.fromEntries(Object.keys(QFILES).map((n, i) => [n, qs[i]]));
    const L = construire({
      niveaux,
      questions: fusionner(base, plus),
      programme,
      fonctions: contenu.FN,
    });
    const niv = Object.fromEntries(niveaux.flatMap(n => n.chapitres.map(c => [c.id, n.id])));
    L.forEach(c => {
      c.niv = niv[c.ch];
      /* une carte du chapitre vient du fichier principal, puis de questions_plus.js */
      if (c.src?.f === 'q') {
        const nb = (base[c.src.n]?.[c.src.c] || []).length;
        c.src.fichier = c.src.i < nb ? QFILES[c.src.n] : PLUS;
        if (c.src.i >= nb) c.src.i -= nb;
      } else if (c.src) c.src.fichier = c.src.f === 'p' ? 'programme.js' : 'contenu.js';
    });
    return { niveaux, L };
  }

  const suivi = async () => {
    try {
      return JSON.parse(await readFile(SUIVI, 'utf8'));
    } catch (e) {
      if (e.code === 'ENOENT') return {};
      throw new Refus('Le fichier verif/suivi.json est illisible : ' + e.message, 500);
    }
  };

  /* ce que reçoit la page : du texte, sans les fonctions des illustrations */
  const fiche = c => {
    const o = { id: c.id, niv: c.niv, ch: c.ch, ty: c.ty, k: c.k, fige: c.src?.f === 'q' };
    for (const f of [...CHAMPS[c.ty], 'qa', 'p', 'sec']) if (c[f] !== undefined) o[f] = c[f];
    /* nombres au hasard : quelques tirages, pour l'affichage */
    if (c.al) o.al = Array.from({ length: 10 }, () => c.al());
    o.modif = !!c.src;
    /* dans contenu.js, le numéro d'ordre sert d'identifiant : supprimer décalerait les suivantes */
    o.sup = c.src?.f === 'q' || c.src?.f === 'p';
    o.fichier = c.src?.fichier;
    if (c.sc) o.ill = c.ty === 'pt' ? 'point' : c.sc.rep ? 'reponse' : 'question';
    return o;
  };

  async function tout() {
    const [{ niveaux, L }, s] = await Promise.all([cartes(), suivi()]);
    return {
      niveaux: niveaux.map(n => ({
        id: n.id,
        nom: n.niveau,
        chapitres: n.chapitres.map(c => ({ id: c.id, num: c.num, title: c.title })),
      })),
      cartes: L.map(fiche),
      suivi: s,
      dernier: await dernier(),
    };
  }

  /* ---------- historique ----------
     une action = les morceaux de fichiers remplacés (avec le texte autour, pour les retrouver
     même si le reste du fichier a changé) et les avis d'avant */
  let op = null;
  const MAX = 300,
    AUTOUR = 120;
  async function historique() {
    try {
      return JSON.parse(await readFile(HIST, 'utf8'));
    } catch (e) {
      return []; // absent ou abîmé : on repart de zéro, les cartes n'en dépendent pas
    }
  }
  const garderHist = H => writeFile(HIST, JSON.stringify(H.slice(-MAX)));
  const dernier = async () => {
    const h = (await historique()).at(-1);
    return h ? { n: h.n, nom: h.nom, q: h.q } : null;
  };
  async function ecrire(fichier, s, t) {
    if (op) {
      let i = 0,
        a = s.length,
        b = t.length;
      while (i < a && i < b && s[i] === t[i]) i++;
      while (a > i && b > i && s[a - 1] === t[b - 1]) {
        a--;
        b--;
      }
      op.fichiers.push({
        fichier,
        i,
        debut: s.slice(Math.max(0, i - AUTOUR), i),
        avant: s.slice(i, a),
        apres: t.slice(i, b),
        fin: s.slice(a, a + AUTOUR),
      });
    }
    await writeFile(D(fichier), t);
  }
  /* une action enregistrée ; `suite` : elle prolonge la précédente (même retour en arrière) */
  const action = (nomDe, f) => async d => {
    op = { fichiers: [], suivi: {} };
    const o = op;
    try {
      const { L } = await cartes(),
        c = L.find(x => x.id === d.id),
        r = await f(d),
        H = await historique(),
        p = H.at(-1),
        nom = nomDe(d);
      if (o.fichiers.length || Object.keys(o.suivi).length) {
        const frappe =
          nom === 'Commentaire' && p?.nom === nom && p.id === d.id && Date.now() - p.t < 60000;
        if (p && (d.suite || frappe)) {
          p.suivi = { ...o.suivi, ...p.suivi };
          p.t = Date.now();
        } else {
          const x = c || { ...d.champs, ch: null };
          H.push({
            n: (p?.n || 0) + 1,
            nom,
            id: d.id ?? r.id,
            q: x.q ?? `$${x.s}$`,
            t: Date.now(),
            ...o,
          });
        }
        await garderHist(H);
      }
      return { ...r, dernier: await dernier() };
    } finally {
      op = null;
    }
  };
  /* défait la dernière action, ou celle de numéro n */
  async function annuler({ n } = {}) {
    const H = await historique(),
      k = n ? H.findIndex(h => h.n === n) : H.length - 1,
      h = H[k];
    if (!h) throw new Refus('Il n’y a rien à annuler.');
    const textes = {};
    let bloque = false;
    for (const m of h.fichiers.slice().reverse()) {
      const s = (textes[m.fichier] ??= await readFile(D(m.fichier), 'utf8')),
        cible = m.debut + m.apres + m.fin,
        j = s.indexOf(cible);
      if (j < 0 || s.indexOf(cible, j + 1) >= 0) {
        bloque = true;
        break;
      }
      textes[m.fichier] = s.slice(0, j) + m.debut + m.avant + m.fin + s.slice(j + cible.length);
    }
    if (!bloque)
      try {
        Object.values(textes).forEach(t => parseAst(t));
      } catch (e) {
        bloque = true;
      }
    H.splice(k, 1);
    if (bloque) {
      /* cette action ne bloque pas les précédentes */
      await garderHist(H);
      throw new Refus(
        `« ${h.nom} » ne peut plus être annulé, le fichier a changé depuis à cet endroit. L’action d’avant reste annulable.`,
        409,
      );
    }
    for (const [f, t] of Object.entries(textes)) await writeFile(D(f), t);
    if (Object.keys(h.suivi).length) {
      const S = await suivi();
      for (const [id, v] of Object.entries(h.suivi))
        if (v) S[id] = v;
        else delete S[id];
      await ecrireSuivi(S);
    }
    await garderHist(H);
    return { nom: h.nom, q: h.q, id: h.id, dernier: await dernier() };
  }

  /* ---------- écriture dans les fichiers source ---------- */
  const cle = p => p.key?.name ?? p.key?.value,
    prop = (o, k) => o?.properties?.find(p => p.type === 'Property' && cle(p) === k)?.value;

  /* parcourt l'arbre et rend le premier nœud qui convient */
  function chercher(n, test) {
    if (!n || typeof n !== 'object') return null;
    if (Array.isArray(n)) {
      for (const x of n) {
        const r = chercher(x, test);
        if (r) return r;
      }
      return null;
    }
    if (n.type && test(n)) return n;
    for (const k in n) {
      const r = typeof n[k] === 'object' ? chercher(n[k], test) : null;
      if (r) return r;
    }
    return null;
  }

  /* le nœud { … } de la carte dans son fichier */
  function noeud(ast, src) {
    if (src.f === 'q') {
      let o = ast.body.find(x => x.type === 'ExportDefaultDeclaration')?.declaration;
      if (src.fichier === PLUS) o = prop(o, src.n);
      return prop(o, src.c)?.elements?.[src.i];
    }
    if (src.f === 'p') {
      const CH = chercher(ast, n => n.type === 'VariableDeclarator' && n.id.name === 'CH')?.init;
      return prop(prop(CH, src.c), 'cards')?.elements?.find(e => prop(e, 'id')?.value === src.id);
    }
    const F = chercher(
      ast,
      n => n.type === 'ObjectExpression' && prop(n, 'id')?.value === src.fn && prop(n, src.l),
    );
    return prop(F, src.l)?.elements?.[src.i];
  }

  const texte = (s, g) =>
    g +
    s
      .replace(/\\/g, '\\\\')
      .replaceAll(g, '\\' + g)
      .replace(/\n/g, '\\n')
      .replace(/\u00a0/g, '\\u00a0')
      .replace(/\u202f/g, '\\u202f')
      .replace(/\u2028/g, '\\u2028')
      .replace(/\u2029/g, '\\u2029') +
    g;

  /* le nouveau code d'une valeur ; les lignes inchangées d'une liste gardent leur écriture */
  function code(v, n, s, g) {
    if (Array.isArray(v)) {
      const reste = n.elements.slice(),
        sep = n.elements?.[1] ? s.slice(n.elements[0].end, n.elements[1].start) : ', ';
      return (
        '[' +
        v
          .map(x => {
            const i = reste.findIndex(e => e.type === 'Literal' && e.value === x);
            if (i < 0) return texte(x, g);
            const [e] = reste.splice(i, 1);
            return s.slice(e.start, e.end);
          })
          .join(sep) +
        ']'
      );
    }
    return typeof v === 'string' ? texte(v, g) : String(v);
  }

  const valide = (ty, f, v) => {
    const T = x => typeof x === 'string' && x.trim() !== '';
    if (!CHAMPS[ty]?.includes(f)) return false;
    if (f === 'k') return KINDS.includes(v);
    if (f === 'ok') return ty === 'vf' ? typeof v === 'boolean' : Number.isInteger(v) && v >= 0;
    if (['a', 'opts', 'steps'].includes(f)) return Array.isArray(v) && v.length > 0 && v.every(T);
    return T(v);
  };

  /* { id, avant, apres, garder } : avant = champs tels qu'affichés, apres = champs corrigés */
  async function modifier({ id, avant, apres, garder }) {
    const { L } = await cartes(),
      c = L.find(x => x.id === id);
    if (!c?.src)
      throw new Refus('Cette carte n’existe plus dans les fichiers. Rechargez la page.', 409);
    const champs = Object.keys(apres || {});
    if (!champs.length) throw new Refus('Rien à modifier.');
    for (const f of champs) {
      if (!valide(c.ty, f, apres[f])) throw new Refus(`Le champ « ${f} » est vide ou incorrect.`);
      if (c[f] === undefined) throw new Refus(`Cette carte n’a pas de champ « ${f} ».`);
      if (!isDeepStrictEqual(c[f], avant?.[f]))
        throw new Refus('La carte a changé dans le fichier entre-temps. Rechargez la page.', 409);
    }
    const nv = { ...c, ...apres };
    if (c.ty === 'qcm' && nv.ok >= nv.opts.length)
      throw new Refus('La bonne réponse ne correspond à aucune proposition.');

    const chemin = D(c.src.fichier),
      s = await readFile(chemin, 'utf8'),
      o = noeud(parseAst(s), c.src);
    if (o?.type !== 'ObjectExpression') throw new Refus('Carte introuvable dans le fichier.', 500);

    /* remplacements, du dernier au premier pour garder les positions justes */
    const R = [];
    for (const f of champs) {
      const n = prop(o, f),
        brut = s.slice(n.start, n.end),
        g = brut.match(/['"]/)?.[0] || "'";
      if (!['Literal', 'ArrayExpression'].includes(n.type))
        throw new Refus(
          `Le champ « ${f} » est calculé, il se modifie à la main dans ${c.src.fichier}.`,
        );
      R.push([n.start, n.end, code(apres[f], n, s, g)]);
    }

    /* question corrigée : le champ `id` fige l'identifiant, donc la progression des élèves */
    let nid = id;
    const T = c.ty === 'vf' ? 's' : 'q';
    if (c.src.f === 'q' && apres[T] !== undefined) {
      const pid = o.properties.find(p => cle(p) === 'id'),
        ancre = id.slice((c.ch + '.q.').length),
        fige = garder && ancre !== hsh(apres[T]);
      if (pid && !fige) R.push([pid.start, o.properties[o.properties.indexOf(pid) + 1].start, '']);
      if (!pid && fige) R.push([o.properties[0].start, o.properties[0].start, `id: '${ancre}', `]);
      nid = idQ(c.ch, { id: fige ? ancre : null, q: apres[T] });
      if (L.some(x => x !== c && x.id === nid))
        throw new Refus('Une autre carte du chapitre a déjà cette question.');
    }
    R.sort((a, b) => b[0] - a[0]);
    const t = R.reduce((t, [i, j, x]) => t.slice(0, i) + x + t.slice(j), s);

    /* contrôle avant d'écrire : le fichier reste lisible et la carte relue est celle voulue */
    const m = noeud(parseAst(t), c.src);
    for (const f of champs) {
      const n = prop(m, f),
        lu = n?.type === 'ArrayExpression' ? n.elements.map(e => e.value) : n?.value;
      if (!isDeepStrictEqual(lu, apres[f]))
        throw new Refus('Écriture annulée : relecture différente.', 500);
    }
    await ecrire(c.src.fichier, s, t);

    /* l'avis et le commentaire suivent la carte */
    if (nid !== id) {
      const S = await suivi();
      if (S[id]) {
        S[nid] = S[id];
        delete S[id];
        await ecrireSuivi(S);
      }
    }
    return { carte: fiche({ ...nv, id: nid }) };
  }

  /* ---------- ajout et suppression ---------- */
  const eol = s => (s.includes('\r\n') ? '\r\n' : '\n');
  /* la liste [ … ] où se trouve une carte */
  const liste = (ast, src) => {
    if (src.f === 'p') {
      const CH = chercher(ast, n => n.type === 'VariableDeclarator' && n.id.name === 'CH')?.init;
      return prop(prop(CH, src.c), 'cards');
    }
    let o = ast.body.find(x => x.type === 'ExportDefaultDeclaration')?.declaration;
    if (src.fichier === PLUS) o = prop(o, src.n);
    return prop(o, src.c);
  };
  function inserer(s, l, i, brut) {
    const E = l.elements,
      nl = eol(s) + '  ';
    if (!E.length) return s.slice(0, l.start) + '[' + nl + brut + eol(s) + ']' + s.slice(l.end);
    if (i < E.length) return s.slice(0, E[i].start) + brut + ',' + nl + s.slice(E[i].start);
    const fin = E.at(-1).end;
    return s.slice(0, fin) + ',' + nl + brut + s.slice(fin);
  }
  function retirer(s, l, i) {
    const e = l.elements[i],
      suite = s.slice(e.end).match(/^\s*,\s*/);
    if (suite) return s.slice(0, e.start) + s.slice(e.end + suite[0].length);
    return s.slice(0, e.start).replace(/,\s*$/, '') + s.slice(e.end);
  }
  /* écrit seulement si la liste relue compte le bon nombre de cartes */
  async function ecrireListe(src, s, t, nb) {
    if (liste(parseAst(t), src)?.elements.length !== nb)
      throw new Refus('Écriture annulée : relecture différente.', 500);
    await ecrire(src.fichier, s, t);
  }

  /* { apres, ty, champs } : la carte se place juste après la carte `apres` ; après une carte
     interactive du programme, elle va à la fin des questions du chapitre */
  async function ajouter({ apres, ty, champs }) {
    const { L } = await cartes(),
      v = L.find(x => x.id === apres);
    if (!v?.src) throw new Refus('La carte voisine n’existe plus. Rechargez la page.', 409);
    if (!['flash', 'qcm', 'vf', 'ordre'].includes(ty)) throw new Refus('Sorte de carte inconnue.');
    const F = CHAMPS[ty].filter(f => f !== 'code');
    for (const f of F)
      if (!valide(ty, f, champs?.[f])) throw new Refus('Il manque un champ. Remplissez tout.');
    if (ty === 'qcm' && (champs.opts.length < 2 || champs.ok >= champs.opts.length))
      throw new Refus('Un QCM a au moins deux propositions, dont la bonne cochée.');
    if (ty === 'ordre' && champs.steps.length < 2) throw new Refus('Il faut au moins deux étapes.');
    const id = idQ(v.ch, { q: champs.q, s: champs.s });
    if (L.some(x => x.id === id))
      throw new Refus('Une autre carte du chapitre a déjà cette question.');

    const src =
        v.src.f === 'q'
          ? v.src
          : { f: 'q', n: v.niv, c: v.ch, i: Infinity, fichier: QFILES[v.niv] },
      s = await readFile(D(src.fichier), 'utf8'),
      l = liste(parseAst(s), src);
    if (!l) throw new Refus('Chapitre introuvable dans le fichier.', 500);
    /* même écriture que les autres cartes du fichier */
    const g = s.match(/\bk: (['"])/)?.[1] || "'",
      o = ty === 'flash' ? {} : { k: 'ex', ty };
    for (const f of F) o[f] = champs[f];
    const brut = `{ ${Object.entries(o)
      .map(([f, x]) => `${f}: ${code(x, { elements: [] }, s, g)}`)
      .join(', ')} }`;
    await ecrireListe(src, s, inserer(s, l, src.i + 1, brut), l.elements.length + 1);
    return { id };
  }

  async function supprimer({ id }) {
    const { L } = await cartes(),
      c = L.find(x => x.id === id);
    if (!c?.src)
      throw new Refus('Cette carte n’existe plus dans les fichiers. Rechargez la page.', 409);
    if (c.src.f === 'c')
      throw new Refus('Cette carte vient du fichier contenu.js, elle se retire à la main.');
    if (L.filter(x => x.ch === c.ch).length < 2)
      throw new Refus('C’est la dernière carte du chapitre, elle ne peut pas être supprimée.');
    const s = await readFile(D(c.src.fichier), 'utf8'),
      l = liste(parseAst(s), c.src),
      n = noeud(parseAst(s), c.src),
      i = l.elements.findIndex(e => e.start === n.start);
    await ecrireListe(c.src, s, retirer(s, l, i), l.elements.length - 1);
    const S = await suivi();
    if (S[id]) {
      delete S[id];
      await ecrireSuivi(S);
    }
    return {};
  }
  /* ---------- avis et commentaires ---------- */
  async function ecrireSuivi(S) {
    if (op) {
      const A = await suivi();
      for (const k of new Set([...Object.keys(A), ...Object.keys(S)]))
        if (!(k in op.suivi) && !isDeepStrictEqual(A[k], S[k])) op.suivi[k] = A[k] ?? null;
    }
    await writeFile(
      SUIVI,
      JSON.stringify(
        Object.fromEntries(Object.entries(S).sort(([a], [b]) => (a < b ? -1 : 1))),
        null,
        2,
      ) + '\n',
    );
  }

  /* etat : 'ok', 'revoir' ou null ; sig : empreinte du contenu au moment de l'avis */
  async function avis({ id, etat, com, sig }) {
    const { L } = await cartes(),
      c = L.find(x => x.id === id);
    if (!c) throw new Refus('Cette carte n’existe plus dans les fichiers. Rechargez la page.', 409);
    if (![null, 'ok', 'revoir'].includes(etat)) throw new Refus('Avis inconnu.');
    const S = await suivi(),
      e = {};
    if (etat) Object.assign(e, { etat, sig: String(sig || '') });
    if (typeof com === 'string' && com.trim()) e.com = com.trim();
    if (Object.keys(e).length)
      S[id] = { q: c.q || c.s, ...e, le: new Date().toISOString().slice(0, 10) };
    else delete S[id];
    await ecrireSuivi(S);
    return { suivi: S[id] || null };
  }

  const nomAvis = d =>
    d.geste === 'com'
      ? 'Commentaire'
      : d.etat
        ? { ok: 'Validation', revoir: 'À revoir' }[d.etat]
        : 'Avis retiré';
  return {
    tout,
    modifier: action(() => 'Modification', modifier),
    avis: action(nomAvis, avis),
    ajouter: action(() => 'Ajout', ajouter),
    supprimer: action(() => 'Suppression', supprimer),
    annuler,
  };
}

/* ---------- greffon Vite ---------- */
export default function greffonVerif() {
  return {
    name: 'echo-verif',
    apply: 'serve',
    configureServer(serveur) {
      const A = atelier(serveur.config.root);
      let file = Promise.resolve(); // une écriture à la fois
      const corps = async req => {
        let t = '';
        for await (const x of req.setEncoding('utf8')) t += x;
        return JSON.parse(t);
      };
      /* la page de l'app, où seul le graphique d'une carte est montré (voir graphe.js) */
      serveur.middlewares.use('/__graphe', async (req, res, suite) => {
        try {
          const h = await readFile(resolve(serveur.config.root, 'index.html'), 'utf8');
          res.setHeader('Content-Type', 'text/html; charset=utf-8');
          res.end(
            await serveur.transformIndexHtml(
              '/index.html',
              h.replace('/src/main.js', '/verif/graphe.js'),
            ),
          );
        } catch (e) {
          suite(e);
        }
      });
      serveur.middlewares.use('/__verif', async (req, res) => {
        const rendre = (code, o) => {
          res.statusCode = code;
          res.setHeader('Content-Type', 'application/json; charset=utf-8');
          res.setHeader('Cache-Control', 'no-store');
          res.end(JSON.stringify(o));
        };
        try {
          const quoi = req.url.split('?')[0];
          if (req.method === 'GET' && quoi === '/cartes') return rendre(200, await A.tout());
          const f = {
            '/modifier': A.modifier,
            '/avis': A.avis,
            '/ajouter': A.ajouter,
            '/supprimer': A.supprimer,
            '/annuler': A.annuler,
          }[quoi];
          if (req.method !== 'POST' || !f) return rendre(404, { erreur: 'Adresse inconnue.' });
          /* seule la page de l'atelier peut écrire, pas un autre site ouvert dans le navigateur */
          if (
            !/^application\/json/.test(req.headers['content-type'] || '') ||
            (req.headers.origin && new URL(req.headers.origin).host !== req.headers.host)
          )
            return rendre(403, { erreur: 'Demande refusée.' });
          const d = await corps(req),
            r = file.then(() => f(d));
          file = r.catch(() => {});
          rendre(200, await r);
        } catch (e) {
          rendre(e.code >= 400 && e.code < 600 ? e.code : 500, { erreur: e.message });
        }
      });
    },
  };
}
