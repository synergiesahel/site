// Candidature au vivier (/candidature/) : même page que Contact, la carte répond à la province choisie (formulaires.js).
import { MAP } from "../carte-tchad.js";
import { esc } from "../outils.js";
import { DEPART, titre, figure, finDePage, pageFormulaire, infos } from "./blocs.js";

const PROVINCES = Object.keys(MAP.paths).sort((a, b) => a.localeCompare(b, "fr"));
const PROFILS = [
  "Enquêteur ou enquêtrice",
  "Superviseur ou superviseuse",
  "Coach d'entrepreneurs",
  "Analyste de données",
  "Consultant ou consultante thématique"
];
const LANGUES = ["Français", "Arabe tchadien", "Ngambaye", "Sara", "Anglais"];
const options = l => l.map(x => `<option>${esc(x)}</option>`).join("");

export function pageCandidature() {
  return (
    pageFormulaire({
      h1: "Travailler avec\u00a0nous, depuis votre\u00a0province",
      lede: "Enquêteurs, superviseurs, coachs, analystes et consultants : indiquez votre profil et votre province. Nous vous contactons quand un mandat correspond à votre profil.",
      direct: "",
      champs: `<fieldset><legend>Votre profil</legend>
<p class="fo-aide">Le vivier est ouvert à toute personne qui réside au Tchad, quelle que soit sa province, et qui a une expérience de collecte, de supervision, de coaching ou d'analyse.</p>
<div class="fo-deux"><label>Province de résidence<select id="k-p" required><option value="">Choisir une province</option>${options(PROVINCES)}</select></label><label>Profil<select id="k-pr" required><option value="">Choisir un profil</option>${options(PROFILS)}</select></label></div>
<div class="fo-deux"><label>Diplôme le plus élevé et spécialité<input id="k-d" type="text"></label><label>Années d'expérience<input id="k-a" type="number" min="0" max="50" inputmode="numeric"></label></div></fieldset>
<fieldset><legend>Votre expérience</legend>
<div class="fo-cases" role="group" aria-labelledby="k-lt"><p id="k-lt">Langues parlées</p>${LANGUES.map(x => `<label><input type="checkbox" name="k-l" value="${esc(x)}">${esc(x)}</label>`).join("")}</div>
<label>Autres langues<input id="k-la" type="text"></label>
<label>Outils maîtrisés<input id="k-o" type="text" placeholder="KoboCollect, ODK, Excel, Stata, QGIS"></label>
<label>Expériences récentes<textarea id="k-m" placeholder="Enquêtes, projets, employeurs, années"></textarea></label></fieldset>
<fieldset><legend>Vos coordonnées</legend>
<div class="fo-deux"><label>Nom et prénom<input id="k-n" type="text" autocomplete="name"></label><label>Téléphone<input id="k-tel" type="tel" autocomplete="tel"></label></div>
<label>Courriel<input id="k-e" type="email" autocomplete="email"></label></fieldset>`,
      bouton: "Préparer l'envoi de ma candidature par courriel",
      note: "Le bouton ouvre votre messagerie avec la candidature préremplie ; joignez-y votre CV. Aucune donnée n'est stockée sur ce site.",
      panneau: DEPART.candidature
    }) +
    `<section class="ac hg"><div class="ac-in hg-grille"><div>${titre("Votre profil attend le mandat qui lui correspond")}
${infos([
  ["Pièce à joindre", "Votre CV, à ajouter en pièce jointe au courriel avant l'envoi."],
  [
    "Suite donnée",
    "Votre profil est enregistré dans la base des consultants et des enquêteurs. Nous vous contactons à l'ouverture d'un mandat dans votre province ou votre domaine."
  ]
])}</div>
${figure("marches-enqueteur-tablette-1000.jpg", "hg-photo", "(max-width: 899px) calc(100vw - 40px), 640px")}
</div></section>` +
    finDePage("Confier un mandat à Synergie Sahel", [
      ["Équipe", "Direction, board consultatif, équipe et consultants associés.", "/equipe/"],
      ["Notre histoire", "Nos mandats depuis 2019, lieu par lieu.", "/histoire/"],
      ["Projets", "Nos mandats au Tchad, province par province.", "/projets/"]
    ])
  );
}
