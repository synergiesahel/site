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
    /(\d) (millions?|milliards?|USD|EUR|FCFA|MPME|jeunes|personnes|projets|provinces|ans|OSC|bénéficiaires)/g,
    "$1\u00a0$2"
  );
const REG = CORDIS.map((p, i) => ({ p, i }));
const PROVINCES = Object.keys(MAP.paths);
const parProvince = new Map(PROVINCES.map(n => [n, CORDIS.filter(p => provs(p).includes(n)).length]));
const RANG = [...PROVINCES].sort((a, b) => parProvince.get(b) - parProvince.get(a) || a.localeCompare(b, "fr"));
const BAILLEURS = compter(CORDIS, p => p.b);
const DOMAINES = compter(CORDIS, p => p.dm);
const STATUTS = compter(CORDIS, p => [p.st]);
const TYPES = compter(CORDIS, p => [p.ty]).map(([t]) => t);
const NAT = CORDIS.filter(p => p.nat).length;
const enumerer = l => (l.length > 1 ? `${l.slice(0, -1).join(", ")} et ${l.at(-1)}` : l[0] || "");

/* ===== Ouverture : une ligne par province, une colonne par projet ===== */
/* Les programmes nationaux d'abord, puis les projets du plus étendu au plus local : la trame descend en escalier. */
const COLONNES = REG.filter(({ p }) => p.nat || provs(p).length).sort(
  (a, b) => (b.p.nat ? 99 : provs(b.p).length) - (a.p.nat ? 99 : provs(a.p).length)
);
const trame = () => `<figure class="tm">
<div class="tm-champ" aria-hidden="true"><ul class="tm-prov">${RANG.map(n => `<li>${esc(n)}<b data-p="${esc(n)}">${parProvince.get(n) || ""}</b></li>`).join("")}</ul>
<div class="tm-cols" style="--n:${COLONNES.length}">${COLONNES.map(({ p, i }, x) => `<span class="tm-col${p.nat ? " est-nat" : ""}" data-i="${i}" style="--x:${x}">${(p.nat ? RANG : RANG.filter(n => provs(p).includes(n))).map(n => `<i style="--y:${RANG.indexOf(n) + 1}"></i>`).join("")}</span>`).join("")}</div></div>
<div class="tm-cote"><div class="tm-dom" role="group" aria-label="Domaine"><p>Choisir un domaine</p>${DOMAINES.map(([d, n]) => `<button type="button" data-t="${esc(d)}" aria-pressed="false"><span>${esc(d)}</span><b>${n}</b></button>`).join("")}</div>
<p class="tm-fiche"><b>Provinces les plus nommées</b><span>${esc(enumerer(RANG.slice(0, 3)))}</span></p></div>
<figcaption>${typo("Une colonne par projet, un point par province nommée dans ses sources. En brun, les programmes nationaux ou régionaux.")}</figcaption></figure>`;
const tete = () => `<section class="ac hh"><div class="ac-in">
<h1 class="oz-titre hh-titre page-title-anchor" tabindex="-1">${mots("Qui appuie l'entrepreneuriat au\u00a0Tchad, et\u00a0où")}</h1>
<p class="oz-lede">Les projets qui appuient l'entrepreneuriat et le secteur privé, agriculture et élevage compris, avec leur bailleur, leur montant publié, leur zone et leurs sources.</p>
${trame()}
</div></section>`;

/* ===== Registre ===== */
const lien = ([t, u]) =>
  `<a class="rg-src" href="${esc(u)}" target="_blank" rel="noopener">${esc(typo(t))}<span aria-hidden="true"> &#8599;</span></a>`;
