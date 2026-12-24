// Cartographie de l'appui à l'entrepreneuriat (/cartographie/), appelée CORDIS Entrepreneuriat dans le code.
// À l'ouverture, une trame provinces × projets ; ensuite le registre (src/data/cartographie.json) à côté d'une carte de
// points, ses enseignements et sa méthode. Tout le contenu est dans la page ; registre.js y ajoute les filtres et la carte.
// Paramètres d'adresse : ?p=<province>, ?projet=<index>.
import { CORDIS, CORDIS_MAJ, DOMS } from "../donnees.js";
import { MAP } from "../carte-tchad.js";
import { lienFleche } from "../composants.js";
import { esc, typo } from "../outils.js";
import { compter, lignes, nomProjet, provs } from "../registre.js";
import { mots } from "./accueil.js";
import { titre, figure, finDePage } from "./blocs.js";

/* Espaces insécables entre un nombre et ce qu'il compte. */
const tyC = t =>
  typo(t).replace(
    /(\d) (million|billion|MSMEs|people|projects|provinces|years|CSOs|beneficiaries)/g,
    "$1\u00a0$2"
  );
const REG = CORDIS.map((p, i) => ({ p, i }));
const PROVINCES = Object.keys(MAP.paths);
const parProvince = new Map(PROVINCES.map(n => [n, CORDIS.filter(p => provs(p).includes(n)).length]));
const RANG = [...PROVINCES].sort((a, b) => parProvince.get(b) - parProvince.get(a) || a.localeCompare(b, "en"));
const BAILLEURS = compter(CORDIS, p => p.b);
const DOMAINES = compter(CORDIS, p => p.dm);
const STATUTS = compter(CORDIS, p => [p.st]);
const TYPES = compter(CORDIS, p => [p.ty]).map(([t]) => t);
const NAT = CORDIS.filter(p => p.nat).length;
const enumerer = l => (l.length > 1 ? `${l.slice(0, -1).join(", ")} and ${l.at(-1)}` : l[0] || "");

/* ===== Ouverture : une ligne par province, une colonne par projet ===== */
/* Les programmes nationaux d'abord, puis les projets du plus étendu au plus local : la trame descend en escalier. */
const COLONNES = REG.filter(({ p }) => p.nat || provs(p).length).sort(
  (a, b) => (b.p.nat ? 99 : provs(b.p).length) - (a.p.nat ? 99 : provs(a.p).length)
);
const trame = () => `<figure class="tm">
<div class="tm-champ" aria-hidden="true"><ul class="tm-prov">${RANG.map(n => `<li>${esc(n)}<b data-p="${esc(n)}">${parProvince.get(n) || ""}</b></li>`).join("")}</ul>
<div class="tm-cols" style="--n:${COLONNES.length}">${COLONNES.map(({ p, i }, x) => `<span class="tm-col${p.nat ? " est-nat" : ""}" data-i="${i}" style="--x:${x}">${(p.nat ? RANG : RANG.filter(n => provs(p).includes(n))).map(n => `<i style="--y:${RANG.indexOf(n) + 1}"></i>`).join("")}</span>`).join("")}</div></div>
<div class="tm-cote"><div class="tm-dom" role="group" aria-label="Sector"><p>Choose a sector</p>${DOMAINES.map(([d, n]) => `<button type="button" data-t="${esc(d)}" aria-pressed="false"><span>${esc(d)}</span><b>${n}</b></button>`).join("")}</div>
<p class="tm-fiche"><b>Provinces named most often</b><span>${esc(enumerer(RANG.slice(0, 3)))}</span></p></div>
<figcaption>${typo("One column per project, one dot per province named in its sources. Brown marks national or regional programmes.")}</figcaption></figure>`;
const tete = () => `<section class="ac hh"><div class="ac-in">
<h1 class="oz-titre hh-titre page-title-anchor" tabindex="-1">${mots("Who supports entrepreneurship in\u00a0Chad, and\u00a0where")}</h1>
<p class="oz-lede">Projects that support entrepreneurship and the private sector, including crop and livestock farming, with their funder, published amount, area and sources.</p>
${trame()}
</div></section>`;

