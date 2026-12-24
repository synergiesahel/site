// Page « Notre histoire » (/histoire/) : les mandats racontés par leurs lieux (src/data/histoire.json).
// Chaque chiffre vient d'une référence de la page Projets.
import { HISTOIRE } from "../donnees.js";
import { miniCarte } from "../carte.js";
import { bande, tete, lienFleche } from "../composants.js";
import { esc, typo } from "../outils.js";

export function pageHistoire() {
  return (
    tete(
      "Our path since 2019.",
      "Since 2019, our assignments seen from the places where they happened: a table in a ministry, market gardens, a provincial office, markets.",
      16
    ) +
    `
<section class="sec pb-xl"><ol class="hi">${HISTOIRE.map(
      h => `<li class="hi-step">
<div class="hi-an"><span>${esc(h.an)}</span></div>
<div class="hi-body"><h2 class="h2">${esc(h.lieu)}</h2><p>${esc(typo(h.tx))}</p>${h.u ? `<p>${lienFleche(esc(h.u[0]), h.u[1], { externe: true })}</p>` : ""}
<p class="hi-ch"><b>${esc(typo(h.ch[0]))}</b><span>${esc(typo(h.ch[1]))}</span></p></div>
<div class="hi-fig">${miniCarte(h)}</div></li>`
    ).join("")}</ol></section>
<section class="sec pb-xl"><div class="hi-fin"><h2 class="h2">Our commitments</h2>
<p>${typo(`Data is collected on site, checked, then handed to those who decide. The references on the Projects page follow this rule, from the national policy paper to the price recorded at a market stall.`)}</p>
<p>${lienFleche("Read our references", "/en/projects/")} ${lienFleche("Read the impact stories", "/en/impact/")}</p></div></section>
${bande("Do you have an assignment in Chad?", "Contact us", "/en/contact/")}`
  );
}
