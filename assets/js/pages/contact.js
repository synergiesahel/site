// Page Contact (/contact/) : le formulaire à gauche, la carte de nos mandats à droite, qui répond au besoin choisi
// (formulaires.js). Le formulaire ne transmet rien : il prépare le message, à envoyer depuis sa messagerie.
import { DEPART, titre, figure, finDePage, pageFormulaire, infos } from "./blocs.js";

/* Type de besoin : domaine de src/data/projets.json (th), expertise à montrer faute de mandat (xp), plateformes (pf). */
const BESOINS = [
  ["Étude ou enquête", 'data-th="Études et enquêtes"'],
  ["Incubation et entrepreneuriat", 'data-th="Entrepreneuriat"'],
  ["Assistance technique", 'data-th="Assistance technique"'],
  ["Suivi-évaluation", 'data-xp="suivi-evaluation"'],
  ["Numérique et formation", 'data-th="Numérique"'],
  ["Genre et cohésion sociale", 'data-th="Genre et cohésion sociale"'],
  ["Plateforme de données", 'data-pf="1"'],
  ["Autre", ""]
];

export function pageContact() {
  return (
    pageFormulaire({
      h1: "Parlons de votre programme au\u00a0Tchad",
      lede: "Décrivez votre besoin en quelques lignes. Nous revenons vers vous avec une première lecture et une proposition de cadrage.",
      direct: `<ul class="fo-direct"><li><a href="mailto:salamat@synergiesahel.org">salamat@synergiesahel.org</a></li><li><a href="tel:+23562081100">+235 62 08 11 00</a></li></ul>`,
      champs: `<fieldset><legend>Votre besoin</legend>
<label>Type de besoin<select id="c-t" required><option value="">Choisir un type de besoin</option>${BESOINS.map(([b, d]) => `<option${d && " " + d}>${b}</option>`).join("")}</select></label>
<label>Votre message<textarea id="c-m" maxlength="2000" placeholder="Contexte, zone, calendrier, bailleur"></textarea></label></fieldset>
<fieldset><legend>Vos coordonnées</legend>
<div class="fo-deux"><label>Nom<input id="c-n" type="text" autocomplete="name"></label><label>Organisation<input id="c-o" type="text" autocomplete="organization"></label></div>
<label>Courriel<input id="c-e" type="email" autocomplete="email"></label></fieldset>`,
      bouton: "Préparer l'envoi du message par courriel",
      note: "Le bouton prépare le message ; vous l'envoyez ensuite depuis Gmail, Outlook ou votre application de messagerie. Aucune donnée n'est stockée sur ce site.",
      panneau: DEPART.contact
    }) +
    `<section class="ac hg hg--infos"><div class="ac-in hg-grille"><div>${titre("Un siège à N'Djaména, des bureaux en province")}
${infos([
  ["Siège", "Chari Mongo, km 1, EET14, N'Djaména, Tchad"],
  ["Bureaux provinciaux", "Sarh, Abéché et Am-Timan"],
  ["Salles de formation", "Quatre salles au siège pour les formations et les ateliers"],
  ["Statut", "Organisation tchadienne · RCCM TC-MOU-2024/A-0282 · NIF 9052382V"]
])}</div>
${figure("rencontre-partenaires-autorites-1000.jpg", "hg-photo", "(max-width: 899px) calc(100vw - 40px), 640px")}
</div></section>` +
    finDePage(
      "Proposer sa candidature comme enquêteur, superviseur ou consultant",
      [
        ["Projets", "Nos mandats au Tchad, province par province.", "/projets/"],
        ["Impact", "Les chiffres relevés en mission, avec leur méthode.", "/impact/"],
        ["Expertises", "Nos métiers, de l'enquête de terrain à l'incubation d'entreprises.", "/expertises/"]
      ],
      ["Nous rejoindre", "/candidature/"]
    )
  );
}
