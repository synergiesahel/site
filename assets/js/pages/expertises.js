// Rubrique Expertises (/expertises/) et page détaillée de chaque expertise (/expertises/<slug>/).
// Chaque expertise a son dessin en points (formes.js) : fixe dans la page générée, animé par savoirs.js sur grand écran.
// Un trait de points relie les sections (trait.js) et devient l'échelle de lecture des six expertises.
// L'ouverture (relais.js), le chiffre en points, l'échelle des années et le défilé reprennent les blocs de l'accueil.
import { DATA, PHOTOS } from "../donnees.js";
import { dessin } from "../formes.js";
import { engagement } from "../engagements.js";
import { lienFleche } from "../composants.js";
import { esc, typo, ARR, sourceWebp } from "../outils.js";
import { mots, trame } from "./accueil.js";
import { IMPACT } from "./impact.js";
import { titre, figure, finDePage } from "./blocs.js";

/* Photos : fiches de src/data/photos.json, et celles de l'accueil avec la même légende. */
const FICHES = {
  ...Object.fromEntries(
    Object.values(PHOTOS)
      .flat()
      .map(p => [p.f, p])
  ),
  "marches-pesee-tomates-1600.jpg": {
    w: 1000,
    h: 563,
    alt: "Un enquêteur accroupi devant des tas de tomates étalés sur une bâche, une balance électronique posée près des paniers",
    l: "Pesée des tomates, étude des marchés de N'Djaména pour la Coopération suisse."
  },
  "marches-oranges-arrivage-1600.jpg": {
    w: 1000,
    h: 563,
    alt: "Un amas d'oranges déversé d'un camion sur une bâche, des acheteurs penchés sur les fruits",
    l: "Arrivage d'oranges sur un marché de N'Djaména."
  },
  "formation-aviculture-terrain-1600.jpg": {
    w: 1600,
    h: 1200,
    alt: "Des bénéficiaires assis sur des nattes sous un arbre suivent une formation en aviculture, couveuse et abreuvoirs devant eux",
    l: "Formation en aviculture sur le terrain, encadrée par Synergie Sahel."
  },
  "semaine-swedd-panel-1600.jpg": {
    w: 1600,
    h: 900,
    alt: "Une panéliste prend la parole au micro devant les drapeaux des pays du projet SWEDD",
    l: "Panel de la Semaine d'informations sur les résultats du projet SWEDD."
  },
  "swedd-entretien-terrain-1600.jpg": {
    w: 1600,
    h: 900,
    alt: "Une bénéficiaire du SWEDD Tchad en tenue de chantier répond à un entretien, son casque posé sur les genoux",
    l: "Entretien avec une bénéficiaire du SWEDD Tchad."
  },
  "insertion-batiment-1600.jpg": {
    w: 1080,
    h: 607,
    alt: "Une trentaine de jeunes femmes en gilet orange posent devant un bâtiment en construction",
    l: "Jeunes femmes d'un programme d'insertion professionnelle sur un chantier."
  }
};
const image = (f, sizes, { tot, pos } = {}) => {
  const p = FICHES[f];
  return `<picture>${sourceWebp("photos", f, p.w, sizes)}<img src="/assets/photos/${f}" alt="${esc(p.alt)}" width="${p.w}" height="${p.h}"${tot ? "" : ' loading="lazy"'} decoding="async"${pos ? ` style="object-position:${pos}"` : ""}></picture>`;
};
const legende = f => esc(typo([FICHES[f].l, FICHES[f].c].filter(Boolean).join(" ")));

/* Une entrée par expertise de src/data/expertises.json.
   t : titre ; o : photo de l'ouverture ; f : photo de l'étape, pos : cadrage ; c : composition (site.css, .xs-e--) ;
   r : récit d'impact dont viennent le chiffre et le mandat ; v : ce que montrent les points vifs, {n} valant le premier
   groupe du récit. Sans chiffre sourcé, pas de champ r. */
