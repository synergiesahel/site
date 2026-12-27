// Page Contact (/contact/) : le formulaire à gauche, la carte de nos mandats à droite, qui répond au besoin choisi
// (formulaires.js). Le formulaire ne transmet rien : il prépare le message, à envoyer depuis sa messagerie.
import { DEPART, titre, figure, finDePage, pageFormulaire, infos } from "./blocs.js";

/* Type of need : domaine de src/data/projets.json (th), expertise à montrer faute de mandat (xp), plateformes (pf). */
const BESOINS = [
  ["Study or survey", 'data-th="Studies and surveys"'],
  ["Incubation and entrepreneurship", 'data-th="Entrepreneurship"'],
  ["Technical assistance", 'data-th="Technical assistance"'],
  ["Monitoring and evaluation", 'data-xp="suivi-evaluation"'],
  ["Digital solutions and training", 'data-th="Digital"'],
  ["Gender and social cohesion", 'data-th="Gender and social cohesion"'],
  ["Data platform", 'data-pf="1"'],
  ["Other", ""]
];

export function pageContact() {
  return (
    pageFormulaire({
      h1: "Let's talk about your programme in\u00a0Chad",
      lede: "Describe what you need in a few lines. We will come back to you with an initial assessment and a proposed scope of work.",
      direct: `<ul class="fo-direct"><li><a href="mailto:salamat@synergiesahel.org">salamat@synergiesahel.org</a></li><li><a href="tel:+23562081100">+235 62 08 11 00</a></li></ul>`,
      champs: `<fieldset><legend>What you need</legend>
<label>Type of need<select id="c-t" required><option value="">Choose a type of need</option>${BESOINS.map(([b, d]) => `<option${d && " " + d}>${b}</option>`).join("")}</select></label>
<label>Your message<textarea id="c-m" maxlength="2000" placeholder="Context, area, timeline, funder"></textarea></label></fieldset>
<fieldset><legend>Your contact details</legend>
<div class="fo-deux"><label>Name<input id="c-n" type="text" autocomplete="name"></label><label>Organisation<input id="c-o" type="text" autocomplete="organization"></label></div>
<label>Email<input id="c-e" type="email" autocomplete="email"></label></fieldset>`,
      bouton: "Prepare email with my message",
      note: "The button prepares the message; you then send it from Gmail, Outlook or your email application. No data is stored on this site.",
      panneau: DEPART.contact
    }) +
    `<section class="ac hg hg--infos"><div class="ac-in hg-grille"><div>${titre("A head office in N'Djaména, offices in the provinces")}
${infos([
  ["Head office", "Chari Mongo, km 1, EET14, N'Djaména, Chad"],
  ["Provincial offices", "Sarh, Abéché and Am-Timan"],
  ["Training rooms", "Four rooms at head office for training courses and workshops"],
  ["Legal status", "Chadian organisation · Trade register (RCCM) TC-MOU-2024/A-0282 · Tax ID (NIF) 9052382V"]
])}</div>
${figure("rencontre-partenaires-autorites-1000.jpg", "hg-photo", "(max-width: 899px) calc(100vw - 40px), 640px")}
</div></section>` +
    finDePage(
      "Apply as an enumerator, supervisor or consultant",
      [
        ["Projects", "Our assignments in Chad, province by province.", "/en/projects/"],
        ["Impact", "Figures recorded on our assignments, with the method used.", "/en/impact/"],
        ["Expertise", "Our work, from field surveys to business incubation.", "/en/expertise/"]
      ],
      ["Join us", "/en/join-our-roster/"]
    )
  );
}
