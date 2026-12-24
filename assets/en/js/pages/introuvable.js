// Page introuvable (404.html, et toute adresse inconnue dans le navigateur).
import { tete, bande, ligne } from "../composants.js";

export function page404() {
  return (
    tete(
      "Page not found.",
      "This address does not match any page on the site. You can still reach every section from the menu.",
      16
    ) +
    `
<section class="sec pb-xxl"><div class="rows">${[
      ["Home", "/"],
      ["Expertise", "/en/expertise/"],
      ["Projects", "/en/projects/"],
      ["Impact", "/en/impact/"],
      ["Platforms", "/en/platforms/"],
      ["Team", "/en/team/"],
      ["Contact", "/en/contact/"]
    ]
      .map(([n, h]) => ligne({ h, variante: "compact", titre: n }))
      .join("")}</div></section>` +
    `
${bande("A question about our work?", "Contact us", "/en/contact/")}`
  );
}
