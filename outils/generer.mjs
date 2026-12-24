// Génère le site statique à partir du gabarit (src/gabarit/, src/composants/), du code (assets/js/) et du
// contenu (src/data/).
// Usage : npm run generer   (ou node outils/generer.mjs ; Node 22 ou plus, aucune dépendance)
//
// Étapes :
//   1. src/data/*.json est recopié dans assets/js/contenu.js, que lisent le navigateur et ce script ;
//   2. les modules de assets/js/ sont exécutés dans Node pour obtenir le HTML de chaque page ;
//   3. chaque page est écrite dans <adresse>/index.html à partir du gabarit src/gabarit/page.html, complété par
//      l'en-tête et le pied de page de src/composants/, avec ses balises pour les moteurs de recherche et une
//      table d'import qui donne à chaque module une adresse versionnée ;
//   4. 404.html, les pages de redirection, sitemap.xml et robots.txt sont écrits à leur tour.
//
// Le résultat ne dépend que des fichiers du dépôt : deux générations successives donnent les mêmes fichiers.
// La date de dernière modification du plan du site (sitemap.xml) est celle du jour, ou celle donnée par la
// variable d'environnement SOURCE_DATE_EPOCH (secondes depuis 1970), et ne change que pour une page dont le
// contenu a changé.
import { readFileSync, writeFileSync, mkdirSync, existsSync, readdirSync, rmSync } from "node:fs";
import { createHash } from "node:crypto";
import { dirname, join, relative } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import { genererAnglais } from "./anglais.mjs";

const RACINE = join(dirname(fileURLToPath(import.meta.url)), "..");
const lire = f => readFileSync(join(RACINE, f), "utf8");
const lireJson = f => JSON.parse(lire(f));
const empreinteFichier = f => createHash("sha256").update(lire(f)).digest("hex").slice(0, 10);

/* Anciennes adresses : page de redirection vers la nouvelle (adresse → nouvelle adresse) */
const REDIRECTIONS = { "cordis-entrepreneuriat": "cartographie" };

// 1. Contenu : src/data/*.json → assets/js/contenu.js
const groupes = lireJson("src/data/provinces.json").groupes;
/* « prov »: "SWEDD+" désigne un groupe de provinces défini dans src/data/provinces.json */
const avecGroupes = liste =>
  liste.map(o => {
    if (typeof o.prov !== "string") return o;
    if (!groupes[o.prov]) throw new Error(`Groupe de provinces inconnu : « ${o.prov} » (voir src/data/provinces.json)`);
    return { ...o, prov: groupes[o.prov] };
  });
const cartographie = lireJson("src/data/cartographie.json");
const contenu = {
  organisation: lireJson("src/data/organisation.json"),
  expertises: lireJson("src/data/expertises.json"),
  projets: avecGroupes(lireJson("src/data/projets.json")),
  plateformes: lireJson("src/data/plateformes.json"),
  cartographie: { ...cartographie, projets: avecGroupes(cartographie.projets) },
  histoire: avecGroupes(lireJson("src/data/histoire.json")),
  photos: lireJson("src/data/photos.json"),
  equipe: lireJson("src/data/equipe.json"),
  impact: existsSync(join(RACINE, "src/data/impact.json")) ? lireJson("src/data/impact.json") : { recits: [] }
};
writeFileSync(
  join(RACINE, "assets/js/contenu.js"),
  "// Fichier généré par outils/generer.mjs à partir de src/data/*.json : ne pas le modifier à la main.\n" +
    "export default " +
    JSON.stringify(contenu, null, 1).replace(/</g, "\\u003c") +
    ";\n"
);

// 2. Pages : exécution des modules du site
const { PAGES, P404 } = await import(pathToFileURL(join(RACINE, "assets/js/pages.js")).href);
const { DATA } = await import(pathToFileURL(join(RACINE, "assets/js/donnees.js")).href);
const { autreLangue, estAnglaise } = await import(pathToFileURL(join(RACINE, "assets/js/langue.js")).href);
const { SITE, empreinte } = await import(pathToFileURL(join(RACINE, "assets/js/outils.js")).href);

