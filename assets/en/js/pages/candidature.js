// Candidature au vivier (/candidature/) : même page que Contact, la carte répond au lieu de résidence choisi (formulaires.js).
import { MAP } from "../carte-tchad.js";
import { esc } from "../outils.js";
import { DEPART, HORS_TCHAD, titre, figure, finDePage, pageFormulaire, infos } from "./blocs.js";

const PROVINCES = Object.keys(MAP.paths).sort((a, b) => a.localeCompare(b, "en"));
const PROFILS = [
  "Enumerator",
  "Supervisor",
  "Business coach",
  "Data analyst",
  "Thematic consultant"
];
const LANGUES = ["French", "Chadian Arabic", "Ngambay", "Sara", "English"];
const options = l => l.map(x => `<option>${esc(x)}</option>`).join("");

export function pageCandidature() {
  return (
    pageFormulaire({
      h1: "Work with\u00a0us, in\u00a0Chad or\u00a0internationally",
      lede: "Enumerators, supervisors, coaches, analysts and consultants, in Chad and internationally: tell us your profile and where you live. We will contact you when an assignment matches your profile.",
      direct: "",
      champs: `<fieldset><legend>Your profile</legend>
<p class="fo-aide">The roster is open to people living in Chad, in any province, and to international consultants. We ask for experience in data collection, supervision, coaching, analysis or thematic expertise.</p>
<div class="fo-deux"><label>Place of residence<select id="k-p" required><option value="">Choose a place</option><option>${HORS_TCHAD}</option><optgroup label="Provinces of Chad">${options(PROVINCES)}</optgroup></select></label><label>Profile<select id="k-pr" required><option value="">Choose a profile</option>${options(PROFILS)}</select></label></div>
<label class="fo-pays" hidden>Country of residence<input id="k-pays" type="text" autocomplete="country-name"></label>
<div class="fo-deux"><label>Highest qualification and field of study<input id="k-d" type="text"></label><label>Years of experience<input id="k-a" type="number" min="0" max="50" inputmode="numeric"></label></div></fieldset>
<fieldset><legend>Your experience</legend>
<div class="fo-cases" role="group" aria-labelledby="k-lt"><p id="k-lt">Languages spoken</p>${LANGUES.map(x => `<label><input type="checkbox" name="k-l" value="${esc(x)}">${esc(x)}</label>`).join("")}</div>
<label>Other languages<input id="k-la" type="text"></label>
<label>Tools you use well<input id="k-o" type="text" placeholder="KoboCollect, ODK, Excel, Stata, QGIS"></label>
<label>Recent experience<textarea id="k-m" maxlength="1500" placeholder="Surveys, projects, employers, years"></textarea></label></fieldset>
<fieldset><legend>Your contact details</legend>
<div class="fo-deux"><label>Full name<input id="k-n" type="text" autocomplete="name"></label><label>Telephone<input id="k-tel" type="tel" autocomplete="tel"></label></div>
<label>Email<input id="k-e" type="email" autocomplete="email"></label></fieldset>`,
      bouton: "Prepare email with my application",
      note: "The button prepares your application; you then send it from Gmail, Outlook or your email application, with your CV attached. No data is stored on this site.",
      panneau: DEPART.candidature
    }) +
    `<section class="ac hg hg--infos"><div class="ac-in hg-grille"><div>${titre("Your profile, ready for the right assignment")}
${infos([
  ["What to attach", "Your CV, to be attached to the email before you send it."],
  [
    "What happens next",
    "Your profile is added to our database of consultants and enumerators. We will contact you when an assignment opens in your field or your province."
  ]
])}</div>
${figure("marches-enqueteur-tablette-1000.jpg", "hg-photo", "(max-width: 899px) calc(100vw - 40px), 640px")}
</div></section>` +
    finDePage("Commission an assignment from Synergie Sahel", [
      ["Team", "Management, advisory board, team and associate consultants.", "/en/team/"],
      ["Our history", "Our assignments since 2019, place by place.", "/en/history/"],
      ["Projects", "Our assignments in Chad, province by province.", "/en/projects/"]
    ])
  );
}
