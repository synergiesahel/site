// Rubrique Impact (/impact/ et /impact/<slug>/) : récits de mission chiffrés, lus dans src/data/impact.json
// et modifiables depuis /admin/. Les espaces insécables du français sont ajoutés ici (typoTout).
import { RECITS, PHOTOS } from "../donnees.js";
import { bande, tete, diaporama, enteteSection, lienFleche, ligne } from "../composants.js";
import { esc, typo, typoTout, sourceWebp } from "../outils.js";

/** Récits publiés, dans l'ordre du fichier. Mis à jour par chargerImpact() ; pages.js en tire une page par récit. */
export let IMPACT = [];
const recitComplet = a => ({
  programme: "",
  partenaires: "",
  zone: "",
  periode: "",
  chapo: "",
  source: "",
  ...a,
  une: a.une || { n: "", l: "" },
  chiffres: Array.isArray(a.chiffres) ? a.chiffres : [],
  sections: Array.isArray(a.sections) ? a.sections : []
});
export function preparerImpact(d) {
  IMPACT = ((d && d.recits) || [])
    .filter(a => a && a.publie !== false && a.titre && /^[a-z0-9-]+$/.test(a.slug || ""))
    .map(a => typoTout(recitComplet(a)));
}
const lecture = a =>
  Math.max(
    2,
    Math.round(
      [a.chapo]
        .concat(...a.sections.map(s => s.p || []))
        .join(" ")
        .split(/\s+/).length / 200
    )
  );
