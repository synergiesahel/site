// Rubrique Plateformes (/plateformes/) : à l'ouverture, un réseau que l'on coupe et que l'on rétablit (reseau.js) ;
// ensuite un chapitre par plateforme, avec son écran, ses fonctions et ses chiffres.
import { PLATS } from "../donnees.js";
import { lienFleche, nomLu } from "../composants.js";
import { esc, typo, ARR } from "../outils.js";
import { mots, trame, formulaire } from "./accueil.js";
import { titre, figure, finDePage } from "./blocs.js";
import { IMPACT } from "./impact.js";

/* ===== Ouverture : quatre téléphones, un réseau, une base ===== */
/* Longueur de chaque ligne de la base au départ, en colonnes de quatre fiches. */
const DEPART = [9, 6, 8, 5];
const tete = () => `<section class="ac hh"><div class="ac-in">
<h1 class="oz-titre hh-titre page-title-anchor" tabindex="-1">${mots("Collecter et\u00a0apprendre, même sans\u00a0réseau")}</h1>
<p class="oz-lede">Des plateformes conçues à N'Djaména pour la veille des conflits, la collecte de données et l'apprentissage sur téléphone.</p>
<figure class="rx"><div class="rx-noms"><span>Dans le téléphone</span><div class="rx-cde"><button type="button" class="rx-bouton">Couper le réseau</button><p class="rx-etat">Réseau rétabli : les fiches rejoignent la base.</p></div><span>Dans la base</span></div>
<div class="rx-champ" aria-hidden="true">${DEPART.map((n, r) => `<div class="rx-l" style="--n:${n};--m:0" data-n="${n}"><span class="rx-tel"><span class="rx-fiches">${`<i></i>`.repeat(12)}</span></span><span class="rx-fil" style="--r:${r}"></span><span class="rx-base"></span></div>`).join("")}</div>
<figcaption>${esc(typo("Schéma de principe : une fiche saisie hors connexion reste dans le téléphone, puis part au retour du réseau. En orange, le dernier envoi."))}</figcaption></figure>
</div></section>`;

/* ===== Un chapitre par plateforme ===== */
const nom = p => p.k.split(" · ")[0],
  sous = p => p.k.split(" · ")[1] || "";
/** cle : suffixe de classe ; t : titre ; nom : nom lu du bouton ; recit : [texte, adresse, options] ; vue : illustration ; points : figure en points. */
const chapitre = (
  p,
  { cle, t, nom: lu, recit, vue, points = "" }
) => `<section class="ac po po--${cle}"><div class="ac-in">
<div class="po-haut"><div class="po-txt">${titre(t)}
<p class="po-k"><b>${esc(nom(p))}</b>, ${esc(typo(sous(p)))}</p>
<p class="ac-p">${esc(typo(p.d))}</p>
<ul class="po-pts">${p.pts.map(x => `<li>${esc(typo(x))}</li>`).join("")}</ul>
<div class="po-liens"><a class="ac-bouton" href="${p.l[1]}"${nomLu(lu)}>${esc(p.l[0])} ${ARR}</a>${lienFleche(...recit)}</div></div>
<div class="po-vue">${vue}</div></div>
<div class="po-bas${points ? " a-points" : ""}"><div><h3 class="po-ctx">${esc(typo(p.ctx))}</h3>
<dl class="po-kpi">${p.kpi.map(([n, l]) => `<div><dt>${esc(typo(l))}</dt><dd>${esc(typo(n))}</dd></div>`).join("")}</dl></div>${points}</div>
</div></section>`;

