// Page d'accueil (/). Mouvement : scene.js (points de l'ouverture) et mouvement.js (titres, défilé, listes).
import { DATA, PLATS, PHOTOS } from "../donnees.js";
import { MAP } from "../carte-tchad.js";
import { FRONTIERES, VOISINS, VILLES } from "../carte-voisins.js";
import { lienFleche } from "../composants.js";
import { IMPACT } from "./impact.js";
import { esc, typo, ARR, SYNEX, sourceWebp } from "../outils.js";

/** Titre dont les mots montent un à un derrière un cache (site.css, « Titres en mouvement »). */
export const mots = t =>
  String(t)
    .split(" ")
    .map((m, i) => `<span class="mot" style="--i:${i}"><span>${m}</span></span>`)
    .join(" ");
const titre = (t, cls = "") => `<h2 class="ac-t${cls ? " " + cls : ""}" data-mots>${mots(t)}</h2>`;

/** Photo de assets/photos/ avec ses variantes WebP. w et h : taille du fichier d'origine. */
const photo = (f, w, h, alt, sizes, o = {}) =>
  `<picture>${sourceWebp("photos", f, w, sizes)}<img src="/assets/photos/${f}" alt="${esc(alt)}" width="${w}" height="${h}"${o.tot ? "" : ' loading="lazy"'} decoding="async"${o.pos ? ` style="object-position:${o.pos}"` : ""}></picture>`;

/* Photos décrites dans src/data/photos.json : taille, texte de remplacement et légende y sont lus. */
const FICHES = Object.fromEntries(
  Object.values(PHOTOS)
    .flat()
    .map(p => [p.f, p])
);

/** Bouton pause des animations qui tournent seules ; mouvement.js change son libellé. */
const boutonPause = (cls = "") =>
  `<button type="button" class="sc-pause${cls}" aria-label="Pause the animation"><span aria-hidden="true"></span></button>`;

/* ===== Ouverture : la carte, les voisins et les photos, puis quatre étapes ===== */

/* Photos ouvertes l'une après l'autre depuis le lieu où elles ont été prises. */
const RELEVES = [
  {
    v: "N'Djaména",
    f: "marches-pesee-tomates-1600.jpg",
    w: 1000,
    h: 563,
    alt: "An enumerator crouching in front of piles of tomatoes laid out on a tarpaulin, an electronic scale placed near the baskets",
    c: "Weighing tomatoes, N'Djaména markets study for SDC."
  },
  {
    v: "Faya",
    f: "otfip-faya-salle.jpg",
    w: 750,
    h: 1000,
    pos: "50% 62%",
    alt: "A meeting room full of participants, men and women, during a workshop",
    c: "Local stakeholders in Faya examine the findings on natron. Photo: OTFIP"
  },
  {
    v: "Am-Timan",
    f: "accompagnement-incubation-1000.jpg",
    w: 1000,
    h: 750,
    alt: "Coaches seen from behind, wearing vests marked \"Leader dans l'incubation et l'accélération au Salamat\", facing a table of participants",
    c: "Support session led by the coaches of the Salamat incubation centre."
  },
  {
    v: "Pala",
    f: "otfip-pala-restitution.jpg",
    w: 750,
    h: 1000,
    pos: "50% 60%",
    alt: "Participants seated in a room with orange walls, the study report open on their laps",
    c: "Local stakeholders in Pala read the report on gold, natron and oil. Photo: OTFIP"
  },
  {
    v: "Bol",
    f: "otfip-bol-presentation.jpg",
    w: 750,
    h: 1000,
    pos: "50% 30%",
    alt: "A speaker, microphone in hand, points to a chart projected on the wall",
    c: "The natron study presented to local stakeholders in Bol. Photo: OTFIP"
  }
];
const ETAPES = [
  {
    n: "Field",
    t: "Present across Chad, from our provincial offices",
    d: DATA.how[1].d,
    l: ["Our references", "/en/projects/"]
  },
  {
    n: "Collection",
    t: "Every record is checked before analysis",
    d: "Forms work offline, every submission is checked and anomalies are flagged.",
    l: ["Our studies", "/en/expertise/studies-and-surveys/"]
  },
  {
    n: "Analysis",
    t: "A dashboard every week",
    d: DATA.how[2].d,
    l: ["M&E", "/en/expertise/monitoring-and-evaluation/"]
  },
  {
    n: "Decision",
    t: "Documents developed with ministries",
    d: "National strategies, project documents, logical frameworks and advocacy briefs, developed with ministries and partners.",
    l: ["Technical assistance", "/en/expertise/technical-assistance/"]
  }
];
/* Carte dessinée en SVG : pays voisins au trait, Tchad en trame de points. scene.js la remplace par les points
   animés ; elle reste telle quelle sans JavaScript. */