function chiffresImpact(list, cls) {
  return `<div class="im-figs${cls ? " " + cls : ""}">${(list || [])
    .filter(c => c && c.n)
    .map(
      c =>
        `<div class="im-fig"><p class="im-num">${esc(c.n)}</p><p class="im-lab">${esc(c.l || "")}</p>${c.d ? `<p class="im-det">${esc(c.d)}</p>` : ""}${c.href ? `<a class="im-more" href="${c.href}">Lire le récit</a>` : ""}</div>`
    )
    .join("")}</div>`;
}
function listeImpact(list) {
  return `<div class="rows">${list.map(a => ligne({ h: `/impact/${a.slug}/`, meta: [a.programme, a.zone, lecture(a) + " min de lecture"].filter(Boolean).map(esc).join(" · "), titre: esc(a.titre), desc: esc(a.chapo) })).join("")}</div>`;
}
/* Couleur des blocs : brun sombre vers brun clair pour les chiffres, crème en damier pour les récits (modèle C-VIT). */
function blocsUnes(list) {
  return `<section class="blocs meca" aria-label="Chiffres clés des récits"><div class="blocs-grille blocs-grille--4">${list.map((a, i) => `<a class="bloc bloc--chiffre bloc--${i + 1}" style="--d:${i * 130}ms" href="/impact/${a.slug}/"><span class="bloc-n" data-compteur="${esc(a.une.n)}">${esc(a.une.n)}</span><p class="bloc-d">${esc(a.une.l)}</p><p class="bloc-tags">${esc(a.programme)}</p><span class="bloc-l" aria-hidden="true">&#8594;</span></a>`).join("")}</div></section>`;
}
function blocsRecits(list) {
  const teinte = i => ((Math.floor(i / 2) + i) % 2 ? 5 : 6);
  return `<section class="blocs meca"><div class="blocs-grille blocs-grille--2">${list.map((a, i) => `<a class="bloc bloc--recit bloc--${teinte(i)}" style="--d:${(i % 2) * 150}ms" href="/impact/${a.slug}/"><h3 class="bloc-t">${esc(a.titre)}</h3><p class="bloc-d">${esc(a.chapo)}</p><p class="bloc-tags">${[a.programme, a.zone, lecture(a) + " min de lecture"].filter(Boolean).map(esc).join(" · ")}</p><span class="bloc-l" aria-hidden="true">&#8594;</span></a>`).join("")}</div></section>`;
}
/* Photos de terrain de la page Impact : chaque diapositive ouvre le récit correspondant, s'il est publié. */
const DIAPOS_IMPACT = [
  {
    slug: "marches-ndjamena",
    f: "marches-pesee-tomates",
    w: 1000,
    k: "Coopération suisse · N'Djaména",
    t: "253 personnes interrogées et 56 lots pesés en quatre jours",
    alt: "Un enquêteur accroupi devant des tas de tomates étalés sur une bâche, une balance électronique posée près des paniers",
    c: "Pesée des tomates sur un marché de N'Djaména."
  },
  {
    slug: "qualite-emploi-entreprises",
    f: "tadrib-seance-entreprise",
    w: 1000,
    k: "Tadrib & Khidmè · N'Djaména",
    t: "17 séances de formation tenues dans les entreprises",
    alt: "Un formateur debout dans une salle de réunion, devant un écran qui affiche une diapositive du projet Tadrib & Khidmè",
    c: "Séance en entreprise chez Challenger BTP."
  },
  {
    slug: "marches-ndjamena",
    f: "marches-oranges-arrivage",
    w: 1000,
    k: "Coopération suisse · N'Djaména",
    t: "Les arrivages relevés à l'aube, chargement par chargement",
    alt: "Un amas d'oranges déversé d'un camion sur une bâche, des acheteurs penchés sur les fruits",
    c: "Arrivage d'oranges sur un marché de N'Djaména."
  },
  {
    slug: "renfort-salamat",
    f: "groupe-pilier-agro-pastoral",
    w: 1600,
    k: "RENFORT · Salamat",
    t: "480 agri-preneurs accompagnés au Salamat",
    alt: "Des bénéficiaires et des encadrants posent autour d'une bannière « Pilier de l'entrepreneuriat agro-pastoral au Salamat »",
    c: "Bénéficiaires du centre d'incubation et de formation agro-pastoral du Salamat."
  },
  {
    slug: "femmes-et-paix",
    f: "swedd-entretien-terrain",
    w: 1600,
    k: "SWEDD+ · Dix provinces",
    t: "2 405 femmes interrogées sur leur place dans la prévention des conflits",
    alt: "Une bénéficiaire du SWEDD Tchad en tenue de chantier répond à un entretien, son casque posé sur les genoux",
    c: "Entretien avec une bénéficiaire du SWEDD Tchad."
  },
  {
    slug: "renfort-salamat",
    f: "demonstration-couveuse",
    w: 1600,
    k: "RENFORT · Salamat",
    t: "Le coaching se tient sur l'exploitation",
    alt: "Des coachs en gilet Synergie Sahel montrent une couveuse et des abreuvoirs à des bénéficiaires, en plein air",
    c: "Démonstration d'une couveuse avec les aviculteurs."
  },
  {
    slug: "swedd-communication",
    f: "semaine-swedd-salle",
    w: 1600,
    k: "SWEDD+ · Communication",
    t: "536 394 personnes touchées en cinq mois sur Facebook",
    alt: "Participants assis dans une salle de conférence, écharpes de la Semaine d'informations du projet SWEDD",
    c: "Semaine d'informations sur les résultats du projet SWEDD."
  },
  {
    slug: "renfort-salamat",
    f: "accompagnement-incubation",
    w: 1600,
    k: "RENFORT · Am Timan",
    t: "8 binômes de coachs, en technique et en agribusiness",
    alt: "Des coachs de dos, gilets marqués « Leader dans l'incubation et l'accélération au Salamat », face à une table de participants",
    c: "Séance d'accompagnement des coachs du centre d'incubation du Salamat."
  }
];
const diaposImpact = () =>
  DIAPOS_IMPACT.filter(x => IMPACT.some(a => a.slug === x.slug)).map(x => ({
    ...x,
    l: "Lire le récit",
    h: "/impact/" + x.slug + "/"
  }));
const unes = () =>
  IMPACT.filter(a => a.une.n)
    .slice(0, 4)
    .map(a => ({ n: a.une.n, l: a.une.l, href: "/impact/" + a.slug + "/" }));
export const blocImpactAccueil = () =>
  IMPACT.length
    ? `<section class="sec pb-xl">
${enteteSection("Résultats de nos dernières missions", lienFleche("Tous les récits", "/impact/"))}
${chiffresImpact(unes(), "im-figs--4")}
</section>`
    : "";
