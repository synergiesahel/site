// Candidature au vivier (/candidature/) : même principe que le formulaire de contact, le bouton prépare un courriel.
import { MAP } from "../carte-tchad.js";
import { tete, bande } from "../composants.js";
import { $, esc, ARR } from "../outils.js";

export function pageCandidature() {
  const provs = Object.keys(MAP.paths).sort((a, b) => a.localeCompare(b, "fr"));
  const profils = [
    "Enquêteur ou enquêtrice",
    "Superviseur ou superviseuse",
    "Coach d'entrepreneurs",
    "Analyste de données",
    "Consultant ou consultante thématique"
  ];
  const langues = ["Français", "Arabe tchadien", "Ngambaye", "Sara", "Anglais"];
  return (
    tete(
      "Rejoindre le vivier.",
      "Enquêteurs, superviseurs, coachs, analystes et consultants : indiquez votre profil et votre province. Nous vous contactons quand un mandat correspond à votre profil.",
      14
    ) +
    `
<section class="sec pb-xxl"><div class="split">
<div><div class="contacts">
<div class="contact"><div><div class="contact-name">Qui peut candidater</div><div class="contact-desc">Toute personne qui réside au Tchad, quelle que soit sa province, et qui a une expérience de collecte, de supervision, de coaching ou d'analyse.</div></div></div>
<div class="contact"><div><div class="contact-name">Pièce à joindre</div><div class="contact-desc">Votre CV, à ajouter en pièce jointe au courriel avant l'envoi.</div></div></div>
<div class="contact"><div><div class="contact-name">Suite donnée</div><div class="contact-desc">Votre profil est enregistré dans la base des consultants et des enquêteurs. Nous vous contactons à l'ouverture d'un mandat dans votre province ou votre domaine.</div></div></div>
</div></div>
<div class="form" id="kform">
<div class="two"><label>Nom et prénom<input id="k-n" type="text" autocomplete="name"></label><label>Téléphone<input id="k-tel" type="tel" autocomplete="tel"></label></div>
<div class="two"><label>Courriel<input id="k-e" type="email" autocomplete="email"></label><label>Province de résidence<select id="k-p" required><option value="">Choisir une province</option>${provs.map(x => `<option>${esc(x)}</option>`).join("")}</select></label></div>
<div class="two"><label>Profil<select id="k-pr" required><option value="">Choisir un profil</option>${profils.map(x => `<option>${esc(x)}</option>`).join("")}</select></label><label>Années d'expérience<input id="k-a" type="number" min="0" max="50" inputmode="numeric"></label></div>
<label>Diplôme le plus élevé et spécialité<input id="k-d" type="text"></label>
<fieldset class="checks"><legend>Langues parlées</legend>${langues.map(x => `<label><input type="checkbox" name="k-l" value="${esc(x)}">${esc(x)}</label>`).join("")}</fieldset>
<label>Autres langues<input id="k-la" type="text"></label>
<label>Outils maîtrisés<input id="k-o" type="text" placeholder="KoboCollect, ODK, Excel, Stata, QGIS"></label>
<label>Expériences récentes<textarea id="k-m" placeholder="Enquêtes, projets, employeurs, années"></textarea></label>
<div><button class="btn btn-primary" id="k-send" type="button" aria-label="Préparer l'envoi de ma candidature par courriel">Préparer l'envoi ${ARR}</button></div>
<p class="note">Le bouton ouvre votre messagerie avec la candidature préremplie ; joignez-y votre CV. Aucune donnée n'est stockée sur ce site.</p>
</div>
</div></section>` +
    `
${bande("Confier un mandat à Synergie Sahel", "Nous contacter", "/contact/")}`
  );
}
export function lieCandidature() {
  $("#k-send").addEventListener("click", () => {
    if (!$("#k-p").reportValidity() || !$("#k-pr").reportValidity()) return;
    const v = id => ((document.getElementById(id) || {}).value || "").trim();
    const lg = [...document.querySelectorAll('input[name="k-l"]:checked')]
      .map(x => x.value)
      .concat(v("k-la") ? [v("k-la")] : [])
      .join(", ");
    const body = `Nom et prénom : ${v("k-n")}\nTéléphone : ${v("k-tel")}\nCourriel : ${v("k-e")}\nProvince de résidence : ${v("k-p")}\nProfil : ${v("k-pr")}\nAnnées d'expérience : ${v("k-a")}\nDiplôme : ${v("k-d")}\nLangues : ${lg}\nOutils : ${v("k-o")}\n\nExpériences récentes :\n${v("k-m")}\n\nCV en pièce jointe.`;
    location.href = `mailto:salamat@synergiesahel.org?subject=${encodeURIComponent("Candidature au vivier : " + v("k-pr") + ", " + v("k-p"))}&body=${encodeURIComponent(body)}`;
  });
}
