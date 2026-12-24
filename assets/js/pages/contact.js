// Page Contact (/contact/). Le formulaire ne transmet rien : le bouton ouvre la messagerie avec le message prérempli.
import { DATA } from "../donnees.js";
import { tete, bande } from "../composants.js";
import { $, esc, ARR } from "../outils.js";

export function pageContact() {
  return (
    tete(
      "Contacter Synergie Sahel.",
      "Décrivez votre besoin en quelques lignes. Nous revenons vers vous sous 48 heures avec une première lecture et une proposition de cadrage.",
      15
    ) +
    `
<section class="sec pb-xxl"><div class="split">
<div><div class="contacts">
<div class="contact"><div><div class="contact-name">Courriel</div><div class="contact-desc"><a href="mailto:salamat@synergiesahel.org">salamat@synergiesahel.org</a></div></div></div>
<div class="contact"><div><div class="contact-name">Siège</div><div class="contact-desc">Chari Mongo, km 1, EET14, N'Djaména, Tchad</div></div></div>
<div class="contact"><div><div class="contact-name">Téléphone</div><div class="contact-desc"><a href="tel:+23562081100">+235 62 08 11 00</a></div></div></div>
<div class="contact"><div><div class="contact-name">Salles de formation</div><div class="contact-desc">Quatre salles au siège pour les formations et les ateliers</div></div></div>
<div class="contact"><div><div class="contact-name">Statut</div><div class="contact-desc">Organisation tchadienne · RCCM TC-MOU-2024/A-0282 · NIF 9052382V</div></div></div>
</div>
<div class="offices">${DATA.offices.map(o => `<div><b>${esc(o.c)}</b><span>${esc(o.p)}</span></div>`).join("")}</div></div>
<div class="form" id="cform">
<div class="two"><label>Nom<input id="c-n" type="text" autocomplete="name"></label><label>Organisation<input id="c-o" type="text" autocomplete="organization"></label></div>
<label>Courriel<input id="c-e" type="email" autocomplete="email"></label>
<label>Type de besoin<select id="c-t" required><option value="">Choisir un type de besoin</option><option>Étude ou enquête</option><option>Incubation et entrepreneuriat</option><option>Assistance technique</option><option>Suivi-évaluation</option><option>Plateforme de données</option><option>Autre</option></select></label>
<label>Votre message<textarea id="c-m" placeholder="Contexte, zone, calendrier, bailleur"></textarea></label>
<div><button class="btn btn-primary" id="c-send" type="button" aria-label="Préparer l'envoi du message par courriel">Préparer l'envoi ${ARR}</button></div>
<p class="note">Le bouton ouvre votre messagerie avec le message prérempli. Aucune donnée n'est stockée sur ce site.</p>
</div>
</div></section>` +
    `
${bande("Proposer sa candidature comme enquêteur, superviseur ou consultant", "Nous rejoindre", "/candidature/")}`
  );
}
export function lieContact() {
  $("#c-send").addEventListener("click", () => {
    if (!$("#c-t").reportValidity()) return;
    const v = id => (document.getElementById(id) || {}).value || "";
    const body = `Nom : ${v("c-n")}\nOrganisation : ${v("c-o")}\nCourriel : ${v("c-e")}\nBesoin : ${v("c-t")}\n\n${v("c-m")}`;
    location.href = `mailto:salamat@synergiesahel.org?subject=${encodeURIComponent("Demande de mission : " + v("c-t"))}&body=${encodeURIComponent(body)}`;
  });
}
