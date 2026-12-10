// Page d'accueil (/).
import { DATA, PLATS, CORDIS } from "../donnees.js";
import { ICO } from "../icones.js";
import { carte, lieCarte } from "../carte.js";
import { bande, ligneProjet, MOTION, bandeLogos } from "../composants.js";
import { blocImpactAccueil } from "./impact.js";
import { esc, ARR, SYNEX, typo } from "../outils.js";

export function pageHome() {
  const f = DATA.projets.filter(p => p.feat).slice(0, 4);
  return `
<section class="hero hero--sombre">
${MOTION("01-aube", "hero-fond", 1)}
<div class="hero-inner">
<h1 class="hero-title page-title-anchor" tabindex="-1">Des données de terrain aux décisions</h1>
<div class="hero-pied">
<p class="hero-lede">Synergie Sahel conçoit, déploie et évalue des programmes de développement dans les 23 provinces du Tchad : études et enquêtes, incubation, assistance technique et plateformes de données.</p>
<a class="hero-lien" href="/contact/">Confier un mandat ${ARR}</a>
</div></div></section>
${carrousel()}
<section class="sec band band--tint pb-xl">
<div class="head"><div><h2 class="h2">En savoir plus ?</h2></div></div>
<div class="tiles">${[
    ["Vérifier nos références", `${DATA.projets.length} mandats, avec leurs bailleurs, leurs provinces et leurs résultats.`, "/projets/"],
    ["Explorer la cartographie", `${CORDIS.length} projets d'appui à l'entrepreneuriat au Tchad, filtrables par domaine et par province.`, "/cartographie/"],
    ["Lire les résultats mesurés", "Résultats mesurés à la clôture de nos missions.", "/impact/"],
    ["Rejoindre le vivier", "Enquêteurs, superviseurs, coachs et consultants dans les 23 provinces.", "/candidature/"]
  ].map(([t, d, h]) => `<a class="tile" href="${h}"><span class="tile-t">${t}</span><span class="tile-d">${esc(d)}</span><span class="tile-l" aria-hidden="true">&#8594;</span></a>`).join("")}</div>
</section>
<section class="sec pb-xl map-section"><div class="map-card"><div class="map-grid">
<div>${carte("carte-home")}</div>
<div>
<p class="map-headline">Présents dans les 23 provinces, depuis quatre bureaux</p>
<div class="stats">
<div class="stat"><span class="stat-num">23</span><span class="stat-label">provinces couvertes par nos mandats</span></div>
<div class="stat"><span class="stat-num">36+</span><span class="stat-label">mandats réalisés depuis 2018 pour des bailleurs institutionnels</span></div>
<div class="stat"><span class="stat-num">15 000+</span><span class="stat-label">bénéficiaires directs</span></div>
<div class="stat"><span class="stat-num">4</span><span class="stat-label">bureaux : N'Djaména, Sarh, Abéché, Am-Timan</span></div>
</div>
<p class="note"><a class="link-arrow" href="/projets/">Les mandats par province ${ARR}</a></p>
</div></div></div></section>
<section class="sec pb-xl">
<div class="head"><div><h2 class="h2">Nos expertises</h2></div><a class="link-arrow" href="/expertises/">Le détail des expertises ${ARR}</a></div>
<div class="rows">${DATA.expertises.map((e, i) => `<a class="row row--compact has-ico" href="/expertises/${e.s}/">${ICO[["chart","sprout","doc","target","screen","people"][i]]}<div><div class="row-title">${esc(e.k)}</div><div class="row-desc">${esc(e.t)}</div></div><span class="row-arrow" aria-hidden="true">&#8594;</span></a>`).join("")}</div>
</section>
<section class="sec band band--sombre pb-xl">
${MOTION("i8-reseau", "band-fond")}
<h2 class="h2 h2--sec">Résultats depuis 2018</h2>
<div class="reach">
<div><div class="reach-num reach-num--accent">1 500+</div><div class="reach-title">jeunes entrepreneurs accompagnés</div></div>
<div><div class="reach-num">8 000+</div><div class="reach-title">femmes formées ou accompagnées</div></div>
<div><div class="reach-num">500+</div><div class="reach-title">entreprises créées ou formalisées</div></div>
</div>
<p class="note">Chiffres tirés de nos rapports de fin de mission. <a class="link-arrow link-arrow--sm" href="/impact/">Les récits de mission ${ARR}</a></p>
</section>
${blocImpactAccueil()}
<section class="sec pb-xl">
<div class="head"><div><h2 class="h2">Mandats en cours ou récents</h2></div><a class="link-arrow" href="/projets/">Toutes les références ${ARR}</a></div>
<div class="rows">${f.map(p => ligneProjet(p, true)).join("")}</div>
</section>
<section class="sec band band--tint pb-xl">
<div class="head"><div><h2 class="h2">Nos plateformes</h2></div><a class="link-arrow" href="/plateformes/">Les plateformes ${ARR}</a></div>
<a class="row row--lead has-ico" href="${SYNEX}">${ICO.target}<div><div class="row-title">Chad Conflict and Violence Tracker, la veille des conflits</div><div class="row-desc">Logone Oriental, Mandoul et Moyen-Chari sous veille continue : 378 événements recensés par le CRASH depuis novembre 2021, géolocalisés au village, avec la cartographie des services de prise en charge des VBG.</div></div><span class="row-arrow" aria-hidden="true">&#8594;</span></a>
<div class="rows">${PLATS.slice(1).map(p => `<a class="row row--compact has-ico" href="${p.l[2] ? p.l[1] : "/plateformes/"}">${ICO[p.ic]}<div><div class="row-title">${esc(p.k.split(" · ")[0])}</div><div class="row-desc">${esc(p.t)}</div></div><span class="row-arrow" aria-hidden="true">&#8594;</span></a>`).join("")}</div>
</section>
<section class="sec pb-xxl">
<h2 class="h2 h2--sec">Ils nous font confiance</h2>
${bandeLogos()}
</section>
${bande("Confier une étude ou une évaluation à Synergie Sahel", "Nous contacter", "/contact/")}`;
}

/** Comportements de l'accueil : survol et clic sur la carte. */
export const lieAccueil = () => lieCarte("carte-home");

/* Carrousel de l'accueil : une photo toutes les deux secondes, chacune ouvre une rubrique du site. */
const DIAPOS = () => [
  { f: "swedd-entretien-terrain", w: 1600, k: "Études et enquêtes", t: "Des données recueillies auprès des personnes concernées", l: "Les études et enquêtes", h: "/expertises/etudes-et-enquetes/", alt: "Une bénéficiaire du SWEDD Tchad en tenue de chantier répond à un entretien, son casque posé sur les genoux", c: "Entretien avec une bénéficiaire du SWEDD Tchad." },
  { f: "formation-aviculture-terrain", w: 1600, k: "Entrepreneuriat et incubation", t: "De l'idée à la première vente", l: "L'incubation", h: "/expertises/entrepreneuriat-et-incubation/", alt: "Des bénéficiaires assis sur des nattes sous un arbre suivent une formation en aviculture, couveuse et abreuvoirs devant eux", c: "Formation en aviculture sur le terrain, encadrée par Synergie Sahel." },
  { f: "semaine-swedd-salle", w: 1600, k: "Impact", t: "Les chiffres relevés à la fin de nos missions", l: "Les résultats", h: "/impact/", alt: "Participants assis dans une salle de conférence, écharpes de la Semaine d'informations du projet SWEDD", c: "Semaine d'informations sur les résultats du projet SWEDD." },
  { f: "swedd-entretien-chantier", w: 1600, k: "Genre et cohésion sociale", t: "Le genre dans chaque indicateur", l: "Genre et cohésion sociale", h: "/expertises/genre-et-cohesion-sociale/", alt: "Une bénéficiaire du SWEDD Tchad, casque blanc et combinaison de chantier, parle pendant un entretien en plein air", c: "Bénéficiaire du SWEDD Tchad pendant un entretien." },
  { f: "swedd-couture", w: 1600, k: "Références", t: `${DATA.projets.length} références dans les 23 provinces`, l: "Les références", h: "/projets/", alt: "Une jeune couturière assise derrière sa machine à coudre", c: "Couturière à son poste, Semaine d'informations sur les résultats du projet SWEDD." },
  { f: "semaine-swedd-panel", w: 1600, k: "Assistance technique", t: "Appui aux politiques publiques", l: "L'assistance technique", h: "/expertises/assistance-technique/", alt: "Une panéliste prend la parole au micro devant les drapeaux des pays du projet SWEDD", c: "Panel de la Semaine d'informations sur les résultats du projet SWEDD." },
  { f: "insertion-batiment", w: 1080, k: "Cartographie", t: `${CORDIS.length} projets d'appui à l'entrepreneuriat recensés au Tchad`, l: "La cartographie", h: "/cartographie/", alt: "Une trentaine de jeunes femmes en gilet orange posent devant un bâtiment en construction", c: "Jeunes femmes d'un programme d'insertion professionnelle sur un chantier." }
];
function carrousel() {
  const d = DIAPOS(), n = d.length;
  return `<section class="diapo" aria-roledescription="carrousel" aria-label="Photos de terrain et rubriques du site">
<div class="diapo-vues">${d.map((x, i) => `<article class="diapo-vue${i ? "" : " est-active"}" aria-roledescription="diapositive" aria-label="${i + 1} sur ${n}"${i ? ' aria-hidden="true" inert' : ""}>
<img src="/assets/photos/${x.f}-1600.jpg" srcset="/assets/photos/${x.f}-800.jpg 800w, /assets/photos/${x.f}-1600.jpg ${x.w}w" sizes="100vw" alt="${esc(x.alt)}" width="1600" height="900"${i ? ' loading="lazy"' : ' fetchpriority="high"'} decoding="async">
<div class="diapo-carte"><p class="diapo-k">${x.k}</p><h2 class="diapo-t">${esc(typo(x.t))}</h2><a class="lien-souligne" href="${x.h}">${x.l} ${ARR}</a></div>
<p class="diapo-legende">${esc(typo(x.c))}</p></article>`).join("")}</div>
<div class="diapo-barre" aria-hidden="true"><span></span></div>
<div class="diapo-ctrl"><p class="diapo-num" aria-live="polite"><b>1</b> / ${n}</p>
<button type="button" class="diapo-btn" data-diapo="prec" aria-label="Photo précédente"><span aria-hidden="true">&#8592;</span></button>
<button type="button" class="diapo-btn" data-diapo="pause" aria-label="Mettre en pause le défilement" aria-pressed="false"><span class="ico-pause" aria-hidden="true"></span></button>
<button type="button" class="diapo-btn" data-diapo="suiv" aria-label="Photo suivante"><span aria-hidden="true">&#8594;</span></button></div>
</section>`;
}
