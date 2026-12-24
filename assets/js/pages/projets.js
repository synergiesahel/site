// Rubrique Projets (/projets/) : tableau des partenaires, puis les références par domaine à côté d'une carte de points.
// Tout le contenu est dans la page (<details>) ; references.js y ajoute les filtres et la carte.
// Paramètres d'adresse : ?p=<province> retient une province, ?projet=<index> ouvre une référence.
import { DATA } from "../donnees.js";
import { MAP } from "../carte-tchad.js";
import { lienFleche } from "../composants.js";
import { esc, typo } from "../outils.js";
import { mots } from "./accueil.js";
import { titre, figure, finDePage } from "./blocs.js";

/* Domaines dans l'ordre de lecture : [domaine, titre du groupe]. */
const DOMAINES = [
  ["Études et enquêtes", "Mesurer avant de décider"],
  ["Entrepreneuriat", "De la formation à l'entreprise formalisée"],
  ["Assistance technique", "Des textes nationaux écrits avec les ministères"],
  ["Genre et cohésion sociale", "La place des femmes, mesurée et soutenue"],
  ["Numérique", "Apprendre par l'écran et le téléphone"]
];
const REFS = DATA.projets.map((p, i) => ({ p, i }));
/* Les plateformes sont des produits de l'organisation, pas des mandats confiés par un partenaire. */
const MANDATS = REFS.filter(({ p }) => !p.produit);
const PRODUITS = REFS.filter(({ p }) => p.produit);

/* ===== Ouverture : un point par mandat, partenaires en lignes, domaines en colonnes ===== */
const bornes = l => {
  const a = l.flatMap(({ p }) => p.an.split("-").map(Number));
  return [Math.min(...a), Math.max(...a)];
};
/** Partenaires et leurs mandats ; SWEDD II et SWEDD+ se suivent et ne font qu'une ligne. */
const PARTENAIRES = Object.values(
  MANDATS.reduce((o, r) => {
    const k = r.p.cl.startsWith("SWEDD") ? "SWEDD" : r.p.cl;
    (o[k] ||= []).push(r);
    return o;
  }, {})
)
  .map(l => ({ l, nom: l.map(({ p }) => p.cl).sort((a, b) => b.length - a.length)[0], a: bornes(l) }))
  .sort((x, y) => y.l.length - x.l.length || y.a[1] - x.a[1] || y.a[0] - x.a[0]);

const tableau = () => `<figure class="mx" style="--n:${DOMAINES.length}">
<figcaption><b>Nos mandats, par partenaire et par domaine</b><span>Un point par mandat ; chaque point ouvre sa référence. Source : références de Synergie Sahel</span></figcaption>
<div class="mx-tete" aria-hidden="true">${DOMAINES.map(([d]) => `<span>${esc(d)}</span>`).join("")}</div>
<ul class="mx-lignes">${PARTENAIRES.map(
  ({ l, nom, a: [d, f] }, y) =>
    `<li style="--y:${y}"><span class="mx-nom">${esc(typo(nom))}</span>${DOMAINES.map(([t], x) => {
      const ici = l.filter(({ p }) => p.th === t);
      return ici.length
        ? `<span class="mx-c" style="--x:${x}">${ici.map(({ p, i }) => `<a href="/projets/?projet=${i}" data-ref="${i}" title="${esc(typo(p.t))}"><span class="hors-vue">${esc(typo(p.t))}, ${esc(p.an)}</span></a>`).join("")}</span>`
        : "";
    }).join("")}<span class="mx-an">${d === f ? d : `${d}-${f}`}</span></li>`
).join("")}</ul>
</figure>`;

const tete = () => `<section class="ac hh"><div class="ac-in">
<h1 class="oz-titre hh-titre page-title-anchor" tabindex="-1">${mots("À\u00a0chaque mandat, un\u00a0partenaire et\u00a0un\u00a0résultat")}</h1>
<p class="oz-lede">Études, entrepreneuriat, assistance technique, genre et numérique : nos références au Tchad depuis ${bornes(MANDATS)[0]}, avec leur lieu et leurs années.</p>
${tableau()}
</div></section>`;

/* ===== Les références, par domaine ===== */
const lieu = p => (p.zo === "Nationale" ? "Couverture nationale" : p.zo);
/** Le récit d'impact d'abord, puis la source ou la plateforme. */
const liens = p =>
  [p.recit && ["Le récit", p.recit], p.u]
    .filter(Boolean)
    .map(
      ([t, u]) =>
        `<p>${lienFleche(esc(t), u, { externe: !u.startsWith("/"), nom: /^Ouvrir/.test(t) ? "" : `${t} : ${p.t}` })}</p>`
    )
    .join("");