/* ===== Registre ===== */
const lien = ([t, u]) =>
  `<a class="rg-src" href="${esc(u)}" target="_blank" rel="noopener">${esc(typo(t))}<span aria-hidden="true"> &#8599;</span></a>`;
const fiche = ({ p, i }) => {
  const champs = [
    ["Funders", p.b.join(", ")],
    ["Period", p.an || "Not published"],
    ["Implementation", p.op],
    ["Area", p.zo],
    ["Targets", p.c],
    ["Sectors", p.dm.join(", ")]
  ].filter(([, v]) => v);
  return `<li><details class="rf" id="fiche-${i}" data-i="${i}" name="registre">
<summary><span class="rf-an">${esc(p.st)}</span><span class="rf-tx"><span class="rf-t">${esc(typo(nomProjet(p)))}</span>${p.s ? `<span class="rf-p">${esc(typo(p.t))}</span>` : ""}<span class="rf-r">${esc(tyC(p.m || p.b.join(", ")))}</span></span><span class="rf-s" aria-hidden="true"></span></summary>
<div class="rf-d"><p>${esc(tyC(p.d))}</p>
<dl class="rg-dl">${champs.map(([k, v]) => `<div><dt>${k}</dt><dd>${esc(tyC(v))}</dd></div>`).join("")}${p.ct ? `<div><dt>Contact</dt><dd>${esc(typo(p.ct[0]))}, ${lien(["source page", p.ct[1]])}</dd></div>` : ""}<div><dt>Sources</dt><dd>${p.src.map(lien).join("<br>")}</dd></div></dl>
${p.ss ? `<p>${lienFleche("Our assignment", "/en/projects/")}</p>` : ""}</div></details></li>`;
};
const choix = (id, nom, tous, l) =>
  `<label class="rf-champ"><span>${nom}</span><select id="${id}"><option value="">${tous}</option>${l.map(n => `<option>${esc(n)}</option>`).join("")}</select></label>`;
const alpha = l => [...l].sort((a, b) => a.localeCompare(b, "en"));
const registre = () => `<section class="ac rfs rg" id="registre">
<div class="rfs-g">${titre("Find a project, a funder or a province")}
<div class="rf-filtres" role="search" aria-label="Register">
<label class="rf-champ"><span>Search</span><input id="cx-q" type="search" placeholder="Acronym, town, value chain" autocomplete="off"></label>
${choix("cx-b", "Funder", "All funders", alpha(BAILLEURS.map(([b]) => b)))}
${choix("cx-pv", "Province", "All provinces", alpha(PROVINCES))}
${choix(
  "cx-st",
  "Status",
  "All statuses",
  STATUTS.map(([s]) => s)
)}
<div class="rf-puces" id="cx-d" role="group" aria-label="Sector">${["", ...DOMS].map(d => `<button type="button" data-t="${esc(d)}" aria-pressed="${!d}">${esc(d || "All sectors")}</button>`).join("")}</div>
</div>
<div class="rg-barre"><p class="rf-compte" id="cx-count" aria-live="polite">${CORDIS.length} projects</p>
<div class="rg-exp" id="cx-exp" role="group" aria-label="Download the selection"><button type="button" id="cx-png" aria-label="PNG map, download">PNG map</button><button type="button" id="cx-svg" aria-label="SVG map, download">SVG map</button><button type="button" id="cx-csv" aria-label="CSV data, download">CSV data</button></div></div>
<div class="rg-prov" id="cx-prov" aria-live="polite" hidden></div>
${TYPES.map(t => {
  const l = REG.filter(({ p }) => p.ty === t);
  return `<section class="rf-g"><h3 class="rf-gt">${esc(t)}</h3><p class="rf-gd">${l.length} project${l.length > 1 ? "s" : ""}</p><ul class="rf-liste">${l.map(fiche).join("")}</ul></section>`;
}).join("\n")}
<p class="rf-vide" id="cx-vide" hidden>No project matches these criteria. <button type="button" id="cx-raz">Show all</button></p></div>
<div class="hi-panneau" aria-hidden="true"><div class="hi-scene rfs-scene"><canvas></canvas>
<p class="hi-p-an"></p><p class="hi-p-lieu"></p>
<p class="rfs-cle"><span><i style="--v:0.45"></i>1 project</span><span><i style="--v:0.72"></i>2 or 3</span><span><i style="--v:1"></i>4 or more</span></p></div></div>
</section>`;

