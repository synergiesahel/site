// Page introuvable (404.html, et toute adresse inconnue dans le navigateur).
import { tete, bande } from "../composants.js";

export function page404() {
  return tete("Page introuvable.", "Cette adresse ne correspond à aucune page du site. Les rubriques restent accessibles depuis le menu.", 16) + `
<section class="sec pb-xxl"><div class="rows">${[["Accueil", "/"], ["Expertises", "/expertises/"], ["Projets", "/projets/"], ["Impact", "/impact/"], ["Plateformes", "/plateformes/"], ["Équipe", "/equipe/"], ["Contact", "/contact/"]].map(([n, h]) => `<a class="row row--compact" href="${h}"><div><div class="row-title">${n}</div></div><span class="row-arrow" aria-hidden="true">&#8594;</span></a>`).join("")}</div></section>` + `
${bande("Une question sur nos missions ?", "Nous contacter", "/contact/")}`;
}
