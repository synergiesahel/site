// Rubrique Expertises (/expertises/) et page détaillée de chaque expertise (/expertises/<slug>/).
import { DATA } from "../donnees.js";
import { ICO } from "../icones.js";
import { bande, tete, ligneProjet } from "../composants.js";
import { esc, ARR } from "../outils.js";

export function pageExpertises() {
  return tete("Concevoir, mesurer, accompagner.", "Nous réunissons trois savoir-faire : la conduite d'opérations de terrain à grande échelle, l'analyse économique et l'ingénierie des données.") + `
<section class="sec pb-xl"><div class="rows">${DATA.expertises.map((e, i) => `<a class="row has-ico" href="/expertises/${e.s}/">${ICO[["chart","sprout","doc","target","screen","people"][i]]}<div><h2 class="row-title">${esc(e.k)}</h2><div class="row-desc">${esc(e.d)}</div><div class="row-tags">${e.tags.map(esc).join(" · ")}</div></div><span class="row-arrow" aria-hidden="true">&#8594;</span></a>`).join("")}</div></section>
<section class="sec pb-xl">
<div class="eyebrow eyebrow--sec">Méthode</div>
<div class="thresholds">${DATA.how.map((h, i) => `<div class="th th--plain">${ICO[["route","people","clock","person"][i]] || ""}<div class="th-num">${esc(h.b)}</div><div class="th-name">${esc(h.t)}</div><p class="th-desc">${esc(h.d)}</p></div>`).join("")}</div>
</section>
<section class="sec pb-xxl"><div class="split">
<div><div class="eyebrow">Sauvegarde</div><h2 class="split-title">Des engagements de protection sur chaque terrain.</h2></div>
<div><p class="split-lede">Politique de prévention de l'exploitation, des abus et du harcèlement sexuels (EAS/HS), mécanisme de gestion des plaintes, consentement éclairé et protection des données des répondants. Nos enquêteurs sont formés et signent un code de conduite avant chaque déploiement.</p>
<p class="note"><a class="link-arrow" href="/contact/">Demander nos politiques ${ARR}</a></p></div>
</div></section>`;
}

const projetsDe = e => DATA.projets.filter(p => p.th === e.th);
const icoDe = e => ICO[["chart", "sprout", "doc", "target", "screen", "people"][DATA.expertises.indexOf(e)]] || "";
export function pageExpertise(e) {
  const l = projetsDe(e);
  const zones = [...new Set(l.flatMap(p => p.prov || []))].sort((a, b) => a.localeCompare(b, "fr"));
  return tete(esc(e.h1), esc(e.d), 20) + `
<section class="sec pb-xl"><div class="row-tags">${e.tags.map(esc).join(" · ")}</div></section>
${l.length ? `<section class="sec pb-xl">
<div class="head"><div><div class="eyebrow">Références</div><h2 class="h2">${l.length} mandat${l.length > 1 ? "s" : ""} de référence.</h2></div><a class="link-arrow" href="/projets/">Toutes les références ${ARR}</a></div>
<div class="rows">${l.map(p => ligneProjet(p, false)).join("")}</div>
${zones.length ? `<p class="note">Provinces concernées : ${zones.map(esc).join(", ")}.</p>` : ""}
</section>` : ""}
<section class="sec pb-xxl">
<div class="eyebrow eyebrow--sec">Autres expertises</div>
<div class="rows">${DATA.expertises.filter(x => x !== e).map(x => `<a class="row row--compact has-ico" href="/expertises/${x.s}/">${icoDe(x)}<div><div class="row-title">${esc(x.k)}</div><div class="row-desc">${esc(x.t)}</div></div><span class="row-arrow" aria-hidden="true">&#8594;</span></a>`).join("")}</div>
</section>
${bande(`Un besoin en ${esc(e.k.toLowerCase())} au Tchad ?`, "Nous contacter", "/contact/")}`;
}
