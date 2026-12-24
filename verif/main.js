/* Atelier de vérification des cartes : relire, valider, commenter, corriger, ajouter et supprimer
   des cartes de révision.
   Les corrections s'écrivent dans src/donnees/, les avis dans verif/suivi.json (voir serveur.js). */
import '@fontsource/figtree/400.css';
import '@fontsource/figtree/500.css';
import '@fontsource/figtree/700.css';
import 'katex/dist/katex.min.css';
import '../src/styles/base.css';
import '../src/styles/fiches.css';
import '../src/styles/revision.css';
import '../src/styles/theme.css';
import './style.css';
import { KIND, TYL, hsh } from '../src/donnees/assemblage.js';
import { remplir } from '../src/donnees/hasard.js';
import { $, K, desQ, esc, fmtN, lineH, mixed } from '../src/js/util.js';

const NOMS = { '2d': 'Seconde', '1s': 'Première', t: 'Terminale' },
  FILTRES = {
    tout: 'Toutes',
    faire: 'À vérifier',
    revoir: 'À revoir',
    com: 'Commentées',
    alerte: 'Alertes',
  };
let NIV = [],
  CARTES = [],
  NOUV = null, // la carte en cours de création (identifiant « + »)
  SUIVI = {};
const E = { niv: '2d', ch: '*', filtre: 'tout', rech: '', ids: [], sel: null, edit: null };
const ALERTES = new Map();

/* ---------- échanges avec le serveur ---------- */
let ecrit = 0; // heure de la dernière écriture faite ici
async function api(quoi, corps) {
  let r, d;
  if (corps) ecrit = Date.now();
  try {
    r = await fetch('/__verif/' + quoi, {
      method: corps ? 'POST' : 'GET',
      headers: corps ? { 'Content-Type': 'application/json' } : {},
      body: corps && JSON.stringify(corps),
    });
    d = await r.json();
    if (corps) ecrit = Date.now();
  } catch (e) {
    throw new Error('Le serveur ne répond pas. Relancez « npm run verif ».');
  }
  if (!r.ok) throw new Error(d.erreur);
  if ('dernier' in d) {
    $('retour').disabled = !d.dernier;
    $('retour').title = d.dernier
      ? `${d.dernier.nom} : ${d.dernier.q.replace(/\$/g, '')} (Ctrl+Z)`
      : 'Rien à annuler';
  }
  return d;
}
let tMsg;
function dire(t, erreur, annuler) {
  $('msg').textContent = t;
  if (annuler) {
    const b = document.createElement('button');
    b.textContent = 'Annuler';
    b.onclick = annuler;
    $('msg').append(b);
  }
  $('msg').className = 'on' + (erreur ? ' ko' : '');
  clearTimeout(tMsg);
  tMsg = setTimeout(() => ($('msg').className = ''), erreur ? 9000 : annuler ? 12000 : 2200);
}

/* ---------- état d'une carte ---------- */
const CH = {},
  carte = id => (id === '+' ? NOUV : CARTES.find(c => c.id === id)),
  champs = c =>
    ({
      flash: c.code === undefined ? ['k', 'q', 'a'] : ['k', 'q', 'a', 'code'],
      qcm: ['q', 'opts', 'ok', 'why'],
      vf: ['s', 'ok', 'why'],
      ordre: ['q', 'steps'],
      pt: ['q'],
    })[c.ty].filter(f => c[f] !== undefined),
  sig = c => hsh(JSON.stringify(champs(c).map(f => c[f]))),
  /* 'ok', 'revoir', 'change' (validée, puis modifiée dans le fichier) ou null */
  etat = c => {
    const s = SUIVI[c.id];
    return s?.etat === 'ok' && s.sig !== sig(c) ? 'change' : s?.etat || null;
  };

/* carte à nombres au hasard : le texte avec le tirage choisi */
const TIR = {},
  avec = c => {
    if (!c.al) return c;
    const v = c.al[TIR[c.id] || 0];
    return { ...c, q: remplir(c.q, v), a: c.a.map(l => remplir(l, v)) };
  };