const carteOuverture = () =>
  `<svg class="oz-carte" viewBox="0 0 ${MAP.w} ${MAP.h}" focusable="false"><defs><pattern id="oz-trame" width="15" height="26" patternUnits="userSpaceOnUse"><circle cx="3.75" cy="6.5" r="3.6"/><circle cx="11.25" cy="19.5" r="3.6"/></pattern></defs>
<path class="oz-front" d="${FRONTIERES}"/>
<path class="oz-pays" d="${Object.values(MAP.paths).join("")}"/>
<g class="oz-voisins">${VOISINS.map(([n, x, y]) => `<text x="${x}" y="${y}">${esc(n)}</text>`).join("")}</g>
<g class="oz-fixe"><path d="${Object.values(MAP.paths).join("")}"/>${DATA.offices
    .filter(o => VILLES[o.c])
    .map(
      o =>
        `<circle cx="${VILLES[o.c][0]}" cy="${VILLES[o.c][1]}" r="9"/><text x="${VILLES[o.c][0] + 18}" y="${VILLES[o.c][1] + 8}">${esc(o.c)}</text>`
    )
    .join("")}</g></svg>`;
const ouverture = () => `<section class="ac ouv">
<div class="oz-rail" aria-hidden="true"><div class="oz-scene">${carteOuverture()}<canvas class="oz-points"></canvas><div class="oz-cadre"></div><div class="oz-etiq"></div>
<ol class="oz-regle">${ETAPES.map(e => `<li>${e.n}</li>`).join("")}</ol></div></div>
<div class="oz-hero"><div class="oz-hero-in">
<h1 class="oz-titre page-title-anchor" tabindex="-1">${mots("In the\u00a0Sahel, decisions built\u00a0on\u00a0facts")}</h1>
<p class="oz-lede">Synergie Sahel carries field data through to decisions: studies and surveys, incubation, technical assistance and data platforms across Chad.</p>
<a class="ac-bouton" href="/en/contact/">Work with us ${ARR}</a>
</div>
<div class="oz-photos">${RELEVES.map((r, i) => `<figure class="oz-photo${i ? "" : " est-la"}" data-ville="${esc(r.v)}"><div class="oz-cache">${photo(r.f, r.w, r.h, r.alt, "(max-width: 899px) 33vw, 20vw", { tot: !i, pos: r.pos })}</div><figcaption><b>${esc(r.v === "Am-Timan" ? "Salamat" : r.v)}</b> ${esc(typo(r.c))}</figcaption></figure>`).join("")}</div>
<p class="oz-cle"><span class="oz-cle-s">The Sahel, from the Atlantic to the Red Sea</span><span class="oz-cle-t">Chad, where we work</span><small>Ecological zones: Ecoregions 2017, RESOLVE, CC BY 4.0</small></p>${boutonPause(" oz-pause")}</div>
<div class="oz-pas">${ETAPES.map(e => `<article class="oz-etape"><div>${titre(esc(e.t))}<p class="ac-p">${esc(typo(e.d))}</p>${lienFleche(esc(e.l[0]), e.l[1])}</div></article>`).join("")}</div>
</section>`;