const fiche = ({ p, i }) => {
  const champs = [
    ["Bailleurs", p.b.join(", ")],
    ["Période", p.an || "Non publiée"],
    ["Mise en œuvre", p.op],
    ["Zone", p.zo],
    ["Cibles", p.c],
    ["Domaines", p.dm.join(", ")]
  ].filter(([, v]) => v);
  return `<li><details class="rf" id="fiche-${i}" data-i="${i}" name="registre">
<summary><span class="rf-an">${esc(p.st)}</span><span class="rf-tx"><span class="rf-t">${esc(typo(nomProjet(p)))}</span>${p.s ? `<span class="rf-p">${esc(typo(p.t))}</span>` : ""}<span class="rf-r">${esc(tyC(p.m || p.b.join(", ")))}</span></span><span class="rf-s" aria-hidden="true"></span></summary>
<div class="rf-d"><p>${esc(tyC(p.d))}</p>
<dl class="rg-dl">${champs.map(([k, v]) => `<div><dt>${k}</dt><dd>${esc(tyC(v))}</dd></div>`).join("")}${p.ct ? `<div><dt>Contact</dt><dd>${esc(typo(p.ct[0]))}, ${lien(["page source", p.ct[1]])}</dd></div>` : ""}<div><dt>Sources</dt><dd>${p.src.map(lien).join("<br>")}</dd></div></dl>
${p.ss ? `<p>${lienFleche("Notre mandat", "/projets/")}</p>` : ""}</div></details></li>`;
};
const choix = (id, nom, tous, l) =>
  `<label class="rf-champ"><span>${nom}</span><select id="${id}"><option value="">${tous}</option>${l.map(n => `<option>${esc(n)}</option>`).join("")}</select></label>`;
const alpha = l => [...l].sort((a, b) => a.localeCompare(b, "fr"));
const registre = () => `<section class="ac rfs rg" id="registre">
<div class="rfs-g">${titre("Trouver un projet, un bailleur ou une province")}
<div class="rf-filtres" role="search" aria-label="Registre">
<label class="rf-champ"><span>Rechercher</span><input id="cx-q" type="search" placeholder="Sigle, ville, filière" autocomplete="off"></label>
${choix("cx-b", "Bailleur", "Tous les bailleurs", alpha(BAILLEURS.map(([b]) => b)))}
${choix("cx-pv", "Province", "Toutes les provinces", alpha(PROVINCES))}
${choix(
  "cx-st",
  "Statut",
  "Tous les statuts",
  STATUTS.map(([s]) => s)
)}
<div class="rf-puces" id="cx-d" role="group" aria-label="Domaine">${["", ...DOMS].map(d => `<button type="button" data-t="${esc(d)}" aria-pressed="${!d}">${esc(d || "Tous les domaines")}</button>`).join("")}</div>
</div>
<div class="rg-barre"><p class="rf-compte" id="cx-count" aria-live="polite">${CORDIS.length} projets</p>
<div class="rg-exp" id="cx-exp" role="group" aria-label="Télécharger la sélection"><button type="button" id="cx-png" aria-label="Carte PNG, télécharger">Carte PNG</button><button type="button" id="cx-svg" aria-label="Carte SVG, télécharger">Carte SVG</button><button type="button" id="cx-csv" aria-label="Données CSV, télécharger">Données CSV</button></div></div>
<div class="rg-prov" id="cx-prov" aria-live="polite" hidden></div>
${TYPES.map(t => {
  const l = REG.filter(({ p }) => p.ty === t);
  return `<section class="rf-g"><h3 class="rf-gt">${esc(t)}</h3><p class="rf-gd">${l.length} projet${l.length > 1 ? "s" : ""}</p><ul class="rf-liste">${l.map(fiche).join("")}</ul></section>`;
}).join("\n")}
<p class="rf-vide" id="cx-vide" hidden>Aucun projet ne correspond à ces critères. <button type="button" id="cx-raz">Tout afficher</button></p></div>
<div class="hi-panneau" aria-hidden="true"><div class="hi-scene rfs-scene"><canvas></canvas>
<p class="hi-p-an"></p><p class="hi-p-lieu"></p>
<p class="rfs-cle"><span><i style="--v:0.45"></i>1 projet</span><span><i style="--v:0.72"></i>2 ou 3</span><span><i style="--v:1"></i>4 et plus</span></p></div></div>
</section>`;

