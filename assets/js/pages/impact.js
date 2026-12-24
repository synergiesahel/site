// Rubrique Impact (/impact/ et /impact/<slug>/) : récits de mission chiffrés, lus dans src/data/impact.json
// et modifiables depuis /admin/. Les espaces insécables du français sont ajoutés ici (typoTout).
// Chaque récit porte son chiffre et la figure en points qui le décompose (champ « points ») : dessinée dans la page
// pour écran étroit et sans JavaScript, reprise par recits.js sur grand écran.
import { RECITS, PHOTOS } from "../donnees.js";
import { lienFleche } from "../composants.js";
import { esc, typoTout, ARR } from "../outils.js";
import { mots, trame } from "./accueil.js";
import { titre, figure, finDePage } from "./blocs.js";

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
  sections: Array.isArray(a.sections) ? a.sections : [],
  /* La figure ne vaut que pour le chiffre qu'elle décompose : s'il change dans /admin/, elle disparaît. */
  points: a.points && Array.isArray(a.points.g) && a.une && a.points.n === a.une.n ? a.points : null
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

/* ===== Figure en points : un point par personne, par événement ou par entreprise ===== */
const nombre = n => n.toLocaleString("fr-FR");
/* Colonnes de la trame : assez de points par ligne pour que la figure tienne dans un écran de téléphone. */
const colonnes = n => (n > 1000 ? 60 : n > 400 ? 40 : n > 200 ? 26 : n > 20 ? 12 : 9);
/** Groupes de points d'un récit ; repere : préfixe des motifs SVG, unique dans la page. */
function pointsFixes(a, repere) {
  if (!a.points) return "";
  const { u, g } = a.points,
    c = colonnes(g.reduce((s, x) => s + x[0], 0));
  return `<div class="pt-fig pt-fig--${g.length > 3 ? "n" : g.length}"><p class="pt-un">${esc(u)}</p><ul>${g
    .map(
      ([n, l, v], i) =>
        `<li><p class="pt-g"><b>${esc(v || nombre(n))}</b> ${esc(l)}</p>${trame(`${repere}-${i}`, n, c, "pt-tr")}</li>`
    )
    .join("")}</ul></div>`;
}
const photosDe = a => PHOTOS["impact/" + a.slug] || [];

/* ===== Page Impact ===== */
/* Missions achevées d'abord ; celles qui se poursuivent (« Depuis … ») ensuite, dans l'ordre du fichier. */
const enOrdre = () => {
  const enCours = a => /^Depuis/.test(a.periode);
  return [...IMPACT.filter(a => !enCours(a)), ...IMPACT.filter(enCours)];
};
const teteImpact = l => `<section class="ac hh"><div class="ac-in">
<h1 class="oz-titre hh-titre page-title-anchor" tabindex="-1">${mots("Des\u00a0résultats mesurés sur\u00a0le\u00a0terrain, source à\u00a0l'appui")}</h1>
<p class="oz-lede">Chaque récit part d'un chiffre relevé en mission, explique comment il a été obtenu et cite son document source.</p>
<ul class="ip">${l.map((a, i) => `<li style="--i:${i}"><a href="/impact/${a.slug}/"><span class="ip-n">${esc(a.une.n)}</span><span class="ip-l">${esc(a.une.l)}</span><span class="ip-s">${esc(a.programme)}&nbsp;${ARR}</span></a></li>`).join("")}</ul>
</div></section>`;
const recits = l => `<section class="ac hi ir">
<ol class="hi-etapes">${l
  .map(a => {
    const p = photosDe(a)[0];
    return `<li class="hi-etape" data-slug="${a.slug}">
<p class="hi-lieu"><b>${esc(a.une.n)}</b> <span>${esc(a.une.l)}</span></p>
<div class="hi-fig">${pointsFixes(a, "p-" + a.slug)}</div>
<div class="hi-txt"><p class="ir-ou">${[a.programme, a.zone, a.periode, `${lecture(a)} min de lecture`].filter(Boolean).map(esc).join(" · ")}</p>
${titre(a.titre)}
<p class="ac-p">${esc(a.chapo)}</p>
<p>${lienFleche("Le récit", `/impact/${a.slug}/`, { nom: `Le récit : ${a.titre}` })}</p>
${p ? figure(p.f, "hi-photo", "(max-width: 899px) calc(100vw - 40px), 46vw") : ""}</div></li>`;
  })
  .join("")}</ol>
<div class="hi-panneau" aria-hidden="true"><div class="hi-scene ir-scene"><canvas></canvas>
<p class="hi-p-an"></p><p class="hi-p-lieu"></p><div class="ir-groupes"></div><p class="ir-un"></p></div></div>
</section>`;
const SUITES = [
  ["Projets", "Nos mandats au Tchad, par partenaire et par domaine.", "/projets/"],
  ["Expertises", "Nos métiers, de l'enquête de terrain à l'incubation d'entreprises.", "/expertises/"],
  ["Notre histoire", "Nos mandats depuis 2019, lieu par lieu.", "/histoire/"]
];
const fin = () => finDePage("Faire mesurer les résultats d'un programme au Tchad", SUITES);
export function pageImpact() {
  const l = enOrdre().filter(a => a.une.n);
  return [teteImpact(l), l.length ? recits(l) : "", fin()].join("\n");
}