/* ===== Défilé de photos : chacune ouvre une rubrique du site ===== */
const DIAPOS = [
  {
    f: "marches-oranges-arrivage",
    w: 1000,
    t: "N'Djaména market prices recorded by the kilo",
    l: "The story",
    h: "/en/impact/ndjamena-markets/",
    alt: "A heap of oranges unloaded from a lorry onto a tarpaulin, buyers leaning over the fruit",
    c: "Oranges arriving at a market in N'Djaména."
  },
  {
    f: "swedd-entretien-terrain",
    w: 1600,
    t: "Data collected from the people concerned",
    l: "Our studies",
    h: "/en/expertise/studies-and-surveys/",
    alt: "A SWEDD Chad beneficiary in work clothes answers questions in an interview, her helmet resting on her knees",
    c: "Interview with a SWEDD Chad beneficiary."
  },
  {
    f: "formation-aviculture-terrain",
    w: 1600,
    t: "From the idea to the first sale",
    l: "Incubation",
    h: "/en/expertise/entrepreneurship-and-incubation/",
    alt: "Beneficiaries sitting on mats under a tree attend a poultry farming course, an incubator and drinkers in front of them",
    c: "Poultry farming training in the field, supervised by Synergie Sahel."
  },
  {
    f: "semaine-swedd-panel",
    w: 1600,
    t: "Support for public policy",
    l: "Technical assistance",
    h: "/en/expertise/technical-assistance/",
    alt: "A panellist speaks into the microphone in front of the flags of the SWEDD project countries",
    c: "Panel at the information week on the results of the SWEDD project."
  },
  {
    f: "insertion-batiment",
    w: 1080,
    t: "Entrepreneurship support projects recorded in Chad",
    l: "Project map",
    h: "/en/project-map/",
    alt: "About thirty young women in orange vests pose in front of a building under construction",
    c: "Young women from a job placement programme on a building site."
  }
];
const defile =
  () => `<section class="ac defile" aria-roledescription="carousel" aria-label="Field photos and sections of the site">
<div class="df-photos">${DIAPOS.map((d, i) => `<figure class="df-photo${i ? "" : " est-la"}"${i ? ' aria-hidden="true"' : ""}>${photo(d.f + "-1600.jpg", d.w, Math.round((d.w * 9) / 16), d.alt, "(max-width: 899px) 100vw, 64vw")}<figcaption>${esc(typo(d.c))}</figcaption></figure>`).join("")}</div>
<div class="df-textes">${DIAPOS.map((d, i) => `<article class="df-texte${i ? "" : " est-la"}" aria-roledescription="slide" aria-label="${i + 1} of ${DIAPOS.length}"${i ? ' aria-hidden="true" inert' : ""}><h2 class="ac-t">${mots(esc(typo(d.t)))}</h2><a class="ac-lien" href="${d.h}">${d.l} ${ARR}</a></article>`).join("")}</div>
<div class="df-ctrl"><button type="button" class="df-pause" aria-label="Pause the slideshow"><span aria-hidden="true"></span></button>${DIAPOS.map((d, i) => `<button type="button" class="df-cran" data-i="${i}" aria-label="Photo ${i + 1}: ${esc(d.l)}"${i ? "" : ' aria-current="true"'}><i></i></button>`).join("")}</div>
</section>`;

/* ===== Expertises : grands titres, une photo qui suit la lecture ===== */
const PHOTOS_EXP = {
  "etudes-et-enquetes": "marches-pertes-oranges-1000.jpg",
  "entrepreneuriat-et-incubation": "suivi-maraicher.jpg",
  "assistance-technique": "rencontre-partenaires-autorites-1000.jpg",
  "suivi-evaluation": "marches-pesee-marche-couvert-1000.jpg",
  "numerique-et-formation": "formation-salle-entrepreneuriat-1000.jpg",
  "genre-et-cohesion-sociale": "femme-eleveuse-ovins-1000.jpg"
};
const expertises = () => `<section class="ac expert"><div class="ac-in">
<div class="ac-tete">${titre("We support your programmes, from assessment to evaluation")}${lienFleche("Our expertise", "/en/expertise/")}</div>
<div class="ex-grille"><ul class="ex-liste">${DATA.expertises
  .map(
    (e, i) =>
      `<li><a class="ex-ligne${i ? "" : " est-la"}" href="/expertises/${e.s}/" data-i="${i}"><span class="ex-t">${esc(e.k)}</span><span class="ex-d">${esc(typo(e.t))}</span><span class="ex-f" aria-hidden="true">&#8594;</span></a></li>`
  )
  .join("")}</ul>