const reference = ({ p, i }) => `<li><details class="rf" id="ref-${i}" data-i="${i}" name="reference">
<summary><span class="rf-an">${esc(p.an)}</span><span class="rf-tx"><span class="rf-t">${esc(typo(p.t))}</span><span class="rf-p">${esc(typo(p.cl))}</span><span class="rf-r">${esc(typo(p.re))}</span></span><span class="rf-s" aria-hidden="true"></span></summary>
<div class="rf-d"><p>${esc(typo(p.d))}</p><p class="rf-l">${esc(typo(lieu(p)))}</p>${liens(p)}</div></details></li>`;
const groupe = (domaine, t, sous, l) => `<section class="rf-g" data-th="${esc(domaine)}">
<h3 class="rf-gt">${esc(typo(t))}</h3><p class="rf-gd">${esc(typo(sous))}</p>
<ul class="rf-liste">${l.map(reference).join("")}</ul></section>`;

const compte = `${MANDATS.length} mandats et ${PRODUITS.length} plateformes`;
const references = () => `<section class="ac rfs" id="references">
<div class="rfs-g">${titre("Trouver un mandat comparable au vôtre")}
<div class="rf-filtres" role="search" aria-label="Références">
<label class="rf-champ"><span>Rechercher</span><input id="rf-q" type="search" placeholder="Bailleur, thème, mot-clé" autocomplete="off"></label>
<label class="rf-champ"><span>Province</span><select id="rf-p"><option value="">Toutes les provinces</option>${Object.keys(
  MAP.paths
)
  .sort((a, b) => a.localeCompare(b, "fr"))
  .map(n => `<option>${esc(n)}</option>`)
  .join("")}</select></label>
<div class="rf-puces" id="rf-th" role="group" aria-label="Domaine">${["", ...DOMAINES.map(([d]) => d)].map(d => `<button type="button" data-t="${esc(d)}" aria-pressed="${!d}">${esc(d || "Tous les domaines")}</button>`).join("")}</div>
</div>
<p class="rf-compte" id="rf-compte" aria-live="polite">${compte}</p>
${DOMAINES.map(([d, t]) =>
  groupe(
    d,
    t,
    d,
    MANDATS.filter(({ p }) => p.th === d)
  )
).join("\n")}
${groupe("Numérique", "Nos plateformes, conçues pour le terrain", "Produits de Synergie Sahel", PRODUITS)}
<p class="rf-vide" id="rf-vide" hidden>Aucune référence ne correspond à ces critères. <button type="button" id="rf-zero">Tout afficher</button></p></div>
<div class="hi-panneau" aria-hidden="true"><div class="hi-scene rfs-scene"><canvas></canvas>
<p class="hi-p-an"></p><p class="hi-p-lieu"></p>
<p class="rfs-cle"><span><i style="--v:0.45"></i>1 mandat</span><span><i style="--v:0.72"></i>2 ou 3</span><span><i style="--v:1"></i>4 et plus</span><span><i class="est-bureau"></i>Bureau</span></p></div></div>
</section>`;

/* ===== Fin de page ===== */
const preuve = () => `<section class="ac hg"><div class="ac-in hg-grille">
<div>${titre("La preuve se relève sur place")}
<p class="ac-p">${esc(typo("Nos équipes pèsent, comptent et interrogent là où le mandat s'exécute. Les récits d'impact donnent la méthode et les chiffres de plusieurs de nos missions."))}</p>
<p class="hg-liens">${lienFleche("Nos récits", "/impact/")} ${lienFleche("La cartographie", "/cartographie/", { nom: "La cartographie des projets d'appui à l'entrepreneuriat, tous bailleurs confondus" })}</p></div>
${figure("marches-pesee-marche-couvert-1000.jpg", "hg-photo", "(max-width: 899px) calc(100vw - 40px), 640px")}
</div></section>`;
const SUITES = [
  ["Impact", "Les chiffres relevés à la fin de nos missions, avec leur méthode.", "/impact/"],
  ["Notre histoire", "Nos mandats depuis 2019, lieu par lieu.", "/histoire/"],
  ["Équipe", "Direction, board consultatif, équipe et consultants associés.", "/equipe/"]
];

export function pageProjets() {
  return [tete(), references(), preuve(), finDePage("Nous confier un mandat du même type au Tchad", SUITES)].join("\n");
}