/* C-VIT : événements recensés par province, tableau du récit d'impact ; un point par événement. */
const VEILLE = "veille-conflits-c-vit";
const evenements = () => {
  const table = (IMPACT.find(a => a.slug === VEILLE)?.sections || []).map(x => x.table).find(Boolean),
    l = (table ? table.rows : []).map(([z, n]) => [z, Number(n)]).filter(([z, n]) => z !== "Total" && n > 0);
  return l.length
    ? `<div class="po-points"><p class="po-un">Un point par événement recensé par le CRASH, de mai 2021 à février 2026</p>
<ul>${l.map(([z, n], i) => `<li><p><b>${n}</b> ${esc(z)}</p>${trame("po" + i, n, 72, "po-tr tr--large")}${trame("pe" + i, n, 36, "po-tr tr--etroit")}</li>`).join("")}</ul></div>`
    : "";
};

/* HUB JEUNE : les participantes du pilote, en clair celles qui ont obtenu l'attestation. */
const participantes = (n, vif) => {
  const trait = (a, b) =>
    Array.from({ length: b - a }, (_, k) => a + k)
      .map(i => `M${(i % 16) * 10 + 5} ${Math.floor(i / 16) * 10 + 5}h0`)
      .join("");
  return `<div class="po-points"><p class="po-un">Un point par participante du pilote ; en orange, les attestations obtenues</p>
<svg class="po-pil" viewBox="0 0 160 ${Math.ceil(n / 16) * 10}" aria-hidden="true" focusable="false"><path d="${trait(vif, n)}"/><path class="est-vif" d="${trait(0, vif)}"/></svg></div>`;
};

const preuve = () => `<section class="ac hg"><div class="ac-in hg-grille">
<div>${titre("Zottle, testée sur nos mandats avant d'être proposée")}
<p class="ac-p">${esc(typo("La plateforme a été développée par notre équipe Données et IA, puis testée sur nos propres mandats avant d'être proposée à nos partenaires. Pour la Coopération suisse, elle sert à la collecte de l'étude des marchés de produits locaux de N'Djaména."))}</p>
<p class="hg-liens">${lienFleche("Le récit", "/impact/marches-ndjamena/", { nom: "Le récit de l'étude des marchés" })}</p></div>
${figure("marches-enqueteur-tablette-1000.jpg", "hg-photo", "(max-width: 899px) calc(100vw - 40px), 640px")}
</div></section>`;

const TAILLES = "(max-width: 899px) calc(100vw - 40px), 50vw";
const SUITES = [
  ["Cartographie", "Les projets d'appui à l'entrepreneuriat, filtrables et téléchargeables.", "/cartographie/"],
  ["Projets", "Nos mandats au Tchad, province par province.", "/projets/"],
  ["Impact", "Les chiffres relevés à la fin de nos missions, avec leur méthode.", "/impact/"]
];
export function pagePlateformes() {
  const [cvit, zottle, hub] = PLATS;
  return [
    tete(),
    chapitre(cvit, {
      cle: "cvit",
      t: "Suivre les conflits, village par village",
      recit: ["Le récit", `/impact/${VEILLE}/`, { nom: "Le récit de la veille des conflits" }],
      vue: figure("cvit-tableau-de-bord-1000.jpg", "hg-photo po-ecran", TAILLES),
      points: evenements()
    }),
    chapitre(zottle, {
      cle: "zottle",
      t: "Collecter hors\u00a0ligne, décider chaque semaine",
      recit: ["Le mandat", "/projets/?projet=0", { nom: "Le mandat : étude des marchés de N'Djaména" }],
      vue: `<div class="po-formulaire">${formulaire()}</div>`
    }),
    preuve(),
    chapitre(hub, {
      cle: "hub",
      nom: "Nous contacter pour une présentation de HUB JEUNE",
      t: "Apprendre sur un téléphone Android, même hors\u00a0connexion",
      recit: ["Le récit", "/impact/hub-jeune-salamat/", { nom: "Le récit du pilote de HUB JEUNE" }],
      vue: figure("hub-jeune-telephone-1000.jpg", "hg-photo", TAILLES),
      points: participantes(...hub.kpi.slice(1).map(k => Number(k[0])))
    }),
    finDePage("Déployer une collecte de données dans les provinces", SUITES)
  ].join("\n");
}
