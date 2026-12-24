// Rubrique Équipe (/equipe/) : à l'ouverture, un point par personne et une recherche de compétence (annuaire.js) ;
// ensuite la direction, le board consultatif, l'équipe et les consultants associés (src/data/equipe.json).
import { DATA } from "../donnees.js";
import { lienFleche } from "../composants.js";
import { GROUPES, PROVINCES, ancre } from "../annuaire.js";
import { esc, typo, sourceWebp } from "../outils.js";
import { mots } from "./accueil.js";
import { titre, figure, finDePage } from "./blocs.js";

const [DIRECTION, BOARD, EQUIPE] = DATA.team;
const PROVINCE = EQUIPE.p.find(m => m.n === PROVINCES);

/* ===== Ouverture ===== */
const EXEMPLES = ["Hydraulique", "Élevage", "SIG", "Formation", "Urbanisme"];
/* Position de départ de chaque point, en pixels : toujours la même, pour que la page générée ne change pas. */
const ecart = (i, k) => Math.round((((Math.sin(i * 12.9898 + k * 78.233) * 43758.5453) % 1) + 1) * 180 - 180);
const tete = () => {
  let i = 0;
  const groupes = GROUPES.map(
    g =>
      `<li><a href="#${g.id}">${esc(g.t)}</a><span class="an-l" aria-hidden="true">${g.l.map(() => `<i style="--x:${ecart(++i, 1) * 2}px;--y:${ecart(i, 2)}px;--i:${i}"></i>`).join("")}</span></li>`
  ).join("");
  return `<section class="ac hh an-ouv"><div class="ac-in">
<h1 class="oz-titre hh-titre an-titre page-title-anchor" tabindex="-1">${mots("Nous allons chercher l'information là\u00a0où elle se\u00a0trouve")}</h1>
<p class="oz-lede">${esc(typo("Une direction, un board consultatif et une équipe permanente à N'Djaména et dans nos bureaux provinciaux, avec des consultants associés mobilisés selon les mandats."))}</p>
<div class="an"><div class="an-cherche" role="search"><label for="an-q">Chercher une compétence, un secteur ou un nom</label>
<input id="an-q" type="search" autocomplete="off" spellcheck="false">
<div class="an-puces">${EXEMPLES.map(m => `<button type="button" class="an-puce" aria-pressed="false">${m}</button>`).join("")}</div>
<p class="an-etat" role="status"></p><ul class="an-liste"></ul></div>
<figure class="an-champ"><ul class="an-groupes">${groupes}</ul><figcaption>Un point par personne</figcaption></figure></div>
</div></section>`;
};

/* ===== Personnes ===== */
/** Initiales affichées quand un profil n'a pas de portrait. */
const initiales = n =>
  n
    .replace(/^Dr /, "")
    .split(/\s+/)
    .slice(0, 2)
    .map(w => w[0].toUpperCase())
    .join("");
const portrait = (m, taille) =>
  m.img
    ? `<picture class="pe-photo">${sourceWebp("equipe", m.img, 240, `${taille}px`, [96, 240])}<img src="/assets/equipe/${esc(m.img)}" alt="" width="${taille}" height="${taille}" loading="lazy" decoding="async"></picture>`
    : `<span class="pe-photo" aria-hidden="true">${esc(initiales(m.n))}</span>`;
const parcours = m =>
  m.bio
    .split(/\n\s*\n/)
    .filter(Boolean)
    .map(x => `<p>${esc(typo(x.trim()))}</p>`)
    .join("");
const linkedin = m =>
  m.li
    ? `<a class="pe-li" href="${esc(m.li)}" target="_blank" rel="noopener" aria-label="LinkedIn, profil ${/^[AEIOUYÀÂÉÈÊÎÔ]/.test(m.n) ? "d'" : "de "}${esc(m.n)}">LinkedIn <span aria-hidden="true">&#8599;</span></a>`
    : "";

const direction = () => `<section class="ac pe pe--direction" id="${GROUPES[0].id}"><div class="ac-in">
${titre("Une direction partagée entre terrain, programmes et numérique")}
<ul class="pe-rangs">${DIRECTION.p.map(m => `<li id="${ancre(m.n)}">${portrait(m, 180)}<div class="pe-qui"><h3>${esc(m.n)}</h3><p class="pe-role">${esc(m.r)}</p>${linkedin(m)}</div><div class="pe-bio">${parcours(m)}</div></li>`).join("")}</ul>
</div></section>`;

const board = () => `<section class="ac pe pe--board" id="${GROUPES[1].id}"><div class="ac-in">
${titre("Un board consultatif rompu à l'administration publique")}
<ul class="pe-cols">${BOARD.p.map(m => `<li id="${ancre(m.n)}"><h3>${esc(m.n)}</h3><div class="pe-bio">${parcours(m)}</div></li>`).join("")}</ul>
</div></section>`;

const equipe = () => `<section class="ac pe pe--equipe" id="${GROUPES[2].id}"><div class="ac-in">
<div class="pe-grille"><div>${titre("Une équipe permanente à N'Djaména et en province")}</div>
${EQUIPE.p
  .filter(m => m !== PROVINCE)
  .map(
    m =>
      `<article id="${ancre(m.n)}">${portrait(m, 96)}<div><h3>${esc(m.n)}</h3><p class="pe-role">${esc(m.r)}</p><div class="pe-bio">${parcours(m)}</div>${linkedin(m)}</div></article>`
  )
  .join("")}</div>
</div></section>`;

const provinces = () =>
  PROVINCE
    ? `<section class="ac hg"><div class="ac-in hg-grille"><div>${titre("Des équipes de terrain dans chaque province")}
<p class="ac-p">${esc(typo(PROVINCE.bio))}</p><p class="pe-lieux">Bureaux provinciaux : ${esc(PROVINCE.r)}</p>
<p class="hg-liens">${lienFleche("Les mandats par province", "/projets/")}</p></div>
${figure("accompagnement-incubation-1000.jpg", "hg-photo", "(max-width: 899px) calc(100vw - 40px), 640px")}
</div></section>`
    : "";

const consultants = () => `<section class="ac pe pe--associes"><div class="ac-in">
${titre("Des consultants associés mobilisés selon les mandats")}
<div class="pe-domaines">${DATA.assoc
  .map(
    ([t, l]) =>
      `<section id="${ancre(t)}"><h3>${esc(t)}</h3><ul>${l.map(([n, s, m]) => `<li id="${ancre(n)}"><b>${esc(n)}</b><span>${esc(typo(s))}</span>${m ? `<i>${esc(typo(m))}</i>` : ""}</li>`).join("")}</ul></section>`
  )
  .join("")}</div>
</div></section>`;

const SUITES = [
  ["Notre histoire", "Nos mandats depuis 2019, lieu par lieu.", "/histoire/"],
  ["Projets", "Nos mandats au Tchad, province par province.", "/projets/"],
  ["Expertises", "Nos métiers, de l'enquête de terrain à l'incubation d'entreprises.", "/expertises/"]
];
export function pageEquipe() {
  return [
    tete(),
    direction(),
    board(),
    equipe(),
    provinces(),
    consultants(),
    finDePage("Proposer sa candidature comme enquêteur, coach ou analyste", SUITES, [
      "Rejoindre le vivier",
      "/candidature/"
    ])
  ].join("\n");
}
