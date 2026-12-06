// Génère les pages statiques du site à partir de index.html (gabarit) et assets/site.js (contenu).
// Usage : node outils/generer.mjs   (Node 18 ou plus, aucune dépendance)
// Produit : une page index.html par rubrique, par expertise et par récit (content/impact.json), 404.html, sitemap.xml, robots.txt.
import { readFileSync, writeFileSync, mkdirSync, existsSync, readdirSync, rmSync } from "node:fs";
import { createHash } from "node:crypto";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import vm from "node:vm";

const RACINE = join(dirname(fileURLToPath(import.meta.url)), "..");
const lire = f => readFileSync(join(RACINE, f), "utf8");
const empreinteFichier = f => createHash("sha256").update(lire(f)).digest("hex").slice(0, 10);

// 1. Exécuter le script du site sans navigateur pour obtenir les pages
const impact = existsSync(join(RACINE, "content/impact.json")) ? JSON.parse(lire("content/impact.json")) : { recits: [] };
// Équipe : content/equipe.json est recopié dans assets/equipe.js, que le navigateur charge avant site.js
const equipe = JSON.parse(lire("content/equipe.json"));
writeFileSync(join(RACINE, "assets/equipe.js"), "window.__EQUIPE = " + JSON.stringify(equipe).replace(/</g, "\\u003c") + ";\n");
const ctx = { console, __PRERENDER: true, __IMPACT: impact, __EQUIPE: equipe, document: {}, location: { pathname: "/", search: "", hash: "" }, history: {} };
ctx.window = ctx;
vm.createContext(ctx);
vm.runInContext(lire("assets/site.js"), ctx, { filename: "site.js" });
const { PAGES, P404, DATA, SITE, empreinte } = ctx.__SITE;

// 2. Gabarit
const gabarit = lire("index.html");
const vCss = empreinteFichier("assets/site.css"), vJs = empreinteFichier("assets/site.js");
const attr = s => String(s).replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;");
const url = k => SITE + "/" + (k ? k + "/" : "");
const json = o => JSON.stringify(o, null, 1).replace(/</g, "\\u003c");

const ORG = SITE + "/#organisation", SITEWEB = SITE + "/#site";
const organisation = {
  "@type": "Organization", "@id": ORG, name: "Synergie Sahel", url: SITE + "/",
  logo: SITE + "/assets/logo.png", image: SITE + "/assets/partage.png",
  email: "salamat@synergiesahel.org", description: PAGES[""].d,
  address: { "@type": "PostalAddress", addressLocality: "N'Djaména", addressCountry: "TD" },
  location: DATA.offices.map(o => ({ "@type": "Place", name: "Bureau de " + o.c,
    address: { "@type": "PostalAddress", addressLocality: o.c, addressRegion: o.prov, addressCountry: "TD" } })),
  areaServed: { "@type": "Country", name: "Tchad" },
  knowsAbout: [...DATA.expertises.map(e => e.k), "Enquêtes de terrain", "Collecte de données ODK et KoboCollect", "DHIS2",
    "Incubation d'entreprises", "Entrepreneuriat féminin", "Violences basées sur le genre", "Analyse de filières agropastorales"]
  // sameAs : ajouter ici les adresses des pages officielles (LinkedIn, Facebook) quand elles portent le nom Synergie Sahel.
};

function donneesStructurees(k, page) {
  const graphe = [organisation, { "@type": "WebSite", "@id": SITEWEB, url: SITE + "/", name: "Synergie Sahel", inLanguage: "fr", publisher: { "@id": ORG } }];
  const webpage = { "@type": "WebPage", "@id": url(k) + "#page", url: url(k), name: page.t, description: page.d,
    inLanguage: "fr", isPartOf: { "@id": SITEWEB }, about: { "@id": ORG } };
  if (k) {
    const fil = [["Accueil", ""]];
    if (page.parent) fil.push([PAGES[page.parent].nom, page.parent]);
    fil.push([page.nom, k]);
    webpage.breadcrumb = { "@type": "BreadcrumbList", itemListElement: fil.map(([n, c], i) => ({ "@type": "ListItem", position: i + 1, name: n, item: url(c) })) };
  }
  graphe.push(webpage);
  if (page.expertise) graphe.push({ "@type": "Service", "@id": url(k) + "#service", name: page.expertise.h1, serviceType: page.expertise.k,
    description: page.expertise.d, provider: { "@id": ORG }, areaServed: { "@type": "Country", name: "Tchad" }, url: url(k) });
  return json({ "@context": "https://schema.org", "@graph": graphe });
}