// 3. Gabarit : squelette de page, en-tête et pied de page communs (les commentaires <!--# … --> sont retirés)
const sansNotes = h => h.replace(/<!--#[\s\S]*?-->\n?/g, "");
const composant = nom => sansNotes(lire(`src/composants/${nom}.html`)).replace(/\n+$/, "");
const gabarit = sansNotes(lire("src/gabarit/page.html"))
  .replace("<!-- composant:entete -->", () => composant("entete"))
  .replace("<!-- composant:pied-de-page -->", () => composant("pied-de-page"));
const attr = s => String(s).replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;");
const url = k => SITE + "/" + (k ? k + "/" : "");

/* Image d'aperçu montrée quand une page est partagée (messagerie, réseau social). src/partage.json donne l'image
   de chaque page française ; une page sans image prend celle de l'accueil. Le titre écrit dans l'image est celui de
   la page : le changer oblige à refaire l'image. Les pages anglaises gardent l'image commune. */
const PARTAGES = lireJson("src/partage.json");
function imagePartage(k) {
  if (estAnglaise(k))
    return { u: SITE + "/assets/partage.png", alt: "Synergie Sahel, organisation de conseil et d'études au Tchad" };
  const p = PARTAGES[k] || PARTAGES[""],
    f = "assets/partage/" + p.fichier;
  return { u: `${SITE}/${f}?v=${empreinteFichier(f)}`, alt: p.alt };
}
const json = o => JSON.stringify(o, null, 1).replace(/</g, "\\u003c");

/* Table d'import : chaque module de assets/js/ reçoit une adresse avec ?v=<empreinte>, pour que le navigateur
   ne mélange jamais une ancienne et une nouvelle version après une mise en ligne. */
const modules = (function lister(dossier) {
  return readdirSync(join(RACINE, dossier), { withFileTypes: true }).flatMap(e =>
    e.isDirectory() ? lister(join(dossier, e.name)) : e.name.endsWith(".js") ? [join(dossier, e.name)] : []
  );
})("assets/js").sort();
const versionne = f => "/" + relative(RACINE, join(RACINE, f)).split("\\").join("/") + "?v=" + empreinteFichier(f);
const tableImport = { imports: Object.fromEntries(modules.map(f => ["/" + f.split("\\").join("/"), versionne(f)])) };
const blocModules = `<script type="importmap">${JSON.stringify(tableImport)}</script>\n<script type="module" src="${versionne("assets/js/main.js")}"></script>`;

/* Sécurité : GitHub Pages n'envoie aucun en-tête de sécurité. La politique de contenu (CSP) et la politique de
   référent sont donc posées en balises meta, avant tout script. La table d'import est un script en ligne : elle
   est autorisée par son empreinte SHA-256, recalculée à chaque génération. Toute nouvelle ressource externe
   (police, image, script) doit être ajoutée ici, sinon le navigateur la bloque. */
const empreinteTable = createHash("sha256").update(JSON.stringify(tableImport)).digest("base64");
const CSP = [
  "default-src 'self'",
  `script-src 'self' 'sha256-${empreinteTable}'`,
  "style-src 'self' 'unsafe-inline'",
  "font-src 'self'",
  "img-src 'self' data:",
  "connect-src 'self'",
  "object-src 'none'",
  "base-uri 'self'",
  "form-action 'self'"
].join("; ");
const blocSecurite = `<meta http-equiv="Content-Security-Policy" content="${CSP}">\n<meta name="referrer" content="strict-origin-when-cross-origin">`;

const ORG = SITE + "/#organisation",
  SITEWEB = SITE + "/#site";
const organisation = {
  "@type": "Organization",
  "@id": ORG,
  name: "Synergie Sahel",
  url: SITE + "/",
  logo: SITE + "/assets/logo.png",
  image: SITE + "/assets/partage.png",
  email: "salamat@synergiesahel.org",
  description: PAGES[""].d,
  address: { "@type": "PostalAddress", addressLocality: "N'Djaména", addressCountry: "TD" },
  location: DATA.offices.map(o => ({
    "@type": "Place",
    name: "Bureau de " + o.c,
    address: { "@type": "PostalAddress", addressLocality: o.c, addressRegion: o.prov, addressCountry: "TD" }
  })),
  areaServed: { "@type": "Country", name: "Tchad" },
  knowsAbout: [
    ...DATA.expertises.map(e => e.k),
    "Enquêtes de terrain",
    "Collecte de données ODK et KoboCollect",
    "DHIS2",
    "Incubation d'entreprises",
    "Entrepreneuriat féminin",
    "Violences basées sur le genre",
    "Analyse de filières agropastorales"
  ]
  // sameAs : ajouter ici les adresses des pages officielles (LinkedIn, Facebook) quand elles portent le nom Synergie Sahel.
};

function donneesStructurees(k, page) {
  const graphe = [
    organisation,
    {
      "@type": "WebSite",
      "@id": SITEWEB,
      url: SITE + "/",
      name: "Synergie Sahel",
      inLanguage: "fr",
      publisher: { "@id": ORG }
    }
  ];
  const webpage = {
    "@type": "WebPage",
    "@id": url(k) + "#page",
    url: url(k),
    name: page.t,
    description: page.d,
    inLanguage: "fr",
    isPartOf: { "@id": SITEWEB },
    about: { "@id": ORG }
  };
  if (k) {
    const fil = [["Accueil", ""]];
    if (page.parent) fil.push([PAGES[page.parent].nom, page.parent]);
    fil.push([page.nom, k]);
    webpage.breadcrumb = {
      "@type": "BreadcrumbList",
      itemListElement: fil.map(([n, c], i) => ({ "@type": "ListItem", position: i + 1, name: n, item: url(c) }))
    };
  }
  graphe.push(webpage);
  if (page.expertise)
    graphe.push({
      "@type": "Service",
      "@id": url(k) + "#service",
      name: page.expertise.h1,
      serviceType: page.expertise.k,
      description: page.expertise.d,
      provider: { "@id": ORG },
      areaServed: { "@type": "Country", name: "Tchad" },
      url: url(k)
    });
  return json({ "@context": "https://schema.org", "@graph": graphe });
}

/* Même page dans l'autre langue, pour les moteurs de recherche. Le français est la langue par défaut. */
function alternes(k) {
  const ici = url(k),
    autre = SITE + autreLangue(k),
    [fr, en] = estAnglaise(k) ? [autre, ici] : [ici, autre];
  return [
    `<link rel="alternate" hreflang="fr" href="${fr}">`,
    `<link rel="alternate" hreflang="en" href="${en}">`,
    `<link rel="alternate" hreflang="x-default" href="${fr}">`
  ];
}

function blocSeo(k, page) {
  if (k === null) return `<title>${attr(page.t)}</title>\n<meta name="robots" content="noindex">`;
  const u = url(k),
    image = imagePartage(k);
  return [
    `<title>${attr(page.t)}</title>`,
    `<meta name="description" content="${attr(page.d)}">`,
    `<link rel="canonical" href="${u}">`,
    ...alternes(k),
    `<meta property="og:site_name" content="Synergie Sahel">`,
    `<meta property="og:title" content="${attr(page.t)}">`,
    `<meta property="og:description" content="${attr(page.d)}">`,
    `<meta property="og:type" content="website">`,
    `<meta property="og:url" content="${u}">`,
    `<meta property="og:locale" content="fr_FR">`,
    `<meta property="og:image" content="${image.u}">`,
    `<meta property="og:image:width" content="1200">`,
    `<meta property="og:image:height" content="630">`,
    `<meta property="og:image:alt" content="${attr(image.alt)}">`,
    `<meta name="twitter:card" content="summary_large_image">`,
    `<script type="application/ld+json">\n${donneesStructurees(k, page)}\n</script>`
  ].join("\n");
}

const piedNav =
  DATA.expertises.map(e => `<a href="/expertises/${e.s}/">${e.k}</a>`).join("\n") +
  `\n<span>Bureaux\u00a0: ${DATA.offices.map(o => o.c).join(" · ")}</span>`;

function construire(k, page) {
  const id = k === null ? "404" : k,
    html = page.r("");
  let h = gabarit
    .replace(
      /<!-- securite:debut -->[\s\S]*?<!-- securite:fin -->/,
      () => `<!-- securite:debut -->\n${blocSecurite}\n<!-- securite:fin -->`
    )
    .replace(
      /<!-- seo:debut -->[\s\S]*?<!-- seo:fin -->/,
      () => `<!-- seo:debut -->\n${blocSeo(k, page)}\n<!-- seo:fin -->`
    )
    .replace(
      /<main id="app"[^>]*>[\s\S]*?<\/main>/,
      () => `<main id="app" tabindex="-1" data-route="${attr(id)}" data-h="${empreinte(html)}">${html}</main>`
    )
    .replace(
      /<nav class="footer-nav"([^>]*)>[\s\S]*?<\/nav>/,
      (m, a) => `<nav class="footer-nav"${a}>\n${piedNav}\n</nav>`
    )
    .replace(
      /href="\/assets\/site\.css(\?v=[^"]*)?"/,
      `href="/assets/site.css?v=${empreinteFichier("assets/site.css")}"`
    )
    .replace(
      /<!-- modules:debut -->[\s\S]*?<!-- modules:fin -->/,
      () => `<!-- modules:debut -->\n${blocModules}\n<!-- modules:fin -->`
    )
    .replace(/(<a data-langue href=)"[^"]*"/, `$1"${autreLangue(k)}"`)
    .replace(/ aria-current="page"/g, "");
  if (page.nav !== null) h = h.replace(new RegExp(`(data-nav="${page.nav}")`, "g"), '$1 aria-current="page"');
  return h;
}

