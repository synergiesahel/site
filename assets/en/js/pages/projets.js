// Rubrique Projets (/projets/) : tableau des partenaires, puis les références par domaine à côté d'une carte de points.
// Tout le contenu est dans la page (<details>) ; references.js y ajoute les filtres et la carte.
// Paramètres d'adresse : ?p=<province> retient une province, ?projet=<index> ouvre une référence.
import { DATA } from "../donnees.js";
import { MAP } from "../carte-tchad.js";
import { lienFleche } from "../composants.js";
import { esc, typo } from "../outils.js";
import { mots } from "./accueil.js";
import { titre, figure, finDePage } from "./blocs.js";

/* Domaines dans l'ordre de lecture : [domaine, titre du groupe]. */
const DOMAINES = [
  ["Studies and surveys", "Measuring before deciding"],
  ["Entrepreneurship", "From training to a registered business"],
  ["Technical assistance", "National policy documents written with ministries"],
  ["Gender and social cohesion", "Women's participation, measured and supported"],
  ["Digital", "Learning by screen and phone"]
];
const REFS = DATA.projets.map((p, i) => ({ p, i }));
/* Les plateformes sont des produits de l'organisation, pas des mandats confiés par un partenaire. */
const MANDATS = REFS.filter(({ p }) => !p.produit);
const PRODUITS = REFS.filter(({ p }) => p.produit);

/* ===== Ouverture : un point par mandat, partenaires en lignes, domaines en colonnes ===== */
const bornes = l => {
  const a = l.flatMap(({ p }) => p.an.split("-").map(Number));
  return [Math.min(...a), Math.max(...a)];
};
/** Partenaires et leurs mandats ; SWEDD II et SWEDD+ se suivent et ne font qu'une ligne. */
const PARTENAIRES = Object.values(
  MANDATS.reduce((o, r) => {
    const k = r.p.cl.startsWith("SWEDD") ? "SWEDD" : r.p.cl;
    (o[k] ||= []).push(r);
    return o;
  }, {})
)
  .map(l => ({ l, nom: l.map(({ p }) => p.cl).sort((a, b) => b.length - a.length)[0], a: bornes(l) }))
  .sort((x, y) => y.l.length - x.l.length || y.a[1] - x.a[1] || y.a[0] - x.a[0]);

const tableau = () => `<figure class="mx" style="--n:${DOMAINES.length}">
<figcaption><b>Our assignments, by partner and sector</b><span>One dot per assignment; each dot opens its reference. Source: Synergie Sahel references</span></figcaption>
<div class="mx-tete" aria-hidden="true">${DOMAINES.map(([d]) => `<span>${esc(d)}</span>`).join("")}</div>
<ul class="mx-lignes">${PARTENAIRES.map(
  ({ l, nom, a: [d, f] }, y) =>
    `<li style="--y:${y}"><span class="mx-nom">${esc(typo(nom))}</span>${DOMAINES.map(([t], x) => {
      const ici = l.filter(({ p }) => p.th === t);
      return ici.length
        ? `<span class="mx-c" style="--x:${x}">${ici.map(({ p, i }) => `<a href="/en/projects/?projet=${i}" data-ref="${i}" title="${esc(typo(p.t))}"><span class="hors-vue">${esc(typo(p.t))}, ${esc(p.an)}</span></a>`).join("")}</span>`
        : "";
    }).join("")}<span class="mx-an">${d === f ? d : `${d}-${f}`}</span></li>`
).join("")}</ul>
</figure>`;

const tete = () => `<section class="ac hh"><div class="ac-in">
<h1 class="oz-titre hh-titre page-title-anchor" tabindex="-1">${mots("For\u00a0every assignment, a\u00a0partner and\u00a0a\u00a0result")}</h1>
<p class="oz-lede">Studies, entrepreneurship, technical assistance, gender and digital solutions: our references in Chad since ${bornes(MANDATS)[0]}, with their locations and years.</p>
${tableau()}
</div></section>`;

/* ===== Les références, par domaine ===== */
const lieu = p => (p.zo === "National" ? "National coverage" : p.zo);
/** Le récit d'impact d'abord, puis la source ou la plateforme. */
const liens = p =>
  [p.recit && ["The story", p.recit], p.u]
    .filter(Boolean)
    .map(
      ([t, u]) =>
        `<p>${lienFleche(esc(t), u, { externe: !u.startsWith("/"), nom: /^Open/.test(t) ? "" : `${t}: ${p.t}` })}</p>`
    )
    .join("");