function blocSeo(k, page) {
  if (k === null) return `<title>${attr(page.t)}</title>\n<meta name="robots" content="noindex">`;
  const u = url(k);
  return [
    `<title>${attr(page.t)}</title>`,
    `<meta name="description" content="${attr(page.d)}">`,
    `<link rel="canonical" href="${u}">`,
    `<meta property="og:site_name" content="Synergie Sahel">`,
    `<meta property="og:title" content="${attr(page.t)}">`,
    `<meta property="og:description" content="${attr(page.d)}">`,
    `<meta property="og:type" content="website">`,
    `<meta property="og:url" content="${u}">`,
    `<meta property="og:locale" content="fr_FR">`,
    `<meta property="og:image" content="${SITE}/assets/partage.png">`,
    `<meta property="og:image:width" content="1200">`,
    `<meta property="og:image:height" content="630">`,
    `<meta property="og:image:alt" content="Synergie Sahel, cabinet de conseil et bureau d'études au Tchad">`,
    `<meta name="twitter:card" content="summary_large_image">`,
    `<script type="application/ld+json">\n${donneesStructurees(k, page)}\n</script>`
  ].join("\n");
}

const piedNav = DATA.expertises.map(e => `<a href="/expertises/${e.s}/">${e.k}</a>`).join("\n") +
  `\n<span>Bureaux${" "}: ${DATA.offices.map(o => o.c).join(" · ")}</span>`;

function construire(k, page) {
  const id = k === null ? "404" : k, contenu = page.r("");
  let h = gabarit
    .replace(/<!-- seo:debut -->[\s\S]*?<!-- seo:fin -->/, () => `<!-- seo:debut -->\n${blocSeo(k, page)}\n<!-- seo:fin -->`)
    .replace(/<main id="app"[^>]*>[\s\S]*?<\/main>/, () => `<main id="app" tabindex="-1" data-route="${attr(id)}" data-h="${empreinte(contenu)}">${contenu}</main>`)
    .replace(/<nav class="footer-nav"([^>]*)>[\s\S]*?<\/nav>/, (m, a) => `<nav class="footer-nav"${a}>\n${piedNav}\n</nav>`)
    .replace(/href="\/assets\/site\.css(\?v=[^"]*)?"/, `href="/assets/site.css?v=${vCss}"`)
    .replace(/src="\/assets\/site\.js(\?v=[^"]*)?"/, `src="/assets/site.js?v=${vJs}"`)
    .replace(/src="\/assets\/equipe\.js(\?v=[^"]*)?"/, `src="/assets/equipe.js?v=${empreinteFichier("assets/equipe.js")}"`)
    .replace(/ aria-current="page"/g, "");
  if (page.nav !== null) h = h.replace(new RegExp(`(data-nav="${page.nav}")`, "g"), '$1 aria-current="page"');
  return h;
}

// 3. Écriture des pages, en conservant la date de modification des pages inchangées
const anciennesDates = {};
if (existsSync(join(RACINE, "sitemap.xml"))) {
  for (const m of lire("sitemap.xml").matchAll(/<loc>([^<]+)<\/loc>\s*<lastmod>([^<]+)<\/lastmod>/g)) anciennesDates[m[1]] = m[2];
}
const aujourdhui = new Date().toISOString().slice(0, 10);
const entrees = [];
for (const [k, page] of Object.entries(PAGES)) {
  const fichier = k ? join(k, "index.html") : "index.html";
  const html = construire(k, page);
  const chemin = join(RACINE, fichier);
  const inchange = existsSync(chemin) && readFileSync(chemin, "utf8") === html;
  mkdirSync(dirname(chemin), { recursive: true });
  writeFileSync(chemin, html);
  entrees.push({ loc: url(k), lastmod: inchange && anciennesDates[url(k)] ? anciennesDates[url(k)] : aujourdhui, k });
}
writeFileSync(join(RACINE, "404.html"), construire(null, P404));

// Récits retirés ou masqués : supprimer leurs anciennes pages
const dossierImpact = join(RACINE, "impact");
if (existsSync(dossierImpact)) for (const d of readdirSync(dossierImpact, { withFileTypes: true })) {
  if (d.isDirectory() && !(("impact/" + d.name) in PAGES)) rmSync(join(dossierImpact, d.name), { recursive: true, force: true });
}

const priorite = k => k === "" ? "1.0" : k.includes("/") ? "0.8" : "0.9";
writeFileSync(join(RACINE, "sitemap.xml"), `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${entrees.map(e => `<url>\n<loc>${e.loc}</loc>\n<lastmod>${e.lastmod}</lastmod>\n<priority>${priorite(e.k)}</priority>\n</url>`).join("\n")}
</urlset>
`);
writeFileSync(join(RACINE, "robots.txt"), `User-agent: *\nAllow: /\n\nSitemap: ${SITE}/sitemap.xml\n`);
console.log(`${entrees.length} pages, 404.html, sitemap.xml et robots.txt générés.`);
