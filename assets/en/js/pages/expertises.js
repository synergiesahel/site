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
  "etudes-et-enquetes": ["Measuring before deciding", "marches-pesee-marche-couvert-1000.jpg"],
  "entrepreneuriat-et-incubation": ["From training to a registered business", "accompagnement-incubation-1000.jpg"],
  "assistance-technique": ["National policy documents written with ministries", ""],
  "suivi-evaluation": ["From field records to the steering committee", ""],
  "numerique-et-formation": ["Learning by screen and phone", "hub-jeune-telephone-1000.jpg"],
  "genre-et-cohesion-sociale": ["Women's participation, measured and supported", "femmes-espace-sur-swedd.jpg"]
};
/** Références de l'expertise, avec leur rang dans projets.json : [{ p, i }]. Les plateformes sont à part. */
const refsDe = (e, produit) =>
    DATA.projets.map((p, i) => ({ p, i })).filter(({ p }) => p.th === e.th && !!p.produit === produit),
  mandatsDe = e => refsDe(e, false);

/* ===== Page Expertises ===== */
const tete = () => `<section class="ac hh"><div class="ac-in">
<h1 class="oz-titre hh-titre page-title-anchor" tabindex="-1">${mots("From the\u00a0field to\u00a0the\u00a0decision")}</h1>
<p class="oz-lede">We bring together large-scale field operations, economic analysis and data engineering.</p>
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
${l.length ? `<ul class="xs-refs">${l.map(({ p, i }) => `<li><a href="/en/projects/?projet=${i}"><span class="xs-rt">${esc(typo(p.t))}</span><span class="xs-rp">${esc(typo(p.cl))} · ${esc(p.an)}</span></a></li>`).join("")}</ul>` : ""}
<p>${lienFleche("View expertise", `/expertises/${e.s}/`, { nom: `View expertise: ${e.k}` })}</p>
${photo ? figure(photo, "hi-photo", "(max-width: 899px) calc(100vw - 40px), 46vw") : ""}</div></li>`;
  })
  .join("")}</ol>
<div class="hi-panneau" aria-hidden="true"><div class="hi-scene xs-scene"><canvas></canvas>
<p class="xs-nom"></p><p class="xs-outils"></p></div></div>
</section>`;

const methode = () => `<section class="ac xm"><div class="ac-in">
<div class="ac-tete">${titre("Fieldwork first, data within\u00a0a\u00a0week")}</div>
<dl class="xm-g">${DATA.how.map(h => `<div><dt><span class="xm-n">${esc(h.b)}</span><span class="xm-t">${esc(typo(h.t))}</span></dt><dd>${esc(typo(h.d))}</dd></div>`).join("")}</dl>
</div></section>`;

const protection = () => `<section class="ac hg"><div class="ac-in hg-grille">
<div>${titre("Protecting the people we interview")}
<p class="ac-p">${esc(typo("Policy on preventing sexual exploitation, abuse and harassment (SEA/SH), grievance mechanism, informed consent and protection of respondents' data. Our enumerators are trained and sign a code of conduct before every deployment."))}</p>
<p class="hg-liens">${lienFleche("Contact us", "/en/contact/", { nom: "Contact us to request our policies" })}</p></div>
${figure("marches-enqueteur-tablette-1000.jpg", "hg-photo", "(max-width: 899px) calc(100vw - 40px), 640px")}
</div></section>`;

const SUITES = [
  ["Projects", "Our assignments in Chad, by partner and sector.", "/en/projects/"],
  ["Impact", "Figures recorded on assignment, with the method used.", "/en/impact/"],
  ["Team", "Management, advisory board, team and associate consultants.", "/en/team/"]
];
export function pageExpertises() {
  return [
    tete(),
    etapes(),
    methode(),
    protection(),
    finDePage("Tell us about a survey or support need", SUITES)
  ].join("\n");
}

/* ===== Page d'une expertise ===== */
const mandat = ({ p, i }) =>
  `<li><div class="xd-m"><span class="xd-an">${esc(p.an)}</span><div><h3 class="xd-t"><a href="/en/projects/?projet=${i}">${esc(typo(p.t))}</a></h3><p class="xd-p">${esc(typo(p.cl))}</p></div><div><p class="xd-r">${esc(typo(p.re))}</p>${p.recit ? `<p>${lienFleche("The story", p.recit, { nom: `The story: ${p.t}` })}</p>` : ""}</div></div></li>`;
export function pageExpertise(e) {
  const l = mandatsDe(e),
    plateformes = refsDe(e, true),
    photos = (PHOTOS["expertises/" + e.s] || []).slice(0, 2),
    zones = [...new Set(l.flatMap(({ p }) => p.prov || []))].sort((a, b) => a.localeCompare(b, "en")),
    autres = DATA.expertises.filter(x => x !== e);
  return `<header class="ac ra-tete xd-tete"><div class="ac-in ra-grille">
<div><p class="ra-fil"><a href="/en/expertise/">Expertise</a></p>
<h1 class="ra-titre page-title-anchor" tabindex="-1">${mots(esc(typo(e.h1)))}</h1>
<p class="ra-chapo">${esc(typo(e.d))}</p>
<ul class="xd-outils">${e.tags.map(t => `<li>${esc(typo(t))}</li>`).join("")}</ul></div>
<div class="xd-fig">${dessin(e.s, "xs-d")}</div>
</div></header>
${
  l.length
    ? `<section class="ac xd"><div class="ac-in">
<div class="ac-tete">${titre("Reference assignments")}${lienFleche("Our references", "/en/projects/")}</div>
<ul class="xd-liste">${l.map(mandat).join("")}</ul>
${zones.length ? `<p class="xd-zones">${esc(typo(`${zones.length > 1 ? "Provinces" : "Province"} covered: ${zones.join(", ")}.`))}</p>` : ""}
${plateformes.length ? `<div class="ac-tete xd-suite">${titre("Platforms designed by Synergie Sahel")}${lienFleche("All platforms", "/en/platforms/")}</div><ul class="xd-liste">${plateformes.map(mandat).join("")}</ul>` : ""}
</div></section>`
    : ""
}
${photos.length ? `<div class="ac"><div class="ac-in ra-photos ra-photos--${photos.length}${l.length ? "" : " est-tete"}">${photos.map(p => figure(p.f, "hg-photo", photos.length > 1 ? "(max-width: 759px) calc(100vw - 40px), 580px" : "(max-width: 1023px) calc(100vw - 40px), 780px")).join("")}</div></div>` : ""}
<section class="ac ra-autres xd-autres"><div class="ac-in">${titre("Other areas of expertise")}<ul>${autres.map(x => `<li><a href="/expertises/${x.s}/">${dessin(x.s, "xp-d")}<span class="ra-at">${esc(typo(x.k))}</span><span class="ra-ap">${esc(typo(x.t))}</span>${ARR}</a></li>`).join("")}</ul></div></section>
${finDePage(`Do you need support with ${e.k.toLowerCase()} in Chad?`, SUITES)}`;
}