<div class="ex-photos" aria-hidden="true">${DATA.expertises
  .map((e, i) => {
    const p = FICHES[PHOTOS_EXP[e.s]];
    return p
      ? `<figure class="ex-photo${i ? "" : " est-la"}">${photo(p.f, p.w, p.h, "", "(max-width: 899px) 1px, 40vw")}<figcaption>${esc(typo(p.l))}</figcaption></figure>`
      : "";
  })
  .join("")}</div></div>
</div></section>`;

/* ===== Résultats : un point par personne ou par entreprise ===== */
/** Trame de n points sur c colonnes : le nombre de points dessinés est exact. */
export function trame(id, n, c, cls) {
  const l = Math.floor(n / c),
    r = n % c,
    h = (l + (r ? 1 : 0)) * 10;
  return `<svg class="tr ${cls}" viewBox="0 0 ${c * 10} ${h}" style="--l:${l + (r ? 1 : 0)}" aria-hidden="true" focusable="false"><defs><pattern id="${id}" width="10" height="10" patternUnits="userSpaceOnUse"><circle cx="5" cy="5" r="3.3"/></pattern></defs><path fill="url(#${id})" d="M0 0H${c * 10}V${l * 10}H${r * 10}V${h}H0Z"/></svg>`;
}
const RESULTATS = [
  [8000, "8,000+", "women trained or supported"],
  [1500, "1,500+", "young entrepreneurs supported"],
  [500, "500+", "businesses created or formally registered"]
];
/* Même trame pour les trois lignes : la hauteur de points se compare d'un chiffre à l'autre. */
const resultats = () => `<section class="ac result"><div class="ac-in">
<div class="ac-tete">${titre("Since 2019, women and young people first")}<p class="ac-p">Each dot stands for one person supported or one business.</p></div>
<div class="rs-grille">${RESULTATS.map(([n, a, l], i) => `<div class="rs-bloc rs-bloc--${i + 1}"><div><p class="rs-n" data-compte="${a}">${a}</p><p class="rs-l">${l}</p></div>${trame("rs" + i, n, 160, "tr--large")}${trame("rm" + i, n, 100, "tr--etroit")}</div>`).join("")}</div>
<p class="rs-note">Figures taken from our end-of-assignment reports. ${lienFleche("Our stories", "/en/impact/")}</p>
</div></section>`;

/* ===== Récits : rail de photos et de chiffres ===== */
const recits = () => {
  const l = IMPACT.filter(a => a.une.n).slice(0, 6);
  if (!l.length) return "";
  return `<section class="ac recits"><div class="ac-in"><div class="ac-tete">${titre("Measured results, assignment by assignment")}${lienFleche("Our stories", "/en/impact/")}</div></div>
<div class="rc-rail" tabindex="0" role="group" aria-label="Stories from our assignments, scroll to browse">${l
    .map(a => {
      const p = (PHOTOS["impact/" + a.slug] || [])[0];
      return `<a class="rc-carte" href="/impact/${a.slug}/">${p ? `<span class="rc-photo">${photo(p.f, p.w, p.h, "", "(max-width: 899px) 80vw, 420px")}</span>` : '<span class="rc-photo rc-photo--vide"></span>'}<span class="rc-n">${esc(a.une.n)}</span><span class="rc-l">${esc(a.une.l)}</span><span class="rc-s">${esc(typo(a.partenaires + " · " + (a.une.p || a.periode)))}</span><span class="rc-f">The story ${ARR}</span></a>`;
    })
    .join("")}</div></section>`;
};

/* ===== Mandats : chaque mandat sur l'échelle des années ===== */
const mandats = () => {
  const l = DATA.projets.filter(p => p.feat).slice(0, 4),
    ans = l.map(p => p.an.split("-").map(Number)),
    a0 = Math.min(...ans.map(a => a[0])),
    a1 = Math.max(...ans.map(a => a[a.length - 1])),
    n = a1 - a0 + 1;
  return `<section class="ac mandats"><div class="ac-in">
