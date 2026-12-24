// Page Contact (/contact/). Le formulaire ne transmet rien : le bouton ouvre la messagerie avec le message prérempli.
import { DATA } from "../donnees.js";
import { tete, bande } from "../composants.js";
import { $, esc, ARR } from "../outils.js";

export function pageContact() {
  return (
    tete(
      "Contact Synergie Sahel.",
      "Describe what you need in a few lines. We will reply within 48 hours with an initial assessment and a proposed scope of work.",
      15
    ) +
    `
<section class="sec pb-xxl"><div class="split">
<div><div class="contacts">
<div class="contact"><div><div class="contact-name">Email</div><div class="contact-desc"><a href="mailto:salamat@synergiesahel.org">salamat@synergiesahel.org</a></div></div></div>
<div class="contact"><div><div class="contact-name">Head office</div><div class="contact-desc">Chari Mongo, km 1, EET14, N'Djaména, Chad</div></div></div>
<div class="contact"><div><div class="contact-name">Telephone</div><div class="contact-desc"><a href="tel:+23562081100">+235 62 08 11 00</a></div></div></div>
<div class="contact"><div><div class="contact-name">Training rooms</div><div class="contact-desc">Four rooms at head office for training courses and workshops</div></div></div>
<div class="contact"><div><div class="contact-name">Legal status</div><div class="contact-desc">Chadian organisation · Trade register (RCCM) TC-MOU-2024/A-0282 · Tax ID (NIF) 9052382V</div></div></div>
</div>
<div class="offices">${DATA.offices.map(o => `<div><b>${esc(o.c)}</b><span>${esc(o.p)}</span></div>`).join("")}</div></div>
<div class="form" id="cform">
<div class="two"><label>Name<input id="c-n" type="text" autocomplete="name"></label><label>Organisation<input id="c-o" type="text" autocomplete="organization"></label></div>
<label>Email<input id="c-e" type="email" autocomplete="email"></label>
<label>Type of need<select id="c-t" required><option value="">Choose a type of need</option><option>Study or survey</option><option>Incubation and entrepreneurship</option><option>Technical assistance</option><option>Monitoring and evaluation</option><option>Data platform</option><option>Other</option></select></label>
<label>Your message<textarea id="c-m" placeholder="Context, area, timeline, funder"></textarea></label>
<div><button class="btn btn-primary" id="c-send" type="button" aria-label="Prepare email with my message">Prepare email ${ARR}</button></div>
<p class="note">The button opens your email application with the message already filled in. No data is stored on this site.</p>
</div>
</div></section>` +
    `
${bande("Apply as an enumerator, supervisor or consultant", "Join us", "/en/join-our-roster/")}`
  );
}
export function lieContact() {
  $("#c-send").addEventListener("click", () => {
    if (!$("#c-t").reportValidity()) return;
    const v = id => (document.getElementById(id) || {}).value || "";
    const body = `Name: ${v("c-n")}\nOrganisation: ${v("c-o")}\nEmail: ${v("c-e")}\nNeed: ${v("c-t")}\n\n${v("c-m")}`;
    location.href = `mailto:salamat@synergiesahel.org?subject=${encodeURIComponent("Assignment request: " + v("c-t"))}&body=${encodeURIComponent(body)}`;
  });
}
