// Vérifie le contenu (src/data/*.json) et les pages générées, sans dépendance.
// Usage : npm run verifier   (après npm run generer). Code de sortie 1 s'il reste une erreur.
//
// Contenu : champs obligatoires, valeurs autorisées, provinces connues, fichiers d'image présents.
// Pages : chaque page a un titre, une description et une adresse canonique ; chaque lien ou fichier
// interne (href="/…", src="/…") existe dans le dépôt.
import { readFileSync, existsSync, statSync, readdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const RACINE = join(dirname(fileURLToPath(import.meta.url)), "..");
const lire = f => readFileSync(join(RACINE, f), "utf8");
const erreurs = [],
  avertissements = [];
const erreur = (ou, msg) => erreurs.push(`${ou} : ${msg}`);
const avert = (ou, msg) => avertissements.push(`${ou} : ${msg}`);

function json(f) {
  try {
    return JSON.parse(lire(f));
  } catch (e) {
    erreur(f, "JSON illisible (" + e.message + ")");
    return null;
  }
}
const { MAP } = await import(pathToFileURL(join(RACINE, "assets/js/carte-tchad.js")).href);
const { ICO } = await import(pathToFileURL(join(RACINE, "assets/js/icones.js")).href);
const { LARGEURS_PHOTO, LARGEURS_PORTRAIT, variantes } = await import(
  pathToFileURL(join(RACINE, "outils/images-communs.mjs")).href
);
const PROVINCES = new Set(Object.keys(MAP.paths));
const texte = v => typeof v === "string" && v.trim() !== "";
const slug = v => typeof v === "string" && /^[a-z0-9]+(-[a-z0-9]+)*$/.test(v);
const adresse = v => typeof v === "string" && (/^https?:\/\//.test(v) || v.startsWith("/"));

/** Vérifie les champs obligatoires (texte non vide) d'un objet. */
function requis(ou, o, champs) {
  for (const c of champs) if (!texte(o[c])) erreur(ou, `champ « ${c} » manquant ou vide`);
}
/** Vérifie un champ « prov » : liste de provinces connues, ou nom d'un groupe de src/data/provinces.json. */
function provinces(ou, o, groupes) {
  if (o.prov === undefined) return;
  if (typeof o.prov === "string") {
    if (!groupes[o.prov]) erreur(ou, `groupe de provinces inconnu « ${o.prov} »`);
    return;
  }
  if (!Array.isArray(o.prov)) {
    erreur(ou, "« prov » doit être une liste de provinces ou le nom d'un groupe");
    return;
  }
  for (const p of o.prov)
    if (!PROVINCES.has(p)) erreur(ou, `province inconnue « ${p} » (orthographe de carte-tchad.js attendue)`);
}

// Contenu
const lienExterne = (ou, o) => {
  if (
    o.u !== undefined &&
    (!Array.isArray(o.u) || !texte(o.u[0]) || !/^(https?:\/\/|\/[a-z0-9-]+\/)/.test(o.u[1] || ""))
  )
    erreur(ou, "« u » : [libellé, adresse http(s) ou /rubrique/] attendu");
};
const provincesJson = json("src/data/provinces.json") || { groupes: {} };
const groupes = provincesJson.groupes || {};
for (const [g, l] of Object.entries(groupes)) provinces(`provinces.json, groupe ${g}`, { prov: l }, {});

const orga = json("src/data/organisation.json");
if (orga) {
  (orga.offices || []).forEach((o, i) => {
    requis(`organisation.json, offices[${i}]`, o, ["c", "p", "prov"]);
    if (!PROVINCES.has(o.prov)) erreur(`organisation.json, offices[${i}]`, `province inconnue « ${o.prov} »`);
  });
  (orga.funders || []).forEach((f, i) => {
    const ou = `organisation.json, funders[${i}]`;
    if (!Array.isArray(f) || f.length < 2 || f.length > 3 || !texte(f[0]))
      return erreur(ou, "[nom, précision, logo] attendu (précision et logo peuvent être vides)");
    if (f[2] && !existsSync(join(RACINE, "assets/logos", f[2]))) erreur(ou, `logo introuvable : assets/logos/${f[2]}`);
  });
  (orga.how || []).forEach((h, i) => requis(`organisation.json, how[${i}]`, h, ["b", "t", "d"]));
}

const expertises = json("src/data/expertises.json") || [];
const themes = new Set(expertises.map(e => e.th));
const slugsExp = new Set();
expertises.forEach((e, i) => {
  const ou = `expertises.json[${i}] ${e.k || ""}`;
  requis(ou, e, ["k", "s", "th", "h1", "st", "sd", "t", "d"]);
  if (!slug(e.s)) erreur(ou, "« s » doit être une adresse en minuscules, chiffres et tirets");
  if (slugsExp.has(e.s)) erreur(ou, `adresse « ${e.s} » en double`);
  slugsExp.add(e.s);
  if (!Array.isArray(e.tags) || !e.tags.length) erreur(ou, "« tags » : liste attendue");
  if (texte(e.sd) && e.sd.length > 170) avert(ou, `description de ${e.sd.length} caractères (160 conseillés)`);
});

const projets = json("src/data/projets.json") || [];
projets.forEach((p, i) => {
  const ou = `projets.json[${i}] ${(p.t || "").slice(0, 40)}`;
  requis(ou, p, ["t", "th", "an", "cl", "zo", "d", "re"]);
  if (texte(p.th) && !themes.has(p.th)) erreur(ou, `domaine « ${p.th} » absent de expertises.json (champ th)`);
  provinces(ou, p, groupes);
  lienExterne(ou, p);
  if (p.recit !== undefined && !/^\/impact\/[a-z0-9-]+\/$/.test(p.recit))
    erreur(ou, "« recit » : /impact/.../ attendu");
  if (!p.nat && p.prov === undefined) avert(ou, "ni « prov » ni « nat » : le projet n'apparaît sur aucune carte");
});

const plats = json("src/data/plateformes.json") || [];
plats.forEach((p, i) => {
  const ou = `plateformes.json[${i}] ${p.k || ""}`;
  requis(ou, p, ["ic", "k", "t", "d", "ctx"]);
  if (texte(p.ic) && !ICO[p.ic]) erreur(ou, `pictogramme « ${p.ic} » absent de assets/js/icones.js`);
  if (!Array.isArray(p.pts)) erreur(ou, "« pts » : liste attendue");
  if (!Array.isArray(p.kpi) || p.kpi.some(k => !Array.isArray(k) || k.length !== 2))
    erreur(ou, "« kpi » : liste de paires [chiffre, libellé] attendue");
  if (!Array.isArray(p.l) || p.l.length !== 3 || !adresse(p.l[1]))
    erreur(ou, "« l » : [libellé, adresse, 1 si site externe sinon 0] attendu");
});

const STATUTS = ["En cours", "Achevé", "En préparation", "Statut non publié"];
const carto = json("src/data/cartographie.json");
if (carto) {
  if (!texte(carto.mise_a_jour)) erreur("cartographie.json", "« mise_a_jour » manquant");
  const doms = new Set(carto.domaines || []);
  (carto.projets || []).forEach((p, i) => {
    const ou = `cartographie.json, projets[${i}] ${p.s || (p.t || "").slice(0, 40)}`;
    requis(ou, p, ["t", "st", "ty", "d"]);
    if (!Array.isArray(p.b) || !p.b.length) erreur(ou, "« b » (bailleurs) : liste non vide attendue");
    if (!STATUTS.includes(p.st)) erreur(ou, `statut « ${p.st} » : valeurs possibles ${STATUTS.join(", ")}`);
    if (!Array.isArray(p.dm) || !p.dm.length) erreur(ou, "« dm » (domaines) : liste non vide attendue");
    else for (const d of p.dm) if (!doms.has(d)) erreur(ou, `domaine « ${d} » absent de la liste « domaines »`);
    if (!Array.isArray(p.src) || !p.src.length) erreur(ou, "« src » : au moins une source [titre, adresse] attendue");
    else
      p.src.forEach((s, j) => {
        if (!Array.isArray(s) || !texte(s[0]) || !/^https?:\/\//.test(s[1] || ""))
          erreur(ou, `source ${j + 1} : [titre, adresse http(s)] attendu`);
      });
    if (p.ct !== undefined && (!Array.isArray(p.ct) || !texte(p.ct[0]) || !/^https?:\/\//.test(p.ct[1] || "")))
      erreur(ou, "« ct » : [contact, adresse de la page source] attendu");
    provinces(ou, p, groupes);
  });
}

const histoire = json("src/data/histoire.json") || [];
histoire.forEach((h, i) => {
  const ou = `histoire.json[${i}] ${h.an || ""}`;
  requis(ou, h, ["an", "t", "lieu", "tx"]);
  if (!Array.isArray(h.refs) || !h.refs.length) erreur(ou, "« refs » : titres de mandats de projets.json attendus");
  else
    h.refs.forEach(r => {
      if (!projets.some(p => p.t === r)) erreur(ou, `« refs » : « ${r} » absent de projets.json`);
    });
  if (
    h.photo &&
    !Object.values(json("src/data/photos.json") || {})
      .flat()
      .some(p => p.f === h.photo)
  )
    erreur(ou, `photo « ${h.photo} » absente de photos.json`);
  if (!Array.isArray(h.ch) || h.ch.length !== 2) erreur(ou, "« ch » : [chiffre, libellé] attendu");
  provinces(ou, h, groupes);
  lienExterne(ou, h);
  if (!h.nat && !h.prov) erreur(ou, "« prov » ou « nat » attendu (mini-carte)");
});

const equipe = json("src/data/equipe.json");
if (equipe) {
  (equipe.sections || []).forEach(s =>
    (s.profils || []).forEach(m => {
      const ou = `equipe.json, ${s.titre} : ${m.nom || "?"}`;
      requis(ou, m, ["fonction", "nom"]);
      if (m.photo && !existsSync(join(RACINE, "assets/equipe", m.photo)))
        erreur(ou, `portrait introuvable : assets/equipe/${m.photo}`);
    })
  );
  (equipe.consultants || []).forEach(g =>
    (g.profils || []).forEach(c => requis(`equipe.json, consultants ${g.domaine}`, c, ["nom", "specialite"]))
  );
}

const impact = json("src/data/impact.json");
if (impact) {
  const vus = new Set();
  (impact.recits || []).forEach((a, i) => {
    const ou = `impact.json, récit ${i + 1} ${a.slug || ""}`;
    if (!slug(a.slug)) erreur(ou, "« slug » : minuscules, chiffres et tirets attendus");
    if (vus.has(a.slug)) erreur(ou, "« slug » en double");
    vus.add(a.slug);
    if (a.publie !== false) requis(ou, a, ["titre", "chapo", "source"]);
    (a.sections || []).forEach(s => {
      if (s.lien && !(texte(s.lien[0]) && /^https:\/\/\S+$/.test(s.lien[1] || "")))
        erreur(ou, "« lien » d'une section : [libellé, adresse en https, nom lu] attendu");
    });
    if (a.points) {
      const { n, u, g } = a.points,
        total = Array.isArray(g) ? g.reduce((s, x) => s + x[0], 0) : 0;
      if (!texte(u) || !total || !g.every(x => Number.isInteger(x[0]) && x[0] > 0 && texte(x[1])))
        erreur(ou, "« points » : unité « u » et groupes « g » [nombre, libellé] attendus");
      if (n !== a.une?.n) erreur(ou, `« points » décompose ${n}, le chiffre à la une est ${a.une?.n}`);
      if (/^\d+$/.test(n) && +n !== total) erreur(ou, `« points » : les groupes font ${total}, pas ${n}`);
    }
  });
}

// Pages générées
const { PAGES } = await import(pathToFileURL(join(RACINE, "assets/js/pages.js")).href);
const photos = json("src/data/photos.json") || {};
for (const [k, l] of Object.entries(photos)) {
  if (!(k in PAGES)) erreur(`photos.json, « ${k} »`, "aucune page à cette adresse");
  l.forEach(x => {
    if (!existsSync(join(RACINE, "assets/photos", x.f)))
      erreur(`photos.json, « ${k} »`, `fichier introuvable : assets/photos/${x.f}`);
    if (!texte(x.alt)) erreur(`photos.json, « ${k} »`, "texte alternatif (alt) manquant");
    for (const [, v] of variantes(x.f, x.w || 1600, LARGEURS_PHOTO))
      if (!existsSync(join(RACINE, "assets/photos", v)))
        erreur(`photos.json, « ${k} »`, `variante introuvable : assets/photos/${v} (lancer npm run images)`);
  });
}
/* Variantes WebP des photos de carrousel (fichiers -1600) et des portraits : voir outils/images.mjs. */
for (const f of readdirSync(join(RACINE, "assets/photos")).filter(f => /-1600\.jpe?g$/i.test(f)))
  for (const [, v] of variantes(f, 800, LARGEURS_PHOTO))
    if (!existsSync(join(RACINE, "assets/photos", v)))
      erreur(`assets/photos/${f}`, `variante introuvable : assets/photos/${v} (lancer npm run images)`);
for (const f of readdirSync(join(RACINE, "assets/equipe")).filter(f => /\.jpe?g$/i.test(f)))
  for (const [, v] of variantes(f, 240, LARGEURS_PORTRAIT))
    if (!existsSync(join(RACINE, "assets/equipe", v)))
      erreur(`assets/equipe/${f}`, `variante introuvable : assets/equipe/${v} (lancer npm run images)`);

const existe = chemin => {
  const p = join(RACINE, decodeURIComponent(chemin));
  if (!existsSync(p)) return false;
  return statSync(p).isDirectory() ? existsSync(join(p, "index.html")) : true;
};
const titres = new Map();
/* Pages anglaises : une par page française, à l'adresse donnée par assets/js/langue.js. */
const { enAnglais } = await import(pathToFileURL(join(RACINE, "assets/js/langue.js")).href);
for (const k of Object.keys(PAGES))
  if (enAnglais(k) === null) erreur("assets/js/langue.js", `adresse anglaise manquante pour « /${k}/ »`);
const adressesHtml = Object.keys(PAGES).flatMap(k => [k, enAnglais(k)].filter(x => x !== null));
const fichiersHtml = [...adressesHtml.map(k => (k ? k + "/index.html" : "index.html")), "404.html"];
for (const f of fichiersHtml) {
  if (!existsSync(join(RACINE, f))) {
    erreur(f, "page absente : lancer npm run generer");
    continue;
  }
  const h = lire(f);
  const t = (h.match(/<title>([^<]*)<\/title>/) || [])[1];
  if (!t) erreur(f, "balise title absente");
  if (f !== "404.html") {
    if (!/<meta name="description" content="[^"]+">/.test(h)) erreur(f, "description absente");
    if (!/<link rel="canonical" href="[^"]+">/.test(h)) erreur(f, "adresse canonique absente");
    if (t && titres.has(t)) erreur(f, `titre identique à celui de ${titres.get(t)}`);
    else if (t) titres.set(t, f);
  }
  for (const m of h.matchAll(/(?:href|src)="(\/[^"/][^"]*|\/)"/g)) {
    const chemin = m[1].split(/[?#]/)[0];
    if (!existe(chemin)) erreur(f, `lien interne cassé : ${m[1]}`);
  }
}
const modules = readdirSync(join(RACINE, "assets/js"));
if (!modules.includes("contenu.js")) erreur("assets/js/contenu.js", "absent : lancer npm run generer");

// Bilan
for (const a of avertissements) console.log("Avertissement · " + a);
for (const e of erreurs) console.log("Erreur · " + e);
console.log(
  `${fichiersHtml.length} pages et ${projets.length + (carto ? carto.projets.length : 0)} fiches vérifiées : ${erreurs.length} erreur(s), ${avertissements.length} avertissement(s).`
);
process.exit(erreurs.length ? 1 : 0);