<div class="ac-tete">${titre("Multi-year assignments for international funders")}${lienFleche("Our references", "/en/projects/")}</div>
<div class="md" style="--n:${n}" data-debut="${a0}"><div class="md-ans" aria-hidden="true">${Array.from({ length: n }, (_, i) => `<span style="grid-column:${i + 1}">${a0 + i}</span>`).join("")}</div>
${l
  .map((p, i) => {
    const d = ans[i][0] - a0 + 1,
      f = ans[i][ans[i].length - 1] - a0 + 2;
    return `<a class="md-ligne" href="/en/projects/"><span class="md-txt"><span class="md-t">${esc(p.t)}</span><span class="md-r">${esc(p.re)}</span><span class="md-m">${esc(p.cl)} · ${esc(p.zo)}</span></span><span class="md-axe"><span class="md-barre" style="grid-column:${d}/${f}"><span>${esc(p.an)}</span></span></span></a>`;
  })
  .join("")}</div></div></section>`;
};

/* ===== Plateformes : trois scènes ===== */
const nomPlat = p => esc(p.k.split(" · ")[0]);
/** Formulaire Zottle dessiné : les réponses se remplissent, puis partent au retour du réseau. */
export const formulaire = () =>
  `<svg class="pl-forme" viewBox="0 0 200 260" aria-hidden="true" focusable="false"><rect class="fo-cadre" x="8" y="6" width="184" height="248"/><g class="fo-reseau"><path d="M150 32v-6M158 32v-10M166 32v-14M174 32v-18"/></g><path class="fo-titre" d="M28 30h70"/>${[0, 1, 2, 3].map(i => `<g style="--i:${i}" transform="translate(0 ${60 + i * 42})"><path class="fo-ligne" d="M28 4h${[80, 104, 66, 92][i]}"/><path class="fo-rep" d="M28 18h${[56, 74, 96, 48][i]}"/><rect class="fo-case" x="156" y="0" width="18" height="18"/><path class="fo-coche" d="M160 9l4 4 7-8"/></g>`).join("")}<rect class="fo-envoi" x="28" y="228" width="146" height="12"/></svg>`;
const plateformes = () => {
  const [, zottle, hub] = PLATS,
    cap = FICHES["cvit-tableau-de-bord-1000.jpg"];
  return `<section class="ac plats"><div class="ac-in"><div class="ac-tete">${titre("Platforms designed for fieldwork in Chad")}${lienFleche("All platforms", "/en/platforms/")}</div></div>
<div class="pl-grille">
<a class="pl pl--cvit" href="${SYNEX}"><span class="pl-txt"><span class="pl-t">Chad Conflict and Violence Tracker, monitoring conflict</span><span class="pl-d">Logone Oriental, Mandoul and Moyen-Chari under continuous monitoring: events recorded by CRASH since 2021, geolocated to village level, with a map of services for GBV survivors.</span><span class="ac-lien">Open C-VIT ${ARR}</span></span><span class="pl-ecran">${photo(cap.f, cap.w, cap.h, "", "(max-width: 899px) 90vw, 50vw")}</span></a>
<a class="pl pl--zottle" href="${zottle.l[1]}"><span class="pl-txt"><span class="pl-t">${nomPlat(zottle)}</span><span class="pl-d">${esc(typo(zottle.t))}</span><span class="ac-lien">${esc(zottle.l[0])} ${ARR}</span></span>
${formulaire()}</a>
<a class="pl pl--hub" href="/en/platforms/"><span class="pl-txt"><span class="pl-t">${nomPlat(hub)}</span><span class="pl-d">${esc(hub.t)}</span><span class="ac-lien">The platform ${ARR}</span></span>
<svg class="pl-paliers" viewBox="0 0 240 80" aria-hidden="true" focusable="false">${Array.from({ length: 10 }, (_, i) => `<g style="--i:${i}">${Array.from({ length: 1 + Math.floor(i / 2) }, (_, j) => `<circle cx="${i * 24 + 12}" cy="${72 - j * 16}" r="6"/>`).join("")}</g>`).join("")}</svg></a>
</div></section>`;
};

/* ===== Karima : la série animée, et l'article que lui consacre le site régional de l'initiative SWEDD+ ===== */
const karima = () => {
  const p = FICHES["karima-heroine-1000.jpg"],
    u = DATA.projets.map(x => x.u || []).find(x => /sweddafrica\.org/.test(x[1]));
  return `<section class="ac hg"><div class="ac-in hg-grille">