export function pageImpact() {
  return (
    tete(
      "Résultats de nos missions.",
      "Chaque récit part d'un chiffre mesuré sur le terrain, explique comment il a été obtenu et ce qu'il change pour les personnes et les institutions concernées. Le document source figure au bas de chaque récit.",
      18
    ) +
    (IMPACT.length
      ? `
${diaporama(diaposImpact(), "Photos de terrain des missions")}
${blocsUnes(IMPACT.filter(a => a.une.n).slice(0, 4))}
<section class="sec pt-page"><h2 class="h2 h2--sec">Tous les récits</h2></section>
${blocsRecits(IMPACT)}`
      : `
<section class="sec pb-xl"><p class="page-lede">Les récits sont en cours de mise à jour.</p></section>`) +
    `
${bande("Faire mesurer les résultats d'un programme au Tchad", "Nous contacter", "/contact/")}`
  );
}
/* Photos du récit (src/data/photos.json, clé "impact/<slug>") : placées sous les chiffres clés, avant le corps du texte. */
const photosArticle = slug => {
  const l = (PHOTOS["impact/" + slug] || []).slice(0, 2);
  return l.length
    ? `<div class="shots shots--${l.length} im-shots">${l.map(x => `<figure class="shot"><picture>${sourceWebp("photos", x.f, x.w, `${l.length > 1 ? "(max-width: 760px) calc(100vw - 40px), 600px" : "(max-width: 760px) calc(100vw - 40px), 1000px"}`)}<img src="/assets/photos/${esc(x.f)}" alt="${esc(x.alt)}" width="${x.w}" height="${x.h}" loading="lazy" decoding="async"></picture><figcaption>${esc(typo(x.l))} <span>${esc(x.c)}</span></figcaption></figure>`).join("")}</div>`
    : "";
};
export function pageArticle(a) {
  const autres = IMPACT.filter(x => x !== a);
  const faits = [
    ["Programme", a.programme],
    ["Partenaires", a.partenaires],
    ["Zone", a.zone],
    ["Période", a.periode]
  ].filter(f => f[1]);
  const table = t =>
    t && Array.isArray(t.head) && Array.isArray(t.rows)
      ? `<table class="im-table"><thead><tr>${t.head.map(h => `<th scope="col">${esc(h)}</th>`).join("")}</tr></thead><tbody>${t.rows.map(r => `<tr>${r.map(c => `<td>${esc(c)}</td>`).join("")}</tr>`).join("")}</tbody></table>`
      : "";
  return `<article class="sec pt-page pb-xl im-art">
<p class="im-crumb"><a href="/impact/">Impact</a></p>
<h1 class="im-art-title page-title-anchor" tabindex="-1">${esc(a.titre)}</h1>
${a.chapo ? `<p class="im-art-chapo">${esc(a.chapo)}</p>` : ""}
${faits.length ? `<dl class="im-facts">${faits.map(f => `<div><dt>${f[0]}</dt><dd>${esc(f[1])}</dd></div>`).join("")}</dl>` : ""}
${chiffresImpact(a.chiffres)}
${photosArticle(a.slug)}
<div class="im-body">${a.sections.map(s => `${s.h ? `<h2>${esc(s.h)}</h2>` : ""}${(s.p || []).map(t => `<p>${esc(t)}</p>`).join("")}${table(s.table)}`).join("")}</div>
${a.source ? `<p class="im-source">Source : ${esc(a.source)}</p>` : ""}
</article>
${autres.length ? `<section class="sec pb-xl"><h2 class="h2 h2--sec">Autres récits</h2>${listeImpact(autres)}</section>` : ""}
${bande("Faire mesurer les résultats d'un programme au Tchad", "Nous contacter", "/contact/")}`;
}

/* Récits de la dernière génération, disponibles tout de suite (et seuls utilisés par outils/generer.mjs). */
preparerImpact(RECITS);

/**
 * Relit src/data/impact.json en ligne, pour afficher les modifications faites depuis /admin/ avant la régénération
 * des pages. En cas d'échec, les récits de la dernière génération restent affichés.
 */
export function chargerImpact() {
  return fetch("/src/data/impact.json?v=" + Date.now(), { cache: "no-store" })
    .then(r => {
      if (!r.ok) throw new Error(String(r.status));
      return r.json();
    })
    .then(d => preparerImpact(d))
    .catch(() => {});
}
