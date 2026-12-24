// Version anglaise du site (/en/), appelée par outils/generer.mjs.
//
// Le français reste la seule source : la mise en page, le code et les contenus ne sont écrits qu'une fois.
// Ce script copie le site dans un dossier temporaire, y remplace les textes français par l'anglais, lance
// generer.mjs sur cette copie, puis rapporte les pages (en/) et les modules traduits (assets/en/js/).
//
// Traductions, dans src/anglais/ :
//   contenus.json  textes de src/data/ : { "texte français": "texte anglais" }
//   code.json      textes écrits dans le code : { "fichier": [["extrait français", "extrait anglais"], …] }
//   pages.js       table des pages anglaises
// Un texte français sans traduction reste en français sur la page anglaise et s'affiche ici en avertissement :
// une correction du français n'est jamais bloquée par l'anglais.
import { cpSync, existsSync, mkdirSync, mkdtempSync, readFileSync, readdirSync, rmSync, writeFileSync } from "node:fs";
import { spawnSync } from "node:child_process";
import { tmpdir } from "node:os";
import { basename, dirname, join } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const lire = f => readFileSync(f, "utf8");
const JS = "assets/en/js";

/* Champs de src/data/ qui ne se traduisent pas : adresses, fichiers, provinces, noms de personnes. */
const FIGES = new Set(["prov", "slug", "f", "ic", "photo", "linkedin", "_aide"]);
const SANS_AVIS = new Set(["nom", "s"]);
const NOMBRE = /^\+?\d[\d\s,./:+-]*%?\+?$/;

/** Nombre seul : « 18,0 % » devient « 18.0% », « 2 405 » devient « 2,405 ». */
const nombre = s =>
  s
    .replace(/(\d)\s(?=\d{3}(?!\d))/g, "$1,")
    .replace(/(\d),(\d{1,2})(?!\d)/g, "$1.$2")
    .replace(/\s%/, "%");

/* Adresses françaises et anglaises, lues dans assets/js/langue.js au lancement : la copie temporaire n'a pas ce fichier. */
let langue;

/** Adresse interne « /impact/<slug>/ » en anglais ; les autres chemins ne changent pas. */
const lienInterne = x => {
  const k = x.endsWith("/") ? langue.enAnglais(x.slice(1, -1)) : null;
  return k === null ? x : `/${k}/`;
};

/** Traduit les contenus d'un fichier de src/data/ et note les textes sans anglais. */
function traduireContenu(x, dico, absents, cle) {
  if (Array.isArray(x)) return x.map(v => traduireContenu(v, dico, absents, cle));
  if (x && typeof x === "object")
    return Object.fromEntries(
      Object.entries(x).map(([c, v]) => [c, FIGES.has(c) ? v : traduireContenu(v, dico, absents, c)])
    );
  if (typeof x !== "string" || !x.trim()) return x;
  if (x.startsWith("http")) return dico[x] ?? x;
  if (x.startsWith("/")) return lienInterne(x);
  if (x in dico) return dico[x];
  if (NOMBRE.test(x)) return nombre(x);
  if (!SANS_AVIS.has(cle) && !/\.(png|jpe?g|svg)$/.test(x)) absents.push(x);
  return x;
}

/** Remplace les extraits d'un fichier de code, du plus long au plus court ; une espace vaut aussi une insécable. */
function traduireCode(texte, paires, absents, fichier) {
  for (const [fr, en] of [...paires].sort((a, b) => b[0].length - a[0].length)) {
    const motif = new RegExp(fr.replace(/[.*+?^${}()|[\]\\]/g, "\\$&").replace(/ /g, "[ \\u00a0\\u202f]"), "g");
    if (!motif.test(texte)) absents.push(`${fichier} : ${fr}`);
    texte = texte.replace(motif, () => en);
  }
  return texte;
}

const fichiersJs = d =>
  readdirSync(d, { withFileTypes: true }).flatMap(e =>
    e.isDirectory() ? fichiersJs(join(d, e.name)) : e.name.endsWith(".js") ? [join(d, e.name)] : []
  );

/** Pages anglaises citées dans un plan du site : { loc, lastmod, k }, k étant l'adresse sans barres obliques. */
const pagesAnglaises = plan =>
  [...plan.matchAll(/<loc>([^<]+)<\/loc>\s*<lastmod>([^<]+)<\/lastmod>/g)]
    .map(([, loc, lastmod]) => ({ loc, lastmod, k: new URL(loc).pathname.replace(/^\/|\/$/g, "") }))
    .filter(e => e.k === "en" || e.k.startsWith("en/"));

