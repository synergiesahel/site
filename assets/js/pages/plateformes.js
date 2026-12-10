// Rubrique Plateformes (/plateformes/).
import { PLATS } from "../donnees.js";
import { ICO } from "../icones.js";
import { tete, bande } from "../composants.js";
import { esc, ARR, SYNEX } from "../outils.js";

export function pagePlateformes() {
  return tete("Nos plateformes numériques.", "Des plateformes conçues à N'Djaména. Zottle et HUB JEUNE ont été développées par notre équipe Données et IA et testées sur nos propres mandats avant d'être proposées à nos partenaires. Le Chad Conflict and Violence Tracker met en forme les données du CRASH sur les conflits et les services de prise en charge des VBG dans le Tchad méridional.", 18) +
  PLATS.map(p => `<section class="sec"><div class="plat split">
<div><div class="plat-head">${ICO[p.ic]}<div class="eyebrow">${esc(p.k)}</div></div><h2 class="split-title" style="max-width:20ch">${esc(p.t)}</h2><p class="split-lede">${esc(p.d)}</p>
<ul class="pts">${p.pts.map(x => `<li>${esc(x)}</li>`).join("")}</ul>
<a class="btn ${p.l[1] === SYNEX ? "btn-primary" : "btn-ghost"}" href="${p.l[1]}"${p.l[2] && p.l[1] !== SYNEX ? ' target="_blank" rel="noopener"' : ""}>${esc(p.l[0])} ${ARR}</a></div>
<div><div class="plat-ctx">${esc(p.ctx)}</div><div class="stats">${p.kpi.map(k => `<div class="stat"><span class="stat-num">${esc(k[0])}</span><span class="stat-label">${esc(k[1])}</span></div>`).join("")}</div></div>
</div></section>`).join("") + '<div class="pb-xl"></div>' + `
${bande("Déployer une collecte de données dans les provinces", "Nous contacter", "/contact/")}`;
}
