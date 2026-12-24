// Page « Notre histoire » (/histoire/) : les mandats racontés par leurs lieux (src/data/histoire.json).
// Chaque étape renvoie par « refs » aux mandats de src/data/projets.json : partenaires et années y sont lus.
// La carte de points qui suit la lecture est dessinée par parcours.js ; sur écran étroit et sans JavaScript, chaque
// étape porte sa propre carte.
import { DATA, HISTOIRE, PHOTOS } from "../donnees.js";
import { MAP } from "../carte-tchad.js";
import { lienFleche } from "../composants.js";
import { esc, typo, ARR, sourceWebp } from "../outils.js";
import { mots } from "./accueil.js";

const titre = (t, cls = "") => `<h2 class="ac-t${cls}" data-mots>${mots(esc(typo(t)))}</h2>`;
const FICHES = Object.fromEntries(
  Object.values(PHOTOS)
    .flat()
    .map(p => [p.f, p])
);
const figure = (f, cls, sizes) => {
  const p = FICHES[f];
  return `<figure class="${cls}"><picture>${sourceWebp("photos", f, p.w, sizes)}<img src="/assets/photos/${f}" alt="${esc(p.alt)}" width="${p.w}" height="${p.h}" loading="lazy" decoding="async"></picture><figcaption>${esc(typo(p.l))} ${esc(p.c)}</figcaption></figure>`;
};

/* ===== Échelle des années, commune au tableau d'ouverture et à la carte ===== */
const annees = p => {
  const a = p.an.split("-").map(Number);
  return [a[0], a[a.length - 1]];
};
/* Les plateformes sont des produits de l'organisation, pas des mandats confiés par un partenaire. */
const MANDATS = DATA.projets
  .filter(p => !p.produit)
  .map(p => ({ p, a: annees(p) }))
  .sort((x, y) => x.a[0] - y.a[0] || x.a[1] - y.a[1]);
const DEBUT = Math.min(...MANDATS.map(m => m.a[0])),
  FIN = Math.max(...MANDATS.map(m => m.a[1])),
  NB = FIN - DEBUT + 1;
const ANS = Array.from({ length: NB }, (_, i) => DEBUT + i);
const RACONTES = new Set(HISTOIRE.flatMap(h => h.refs));

const champ = () => `<figure class="hh-champ" style="--n:${NB}">
<figcaption><b>Our assignments, year by year</b><span>One line per assignment, one dot per year. <i class="hh-cle"></i>Assignments described below. Source: Synergie Sahel references</span></figcaption>
<ol class="hh-lignes">${MANDATS.map(({ p, a: [d, f] }) => {
  const n = f - d + 1,
    gauche = d > DEBUT + 4;
  return `<li class="${RACONTES.has(p.t) ? "est-dit" : ""}${gauche ? " a-gauche" : ""}" style="--d:${d - DEBUT};--l:${n}"><span class="hh-trait" aria-hidden="true">${Array.from({ length: n }, (_, i) => `<i style="--i:${i}"></i>`).join("")}</span><span class="hh-nom">${esc(typo(p.t))}<span class="hors-vue">, ${esc(p.an)}</span></span></li>`;
}).join("")}</ol>
<div class="hh-ans" aria-hidden="true">${ANS.map(a => `<span>${a}</span>`).join("")}</div>
</figure>`;

const tete = () => `<section class="ac hh"><div class="ac-in">
<h1 class="oz-titre hh-titre page-title-anchor" tabindex="-1">${mots("From ministry tables to\u00a0market\u00a0stalls")}</h1>
<p class="oz-lede">Since 2019, our assignments followed in the places where they were carried out, from the ministries of N'Djaména to the provinces.</p>
${champ()}
</div></section>`;

/* ===== Le parcours : une étape par lieu, la carte à côté ===== */
/** Partenaires et années des mandats de l'étape, un par ligne. */
const sources = h =>
  h.refs
    .map(r => DATA.projets.find(p => p.t === r))
    .map(p => `<span>${esc(typo(p.cl))}, ${esc(p.an)}</span>`)
    .join("");
