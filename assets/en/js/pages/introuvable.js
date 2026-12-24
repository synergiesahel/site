// Page introuvable (404.html, et toute adresse inconnue dans le navigateur) : une trame de points, un point manque.
import { ARR } from "../outils.js";
import { mots } from "./accueil.js";

const PAGES = [
  ["Home", "/"],
  ["Expertise", "/en/expertise/"],
  ["Projects", "/en/projects/"],
  ["Project map", "/en/project-map/"],
  ["Impact", "/en/impact/"],
  ["Platforms", "/en/platforms/"],
  ["Team", "/en/team/"],
  ["Contact", "/en/contact/"]
];
export const page404 = () => `<section class="ac hh ab"><div class="ac-in"><div>
<h1 class="oz-titre hh-titre page-title-anchor" tabindex="-1">${mots("This page does not exist")}</h1>
<p class="oz-lede">The address may have changed. You can still reach every section of the site.</p>
<ul class="ab-liens">${PAGES.map(([n, h]) => `<li><a href="${h}">${n} ${ARR}</a></li>`).join("")}</ul></div>
<div class="ab-trame" aria-hidden="true"><i></i></div></div></section>`;
