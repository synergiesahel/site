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
  `<button type="button" class="sc-pause${cls}" aria-label="Mettre en pause l'animation"><span aria-hidden="true"></span></button>`;

/* ===== Ouverture : la carte, les voisins et les photos, puis quatre étapes ===== */

/* Photos ouvertes l'une après l'autre depuis le lieu où elles ont été prises. */
const RELEVES = [
  {
    v: "N'Djaména",
    f: "marches-pesee-tomates-1600.jpg",
    w: 1000,
    h: 563,
    alt: "Un enquêteur accroupi devant des tas de tomates étalés sur une bâche, une balance électronique posée près des paniers",
    c: "Pesée des tomates, étude des marchés de N'Djaména pour la Coopération suisse."
  },
  {
    v: "Faya",
    f: "otfip-faya-salle.jpg",
    w: 750,
    h: 1000,
    pos: "50% 62%",
    alt: "Une salle de réunion remplie de participants, hommes et femmes, pendant un atelier",
    c: "Les acteurs de Faya examinent les résultats sur le natron. Photo OTFIP"
  },
  {
    v: "Am-Timan",
    f: "accompagnement-incubation-1000.jpg",
    w: 1000,
    h: 750,
    alt: "Des coachs de dos, gilets marqués « Leader dans l'incubation et l'accélération au Salamat », face à une table de participants",
    c: "Séance d'accompagnement animée par les coachs du centre d'incubation du Salamat."
  },
  {
    v: "Pala",
    f: "otfip-pala-restitution.jpg",
    w: 750,
    h: 1000,
    pos: "50% 60%",
    alt: "Participants assis dans une salle aux murs orange, le rapport d'étude ouvert sur les genoux",
    c: "Les acteurs de Pala lisent le rapport sur l'or, le natron et le pétrole. Photo OTFIP"
  },
  {
    v: "Bol",
    f: "otfip-bol-presentation.jpg",
    w: 750,
    h: 1000,
    pos: "50% 30%",
    alt: "Un intervenant, micro en main, désigne un graphique projeté au mur",
    c: "L'étude sur le natron exposée aux acteurs de Bol. Photo OTFIP"
  }
];
const ETAPES = [
  {
    n: "Terrain",
    t: "Présents dans tout le Tchad, depuis nos bureaux provinciaux",
    d: DATA.how[1].d,
    l: ["Nos références", "/projets/"]
  },
  {
    n: "Collecte",
    t: "Chaque relevé est contrôlé avant l'analyse",
    d: "Les formulaires fonctionnent sans réseau, chaque soumission est contrôlée et les anomalies sont signalées.",
    l: ["Les études", "/expertises/etudes-et-enquetes/"]
  },
  {
    n: "Analyse",
    t: "Un tableau de bord chaque semaine",
    d: DATA.how[2].d,
    l: ["Le suivi-évaluation", "/expertises/suivi-evaluation/"]
  },
  {
    n: "Décision",
    t: "Des textes construits avec les ministères",
    d: "Stratégies nationales, documents de projet, cadres logiques et notes de plaidoyer, élaborés avec les ministères et les partenaires.",
    l: ["L'assistance technique", "/expertises/assistance-technique/"]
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
<h1 class="oz-titre page-title-anchor" tabindex="-1">${mots("Au\u00a0Sahel, décider sur\u00a0des\u00a0faits")}</h1>
<p class="oz-lede">Synergie Sahel porte les données de terrain jusqu'aux décisions : études et enquêtes, incubation, assistance technique et plateformes de données, dans tout le Tchad.</p>
<a class="ac-bouton" href="/contact/">Confier un mandat ${ARR}</a>
</div>
<div class="oz-photos">${RELEVES.map((r, i) => `<figure class="oz-photo${i ? "" : " est-la"}" data-ville="${esc(r.v)}"><div class="oz-cache">${photo(r.f, r.w, r.h, r.alt, "(max-width: 899px) 33vw, 20vw", { tot: !i, pos: r.pos })}</div><figcaption><b>${esc(r.v === "Am-Timan" ? "Salamat" : r.v)}</b> ${esc(typo(r.c))}</figcaption></figure>`).join("")}</div>
<p class="oz-cle"><span class="oz-cle-s">Le Sahel, de l'Atlantique à la mer Rouge</span><span class="oz-cle-t">Le Tchad, où nous intervenons</span><small>Zones écologiques : Ecoregions 2017, RESOLVE, CC BY 4.0</small></p>${boutonPause(" oz-pause")}</div>
<div class="oz-pas">${ETAPES.map(e => `<article class="oz-etape"><div>${titre(esc(e.t))}<p class="ac-p">${esc(typo(e.d))}</p>${lienFleche(esc(e.l[0]), e.l[1])}</div></article>`).join("")}</div>
</section>`;

/* ===== Défilé de photos : chacune ouvre une rubrique du site ===== */
const DIAPOS = [
  {
    f: "marches-oranges-arrivage",
    w: 1000,
    t: "Les prix des marchés de N'Djaména relevés au kilo",
    l: "Le récit",
    h: "/impact/marches-ndjamena/",
    alt: "Un amas d'oranges déversé d'un camion sur une bâche, des acheteurs penchés sur les fruits",
    c: "Arrivage d'oranges sur un marché de N'Djaména."
  },
  {
    f: "swedd-entretien-terrain",
    w: 1600,
    t: "Des données recueillies auprès des personnes concernées",
    l: "Les études",
    h: "/expertises/etudes-et-enquetes/",
    alt: "Une bénéficiaire du SWEDD Tchad en tenue de chantier répond à un entretien, son casque posé sur les genoux",
    c: "Entretien avec une bénéficiaire du SWEDD Tchad."
  },
  {
    f: "formation-aviculture-terrain",
    w: 1600,
    t: "De l'idée à la première vente",
    l: "L'incubation",
    h: "/expertises/entrepreneuriat-et-incubation/",
    alt: "Des bénéficiaires assis sur des nattes sous un arbre suivent une formation en aviculture, couveuse et abreuvoirs devant eux",
    c: "Formation en aviculture sur le terrain, encadrée par Synergie Sahel."
  },
  {
    f: "semaine-swedd-panel",
    w: 1600,
    t: "Appui aux politiques publiques",
    l: "L'assistance technique",
    h: "/expertises/assistance-technique/",
    alt: "Une panéliste prend la parole au micro devant les drapeaux des pays du projet SWEDD",
    c: "Panel de la Semaine d'informations sur les résultats du projet SWEDD."
  },
  {
    f: "insertion-batiment",
    w: 1080,
    t: "Les projets d'appui à l'entrepreneuriat recensés au Tchad",
    l: "La cartographie",
    h: "/cartographie/",
    alt: "Une trentaine de jeunes femmes en gilet orange posent devant un bâtiment en construction",
    c: "Jeunes femmes d'un programme d'insertion professionnelle sur un chantier."
  }
];
const defile =
  () => `<section class="ac defile" aria-roledescription="carrousel" aria-label="Photos de terrain et rubriques du site">
<div class="df-photos">${DIAPOS.map((d, i) => `<figure class="df-photo${i ? "" : " est-la"}"${i ? ' aria-hidden="true"' : ""}>${photo(d.f + "-1600.jpg", d.w, Math.round((d.w * 9) / 16), d.alt, "(max-width: 899px) 100vw, 64vw")}<figcaption>${esc(typo(d.c))}</figcaption></figure>`).join("")}</div>
<div class="df-textes">${DIAPOS.map((d, i) => `<article class="df-texte${i ? "" : " est-la"}" aria-roledescription="diapositive" aria-label="${i + 1} sur ${DIAPOS.length}"${i ? ' aria-hidden="true" inert' : ""}><h2 class="ac-t">${mots(esc(typo(d.t)))}</h2><a class="ac-lien" href="${d.h}">${d.l} ${ARR}</a></article>`).join("")}</div>
<div class="df-ctrl"><button type="button" class="df-pause" aria-label="Mettre en pause le défilement"><span aria-hidden="true"></span></button>${DIAPOS.map((d, i) => `<button type="button" class="df-cran" data-i="${i}" aria-label="Photo ${i + 1} : ${esc(d.l)}"${i ? "" : ' aria-current="true"'}><i></i></button>`).join("")}</div>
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
<div class="ac-tete">${titre("Nous accompagnons vos programmes, du diagnostic à l'évaluation")}${lienFleche("Nos expertises", "/expertises/")}</div>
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
  [8000, "8 000+", "femmes formées ou accompagnées"],
  [1500, "1 500+", "jeunes entrepreneurs accompagnés"],
  [500, "500+", "entreprises créées ou formalisées"]
];
/* Même trame pour les trois lignes : la hauteur de points se compare d'un chiffre à l'autre. */
const resultats = () => `<section class="ac result"><div class="ac-in">
<div class="ac-tete">${titre("Depuis 2019, femmes et jeunes au premier plan")}<p class="ac-p">Un point représente une personne accompagnée ou une entreprise.</p></div>
<div class="rs-grille">${RESULTATS.map(([n, a, l], i) => `<div class="rs-bloc rs-bloc--${i + 1}"><div><p class="rs-n" data-compte="${a}">${a}</p><p class="rs-l">${l}</p></div>${trame("rs" + i, n, 160, "tr--large")}${trame("rm" + i, n, 100, "tr--etroit")}</div>`).join("")}</div>
<p class="rs-note">Chiffres tirés de nos rapports de fin de mission. ${lienFleche("Nos récits", "/impact/")}</p>
</div></section>`;

/* ===== Récits : rail de photos et de chiffres ===== */
const recits = () => {
  const l = IMPACT.filter(a => a.une.n).slice(0, 6);
  if (!l.length) return "";
  return `<section class="ac recits"><div class="ac-in"><div class="ac-tete">${titre("Des résultats chiffrés, mission par mission")}${lienFleche("Nos récits", "/impact/")}</div></div>
<div class="rc-rail" tabindex="0" role="group" aria-label="Récits de mission, à faire défiler">${l
    .map(a => {
      const p = (PHOTOS["impact/" + a.slug] || [])[0];
      return `<a class="rc-carte" href="/impact/${a.slug}/">${p ? `<span class="rc-photo">${photo(p.f, p.w, p.h, "", "(max-width: 899px) 80vw, 420px")}</span>` : '<span class="rc-photo rc-photo--vide"></span>'}<span class="rc-n">${esc(a.une.n)}</span><span class="rc-l">${esc(a.une.l)}</span><span class="rc-s">${esc(typo(a.partenaires + " · " + (a.une.p || a.periode)))}</span><span class="rc-f">Le récit ${ARR}</span></a>`;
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
<div class="ac-tete">${titre("Des mandats pluriannuels pour les bailleurs internationaux")}${lienFleche("Nos références", "/projets/")}</div>
<div class="md" style="--n:${n}" data-debut="${a0}"><div class="md-ans" aria-hidden="true">${Array.from({ length: n }, (_, i) => `<span style="grid-column:${i + 1}">${a0 + i}</span>`).join("")}</div>
${l
  .map((p, i) => {
    const d = ans[i][0] - a0 + 1,
      f = ans[i][ans[i].length - 1] - a0 + 2;
    return `<a class="md-ligne" href="/projets/"><span class="md-txt"><span class="md-t">${esc(p.t)}</span><span class="md-r">${esc(p.re)}</span><span class="md-m">${esc(p.cl)} · ${esc(p.zo)}</span></span><span class="md-axe"><span class="md-barre" style="grid-column:${d}/${f}"><span>${esc(p.an)}</span></span></span></a>`;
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
  return `<section class="ac plats"><div class="ac-in"><div class="ac-tete">${titre("Des plateformes conçues pour le terrain tchadien")}${lienFleche("Les plateformes", "/plateformes/")}</div></div>
<div class="pl-grille">
<a class="pl pl--cvit" href="${SYNEX}"><span class="pl-txt"><span class="pl-t">Chad Conflict and Violence Tracker, la veille des conflits</span><span class="pl-d">Logone Oriental, Mandoul et Moyen-Chari sous veille continue : événements recensés par le CRASH depuis 2021, géolocalisés au village, avec la cartographie des services de prise en charge des VBG.</span><span class="ac-lien">Ouvrir C-VIT ${ARR}</span></span><span class="pl-ecran">${photo(cap.f, cap.w, cap.h, "", "(max-width: 899px) 90vw, 50vw")}</span></a>
<a class="pl pl--zottle" href="${zottle.l[1]}"><span class="pl-txt"><span class="pl-t">${nomPlat(zottle)}</span><span class="pl-d">${esc(typo(zottle.t))}</span><span class="ac-lien">${esc(zottle.l[0])} ${ARR}</span></span>
${formulaire()}</a>
<a class="pl pl--hub" href="/plateformes/"><span class="pl-txt"><span class="pl-t">${nomPlat(hub)}</span><span class="pl-d">${esc(hub.t)}</span><span class="ac-lien">La plateforme ${ARR}</span></span>
<svg class="pl-paliers" viewBox="0 0 240 80" aria-hidden="true" focusable="false">${Array.from({ length: 10 }, (_, i) => `<g style="--i:${i}">${Array.from({ length: 1 + Math.floor(i / 2) }, (_, j) => `<circle cx="${i * 24 + 12}" cy="${72 - j * 16}" r="6"/>`).join("")}</g>`).join("")}</svg></a>
</div></section>`;
};

/* ===== Karima : la série animée, et l'article que lui consacre le site régional de l'initiative SWEDD+ ===== */
const karima = () => {
  const p = FICHES["karima-heroine-1000.jpg"],
    u = DATA.projets.map(x => x.u || []).find(x => /sweddafrica\.org/.test(x[1]));
  return `<section class="ac hg"><div class="ac-in hg-grille">
<div>${titre("Karima, une\u00a0série sur l'école et le\u00a0mariage précoce")}
<p class="ac-p">En quatre saisons et 49 épisodes, cette série animée suit Karima de ses 12 ans à l'âge adulte, dans le village d'Illalsalam. Nous avons produit les 25 premiers épisodes pour le projet SWEDD+ ; les 24 suivants sont en préparation. SWEDD Africa, le site régional de l'initiative SWEDD+, lui a consacré un article en mai 2025.</p>
<p class="hg-liens">${lienFleche(u[0], u[1], { externe: true, nom: `${u[0]} de SWEDD Africa sur la série Karima, nouvel onglet` })}${lienFleche("Le récit", "/impact/serie-karima/", { nom: "Le récit de la série Karima" })}</p></div>
<figure class="hg-photo">${photo(p.f, p.w, p.h, p.alt, "(max-width: 899px) calc(100vw - 40px), 640px")}<figcaption>${esc(typo(p.l))} ${esc(p.c)}</figcaption></figure>
</div></section>`;
};

/* ===== Partenaires et fin de page ===== */
const partenaires =
  () => `<section class="ac parten"><div class="ac-in"><div class="ac-tete">${titre("Ils nous font confiance")}</div>
<ul class="pt">${DATA.funders.map(([n, d, f]) => `<li><span class="pt-l">${f ? `<img src="/assets/logos/${f}" alt="" height="48" loading="lazy" decoding="async">` : ""}</span><span class="pt-n"><b>${esc(n)}</b>${d ? `<span>${esc(d)}</span>` : ""}</span></li>`).join("")}</ul></div></section>`;
const SUITES = [
  ["Nos références", "Nos mandats, avec leurs bailleurs, leurs provinces et leurs résultats.", "/projets/"],
  [
    "La cartographie",
    "Les projets d'appui à l'entrepreneuriat au Tchad, filtrables par domaine et par province.",
    "/cartographie/"
  ],
  ["Nos récits", "Les chiffres relevés en mission, avec leur méthode.", "/impact/"],
  ["Nous rejoindre", "Enquêteurs, superviseurs, coachs et consultants, au Tchad et à l'international.", "/candidature/"]
];
const fin = () => `<section class="ac fin fin--grand"><div class="ac-in">
<div class="fi-appel">${titre("Confier une étude ou une évaluation à Synergie Sahel")}<a class="ac-bouton" href="/contact/">Nous contacter ${ARR}</a></div>
<h3 class="fi-sous">Pour aller plus loin</h3>
<div class="fi-suites">${SUITES.map(([t, d, h]) => `<a href="${h}"><span class="fi-t">${t} ${ARR}</span><span class="fi-d">${esc(d)}</span></a>`).join("")}</div>
</div></section>`;

/* ===== Scènes dessinées (assets/motions/) ===== */
/** Le marché : la page contient l'image fixe ; mouvement.js pose la version animée à l'entrée dans l'écran. */
const marche = () =>
  `<div class="ac sc sc--marche"><picture><source media="(max-width: 640px)" srcset="/assets/motions/marche-mobile-fixe.svg" width="800" height="1400"><img src="/assets/motions/marche-fixe.svg" alt="${esc("Sur un marché, sous un hangar de seko, un enquêteur accroupi note sur sa tablette les réponses d'une vendeuse ; les réponses deviennent un graphique, puis les participants d'une réunion s'en servent pour cocher leurs décisions.")}" width="1600" height="580" loading="lazy" decoding="async"></picture>${boutonPause()}</div>`;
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