/* ===== Enseignements ===== */
const flou = CORDIS.filter(p => !p.nat && !provs(p).length).length;
const enseignements = () => `<section class="ac rg-ens"><div class="ac-in">
${titre(DOMAINES[0][0] === "Youth and women" ? "Youth and women, the leading area of support" : `${DOMAINES[0][0]}, the leading area of support`)}
<div class="rg-cols">
<div><h3>By sector</h3>${lignes(DOMAINES)}<p>A project can belong to more than one sector.</p></div>
<div><h3>By funder</h3>${lignes(BAILLEURS.slice(0, 7))}<p>${typo(`The top seven out of ${BAILLEURS.length}. A co-financed project counts for each of its funders.`)}</p></div>
<div><h3>By status</h3>${lignes(STATUTS)}<p>${typo(`The map shows neither the ${NAT} national or regional programmes nor the ${flou} projects whose source does not name all the provinces.`)}</p></div>
</div></div></section>`;

const NOS = CORDIS.filter(p => p.ss).map(nomProjet);
const terrain = () =>
  NOS.length
    ? `<section class="ac hg"><div class="ac-in hg-grille"><div>${titre("Our assignments, held to the same rule")}
<p class="ac-p">${esc(typo(`${enumerer(NOS)} are also among our references: the Projects page gives their dates and results. In the register, their entries rest on a public source like all the others.`))}</p>
<p class="hg-liens">${lienFleche("Our assignments", "/en/projects/")} ${lienFleche("Our stories", "/en/impact/")}</p></div>
${figure("renfort-rhizome-1000.jpg", "hg-photo", "(max-width: 899px) calc(100vw - 40px), 640px")}
</div></section>`
    : "";

/* ===== Méthode ===== */
const METHODE = [
  [
    "Scope",
    "The register includes projects and schemes active in Chad since 2017 that fund, train or support entrepreneurs, cooperatives or businesses, as well as crop and livestock projects with a component on value chains, sub-projects run by entrepreneurs or the private sector."
  ],
  [
    "Sources",
    "Each entry is based on a public page we consulted: first the funder's project page or press release, otherwise the Chadian press. The link is given in the entry. Amounts stay in the currency of the source and are not added together, because several are regional or include co-financing."
  ],
  [
    "Limits",
    `The register is not exhaustive. A missing field means that the source does not give the information. Projects marked "Status not published" need to be confirmed with the funder. A contact is given only if it appears on a public page of the funder or the project; the telephone number and email address can be read on that page, which is authoritative. The map counts only provinces named by a source. Last updated: ${CORDIS_MAJ}.`
  ],
  [
    "Citing and reusing",
    `Synergie Sahel, Mapping of support for entrepreneurship and the private sector in Chad, version of ${CORDIS_MAJ}, synergiesahel.org/en/project-map.`
  ]
];
const methode = () => `<section class="ac rg-met"><div class="ac-in">
${titre("A public source for every entry")}
<div class="rg-met-g">${METHODE.map(([t, x], i) => `<div><h3>${t}</h3><p>${esc(typo(x))}</p>${i === METHODE.length - 1 ? '<button type="button" class="ac-bouton" id="cx-csv2">Full register</button>' : ""}</div>`).join("")}</div>
</div></section>`;

const SUITES = [
  ["Projects", "Our assignments in Chad, province by province.", "/en/projects/"],
  ["Platforms", "Zottle, HUB JEUNE and the Chad Conflict and Violence Tracker.", "/en/platforms/"],
  ["Impact", "Figures recorded on our assignments, with the method used.", "/en/impact/"]
];
export function pageCordis() {
  return [
    tete(),
    registre(),
    enseignements(),
    methode(),
    terrain(),
    finDePage("Report a missing project or an entry to correct", SUITES, ["Contact us", "/en/contact/"])
  ].join("\n");
}
