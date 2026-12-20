// Rubrique Expertises (/expertises/) et page détaillée de chaque expertise (/expertises/<slug>/).
import { DATA } from "../donnees.js";
import { ICO } from "../icones.js";
import { bande, tete, ligneProjet, enteteSection, lienFleche, ligne } from "../composants.js";
import { esc } from "../outils.js";
import { carteMuette } from "../carte.js";

export function pageExpertises() {
  return (
    tete(
      "Nos domaines d'expertise.",
      "Nous réunissons trois savoir-faire : la conduite d'opérations de terrain à grande échelle, l'analyse économique et l'ingénierie des données."
    ) +
    `
<section class="blocs blocs--chaine meca" aria-label="Domaines d'expertise"><div class="blocs-grille">${DATA.expertises.map((e, i) => `<a class="bloc bloc--${i + 1}" style="--d:${(i % 3) * 140 + Math.floor(i / 3) * 260}ms" href="/expertises/${e.s}/">${ICO[["chart", "sprout", "doc", "target", "screen", "people"][i]]}<h2 class="bloc-t">${esc(e.k)}</h2><p class="bloc-d">${esc(e.d)}</p><p class="bloc-tags">${e.tags.map(esc).join(" · ")}</p><span class="bloc-l" aria-hidden="true">&#8594;</span></a>`).join("")}</div></section>
<section class="blocs blocs--chaine meca methode" aria-labelledby="t-methode"><div class="mt-grille">
<div class="mt-panneau"><h2 class="mt-titre" id="t-methode">Méthode</h2><div class="mt-carte">${carteMuette()}</div></div>
<div class="mt-pile">${DATA.how.map((h, i) => `<div class="mt-rang mt-rang--${i + 1}" style="--d:${300 + i * 170}ms"><span class="mt-n" data-compteur="${esc(h.b)}">${esc(h.b)}</span><div class="mt-x"><h3 class="mt-t">${esc(h.t)}</h3><p class="mt-d">${esc(h.d)}</p></div></div>`).join("")}</div>
</div></section>
<section class="sec band band--rouille pb-xl"><div class="split">
<div><h2 class="split-title">Des engagements de protection sur chaque terrain</h2></div>
<div><p class="split-lede">Politique de prévention de l'exploitation, des abus et du harcèlement sexuels (EAS/HS), mécanisme de gestion des plaintes, consentement éclairé et protection des données des répondants. Nos enquêteurs sont formés et signent un code de conduite avant chaque déploiement.</p>
<p class="note">${lienFleche("Demander nos politiques", "/contact/")}</p></div>
</div></section>` +
    `
${bande("Soumettre un besoin d'enquête ou d'accompagnement", "Nous contacter", "/contact/")}`
  );
}

const projetsDe = e => DATA.projets.filter(p => p.th === e.th);
const icoDe = e => ICO[["chart", "sprout", "doc", "target", "screen", "people"][DATA.expertises.indexOf(e)]] || "";
export function pageExpertise(e) {
  const l = projetsDe(e);
  const zones = [...new Set(l.flatMap(p => p.prov || []))].sort((a, b) => a.localeCompare(b, "fr"));
  return (
    tete(esc(e.h1), esc(e.d), 20) +
    `
<section class="sec pb-xl"><div class="row-tags">${e.tags.map(esc).join(" · ")}</div></section>
${
  l.length
    ? `<section class="sec pb-xl">
${enteteSection(`${l.length} mandat${l.length > 1 ? "s" : ""} de référence`, lienFleche("Toutes les références", "/projets/"))}
<div class="rows">${l.map(p => ligneProjet(p, false)).join("")}</div>
${zones.length ? `<p class="note">Provinces concernées : ${zones.map(esc).join(", ")}.</p>` : ""}
</section>`
    : ""
}
<section class="sec pb-xxl">
<h2 class="h2 h2--sec">Autres expertises</h2>
<div class="rows">${DATA.expertises
      .filter(x => x !== e)
      .map(x =>
        ligne({ h: `/expertises/${x.s}/`, variante: "compact", ico: icoDe(x), titre: esc(x.k), desc: esc(x.t) })
      )
      .join("")}</div>
</section>
${bande(`Un besoin en ${esc(e.k.toLowerCase())} au Tchad ?`, "Nous contacter", "/contact/")}`
  );
}