/** Écrit la version anglaise dans racine/en/ et racine/assets/en/js/ ; renvoie ses entrées pour sitemap.xml. */
export async function genererAnglais(racine) {
  if (process.env.SITE_LANGUE === "en") return [];
  /* Gel provisoire, le temps d'une traduction : les pages anglaises publiées ne changent pas (src/anglais/gel.md). */
  if (existsSync(join(racine, "src/anglais/gel.md"))) {
    console.log("Version anglaise figée : pages /en/ laissées telles quelles (src/anglais/gel.md).");
    return pagesAnglaises(lire(join(racine, "sitemap.xml")));
  }
  langue = await import(pathToFileURL(join(racine, "assets/js/langue.js")).href);
  const contenus = JSON.parse(lire(join(racine, "src/anglais/contenus.json")));
  const code = JSON.parse(lire(join(racine, "src/anglais/code.json")));
  const absents = [];
  const copie = mkdtempSync(join(tmpdir(), "site-en-"));
  try {
    /* 1. Copie de ce que lit le générateur. Les modules passent dans assets/en/js/. */
    for (const f of ["src", "outils", "en", "sitemap.xml", "assets/site.css", "assets/partage"])
      if (existsSync(join(racine, f))) {
        mkdirSync(dirname(join(copie, f)), { recursive: true });
        cpSync(join(racine, f), join(copie, f), { recursive: true });
      }
    cpSync(join(racine, "assets/js"), join(copie, JS), { recursive: true });
    writeFileSync(join(copie, "package.json"), '{ "type": "module" }\n');

    /* 2. Contenus */
    const donnees = join(copie, "src/data");
    for (const f of readdirSync(donnees).filter(f => f.endsWith(".json") && f !== "provinces.json")) {
      const o = traduireContenu(JSON.parse(lire(join(donnees, f))), contenus, absents);
      writeFileSync(join(donnees, f), JSON.stringify(o, null, 1));
    }

    /* 3. Code, en-tête, pied de page, gabarit. Les clés de code.json sont des chemins depuis la racine. */
    const dans = f => join(copie, f.replace(/^assets\/js\//, JS + "/"));
    for (const [f, paires] of Object.entries(code)) {
      if (!existsSync(dans(f))) {
        absents.push(`${f} : fichier absent`);
        continue;
      }
      writeFileSync(dans(f), traduireCode(lire(dans(f)), paires, absents, f));
    }
    /* Adresses écrites en dur dans le code exécuté après un clic */
    const rubriques = Object.keys(langue.ADRESSES_EN).filter(Boolean).join("|");
    const litteral = new RegExp('(["\'`]|href=")/(' + rubriques + ")/(?=[\"'`?#])", "g");
    for (const f of fichiersJs(join(copie, JS))) {
      if (["langue.js", "contenu.js"].includes(basename(f))) continue;
      writeFileSync(
        f,
        lire(f)
          .replace(litteral, (m, avant, k) => `${avant}/${langue.enAnglais(k)}/`)
          .replace(/(localeCompare\([^)]*, )"fr"/g, '$1"en"')
          .replace("/src/data/impact.json", "/assets/en/impact.json")
      );
    }
    const generateur = join(copie, "outils/generer.mjs");
    writeFileSync(generateur, lire(generateur).replaceAll("assets/js", JS));
    writeFileSync(join(copie, JS, "pages-source.js"), lire(join(copie, JS, "pages.js")));
    cpSync(join(racine, "src/anglais/pages.js"), join(copie, JS, "pages.js"));

    /* 4. Génération de la copie */
    rmSync(join(copie, "assets/en/js/contenu.js"), { force: true });
    const r = spawnSync(process.execPath, [generateur], {
      env: { ...process.env, SITE_LANGUE: "en" },
      encoding: "utf8"
    });
    if (r.status !== 0) throw new Error("Version anglaise : la génération a échoué\n" + r.stderr);

    /* 5. Pages écrites dans la copie, d'après son plan du site ; les liens du menu et du pied de page suivent */
    const entrees = pagesAnglaises(lire(join(copie, "sitemap.xml")));
    rmSync(join(racine, "en"), { recursive: true, force: true });
    rmSync(join(racine, "assets/en"), { recursive: true, force: true });
    for (const { k } of entrees) {
      mkdirSync(join(racine, k), { recursive: true });
      writeFileSync(join(racine, k, "index.html"), lire(join(copie, k, "index.html")));
    }
    cpSync(join(copie, JS), join(racine, JS), { recursive: true });
    writeFileSync(join(racine, "assets/en/impact.json"), lire(join(donnees, "impact.json")) + "\n");

    const uniques = [...new Set(absents)];
    if (uniques.length)
      console.log(
        `Avertissement · version anglaise : ${uniques.length} texte(s) sans traduction (src/anglais/)\n` +
          uniques.map(t => "  - " + t.slice(0, 160)).join("\n")
      );
    return entrees;
  } finally {
    rmSync(copie, { recursive: true, force: true });
  }
}

/* Lancé seul : liste les textes sans anglais (npm run anglais). */
if (process.argv[1] === fileURLToPath(import.meta.url))
  await genererAnglais(join(dirname(fileURLToPath(import.meta.url)), ".."));