<div>${titre("Karima, a\u00a0series about school and early\u00a0marriage")}
<p class="ac-p">Over four seasons and 49 episodes, this animated series follows Karima from the age of 12 to adulthood in the village of Illalsalam. We produced the first 25 episodes for the SWEDD+ project; the next 24 are in preparation. SWEDD Africa, the regional website of the SWEDD+ initiative, published an article about the series in May 2025.</p>
<p class="hg-liens">${lienFleche(u[0], u[1], { externe: true, nom: `${u[0]} from SWEDD Africa about the Karima series, new tab` })}${lienFleche("The story", "/en/impact/karima-series/", { nom: "The story of the Karima series" })}</p></div>
<figure class="hg-photo">${photo(p.f, p.w, p.h, p.alt, "(max-width: 899px) calc(100vw - 40px), 640px")}<figcaption>${esc(typo(p.l))} ${esc(p.c)}</figcaption></figure>
</div></section>`;
};

/* ===== Partenaires et fin de page ===== */
const partenaires =
  () => `<section class="ac parten"><div class="ac-in"><div class="ac-tete">${titre("Organisations that trust us")}</div>
<ul class="pt">${DATA.funders.map(([n, d, f]) => `<li><span class="pt-l">${f ? `<img src="/assets/logos/${f}" alt="" height="48" loading="lazy" decoding="async">` : ""}</span><span class="pt-n"><b>${esc(n)}</b>${d ? `<span>${esc(d)}</span>` : ""}</span></li>`).join("")}</ul></div></section>`;
const SUITES = [
  ["Our references", "Our assignments, with their funders, provinces and results.", "/en/projects/"],
  [
    "Project map",
    "Projects supporting entrepreneurship in Chad, which you can filter by sector and by province.",
    "/en/project-map/"
  ],
  ["Our stories", "Figures recorded on our assignments, with the method used.", "/en/impact/"],
  ["Join us", "Enumerators, supervisors, coaches and consultants, in Chad and internationally.", "/en/join-our-roster/"]
];
const fin = () => `<section class="ac fin fin--grand"><div class="ac-in">
<div class="fi-appel">${titre("Commission a study or an evaluation")}<a class="ac-bouton" href="/en/contact/">Contact us ${ARR}</a></div>
<h3 class="fi-sous">Find out more</h3>
<div class="fi-suites">${SUITES.map(([t, d, h]) => `<a href="${h}"><span class="fi-t">${t} ${ARR}</span><span class="fi-d">${esc(d)}</span></a>`).join("")}</div>
</div></section>`;

/* ===== Scènes dessinées (assets/motions/) ===== */
/** Le marché : la page contient l'image fixe ; mouvement.js pose la version animée à l'entrée dans l'écran. */
const marche = () =>
  `<div class="ac sc sc--marche"><picture><source media="(max-width: 640px)" srcset="/assets/motions/marche-mobile-fixe.svg" width="800" height="1400"><img src="/assets/motions/marche-fixe.svg" alt="${esc("At a market, under a shelter of woven straw, an enumerator crouches to record a trader's answers on a tablet; the answers become a chart, which the participants in a meeting then use to tick off their decisions.")}" width="1600" height="580" loading="lazy" decoding="async"></picture>${boutonPause()}</div>`;
/** La piste : le ciel, les collines, les villages et les points relevés sont des plans séparés que la feuille de style
    fait glisser à des vitesses différentes. Seule la moto est une image animée. */
const piste = () =>
  `<div class="ac sc sc--piste"><div class="pi" aria-hidden="true"><i class="pi-ciel"></i><i class="pi-loin"></i><i class="pi-villages"></i><span class="pi-avant"><i></i></span><span class="pi-releves"><i></i></span><img class="pi-moto" src="/assets/motions/piste-moto-fixe.svg" alt="" width="210" height="148" loading="lazy" decoding="async"></div>${boutonPause()}</div>`;

export function pageHome() {
  return [
    ouverture,
    marche,
    defile,
    expertises,
    resultats,
    recits,
    mandats,
    plateformes,
    karima,
    partenaires,
    fin,
    piste
  ]
    .map(f => f())
    .join("\n");
}