/* contrôles automatiques : ce qu'une machine peut repérer sans juger le contenu */
function controler(brute) {
  const c = avec(brute);
  const A = [],
    maths = c.ty === 'vf' ? [c.s] : [],
    textes = [c.q, c.why, ...(c.opts || []), ...(c.steps || [])].filter(x => typeof x === 'string');
  for (const l of c.a || [])
    if (l[0] === '=') maths.push(l.slice(1));
    else if (!l.startsWith('```')) textes.push(l);
  const casse = h => /katex-error|#cc0000/.test(h);
  if (maths.some(m => casse(K(m, 1))) || textes.some(t => casse(mixed(t))))
    A.push('Formule mal écrite (affichée en rouge)');
  if (textes.some(t => (t.match(/(?<!\\)\$/g) || []).length % 2)) A.push('Un $ n’est pas refermé');
  const hors = textes.map(t =>
    t
      .split(/(?<!\\)\$/)
      .filter((_, i) => i % 2 === 0)
      .join('x')
      .replace(/`[^`]*`/g, ''),
  );
  if (hors.some(t => (t.match(/\*\*/g) || []).length % 2)) A.push('Un ** n’est pas refermé');
  if (c.fige && hors.some(t => /:/.test(t)))
    A.push('Deux-points dans le texte (la règle de style les évite)');
  if ((c.a || []).some(l => l[0] === '!' && lineH(l).includes('figko')))
    A.push('Figure introuvable');
  return A;
}

/* ---------- choix des cartes affichées ---------- */
const plat = t =>
  t
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[\u00a0\u202f]/g, ' ')
    .replace(/’/g, "'")
    .toLowerCase();
const texteDe = c =>
  plat(
    [
      c.q,
      c.s,
      c.why,
      ...(c.a || []),
      ...(c.opts || []),
      ...(c.steps || []),
      c.code,
      SUIVI[c.id]?.com,
    ].join('\n'),
  );
const portee = () =>
  E.rech
    ? CARTES.filter(c => texteDe(c).includes(plat(E.rech)))
    : CARTES.filter(c => c.niv === E.niv && (E.ch === '*' || c.ch === E.ch));
const passe = (c, f) =>
  f === 'tout' ||
  (f === 'faire' && (!etat(c) || etat(c) === 'change')) ||
  (f === 'revoir' && etat(c) === 'revoir') ||
  (f === 'com' && !!SUIVI[c.id]?.com) ||
  (f === 'alerte' && !!ALERTES.get(c.id)?.length);
/* la liste reste en place quand on valide une carte : elle n'est refaite qu'en changeant de vue */
function choisir() {
  E.ids = portee()
    .filter(c => passe(c, E.filtre))
    .map(c => c.id);
  E.sel = E.ids[0] || null;
  E.edit = null;
  NOUV = null;
}

/* ---------- affichage ---------- */
const faites = L => L.filter(c => etat(c) === 'ok').length;
function navH() {
  const N = NIV.find(n => n.id === E.niv),
    lien = (id, num, titre, L) =>
      `<button class="vch" data-ch="${id}" aria-current="${!E.rech && E.ch === id}"><span class="no">${esc(num)}</span><span>${esc(titre)}</span><small class="${L.length && faites(L) === L.length ? 'fini' : ''}">${faites(L)}/${L.length}</small></button>`;
  const L = CARTES.filter(c => c.niv === E.niv);
  $('nav').innerHTML =
    `<div class="seg sl" role="group" aria-label="Niveau">${NIV.map(n => `<button data-niv="${n.id}" aria-pressed="${n.id === E.niv}">${NOMS[n.id]}</button>`).join('')}</div>` +
    `<div class="vchs">${lien('*', '', 'Tout le niveau', L)}${N.chapitres
      .map(c =>
        lien(
          c.id,
          c.num,
          c.title,
          L.filter(x => x.ch === c.id),
        ),
      )
      .join('')}</div>` +
    `<p class="vaide"><kbd>↑</kbd> <kbd>↓</kbd> changer de carte<br /><kbd>V</kbd> valider, <kbd>R</kbd> à revoir<br /><kbd>C</kbd> commenter, <kbd>M</kbd> modifier<br /><kbd>N</kbd> nouvelle carte<br /><kbd>Ctrl</kbd> <kbd>Z</kbd> revenir en arrière</p>`;
  const nb = faites(CARTES);
  $('total').innerHTML =
    `<b>${nb}</b> carte${nb > 1 ? 's validées' : ' validée'} sur ${CARTES.length}`;
}
function corpsH(brute) {
  const c = avec(brute);
  const q = c.ty === 'vf' ? `<div class="stmt">${K(c.s, 1)}</div>` : `<h3>${mixed(c.q || '')}</h3>`;
  let r = '';
  if (c.ty === 'flash')
    r =
      (c.a || [])
        .filter(l => !desQ(l))
        .map(lineH)
        .join('') + (c.code ? `<pre class="code">${esc(c.code)}</pre>` : '');
  if (c.ty === 'vf') r = `<p class="dl"><b>${c.ok ? 'Vrai' : 'Faux'}.</b> ${mixed(c.why)}</p>`;
  if (c.ty === 'qcm')
    r =
      `<ul class="vopts">${c.opts.map((o, i) => `<li class="${i === c.ok ? 'bon' : ''}">${mixed(o)}${i === c.ok ? '<small>bonne réponse</small>' : ''}</li>`).join('')}</ul>` +
      `<p class="dl">${mixed(c.why)}</p>`;
  if (c.ty === 'ordre')
    r = `<ol class="vopts">${c.steps.map(t => `<li>${mixed(t)}</li>`).join('')}</ol>`;
  if (c.ty === 'pt') r = `<p class="dl">Point attendu : (${fmtN(c.p[0])} ; ${fmtN(c.p[1])}).</p>`;
  /* figures montrées dès la question : au-dessus du trait */
  const f = (c.a || []).filter(desQ).map(lineH).join('');
  return `${q}${f}<div class="vrep">${r}</div>`;
}
function ficheH(c) {
  if (c === NOUV) return nouvelleH(c);
  const s = SUIVI[c.id] || {},
    e = etat(c),
    al = ALERTES.get(c.id) || [],
    ch = CH[c.ch],
    ou = E.rech || E.ch === '*' ? `${E.rech ? NOMS[c.niv] + ', ' : ''}${ch.num}. ${ch.title}` : '';
  return (
    `<header><span>${c.ty === 'flash' ? KIND[c.k] : TYL[c.ty]}</span>${ou ? `<span>${esc(ou)}</span>` : ''}${c.al && E.edit !== c.id ? '<button data-tir>Autres nombres</button>' : ''}</header>` +
    (E.edit === c.id ? editeurH(c) : corpsH(c)) +
    al.map(a => `<p class="valerte">${esc(a)}</p>`).join('') +
    (e === 'change' ? '<p class="valerte">Le texte a changé depuis votre validation.</p>' : '') +
    (E.edit === c.id
      ? ''
      : `<footer><button data-av="ok" aria-pressed="${e === 'ok'}">${e === 'ok' ? 'Validée' : 'Valider'}</button><button data-av="revoir" aria-pressed="${e === 'revoir'}">À revoir</button>${c.modif ? '<button data-mod>Modifier</button>' : ''}${c.sup ? '<button data-sup>Supprimer</button>' : ''}<textarea data-com rows="1" placeholder="Commentaire pour Claude" aria-label="Commentaire pour Claude">${esc(s.com || '')}</textarea></footer>`)
  );
}
/* le graphique est à part du texte : il n'est pas rechargé quand on valide ou modifie la carte */
const ILL = {
  question: 'La courbe est visible dès la question, le reste avec la réponse.',
  reponse: 'Visible seulement avec la réponse.',
  point: 'À toucher par l’élève. Le point attendu est en vert.',
};
const articleH = c =>
  `<div class="vt">${ficheH(c)}</div>` +
  (c.ill
    ? `<figure class="vg"><iframe src="/__graphe?${esc(new URLSearchParams({ ch: c.ch, id: c.id }).toString())}" loading="lazy" title="Graphique de la carte"></iframe><figcaption>${ILL[c.ill]}</figcaption></figure>`
    : '');
const art = id => document.querySelector(`[data-id="${CSS.escape(id)}"]`);
function filtresH() {
  const P = portee();
  return Object.entries(FILTRES)
    .map(
      ([f, n]) =>
        `<button data-f="${f}" aria-pressed="${E.filtre === f}">${n} <small>${P.filter(c => passe(c, f)).length}</small></button>`,
    )
    .join('');
}
function rendre() {
  navH();
  const N = NIV.find(n => n.id === E.niv),
    i = N.chapitres.findIndex(c => c.id === E.ch),
    suiv = !E.rech && i >= 0 && N.chapitres[i + 1],
    titre = E.rech
      ? `Recherche « ${E.rech} »`
      : E.ch === '*'
        ? NOMS[E.niv]
        : `${CH[E.ch].num}. ${CH[E.ch].title}`;
  $('liste').innerHTML =
    `<div class="vtete"><h2>${esc(titre)}</h2><div class="vfil" role="group" aria-label="Filtrer">${filtresH()}</div>${E.ids.length ? '<button class="vajout" data-nouv>Nouvelle carte</button>' : ''}</div>` +
    (E.ids.length
      ? E.ids
          .map(
            id =>
              `<article class="vf${carte(id).ill ? ' ill' : ''}" data-id="${esc(id)}" tabindex="-1">${articleH(carte(id))}</article>`,
          )
          .join('')
      : `<p class="vvide">Aucune carte ici.</p>`) +
    (suiv
      ? `<button class="big" data-ch="${suiv.id}">Chapitre suivant, ${esc(suiv.title)}</button>`
      : '');
  marquer();
  document.querySelectorAll('.vf textarea').forEach(ajuster);
}
function marquer() {
  document.querySelectorAll('.vf').forEach(a => {
    a.classList.toggle('sel', a.dataset.id === E.sel);
    a.classList.toggle('ok', etat(carte(a.dataset.id)) === 'ok');
    a.classList.toggle('revoir', etat(carte(a.dataset.id)) === 'revoir');
  });
}
/* met à jour une seule carte et les compteurs, sans bouger la liste */
function rafraichir(id) {
  const a = art(id);
  if (a) {
    a.querySelector('.vt').innerHTML = ficheH(carte(id));
    a.querySelectorAll('textarea').forEach(ajuster);
  }
  compteurs();
}
function compteurs() {
  marquer();
  navH();
  const f = document.querySelector('.vfil');
  if (f) f.innerHTML = filtresH();
}
/* relit les cartes après un ajout ou une suppression */
async function relire() {
  const d = await api('cartes');
  CARTES = d.cartes;
  SUIVI = d.suivi;
  CARTES.forEach(c => ALERTES.has(c.id) || ALERTES.set(c.id, controler(c)));
}
const ajuster = t => {
  t.style.height = 'auto';
  t.style.height = t.scrollHeight + 2 + 'px';
};
function aller(id, focus = true) {
  if (!id) return;
  E.sel = id;
  marquer();
  const a = art(id);
  if (focus) a.focus({ preventScroll: true });
  a.scrollIntoView({ block: 'nearest' });
}

/* ---------- avis et commentaires ---------- */
async function donnerAvis(id, etatV, com, plus) {
  const avant = SUIVI[id],
    c = carte(id);
  /* une carte validée le reste quand on la commente, avec l'empreinte du texte validé */
  const s = plus?.geste === 'com' && avant?.sig && etat(c) === 'change' ? avant.sig : sig(c);
  try {
    const r = await api('avis', { id, etat: etatV || null, com, sig: s, ...plus });
    if (r.suivi) SUIVI[id] = r.suivi;
    else delete SUIVI[id];
    return true;
  } catch (e) {
    dire(e.message, true);
    return false;
  }
}
async function avis(id, v) {
  await garderCom(id);
  const c = carte(id),
    pose = etat(c) !== v;
  if (!(await donnerAvis(id, pose ? v : null, SUIVI[id]?.com))) return;
  rafraichir(id);
  if (pose && v === 'ok' && E.sel === id) aller(E.ids[E.ids.indexOf(id) + 1]);
}
const enAttente = new Map();
async function garderCom(id) {
  clearTimeout(enAttente.get(id));
  enAttente.delete(id);
  const t = art(id)?.querySelector('[data-com]');
  if (!t || t.value.trim() === (SUIVI[id]?.com || '')) return;
  if (await donnerAvis(id, SUIVI[id]?.etat, t.value, { geste: 'com' })) {
    dire('Commentaire enregistré');
    compteurs();
  }
}

/* ---------- modification ---------- */
/* réponse sur plusieurs lignes ⇄ liste ; un bloc de code va de ``` à ``` */
const versTexte = L => L.map(l => (l.startsWith('```') ? l + '\n```' : l)).join('\n');
function versListe(t) {
  const L = [];
  let code = null;
  for (const l of t.split('\n')) {
    if (code !== null) {
      if (l.trim() === '```') {
        L.push('```' + code.join('\n'));
        code = null;
      } else code.push(l);
    } else if (l.startsWith('```')) code = [l.slice(3)];
    else if (l.trim()) L.push(l.trim());
  }
  if (code) L.push('```' + code.join('\n'));
  return L;
}
/* typographie des cartes : apostrophe courbe et espace insécable, en dehors des formules et du code */
const typo = l =>
  l[0] === '=' || l.startsWith('```')
    ? l
    : l
        .split(/((?<!\\)\$(?:\\.|[^$\\])*\$|`[^`]*`)/)
        .map((p, i) => (i % 2 ? p : p.replace(/'/g, '’').replace(/ ([?!;])/g, '\u00a0$1')))
        .join('');
const zone = (f, nom, v, aide = '') =>
  `<label>${nom}${aide ? ` <small>${aide}</small>` : ''}<textarea data-e="${f}" rows="1" spellcheck="true" lang="fr">${esc(v)}</textarea></label>`;
const SORTES = {
  flash: 'Question et réponse',
  qcm: 'QCM',
  vf: 'Vrai ou faux',
  ordre: 'Étapes à remettre dans l’ordre',
};
const vierge = (ty, ch, q = '') => ({
  id: '+',
  ch,
  niv: CH[ch].niv,
  ty,
  ...{
    flash: { k: 'def', q, a: [] },
    qcm: { q, opts: [], ok: 0, why: '' },
    vf: { s: '', ok: true, why: '' },
    ordre: { q, steps: [] },
  }[ty],
});
function nouvelleH(c) {
  const v = carte(E.apres);
  return (
    `<header><span>Nouvelle carte dans ${NOMS[c.niv]}, ${esc(CH[c.ch].num)}. ${esc(CH[c.ch].title)}</span></header>` +
    `<p class="vplace">${v.fige ? `Placée après « ${v.q ? mixed(v.q) : K(v.s)} »` : 'Placée à la fin des questions du chapitre'}</p>` +
    `<label class="vsorte">Sorte de carte<select data-sorte>${Object.entries(SORTES)
      .map(([k, n]) => `<option value="${k}"${k === c.ty ? ' selected' : ''}>${n}</option>`)
      .join('')}</select></label>` +
    editeurH(c)
  );
}
function editeurH(c) {
  let h = '';
  if (c.ty === 'flash' && c.k !== undefined)
    h += `<label>Type<select data-e="k">${Object.entries(KIND)
      .map(([k, n]) => `<option value="${k}"${k === c.k ? ' selected' : ''}>${n}</option>`)
      .join('')}</select></label>`;
  if (c.q !== undefined) h += zone('q', 'Question', c.q);
  if (c.ty === 'vf') h += zone('s', 'Affirmation', c.s, 'formule LaTeX, sans $');
  if (c.a)
    h += zone(
      'a',
      'Réponse',
      versTexte(c.a),
      'une ligne par paragraphe, = au début pour un calcul centré',
    );
  if (c.code !== undefined) h += zone('code', 'Code Python', c.code);
  if (c.steps) h += zone('steps', 'Étapes', c.steps.join('\n'), 'une par ligne, dans le bon ordre');
  if (c.ty === 'qcm')
    h += `<fieldset><legend>Propositions <small>cochez la bonne, une case vide est ignorée</small></legend>${[
      ...c.opts,
      '',
      '',
      '',
      '',
    ]
      .slice(0, Math.max(4, c.opts.length))
      .map(
        (o, i) =>
          `<div class="vopt"><input type="radio" name="ok" data-e="ok" value="${i}" aria-label="Bonne réponse"${i === c.ok ? ' checked' : ''} /><textarea data-e="opts" rows="1" aria-label="Proposition ${i + 1}">${esc(o)}</textarea></div>`,
      )
      .join('')}</fieldset>`;
  if (c.ty === 'vf')
    h += `<label>Réponse<select data-e="ok"><option value="1"${c.ok ? ' selected' : ''}>Vrai</option><option value=""${c.ok ? '' : ' selected'}>Faux</option></select></label>`;
  if (c.why !== undefined) h += zone('why', 'Explication', c.why);
  return `<div class="vedit"><form>${h}${c.fige ? '<label class="vgarde" hidden><input type="checkbox" data-garder checked /> Garder la progression des élèves sur cette carte <small>décochez si la question n’est plus la même</small></label>' : ''}<div class="vact"><button class="big" type="submit">Enregistrer</button><button type="button" class="tog" data-annuler>Annuler</button></div></form><div class="vapercu" aria-label="Aperçu">${corpsH(c)}</div></div>`;
}
/* les champs changés seulement, typographie comprise */
function saisie(c, a) {
  const V = f => a.querySelector(`[data-e="${f}"]`)?.value.replace(/\r/g, ''),
    apres = {};
  for (const f of champs(c)) {
    let v;
    if (f === 'a') v = versListe(V(f));
    else if (f === 'steps')
      v = V(f)
        .split('\n')
        .map(x => x.trim())
        .filter(Boolean);
    else if (f === 'opts')
      v = [...a.querySelectorAll('[data-e="opts"]')].map(t => t.value.trim()).filter(Boolean);
    else if (f === 'ok')
      v = c.ty === 'vf' ? !!V('ok') : +a.querySelector('[data-e="ok"]:checked').value;
    else if (f === 'code') v = V(f);
    else v = V(f).trim();
    if (Array.isArray(v)) v = v.map(x => (c[f].includes(x) ? x : typo(x)));
    else if (['q', 'why'].includes(f) && v !== c[f]) v = typo(v);
    if (JSON.stringify(v) !== JSON.stringify(c[f])) apres[f] = v;
  }
  return apres;
}
const modifiee = () => {
  const c = E.edit && carte(E.edit),
    a = c && art(c.id);
  return !!a && Object.keys(saisie(c, a)).length > 0;
};
const quitter = () => !modifiee() || confirm('Abandonner les modifications non enregistrées ?');
function editer(id) {
  if (!carte(id)?.modif || E.edit === id || !quitter()) return;
  const autre = E.edit;
  garderCom(id);
  E.edit = id;
  if (autre) rafraichir(autre);
  rafraichir(id);
  aller(id, false);
  art(id).querySelector('textarea').focus();
}
function fermer() {
  if (E.edit === '+') {
    art('+').remove();
    E.ids.splice(E.ids.indexOf('+'), 1);
    E.edit = NOUV = null;
    return aller(E.apres);
  }
  const id = E.edit;
  E.edit = null;
  rafraichir(id);
  aller(id);
}
function placer(id, i) {
  const a = document.createElement('article');
  a.className = 'vf';
  a.innerHTML = articleH(carte(id));
  a.dataset.id = id;
  a.tabIndex = -1;
  const v = art(E.ids[i - 1]);
  if (v) v.after(a);
  else art(E.ids[i]).before(a);
  E.ids.splice(i, 0, id);
  rafraichir(id);
}
/* une carte vide s'ouvre sous la carte choisie */
function nouvelle() {
  if (!E.sel || E.edit === '+' || !quitter()) return;
  if (E.edit) fermer();
  E.apres = E.sel;
  NOUV = vierge('flash', carte(E.sel).ch);
  E.edit = '+';
  placer('+', E.ids.indexOf(E.apres) + 1);
  aller('+', false);
  art('+').querySelector('textarea').focus();
}
async function creer() {
  const a = art('+'),
    c = NOUV,
    b = a.querySelector('[type="submit"]'),
    apres = E.apres;
  b.disabled = true;
  try {
    const { id } = await api('ajouter', { apres, ty: c.ty, champs: { ...c, ...saisie(c, a) } });
    await relire();
    fermer();
    placer(id, E.ids.indexOf(apres) + 1);
    aller(id);
    dire(`Carte ajoutée dans ${carte(id).fichier}`);
  } catch (e) {
    b.disabled = false;
    dire(e.message, true);
  }
}
/* demande de confirmation ; rend true si on confirme */
function confirmer(id) {
  const c = carte(id),
    D = $('conf');
  $('confq').innerHTML = c.ty === 'vf' ? K(c.s) : mixed(avec(c).q);
  D.returnValue = '';
  D.showModal();
  return new Promise(r =>
    D.addEventListener('close', () => r(D.returnValue === 'oui'), { once: true }),
  );
}
async function supprimer(id) {
  if ($('conf').open || !(await confirmer(id)) || !quitter()) return;
  if (E.edit) fermer();
  await garderCom(id);
  const i = E.ids.indexOf(id);
  let r;
  try {
    r = await api('supprimer', { id });
    await relire();
  } catch (e) {
    return dire(e.message, true);
  }
  art(id).remove();
  E.ids.splice(i, 1);
  E.sel = null;
  compteurs();
  aller(E.ids[i] || E.ids[i - 1]);
  dire('Carte supprimée', false, () => annuler(r.dernier.n));
}
/* revient sur la dernière action, ou sur celle de numéro n, et montre la carte concernée */
let enCours = false;
async function annuler(n) {
  if (enCours || !quitter()) return;
  enCours = true;
  try {
    if (E.edit) fermer();
    if (E.sel) await garderCom(E.sel);
    const r = await api('annuler', { n });
    ALERTES.delete(r.id);
    await relire();
    const c = carte(r.id),
      P = portee().map(x => x.id);
    if (c && !P.includes(c.id)) {
      $('rech').value = '';
      Object.assign(E, { niv: c.niv, ch: c.ch, filtre: 'tout', rech: '' });
      choisir();
    } else {
      const avant = E.sel;
      E.ids = P.filter(x => x === r.id || E.ids.includes(x));
      E.sel = [r.id, avant, E.ids[0]].find(x => E.ids.includes(x)) || null;
    }
    rendre();
    aller(c ? c.id : E.sel);
    dire('');
    $('msg').innerHTML = `<span>Annulé, ${esc(r.nom.toLowerCase())} : ${mixed(r.q)}</span>`;
  } catch (e) {
    try {
      await relire();
    } catch (x) {}
    dire(e.message, true);
  } finally {
    enCours = false;
  }
}
async function enregistrer() {
  if (E.edit === '+') return creer();
  const c = carte(E.edit),
    a = art(c.id),
    apres = saisie(c, a);
  if (!Object.keys(apres).length) return fermer();
  const b = a.querySelector('[type="submit"]'),
    avant = Object.fromEntries(Object.keys(apres).map(f => [f, c[f]])),
    ok = etat(c) === 'ok',
    id = c.id;
  b.disabled = true;
  try {
    const garder = !!a.querySelector('[data-garder]')?.checked,
      { carte: n } = await api('modifier', { id, avant, apres, garder });
    CARTES[CARTES.indexOf(c)] = n;
    ALERTES.delete(id);
    ALERTES.set(n.id, controler(n));
    if (n.id !== id) {
      if (SUIVI[id]) SUIVI[n.id] = SUIVI[id];
      delete SUIVI[id];
      E.ids[E.ids.indexOf(id)] = n.id;
      a.dataset.id = n.id;
    }
    /* une carte déjà validée et corrigée ici reste validée */
    if (ok) await donnerAvis(n.id, 'ok', SUIVI[n.id]?.com, { suite: true });
    E.edit = n.id;
    fermer();
    dire(`Enregistré dans ${n.fichier}`);
  } catch (e) {
    b.disabled = false;
    dire(e.message, true);
  }
}

/* ---------- événements ---------- */
function vue(o) {
  if (!quitter()) return;
  document.querySelectorAll('[data-com]').forEach(t => garderCom(t.closest('.vf').dataset.id));
  Object.assign(E, o);
  choisir();
  rendre();
  scrollTo(0, 0);
  try {
    localStorage.setItem('echo.verif', JSON.stringify({ niv: E.niv, ch: E.ch, filtre: E.filtre }));
  } catch (e) {}
}
document.addEventListener('click', e => {
  const b = e.target.closest('button'),
    a = e.target.closest('.vf');
  if (a && a.dataset.id !== E.sel) {
    E.sel = a.dataset.id;
    marquer();
  }
  if (!b) return;
  const d = b.dataset;
  if (b.id === 'retour') return annuler();
  if (d.conf) return $('conf').close(d.conf);
  if (d.niv) {
    $('rech').value = '';
    vue({ niv: d.niv, ch: '*', rech: '' });
  } else if (d.ch) {
    $('rech').value = '';
    vue({ ch: d.ch, rech: '' });
  } else if (d.f) vue({ filtre: d.f });
  else if (d.av) avis(a.dataset.id, d.av);
  else if ('mod' in d) editer(a.dataset.id);
  else if ('sup' in d) supprimer(a.dataset.id);
  else if ('tir' in d) {
    const id = a.dataset.id;
    TIR[id] = ((TIR[id] || 0) + 1) % carte(id).al.length;
    garderCom(id).then(() => rafraichir(id));
  } else if ('nouv' in d) nouvelle();
  else if ('annuler' in d && quitter()) fermer();
});
document.addEventListener('submit', e => {
  e.preventDefault();
  enregistrer();
});
document.addEventListener('input', e => {
  const t = e.target,
    a = t.closest('.vf');
  if (t.id === 'rech') {
    clearTimeout(tRech);
    tRech = setTimeout(() => vue({ rech: t.value.trim() }), 250);
    return;
  }
  if (t.tagName === 'TEXTAREA') ajuster(t);
  if (!a) return;
  const id = a.dataset.id;
  if ('sorte' in t.dataset) {
    const q = a.querySelector('[data-e="q"]')?.value ?? '';
    NOUV = vierge(t.value, NOUV.ch, q);
    rafraichir('+');
    return art('+').querySelector('textarea').focus();
  }
  if ('com' in t.dataset) {
    clearTimeout(enAttente.get(id));
    enAttente.set(
      id,
      setTimeout(() => garderCom(id), 900),
    );
  } else if (E.edit === id) {
    const c = carte(id),
      n = saisie(c, a),
      g = a.querySelector('.vgarde');
    a.querySelector('.vapercu').innerHTML = corpsH({ ...c, ...n });
    if (g) g.hidden = n.q === undefined && n.s === undefined;
  }
});
let tRech;
document.addEventListener('focusout', e => {
  if (e.target.dataset && 'com' in e.target.dataset) garderCom(e.target.closest('.vf')?.dataset.id);
});
document.addEventListener('keydown', e => {
  if ($('conf').open) return;
  const champ = /^(INPUT|TEXTAREA|SELECT)$/.test(e.target.tagName);
  if (E.edit && e.key === 'Enter' && (e.ctrlKey || e.metaKey)) {
    e.preventDefault();
    return enregistrer();
  }
  if (e.key === 'Escape') {
    if (E.edit) return quitter() && fermer();
    if (champ) e.target.blur();
    return;
  }
  if (!champ && (e.ctrlKey || e.metaKey) && !e.shiftKey && e.key.toLowerCase() === 'z') {
    e.preventDefault();
    return annuler();
  }
  if (champ || E.edit || e.ctrlKey || e.metaKey || e.altKey || !E.sel) return;
  const i = E.ids.indexOf(E.sel),
    f = {
      ArrowDown: () => aller(E.ids[i + 1]),
      ArrowUp: () => aller(E.ids[i - 1]),
      v: () => avis(E.sel, 'ok'),
      r: () => avis(E.sel, 'revoir'),
      m: () => editer(E.sel),
      n: nouvelle,
      c: () => {
        aller(E.sel, false);
        art(E.sel).querySelector('[data-com]').focus();
      },
    }[e.key.length === 1 ? e.key.toLowerCase() : e.key];
  if (f) {
    e.preventDefault();
    f();
  }
});
/* un geste sur un graphique choisit sa carte et lui rend le clavier */
addEventListener('message', e => {
  if (e.origin !== location.origin || e.data !== 'graphe') return;
  const f = [...document.querySelectorAll('.vg iframe')].find(x => x.contentWindow === e.source),
    a = f?.closest('.vf');
  if (!a) return;
  E.sel = a.dataset.id;
  marquer();
  if (!E.edit) a.focus({ preventScroll: true });
});
/* les graphiques lisent src/donnees/ : sans ceci, Vite rechargerait l'atelier à chaque correction
   faite ici, et l'on perdrait sa place */
import.meta.hot?.on('vite:beforeFullReload', p => {
  const donnees = /src\/donnees\//.test((p.triggeredBy || '').replace(/\\/g, '/'));
  if (donnees && (Date.now() - ecrit < 3000 || modifiee())) p.path = '/aucune.html';
});
addEventListener('beforeunload', e => {
  if (modifiee() || enAttente.size) e.preventDefault();
});

/* ---------- démarrage ---------- */
try {
  const d = await api('cartes');
  NIV = ['2d', '1s', 't'].map(id => d.niveaux.find(n => n.id === id));
  CARTES = d.cartes;
  SUIVI = d.suivi;
  NIV.forEach(n => n.chapitres.forEach(c => (CH[c.id] = { ...c, niv: n.id })));
  try {
    const s = JSON.parse(localStorage.getItem('echo.verif') || '{}');
    if (NOMS[s.niv]) E.niv = s.niv;
    if (CH[s.ch]) E.ch = s.ch;
    if (FILTRES[s.filtre] && s.filtre !== 'alerte') E.filtre = s.filtre;
  } catch (e) {}
  if (E.ch === '*' && !localStorage.getItem('echo.verif')) E.ch = NIV[0].chapitres[0].id;
  choisir();
  rendre();
  /* contrôles automatiques par petits lots, pour ne pas bloquer la page */
  const reste = CARTES.map(c => c.id);
  (function lot() {
    for (const id of reste.splice(0, 40)) {
      const c = carte(id);
      if (!c || ALERTES.has(id)) continue;
      const A = controler(c);
      ALERTES.set(id, A);
      if (A.length && E.edit !== id && !art(id)?.contains(document.activeElement) && art(id))
        rafraichir(id);
    }
    if (reste.length) setTimeout(lot);
    else compteurs();
  })();
} catch (e) {
  $('liste').innerHTML = `<p class="vvide">${esc(e.message)}</p>`;
}