const ETAPES = {
  "etudes-et-enquetes": {
    t: "Mesurer avant de décider",
    o: "marches-pesee-tomates-1600.jpg",
    f: "marches-arrivage-bananes-1000.jpg",
    c: "haut",
    r: "marches-ndjamena",
    v: "En orange, {n} vendeurs de produits frais."
  },
  "entrepreneuriat-et-incubation": {
    t: "De la formation à l'entreprise formalisée",
    o: "formation-aviculture-terrain-1600.jpg",
    f: "suivi-maraicher.jpg",
    c: "cote",
    r: "renfort-salamat",
    v: "En orange, {n} entrepreneurs de la première cohorte, diagnostiqués en janvier 2026."
  },
  "assistance-technique": {
    t: "Des textes nationaux écrits avec les ministères",
    o: "rencontre-partenaires-autorites-1000.jpg",
    f: "semaine-swedd-panel-1600.jpg",
    c: "haut est-creme"
  },
  "suivi-evaluation": {
    t: "Du relevé de terrain au comité de pilotage",
    o: "marches-pertes-oranges-1000.jpg",
    f: "swedd-entretien-terrain-1600.jpg",
    pos: "70% 50%",
    c: "bas est-brun"
  },
  "numerique-et-formation": {
    t: "Apprendre par l'écran et le téléphone",
    o: "travail-en-groupe-femmes-1000.jpg",
    f: "hub-jeune-telephone-1000.jpg",
    c: "large",
    r: "hub-jeune-salamat",
    v: "En orange, les {n} qui ont obtenu une attestation de réussite."
  },
  "genre-et-cohesion-sociale": {
    t: "La place des femmes, mesurée et soutenue",
    o: "femme-eleveuse-ovins-1000.jpg",
    f: "insertion-batiment-1600.jpg",
    c: "bas est-creme",
    r: "femmes-et-paix",
    v: "En orange, les {n} qui y participent activement."
  }
};
const etapeDe = e => ETAPES[e.s] || { t: e.h1, c: "bas" };
/** Références de l'expertise, avec leur rang dans projets.json : [{ p, i }]. Les plateformes sont à part. */
const refsDe = (e, produit) =>
    DATA.projets.map((p, i) => ({ p, i })).filter(({ p }) => p.th === e.th && !!p.produit === produit),
  mandatsDe = e => refsDe(e, false);

/* ===== Page Expertises ===== */
/* Ouverture : une photo et un dessin par expertise ; relais.js les fait avancer ensemble. */
const tete = () => `<section class="ac hh xo"><div class="ac-in"><div class="xo-txt">
<h1 class="oz-titre hh-titre page-title-anchor" tabindex="-1">${mots("Porter le\u00a0terrain jusqu'à\u00a0la\u00a0décision")}</h1>
<p class="oz-lede">Nous réunissons la conduite d'opérations de terrain à grande échelle, l'analyse économique et l'ingénierie des données.</p></div>
<div class="xo-photos">${DATA.expertises
  .map(e => etapeDe(e).o)
  .filter(f => FICHES[f])
  .map(
    (f, i) =>
      `<figure class="oz-photo${i ? "" : " est-la"}"><div class="oz-cache">${image(f, "(max-width: 899px) 100vw, 34vw", { tot: !i })}</div><figcaption>${legende(f)}</figcaption></figure>`
  )
  .join(
    ""
  )}<button type="button" class="sc-pause oz-pause" aria-label="Mettre en pause l'animation"><span aria-hidden="true"></span></button></div>
<ul class="xp">${DATA.expertises.map((e, i) => `<li style="--i:${i}"><a href="/expertises/${e.s}/">${dessin(e.s, "xp-d")}<span class="xp-k">${esc(typo(e.k))}</span><span class="xp-t">${esc(typo(e.t))}&nbsp;${ARR}</span></a></li>`).join("")}</ul>
</div></section>`;