const reference = ({ p, i }) => `<li><details class="rf" id="ref-${i}" data-i="${i}" name="reference">
<summary><span class="rf-an">${esc(p.an)}</span><span class="rf-tx"><span class="rf-t">${esc(typo(p.t))}</span><span class="rf-p">${esc(typo(p.cl))}</span><span class="rf-r">${esc(typo(p.re))}</span></span><span class="rf-s" aria-hidden="true"></span></summary>
<div class="rf-d"><p>${esc(typo(p.d))}</p><p class="rf-l">${esc(typo(lieu(p)))}</p>${liens(p)}</div></details></li>`;
const groupe = (domaine, t, sous, l) => `<section class="rf-g" data-th="${esc(domaine)}">
<h3 class="rf-gt">${esc(typo(t))}</h3><p class="rf-gd">${esc(typo(sous))}</p>
<ul class="rf-liste">${l.map(reference).join("")}</ul></section>`;

const compte = `${MANDATS.length} assignments and ${PRODUITS.length} platforms`;
const references = () => `<section class="ac rfs" id="references">
<div class="rfs-g">${titre("Find an assignment similar to yours")}
<div class="rf-filtres" role="search" aria-label="References">
<label class="rf-champ"><span>Search</span><input id="rf-q" type="search" placeholder="Funder, topic, keyword" autocomplete="off"></label>
<label class="rf-champ"><span>Province</span><select id="rf-p"><option value="">All provinces</option>${Object.keys(
  MAP.paths
)
  .sort((a, b) => a.localeCompare(b, "en"))
  .map(n => `<option>${esc(n)}</option>`)
  .join("")}</select></label>
<div class="rf-puces" id="rf-th" role="group" aria-label="Sector">${["", ...DOMAINES.map(([d]) => d)].map(d => `<button type="button" data-t="${esc(d)}" aria-pressed="${!d}">${esc(d || "All sectors")}</button>`).join("")}</div>
</div>
<p class="rf-compte" id="rf-compte" aria-live="polite">${compte}</p>
${DOMAINES.map(([d, t]) =>
  groupe(
    d,
    t,
    d,
    MANDATS.filter(({ p }) => p.th === d)
  )
).join("\n")}
${groupe("Digital", "Our platforms, designed for fieldwork", "Synergie Sahel products", PRODUITS)}
<p class="rf-vide" id="rf-vide" hidden>No reference matches these criteria. <button type="button" id="rf-zero">Show all</button></p></div>
<div class="hi-panneau" aria-hidden="true"><div class="hi-scene rfs-scene"><canvas></canvas>
<p class="hi-p-an"></p><p class="hi-p-lieu"></p>
<p class="rfs-cle"><span><i style="--v:0.45"></i>1 assignment</span><span><i style="--v:0.72"></i>2 or 3</span><span><i style="--v:1"></i>4 or more</span><span><i class="est-bureau"></i>Office</span></p></div></div>
</section>`;

/* ===== Fin de page ===== */
const preuve = () => `<section class="ac hg"><div class="ac-in hg-grille">
<div>${titre("Evidence is gathered on site")}
<p class="ac-p">${esc(typo("Our teams weigh, count and interview where the assignment takes place. The impact stories set out the method and figures for several of our assignments."))}</p>
<p class="hg-liens">${lienFleche("Our stories", "/en/impact/")} ${lienFleche("Project map", "/en/project-map/", { nom: "Project map of entrepreneurship support, all funders combined" })}</p></div>
${figure("marches-pesee-marche-couvert-1000.jpg", "hg-photo", "(max-width: 899px) calc(100vw - 40px), 640px")}
</div></section>`;
const SUITES = [
  ["Impact", "Figures recorded on our assignments, with the method used.", "/en/impact/"],
  ["Our history", "Our assignments since 2019, place by place.", "/en/history/"],
  ["Team", "Management, advisory board, team and associate consultants.", "/en/team/"]
];

export function pageProjets() {
  return [tete(), references(), preuve(), finDePage("Commission a similar assignment in Chad", SUITES)].join("\n");
}