// 4. Écriture des pages, en conservant la date de modification des pages inchangées
const anciennesDates = {};
if (existsSync(join(RACINE, "sitemap.xml"))) {
  for (const m of lire("sitemap.xml").matchAll(/<loc>([^<]+)<\/loc>\s*<lastmod>([^<]+)<\/lastmod>/g))
    anciennesDates[m[1]] = m[2];
}
const dateSource = process.env.SOURCE_DATE_EPOCH ? new Date(Number(process.env.SOURCE_DATE_EPOCH) * 1000) : new Date();
const aujourdhui = dateSource.toISOString().slice(0, 10);
/* Une page ne compte comme modifiée que si son contenu change : les versions ?v= des modules et de la feuille
   de style changent à chaque modification du code et ne déplacent pas la date du plan du site. */
const sansVersions = h => h.replace(/\?v=[0-9a-f]{10}/g, "");
const entrees = [];
for (const [k, page] of Object.entries(PAGES)) {
  const fichier = k ? join(k, "index.html") : "index.html";
  const html = construire(k, page);
  const chemin = join(RACINE, fichier);
  const inchange = existsSync(chemin) && sansVersions(readFileSync(chemin, "utf8")) === sansVersions(html);
  mkdirSync(dirname(chemin), { recursive: true });
  writeFileSync(chemin, html);
  entrees.push({ loc: url(k), lastmod: inchange && anciennesDates[url(k)] ? anciennesDates[url(k)] : aujourdhui, k });
}
writeFileSync(join(RACINE, "404.html"), construire(null, P404));