/** Adresse du récit d'impact d'une référence, ou "". */
const recitDe = p => p.recit || (p.u && /^\/impact\//.test(p.u[1]) ? p.u[1] : "");

/* Chiffre à la une d'un récit d'impact : un point par personne, le premier groupe en orange, et le mandat d'où il vient. */
function resultat(s, { r, v }) {
  const a = IMPACT.find(x => x.slug === r),
    rang = DATA.projets.findIndex(p => recitDe(p) === `/impact/${r}/`);
  if (!a || !a.points || rang < 0) return "";
  const p = DATA.projets[rang],
    n = a.points.g.reduce((t, x) => t + x[0], 0),
    vif = a.points.g[0][0],
    c = n > 1000 ? 84 : n > 400 ? 48 : n > 100 ? 36 : 16;
  return `<div class="xs-res"><p class="xs-n"${/^\d[\d\s]*$/.test(a.une.n) ? ` data-compte="${esc(a.une.n)}"` : ""}>${esc(a.une.n)}</p><p class="xs-l">${esc(a.une.l)}</p>
<div class="xs-tr">${trame("xt-" + s, n, c, "xs-tout")}${trame("xv-" + s, vif, c, "xs-vif")}</div>
<p class="xs-cle">${esc(a.points.u)}. ${esc(v.replace("{n}", vif.toLocaleString("fr-FR")))}</p>
<p class="xs-src">${esc(typo(p.cl))} · ${esc(p.an)} ${lienFleche("Le mandat", `/projets/?projet=${rang}`, { nom: `Le mandat : ${p.t}` })}</p></div>`;
}
/* Trait de points entre deux sections (trait.js) ; décor, rien à lire. */
const trait = (t, relais) =>
  `<div class="tc" data-trait="${t}"${relais ? " data-relais" : ""} aria-hidden="true"><canvas></canvas></div>`;
/* Échelle de lecture : une marque par expertise, et le point vif que savoirs.js fait avancer. Sur petit écran, une barre. */
const echelle =
  () => `<nav class="xe" aria-label="Expertises de la page" style="--n:${DATA.expertises.length}"><div class="xe-in">
<p class="xe-lu" aria-hidden="true">${esc(typo(DATA.expertises[0].k))}</p>
<ol>${DATA.expertises.map(e => `<li><a href="#${e.s}">${esc(typo(e.k))}</a></li>`).join("")}</ol>
<span class="xe-l" aria-hidden="true"><i></i></span><span class="xe-p" aria-hidden="true"><i></i></span></div></nav>`;
const etapes = () => `<section class="ac hi xs">
${trait("aller", true)}
${echelle()}
<ol class="hi-etapes">${DATA.expertises
  .map(e => {
    const x = etapeDe(e);
    return `<li class="hi-etape xs-e xs-e--${x.c}" id="${e.s}" data-slug="${e.s}">
${FICHES[x.f] ? `<figure class="xs-photo">${image(x.f, x.c === "cote" ? "(max-width: 899px) 100vw, 28vw" : "(max-width: 899px) 100vw, 56vw", { pos: x.pos })}<figcaption>${legende(x.f)}</figcaption></figure>` : ""}
<div class="xs-fig">${dessin(e.s, "xs-d")}</div>
<div class="xs-h">${titre(x.t)}<p class="xs-k">${esc(typo(e.k))}</p></div>
<div class="xs-p"><p class="ac-p">${esc(typo(e.d))}</p>
<p>${lienFleche("Voir l'expertise", `/expertises/${e.s}/`, { nom: `Voir l'expertise : ${e.k}` })}</p></div>
${x.r ? resultat(e.s, x) : ""}</li>`;
  })
  .join("")}</ol>
<div class="hi-panneau" aria-hidden="true"><div class="hi-scene xs-scene"><canvas></canvas>
<p class="xs-nom"></p><p class="xs-outils"></p></div></div>
</section>`;

/* Mandats de toutes les expertises sur une seule échelle des années, avec leur bailleur. */
function mandats() {
  const groupes = DATA.expertises.map(e => ({ e, l: mandatsDe(e) })).filter(g => g.l.length),
    ans = p => p.an.split("-").map(Number),
    tous = groupes.flatMap(g => g.l.map(({ p }) => ans(p))),
    a0 = Math.min(...tous.map(a => a[0])),
    a1 = Math.max(...tous.map(a => a[a.length - 1])),
    n = a1 - a0 + 1;
  const ligne = ({ p, i }) => {
    const a = ans(p),
      d = a[0] - a0,
      f = a[a.length - 1] - a0 + 1,
      /* Le bailleur s'écrit dans la barre si elle est longue, sinon du côté où il reste le plus de place. */
      cote = f - d > 3 ? "dans" : d > n - f ? "avant" : "apres";
    return `<li><a class="xa-ligne${recitDe(p) ? " a-recit" : ""}" href="/projets/?projet=${i}"><span class="xa-t">${esc(typo(p.t))}</span><span class="xa-m">${esc(typo(p.cl))} · ${esc(p.an)}</span><span class="md-axe" aria-hidden="true"><span class="xa-barre est-${cote}" style="grid-column:${d + 1}/${f + 1}"><i></i><span>${esc(typo(p.cl))}</span></span></span></a></li>`;
  };
  return `<section class="ac xa">${trait("retour")}<div class="ac-in">
<div class="ac-tete">${titre(`Nos mandats depuis ${a0}, expertise par expertise`)}${lienFleche("Nos références", "/projets/")}</div>
<div class="md" style="--n:${n}" data-debut="${a0}"><p class="xa-cle"><i></i>En orange, les mandats dont vous pouvez lire le récit.</p><div class="md-ans" aria-hidden="true">${Array.from({ length: n }, (_, i) => `<span style="grid-column:${i + 1}">${a0 + i}</span>`).join("")}</div>
${groupes.map(({ e, l }) => `<div class="xa-g"><h3 class="xa-k"><a href="/expertises/${e.s}/">${esc(typo(e.k))}</a></h3><ul>${l.map(ligne).join("")}</ul></div>`).join("")}</div></div></section>`;
}

/* Défilé : une photo de terrain par récit d'impact, avec l'expertise à laquelle il se rattache. */
const DIAPOS = [
  ["marches-ndjamena", "etudes-et-enquetes", "marches-oranges-arrivage-1600.jpg"],
  ["renfort-salamat", "entrepreneuriat-et-incubation", "elevage-petits-ruminants-1000.jpg"],
  ["qualite-emploi-entreprises", "entrepreneuriat-et-incubation", "tadrib-visite-darna-food-1000.jpg"],
  ["serie-karima", "numerique-et-formation", "karima-heroine-1000.jpg"],
  ["femmes-et-paix", "genre-et-cohesion-sociale", "femmes-espace-sur-swedd.jpg"]
];
function defile() {
  const l = DIAPOS.map(([r, s, f]) => ({
    a: IMPACT.find(x => x.slug === r),
    e: DATA.expertises.find(x => x.s === s),
    f
  })).filter(d => d.a && d.e);
  if (!l.length) return "";
  return `<section class="ac defile xr" aria-roledescription="carrousel" aria-label="Récits de mission par expertise">
<div class="df-photos">${l.map(({ f }, i) => `<figure class="df-photo${i ? "" : " est-la"}"${i ? ' aria-hidden="true"' : ""}>${image(f, "(max-width: 899px) 100vw, 64vw")}<figcaption>${legende(f)}</figcaption></figure>`).join("")}</div>
<div class="df-textes">${l.map(({ a, e }, i) => `<article class="df-texte${i ? "" : " est-la"}" aria-roledescription="diapositive" aria-label="${i + 1} sur ${l.length}"${i ? ' aria-hidden="true" inert' : ""}><h2 class="ac-t">${mots(esc(a.titre))}</h2><p class="xr-e">${esc(typo(e.k))} · ${esc(a.programme)}</p><a class="ac-lien" href="/impact/${a.slug}/">Le récit ${ARR}</a></article>`).join("")}</div>
<div class="df-ctrl"><button type="button" class="df-pause" aria-label="Mettre en pause le défilement"><span aria-hidden="true"></span></button>${l.map(({ a }, i) => `<button type="button" class="df-cran" data-i="${i}" aria-label="Récit ${i + 1} : ${esc(a.programme)}"${i ? "" : ' aria-current="true"'}><i></i></button>`).join("")}</div>
</section>`;
}

const methode = () => `<section class="ac xm">${trait("lacet")}<div class="ac-in">
<div class="ac-tete">${titre("Le\u00a0terrain d'abord, les\u00a0données en\u00a0une\u00a0semaine")}</div>
<dl class="xm-g">${DATA.how.map(h => `<div class="xm-e"><dt>${engagement(h.b)}<span class="xm-n">${esc(h.b)}</span><span class="xm-t">${esc(typo(h.t))}</span></dt><dd>${esc(typo(h.d))}</dd></div>`).join("")}</dl>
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
    mandats(),
    defile(),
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
