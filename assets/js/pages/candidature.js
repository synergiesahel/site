// Candidature au vivier (/candidature/) : même page que Contact, la carte répond au lieu de résidence choisi (formulaires.js).
import { MAP } from "../carte-tchad.js";
import { esc } from "../outils.js";
import { DEPART, HORS_TCHAD, titre, figure, finDePage, pageFormulaire, infos } from "./blocs.js";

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
      h1: "Travailler avec\u00a0nous, au\u00a0Tchad ou à\u00a0l'international",
      lede: "Enquêteurs, superviseurs, coachs, analystes et consultants, au Tchad comme à l'international : indiquez votre profil et votre lieu de résidence. Nous vous contactons quand un mandat correspond à votre profil.",
      direct: "",
      champs: `<fieldset><legend>Votre profil</legend>
<p class="fo-aide">Le vivier est ouvert aux personnes qui résident au Tchad, quelle que soit leur province, et aux consultants internationaux. Une expérience de collecte, de supervision, de coaching, d'analyse ou d'expertise thématique est demandée.</p>
<div class="fo-deux"><label>Lieu de résidence<select id="k-p" required><option value="">Choisir un lieu</option><option>${HORS_TCHAD}</option><optgroup label="Provinces du Tchad">${options(PROVINCES)}</optgroup></select></label><label>Profil<select id="k-pr" required><option value="">Choisir un profil</option>${options(PROFILS)}</select></label></div>
<label class="fo-pays" hidden>Pays de résidence<input id="k-pays" type="text" autocomplete="country-name"></label>
<div class="fo-deux"><label>Diplôme le plus élevé et spécialité<input id="k-d" type="text"></label><label>Années d'expérience<input id="k-a" type="number" min="0" max="50" inputmode="numeric"></label></div></fieldset>
<fieldset><legend>Votre expérience</legend>
<div class="fo-cases" role="group" aria-labelledby="k-lt"><p id="k-lt">Langues parlées</p>${LANGUES.map(x => `<label><input type="checkbox" name="k-l" value="${esc(x)}">${esc(x)}</label>`).join("")}</div>
<label>Autres langues<input id="k-la" type="text"></label>
<label>Outils maîtrisés<input id="k-o" type="text" placeholder="KoboCollect, ODK, Excel, Stata, QGIS"></label>
<label>Expériences récentes<textarea id="k-m" maxlength="1500" placeholder="Enquêtes, projets, employeurs, années"></textarea></label></fieldset>
<fieldset><legend>Vos coordonnées</legend>
<div class="fo-deux"><label>Nom et prénom<input id="k-n" type="text" autocomplete="name"></label><label>Téléphone<input id="k-tel" type="tel" autocomplete="tel"></label></div>
<label>Courriel<input id="k-e" type="email" autocomplete="email"></label></fieldset>`,
      bouton: "Préparer l'envoi de ma candidature par courriel",
      note: "Le bouton prépare votre candidature ; vous l'envoyez ensuite depuis Gmail, Outlook ou votre application de messagerie, avec votre CV en pièce jointe. Aucune donnée n'est stockée sur ce site.",
      panneau: DEPART.candidature
    }) +
    `<section class="ac hg hg--infos"><div class="ac-in hg-grille"><div>${titre("Votre profil attend le mandat qui lui correspond")}
${infos([
  ["Pièce à joindre", "Votre CV, à ajouter au courriel avant l'envoi."],
  [
    "Suite donnée",
    "Votre profil est enregistré dans la base des consultants et des enquêteurs. Nous vous contactons à l'ouverture d'un mandat dans votre domaine ou votre province."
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
