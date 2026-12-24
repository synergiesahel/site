// Rubrique Expertises (/expertises/) et page détaillée de chaque expertise (/expertises/<slug>/).
// Chaque expertise a son dessin en points (formes.js) : fixe dans la page générée, animé par savoirs.js sur grand écran.
import { DATA, PHOTOS } from "../donnees.js";
import { dessin } from "../formes.js";
import { lienFleche } from "../composants.js";
import { esc, typo, ARR } from "../outils.js";
import { mots } from "./accueil.js";
import { titre, figure, finDePage } from "./blocs.js";

/* Titre de chaque expertise et photo de la page Expertises, dans l'ordre de src/data/expertises.json. */
const RECITS = {
  "etudes-et-enquetes": ["Mesurer avant de décider", "marches-pesee-marche-couvert-1000.jpg"],
  "entrepreneuriat-et-incubation": ["De la formation à l'entreprise formalisée", "accompagnement-incubation-1000.jpg"],
  "assistance-technique": ["Des textes nationaux écrits avec les ministères", ""],
  "suivi-evaluation": ["Du relevé de terrain au comité de pilotage", ""],
  "numerique-et-formation": ["Apprendre par l'écran et le téléphone", "hub-jeune-telephone-1000.jpg"],
  "genre-et-cohesion-sociale": ["La place des femmes, mesurée et soutenue", "femmes-espace-sur-swedd.jpg"]
};
/** Références de l'expertise, avec leur rang dans projets.json : [{ p, i }]. Les plateformes sont à part. */
const refsDe = (e, produit) =>
    DATA.projets.map((p, i) => ({ p, i })).filter(({ p }) => p.th === e.th && !!p.produit === produit),
  mandatsDe = e => refsDe(e, false);

/* ===== Page Expertises ===== */
const tete = () => `<section class="ac hh"><div class="ac-in">
<h1 class="oz-titre hh-titre page-title-anchor" tabindex="-1">${mots("Porter le\u00a0terrain jusqu'à\u00a0la\u00a0décision")}</h1>
<p class="oz-lede">Nous réunissons la conduite d'opérations de terrain à grande échelle, l'analyse économique et l'ingénierie des données.</p>
<ul class="xp">${DATA.expertises.map((e, i) => `<li style="--i:${i}"><a href="/expertises/${e.s}/">${dessin(e.s, "xp-d")}<span class="xp-k">${esc(typo(e.k))}</span><span class="xp-t">${esc(typo(e.t))}&nbsp;${ARR}</span></a></li>`).join("")}</ul>
</div></section>`;

const etapes = () => `<section class="ac hi xs">
<ol class="hi-etapes">${DATA.expertises
  .map(e => {
    const [t, photo] = RECITS[e.s] || [e.h1, ""],
      l = mandatsDe(e).slice(0, 3);
    return `<li class="hi-etape" data-slug="${e.s}">
<div class="xs-fig">${dessin(e.s, "xs-d")}</div>
<div class="hi-txt">${titre(t)}
<p class="xs-k">${esc(typo(e.k))}</p>
<p class="ac-p">${esc(typo(e.d))}</p>
${l.length ? `<ul class="xs-refs">${l.map(({ p, i }) => `<li><a href="/projets/?projet=${i}"><span class="xs-rt">${esc(typo(p.t))}</span><span class="xs-rp">${esc(typo(p.cl))} · ${esc(p.an)}</span></a></li>`).join("")}</ul>` : ""}
<p>${lienFleche("Voir l'expertise", `/expertises/${e.s}/`, { nom: `Voir l'expertise : ${e.k}` })}</p>
${photo ? figure(photo, "hi-photo", "(max-width: 899px) calc(100vw - 40px), 46vw") : ""}</div></li>`;
  })
  .join("")}</ol>
<div class="hi-panneau" aria-hidden="true"><div class="hi-scene xs-scene"><canvas></canvas>
<p class="xs-nom"></p><p class="xs-outils"></p></div></div>
</section>`;

const methode = () => `<section class="ac xm"><div class="ac-in">
<div class="ac-tete">${titre("Le\u00a0terrain d'abord, les\u00a0données en\u00a0une\u00a0semaine")}</div>
<dl class="xm-g">${DATA.how.map(h => `<div><dt><span class="xm-n">${esc(h.b)}</span><span class="xm-t">${esc(typo(h.t))}</span></dt><dd>${esc(typo(h.d))}</dd></div>`).join("")}</dl>
</div></section>`;

