// Page introuvable (404.html, et toute adresse inconnue dans le navigateur) : une trame de points, un point manque.
import { ARR } from "../outils.js";
import { mots } from "./accueil.js";

const PAGES = [
  ["Accueil", "/"],
  ["Expertises", "/expertises/"],
  ["Projets", "/projets/"],
  ["Cartographie", "/cartographie/"],
  ["Impact", "/impact/"],
  ["Plateformes", "/plateformes/"],
  ["Équipe", "/equipe/"],
  ["Contact", "/contact/"]
];
export const page404 = () => `<section class="ac hh ab"><div class="ac-in"><div>
<h1 class="oz-titre hh-titre page-title-anchor" tabindex="-1">${mots("Cette page n'existe pas")}</h1>
<p class="oz-lede">L'adresse a peut-être changé. Les rubriques du site restent accessibles.</p>
<ul class="ab-liens">${PAGES.map(([n, h]) => `<li><a href="${h}">${n} ${ARR}</a></li>`).join("")}</ul></div>
<div class="ab-trame" aria-hidden="true"><i></i></div></div></section>`;