/* Version anglaise (/en/) : voir outils/anglais.mjs. Ne fait rien quand ce script tourne déjà pour l'anglais. */
entrees.push(...(await genererAnglais(RACINE)));

// Récits retirés ou masqués : supprimer leurs anciennes pages
const dossierImpact = join(RACINE, "impact");
if (existsSync(dossierImpact))
  for (const d of readdirSync(dossierImpact, { withFileTypes: true })) {
    if (d.isDirectory() && !("impact/" + d.name in PAGES))
      rmSync(join(dossierImpact, d.name), { recursive: true, force: true });
  }

// Redirections des anciennes adresses
for (const [ancienne, nouvelle] of Object.entries(REDIRECTIONS)) {
  const cible = "/" + nouvelle + "/",
    nom = (PAGES[nouvelle] || {}).nom || "Synergie Sahel";
  mkdirSync(join(RACINE, ancienne), { recursive: true });
  writeFileSync(
    join(RACINE, ancienne, "index.html"),
    `<!doctype html>
<html lang="fr"><head><meta charset="utf-8"><title>${attr(nom)} · Synergie Sahel</title><link rel="canonical" href="${SITE}${cible}"><meta name="robots" content="noindex"><meta http-equiv="refresh" content="0; url=${cible}"><script>location.replace("${cible}" + location.search)</script></head><body><p><a href="${cible}">Cette page a changé d'adresse.</a></p></body></html>
`
  );
}

const priorite = c => {
  const k = c.replace(/^en(\/|$)/, "");
  return k === "" ? "1.0" : k.includes("/") ? "0.8" : "0.9";
};
writeFileSync(
  join(RACINE, "sitemap.xml"),
  `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${entrees.map(e => `<url>\n<loc>${e.loc}</loc>\n<lastmod>${e.lastmod}</lastmod>\n<priority>${priorite(e.k)}</priority>\n</url>`).join("\n")}
</urlset>
`
);
writeFileSync(join(RACINE, "robots.txt"), `User-agent: *\nAllow: /\n\nSitemap: ${SITE}/sitemap.xml\n`);
console.log(
  `${entrees.length} pages (français et anglais), 404.html, ${Object.keys(REDIRECTIONS).length} redirection(s), sitemap.xml et robots.txt générés.`
);