/* ===== Enseignements ===== */
const flou = CORDIS.filter(p => !p.nat && !provs(p).length).length;
const enseignements = () => `<section class="ac rg-ens"><div class="ac-in">
${titre(DOMAINES[0][0] === "Jeunes et femmes" ? "Les jeunes et les femmes, premier domaine d'appui" : `${DOMAINES[0][0]}, premier domaine d'appui`)}
<div class="rg-cols">
<div><h3>Par domaine</h3>${lignes(DOMAINES)}<p>Un projet peut relever de plusieurs domaines.</p></div>
<div><h3>Par bailleur</h3>${lignes(BAILLEURS.slice(0, 7))}<p>${typo(`Les sept premiers sur ${BAILLEURS.length}. Un projet cofinancé compte pour chacun de ses bailleurs.`)}</p></div>
<div><h3>Par statut</h3>${lignes(STATUTS)}<p>${typo(`La carte ne montre ni les ${NAT} programmes nationaux ou régionaux, ni les ${flou} projets dont la source ne nomme pas toutes les provinces.`)}</p></div>
</div></div></section>`;

const NOS = CORDIS.filter(p => p.ss).map(nomProjet);
const terrain = () =>
  NOS.length
    ? `<section class="ac hg"><div class="ac-in hg-grille"><div>${titre("Nos mandats, soumis à la même règle")}
<p class="ac-p">${esc(typo(`${enumerer(NOS)} figurent aussi parmi nos références : la page Projets donne leurs dates et leurs résultats. Dans le registre, leurs fiches s'appuient comme les autres sur une source publique.`))}</p>
<p class="hg-liens">${lienFleche("Nos mandats", "/projets/")} ${lienFleche("Nos récits", "/impact/")}</p></div>
${figure("renfort-rhizome-1000.jpg", "hg-photo", "(max-width: 899px) calc(100vw - 40px), 640px")}
</div></section>`
    : "";

/* ===== Méthode ===== */
const METHODE = [
  [
    "Périmètre",
    "Entrent dans le registre les projets et dispositifs actifs au Tchad depuis 2017 qui financent, forment ou accompagnent des entrepreneurs, des coopératives ou des entreprises, ainsi que les projets agricoles et d'élevage dont une composante porte sur les chaînes de valeur, les sous-projets de promoteurs ou le secteur privé."
  ],
  [
    "Sources",
    "Chaque fiche repose sur une page publique consultée : fiche projet ou communiqué du bailleur en premier lieu, presse tchadienne à défaut. Le lien figure sur la fiche. Les montants restent dans la devise de la source et ne sont pas additionnés, car plusieurs sont régionaux ou incluent des cofinancements."
  ],
  [
    "Limites",
    `Le registre n'est pas exhaustif. Un champ absent signifie que la source ne donne pas l'information. Les projets marqués « Statut non publié » demandent une confirmation auprès du bailleur. Un contact n'est indiqué que s'il figure sur une page publique du bailleur ou du projet ; le téléphone et le courriel se lisent sur cette page, qui fait foi. La carte ne compte que les provinces nommées par une source. Dernière mise à jour : ${CORDIS_MAJ}.`
  ],
  [
    "Citer et réutiliser",
    `Synergie Sahel, Cartographie de l'appui à l'entrepreneuriat et au secteur privé au Tchad, version du ${CORDIS_MAJ}, synergiesahel.org/cartographie.`
  ]
];
const methode = () => `<section class="ac rg-met"><div class="ac-in">
${titre("Une source publique pour chaque fiche")}
<div class="rg-met-g">${METHODE.map(([t, x], i) => `<div><h3>${t}</h3><p>${esc(typo(x))}</p>${i === METHODE.length - 1 ? '<button type="button" class="ac-bouton" id="cx-csv2">Registre complet</button>' : ""}</div>`).join("")}</div>
</div></section>`;

const SUITES = [
  ["Projets", "Nos mandats au Tchad, province par province.", "/projets/"],
  ["Plateformes", "Zottle, HUB JEUNE et le Chad Conflict and Violence Tracker.", "/plateformes/"],
  ["Impact", "Les chiffres relevés en mission, avec leur méthode.", "/impact/"]
];
export function pageCordis() {
  return [
    tete(),
    registre(),
    enseignements(),
    methode(),
    terrain(),
    finDePage("Signaler un projet absent ou une fiche à corriger", SUITES, ["Nous écrire", "/contact/"])
  ].join("\n");
}
