// Page « Notre histoire » (/histoire/) : les mandats racontés par leurs lieux (content/histoire.json).
// Chaque chiffre vient d'une référence de la page Projets.
import { DATA, HISTOIRE } from "../donnees.js";
import { miniCarte } from "../carte.js";
import { bande, tete } from "../composants.js";
import { esc, typo, ARR } from "../outils.js";

export function pageHistoire() {
  return tete("Sept lieux pour raconter Synergie Sahel.", "De 2019 à 2026, nos mandats vus depuis les endroits où ils se sont joués : une table de ministère, des jardins maraîchers, un bureau de province, des marchés.", 16) + `
<section class="sec pb-xl"><ol class="hi">${HISTOIRE.map(h => `<li class="hi-step">
<div class="hi-an"><span>${esc(h.an)}</span></div>
<div class="hi-body"><h2 class="h2">${esc(h.lieu)}</h2><p>${esc(typo(h.tx))}</p>${h.u ? `<p><a class="link-arrow" href="${h.u[1]}" target="_blank" rel="noopener">${esc(h.u[0])} ${ARR}</a></p>` : ""}
<p class="hi-ch"><b>${esc(typo(h.ch[0]))}</b><span>${esc(typo(h.ch[1]))}</span></p></div>
<div class="hi-fig">${miniCarte(h)}</div></li>`).join("")}</ol></section>
<section class="sec pb-xl"><div class="hi-fin"><h2 class="h2">Ce qui ne change pas d'un mandat à l'autre.</h2>
<p>${typo(`La donnée est collectée sur place, contrôlée, puis remise à ceux qui décident. Les ${DATA.projets.length} références de la page Projets suivent cette règle, de la note de politique nationale au relevé de prix sur un étal.`)}</p>
<p><a class="link-arrow" href="/projets/">Lire les ${DATA.projets.length} références ${ARR}</a> <a class="link-arrow" href="/impact/">Lire les récits d'impact ${ARR}</a></p></div></section>
${bande("Un mandat à confier au Tchad", "Nous contacter", "/contact/")}`;
}
