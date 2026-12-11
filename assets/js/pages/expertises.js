// Rubrique Expertises (/expertises/) et page détaillée de chaque expertise (/expertises/<slug>/).
import { DATA } from "../donnees.js";
import { ICO } from "../icones.js";
import { bande, tete, ligneProjet } from "../composants.js";
import { esc, ARR } from "../outils.js";

export function pageExpertises() {
  return tete("Nos domaines d'expertise.", "Nous réunissons trois savoir-faire : la conduite d'opérations de terrain à grande échelle, l'analyse économique et l'ingénierie des données.") + `
<section class="blocs"><div class="blocs-grille">${DATA.expertises.map((e, i) => `<a class="bloc bloc--${i + 1}" href="/expertises/${e.s}/">${ICO[["chart","sprout","doc","target","screen","people"][i]]}<h2 class="bloc-t">${esc(e.k)}</h2><p class="bloc-d">${esc(e.d)}</p><p class="bloc-tags">${e.tags.map(esc).join(" · ")}</p><span class="bloc-l" aria-hidden="true">&#8594;</span></a>`).join("")}</div></section>
<div class="pt-xl"></div>
<section class="blocs blocs--titre" aria-labelledby="t-methode"><div class="sec"><h2 class="h2 h2--sec" id="t-methode">Méthode</h2></div><div class="blocs-grille blocs-grille--4">${DATA.how.map((h, i) => `<div class="bloc bloc--chiffre bloc--fixe bloc--${i + 1}">${ICO[["route","people","clock","person"][i]] || ""}<span class="bloc-n">${esc(h.b)}</span><h3 class="bloc-t bloc-t--petit">${esc(h.t)}</h3><p class="bloc-d">${esc(h.d)}</p></div>`).join("")}</div></section>
<section class="sec band band--rouille pb-xl"><div class="split">
<div><h2 class="split-title">Des engagements de protection sur chaque terrain</h2></div>
<div><p class="split-lede">Politique de prévention de l'exploitation, des abus et du harcèlement sexuels (EAS/HS), mécanisme de gestion des plaintes, consentement éclairé et protection des données des répondants. Nos enquêteurs sont formés et signent un code de conduite avant chaque déploiement.</p>
<p class="note"><a class="link-arrow" href="/contact/">Demander nos politiques ${ARR}</a></p></div>
</div></section>` + `
${bande("Soumettre un besoin d'enquête ou d'accompagnement", "Nous contacter", "/contact/")}`;
}

const projetsDe = e => DATA.projets.filter(p => p.th === e.th);
const icoDe = e => ICO[["chart", "sprout", "doc", "target", "screen", "people"][DATA.expertises.indexOf(e)]] || "";
export function pageExpertise(e) {
  const l = projetsDe(e);
  const zones = [...new Set(l.flatMap(p => p.prov || []))].sort((a, b) => a.localeCompare(b, "fr"));
  return tete(esc(e.h1), esc(e.d), 20) + `
<section class="sec pb-xl"><div class="row-tags">${e.tags.map(esc).join(" · ")}</div></section>
${l.length ? `<section class="sec pb-xl">
<div class="head"><div><h2 class="h2">${l.length} mandat${l.length > 1 ? "s" : ""} de référence</h2></div><a class="link-arrow" href="/projets/">Toutes les références ${ARR}</a></div>
<div class="rows">${l.map(p => ligneProjet(p, false)).join("")}</div>
${zones.length ? `<p class="note">Provinces concernées : ${zones.map(esc).join(", ")}.</p>` : ""}
</section>` : ""}
<section class="sec pb-xxl">
<h2 class="h2 h2--sec">Autres expertises</h2>
<div class="rows">${DATA.expertises.filter(x => x !== e).map(x => `<a class="row row--compact has-ico" href="/expertises/${x.s}/">${icoDe(x)}<div><div class="row-title">${esc(x.k)}</div><div class="row-desc">${esc(x.t)}</div></div><span class="row-arrow" aria-hidden="true">&#8594;</span></a>`).join("")}</div>
</section>
${bande(`Un besoin en ${esc(e.k.toLowerCase())} au Tchad ?`, "Nous contacter", "/contact/")}`;
}