const rond = (n, r) => `<circle class="hi-f-rond" cx="${MAP.cent[n][0]}" cy="${MAP.cent[n][1]}" r="${r}"/>`;
/** Carte fixe d'une étape : les provinces concernées en trame de points. */
const carteFixe = h => {
  const noms = Object.keys(MAP.paths);
  return `<svg class="hi-fixe" viewBox="0 0 ${MAP.w} ${MAP.h}" role="img" aria-label="${esc((h.nat ? "Map of Chad: " : "Map of Chad, provinces covered: ") + (h.nat ? h.lieu : h.prov.join(", ")))}"><use class="hi-f-pays" href="#hi-pays"/>${h.nat ? (h.reunies ? noms.map(n => rond(n, 24)).join("") : `<use class="hi-f-nat" href="#hi-pays"/>${rond("N'Djaména", 20)}`) : noms.map((n, k) => (h.prov.includes(n) ? `<use href="#hi-p${k}"/>` : "")).join("") + (h.prov.length === 1 ? rond(h.prov[0], 26) : "")}</svg>`;
};
const contours = () =>
  `<svg class="hi-contours" width="0" height="0" aria-hidden="true" focusable="false"><defs>${["pays", "zone"].map(t => `<pattern id="hi-t-${t}" class="hi-t-${t}" width="30" height="52" patternUnits="userSpaceOnUse"><circle cx="7.5" cy="13" r="${t === "zone" ? 8.5 : 5.5}"/><circle cx="22.5" cy="39" r="${t === "zone" ? 8.5 : 5.5}"/></pattern>`).join("")}${Object.values(
    MAP.paths
  )
    .map((d, k) => `<path id="hi-p${k}" d="${d}"/>`)
    .join("")}<g id="hi-pays">${Object.keys(MAP.paths)
    .map((_, k) => `<use href="#hi-p${k}"/>`)
    .join("")}</g></defs></svg>`;
const parcours = () => `<section class="ac hi">${contours()}
<ol class="hi-etapes">${HISTOIRE.map(h => {
  const [d, f] = annees(h);
  return `<li class="hi-etape" data-prov="${esc((h.prov || []).join("|"))}"${h.nat ? " data-nat" : ""}${h.reunies ? " data-reunies" : ""} style="--d:${d - DEBUT};--l:${f - d + 1}">
<p class="hi-lieu"><b>${esc(h.an)}</b> <span>${esc(typo(h.lieu))}</span></p>
<div class="hi-fig">${carteFixe(h)}</div>
<div class="hi-txt">${titre(h.t)}
<p class="ac-p">${esc(typo(h.tx))}</p>${h.u ? `<p>${lienFleche(esc(h.u[0]), h.u[1], { externe: true })}</p>` : ""}
<p class="hi-n" data-compte="${esc(typo(h.ch[0]))}">${esc(typo(h.ch[0]))}</p><p class="hi-l">${esc(typo(h.ch[1]))}</p><p class="hi-s">${sources(h)}</p>
${h.photo ? figure(h.photo, "hi-photo", "(max-width: 899px) calc(100vw - 40px), 46vw") : ""}</div></li>`;
}).join("")}</ol>
<div class="hi-panneau" aria-hidden="true" style="--n:${NB}"><div class="hi-scene"><canvas></canvas>
<p class="hi-p-an"></p><p class="hi-p-lieu"></p>
<div class="hi-axe"><span class="hi-axe-l"><i></i></span>${ANS.map(a => `<span>${a}</span>`).join("")}</div></div></div>
</section>`;

/* ===== Fin de page ===== */
const engagements = () => `<section class="ac hg"><div class="ac-in hg-grille">
<div>${titre("Data goes back to those who decide")}
<p class="ac-p">${esc(typo("Data is collected on site, checked, then handed to those who decide. The references on the Projects page follow this rule, from the national policy paper to the price recorded at a market stall."))}</p>
<p class="hg-liens">${lienFleche("Read our references", "/en/projects/")} ${lienFleche("Read the impact stories", "/en/impact/")}</p></div>
${figure("ceremonie-cloture-groupe-1000.jpg", "hg-photo", "(max-width: 899px) calc(100vw - 40px), 640px")}
</div></section>`;
const SUITES = [
  ["Projects", "Our assignments in Chad, province by province.", "/en/projects/"],
  ["Impact", "Figures recorded at the end of our assignments, with the method used.", "/en/impact/"],
  ["Team", "Management, advisory board, team and associate consultants.", "/en/team/"]
];
const fin = () => `<section class="ac fin"><div class="ac-in">
<div class="fi-appel">${titre("Do you have an assignment in Chad?", " ac-t--xl")}<a class="ac-bouton" href="/en/contact/">Contact us ${ARR}</a></div>
<h3 class="fi-sous">See also</h3>
<div class="fi-suites fi-suites--3">${SUITES.map(([t, d, h]) => `<a href="${h}"><span class="fi-t">${t} ${ARR}</span><span class="fi-d">${esc(typo(d))}</span></a>`).join("")}</div>
</div></section>`;

export function pageHistoire() {
  return [tete, parcours, engagements, fin].map(f => f()).join("\n");
}