const protection = () => `<section class="ac hg"><div class="ac-in hg-grille">
<div>${titre("Protéger les personnes que nous interrogeons")}
<p class="ac-p">${esc(typo("Politique de prévention de l'exploitation, des abus et du harcèlement sexuels (EAS/HS), mécanisme de gestion des plaintes, consentement éclairé et protection des données des répondants. Nos enquêteurs sont formés et signent un code de conduite avant chaque déploiement."))}</p>
<p class="hg-liens">${lienFleche("Nous contacter", "/contact/", { nom: "Nous contacter pour demander nos politiques" })}</p></div>
${figure("marches-enqueteur-tablette-1000.jpg", "hg-photo", "(max-width: 899px) calc(100vw - 40px), 640px")}
</div></section>`;

const SUITES = [
  ["Projets", "Nos mandats au Tchad, par partenaire et par domaine.", "/projets/"],
  ["Impact", "Les chiffres relevés en mission, avec leur méthode.", "/impact/"],
  ["Équipe", "Direction, board consultatif, équipe et consultants associés.", "/equipe/"]
];
export function pageExpertises() {
  return [
    tete(),
    etapes(),
    methode(),
    protection(),
    finDePage("Soumettre un besoin d'enquête ou d'accompagnement", SUITES)
  ].join("\n");
}

/* ===== Page d'une expertise ===== */
const mandat = ({ p, i }) =>
  `<li><div class="xd-m"><span class="xd-an">${esc(p.an)}</span><div><h3 class="xd-t"><a href="/projets/?projet=${i}">${esc(typo(p.t))}</a></h3><p class="xd-p">${esc(typo(p.cl))}</p></div><div><p class="xd-r">${esc(typo(p.re))}</p>${p.recit ? `<p>${lienFleche("Le récit", p.recit, { nom: `Le récit : ${p.t}` })}</p>` : ""}</div></div></li>`;
export function pageExpertise(e) {
  const l = mandatsDe(e),
    plateformes = refsDe(e, true),
    photos = (PHOTOS["expertises/" + e.s] || []).slice(0, 2),
    zones = [...new Set(l.flatMap(({ p }) => p.prov || []))].sort((a, b) => a.localeCompare(b, "fr")),
    autres = DATA.expertises.filter(x => x !== e);
  return `<header class="ac ra-tete xd-tete"><div class="ac-in ra-grille">
<div><p class="ra-fil"><a href="/expertises/">Expertises</a></p>
<h1 class="ra-titre page-title-anchor" tabindex="-1">${mots(esc(typo(e.h1)))}</h1>
<p class="ra-chapo">${esc(typo(e.d))}</p>
<ul class="xd-outils">${e.tags.map(t => `<li>${esc(typo(t))}</li>`).join("")}</ul></div>
<div class="xd-fig">${dessin(e.s, "xs-d")}</div>
</div></header>
${
  l.length
    ? `<section class="ac xd"><div class="ac-in">
<div class="ac-tete">${titre("Mandats de référence")}${lienFleche("Nos références", "/projets/")}</div>
<ul class="xd-liste">${l.map(mandat).join("")}</ul>
${zones.length ? `<p class="xd-zones">${esc(typo(`${zones.length > 1 ? "Provinces concernées" : "Province concernée"} : ${zones.join(", ")}.`))}</p>` : ""}
${plateformes.length ? `<div class="ac-tete xd-suite">${titre("Plateformes conçues par Synergie Sahel")}${lienFleche("Les plateformes", "/plateformes/")}</div><ul class="xd-liste">${plateformes.map(mandat).join("")}</ul>` : ""}
</div></section>`
    : ""
}
${photos.length ? `<div class="ac"><div class="ac-in ra-photos ra-photos--${photos.length}${l.length ? "" : " est-tete"}">${photos.map(p => figure(p.f, "hg-photo", photos.length > 1 ? "(max-width: 759px) calc(100vw - 40px), 580px" : "(max-width: 1023px) calc(100vw - 40px), 780px")).join("")}</div></div>` : ""}
<section class="ac ra-autres xd-autres"><div class="ac-in">${titre("Autres expertises")}<ul>${autres.map(x => `<li><a href="/expertises/${x.s}/">${dessin(x.s, "xp-d")}<span class="ra-at">${esc(typo(x.k))}</span><span class="ra-ap">${esc(typo(x.t))}</span>${ARR}</a></li>`).join("")}</ul></div></section>
${finDePage(`Un besoin en ${e.k.toLowerCase()} au Tchad ?`, SUITES)}`;
}
