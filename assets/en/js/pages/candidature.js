// Candidature au vivier (/candidature/) : même principe que le formulaire de contact, le bouton prépare un courriel.
import { MAP } from "../carte-tchad.js";
import { tete, bande } from "../composants.js";
import { $, esc, ARR } from "../outils.js";

export function pageCandidature() {
  const provs = Object.keys(MAP.paths).sort((a, b) => a.localeCompare(b, "en"));
  const profils = [
    "Enumerator",
    "Supervisor",
    "Business coach",
    "Data analyst",
    "Thematic consultant"
  ];
  const langues = ["French", "Chadian Arabic", "Ngambay", "Sara", "English"];
  return (
    tete(
      "Join our roster.",
      "Enumerators, supervisors, coaches, analysts and consultants: tell us your profile and your province. We will contact you when an assignment matches your profile.",
      14
    ) +
    `
<section class="sec pb-xxl"><div class="split">
<div><div class="contacts">
<div class="contact"><div><div class="contact-name">Who can apply</div><div class="contact-desc">Anyone living in Chad, in any province, with experience in data collection, supervision, coaching or analysis.</div></div></div>
<div class="contact"><div><div class="contact-name">What to attach</div><div class="contact-desc">Your CV, to be attached to the email before you send it.</div></div></div>
<div class="contact"><div><div class="contact-name">What happens next</div><div class="contact-desc">Your profile is added to our database of consultants and enumerators. We will contact you when an assignment opens in your province or your field.</div></div></div>
</div></div>
<div class="form" id="kform">
<div class="two"><label>Full name<input id="k-n" type="text" autocomplete="name"></label><label>Telephone<input id="k-tel" type="tel" autocomplete="tel"></label></div>
<div class="two"><label>Email<input id="k-e" type="email" autocomplete="email"></label><label>Province of residence<select id="k-p" required><option value="">Choose a province</option>${provs.map(x => `<option>${esc(x)}</option>`).join("")}</select></label></div>
<div class="two"><label>Profile<select id="k-pr" required><option value="">Choose a profile</option>${profils.map(x => `<option>${esc(x)}</option>`).join("")}</select></label><label>Years of experience<input id="k-a" type="number" min="0" max="50" inputmode="numeric"></label></div>
<label>Highest qualification and field of study<input id="k-d" type="text"></label>
<fieldset class="checks"><legend>Languages spoken</legend>${langues.map(x => `<label><input type="checkbox" name="k-l" value="${esc(x)}">${esc(x)}</label>`).join("")}</fieldset>
<label>Other languages<input id="k-la" type="text"></label>
<label>Tools you use well<input id="k-o" type="text" placeholder="KoboCollect, ODK, Excel, Stata, QGIS"></label>
<label>Recent experience<textarea id="k-m" placeholder="Surveys, projects, employers, years"></textarea></label>
<div><button class="btn btn-primary" id="k-send" type="button" aria-label="Prepare email with my application">Prepare email ${ARR}</button></div>
<p class="note">The button opens your email application with your application already filled in; please attach your CV. No data is stored on this site.</p>
</div>
</div></section>` +
    `
${bande("Commission an assignment from Synergie Sahel", "Contact us", "/en/contact/")}`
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
    const body = `Full name : ${v("k-n")}\nTelephone : ${v("k-tel")}\nEmail : ${v("k-e")}\nProvince of residence : ${v("k-p")}\nProfile: ${v("k-pr")}\nYears of experience : ${v("k-a")}\nQualification: ${v("k-d")}\nLanguages: ${lg}\nTools: ${v("k-o")}\n\nRecent experience :\n${v("k-m")}\n\nCV attached.`;
    location.href = `mailto:salamat@synergiesahel.org?subject=${encodeURIComponent("Roster application: " + v("k-pr") + ", " + v("k-p"))}&body=${encodeURIComponent(body)}`;
  });
}