/* ===== Page d'un récit ===== */
/* Une colonne de pourcentages se lit aussi en longueur : la barre a la valeur de la case. */
const part = c => (/^\d+(,\d+)?\s%$/.test(c) ? parseFloat(c.replace(",", ".")) : null);
function table(t) {
  if (!t || !Array.isArray(t.head) || !Array.isArray(t.rows)) return "";
  const barres = t.head.length === 2 && t.rows.every(r => part(r[1]) !== null);
  return `<table class="ra-table${barres ? " ra-table--barres" : ""}"><thead><tr>${t.head.map(h => `<th scope="col">${esc(h)}</th>`).join("")}</tr></thead><tbody>${t.rows
    .map(
      r =>
        `<tr${barres ? ` style="--v:${part(r[1])}"` : ""}>${r.map((c, i) => (i ? `<td>${esc(c)}</td>` : `<th scope="row">${esc(c)}</th>`)).join("")}</tr>`
    )
    .join("")}</tbody></table>`;
}
/** Lien d'une section vers un autre site, dans un nouvel onglet : [libellé, adresse, nom lu par un lecteur d'écran]. */
const lien = u =>
  Array.isArray(u) && /^https:\/\//.test(u[1] || "")
    ? `<p>${lienFleche(esc(u[0]), esc(u[1]), { externe: true, nom: u[2] })}</p>`
    : "";
export function pageArticle(a) {
  const faits = [
      ["Programme", a.programme],
      ["Partenaires", a.partenaires],
      ["Zone", a.zone],
      ["Période", a.periode]
    ].filter(f => f[1]),
    /* Le chiffre à la une ouvre la page, avec son détail ; il n'est pas répété dessous. */
    tous = a.chiffres.filter(c => c && c.n),
    une = tous.find(c => c.n === a.une.n) || a.une,
    chiffres = tous.filter(c => c !== une),
    l = enOrdre(),
    i = l.indexOf(a),
    autres = l.length > 3 ? [1, 2, 3].map(k => l[(i + k) % l.length]) : l.filter(x => x !== a),
    photos = photosDe(a).slice(0, 2);
  return `<article class="ac ra">
<header class="ra-tete"><div class="ac-in ra-grille">
<div><p class="ra-fil"><a href="/impact/">Impact</a></p>
<h1 class="ra-titre page-title-anchor" tabindex="-1">${mots(esc(a.titre))}</h1>
<p class="ra-chapo">${esc(a.chapo)}</p>
${faits.length ? `<dl class="ra-faits">${faits.map(f => `<div><dt>${f[0]}</dt><dd>${esc(f[1])}</dd></div>`).join("")}</dl>` : ""}</div>
${une.n ? `<div class="ra-une"><p class="ra-n">${esc(une.n)}</p><p class="ra-l">${esc(une.l)}</p>${une.d ? `<p class="ra-ld">${esc(une.d)}</p>` : ""}${pointsFixes(a, "p")}</div>` : ""}
</div></header>
<div class="ac-in">
<ul class="ra-chiffres ra-chiffres--${chiffres.length}">${chiffres
    .map(
      c =>
        `<li><p class="ra-cn">${esc(c.n)}</p><p class="ra-cl">${esc(c.l || "")}</p>${c.d ? `<p class="ra-cd">${esc(c.d)}</p>` : ""}</li>`
    )
    .join("")}</ul>
${photos.length ? `<div class="ra-photos ra-photos--${photos.length}">${photos.map(p => figure(p.f, "hg-photo", photos.length > 1 ? "(max-width: 759px) calc(100vw - 40px), 580px" : "(max-width: 1023px) calc(100vw - 40px), 780px")).join("")}</div>` : ""}
<div class="ra-corps">${a.sections.map(s => `<section>${s.h ? `<h2>${esc(s.h)}</h2>` : ""}<div>${(s.p || []).map(t => `<p>${esc(t)}</p>`).join("")}${table(s.table)}${lien(s.lien)}</div></section>`).join("")}
${a.source ? `<section class="ra-source"><h2>Source</h2><div><p>${esc(a.source)}</p></div></section>` : ""}</div>
</div>
</article>
${autres.length ? `<section class="ac ra-autres"><div class="ac-in">${titre("Autres récits de mission")}<ul>${autres.map(x => `<li><a href="/impact/${x.slug}/"><span class="ra-an">${esc(x.une.n)}</span><span class="ra-at">${esc(x.titre)}</span><span class="ra-ap">${[x.programme, x.zone].filter(Boolean).map(esc).join(" · ")}</span>${ARR}</a></li>`).join("")}</ul></div></section>` : ""}
${fin()}`;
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
