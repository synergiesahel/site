// Page d'accueil (/).
import { DATA, PLATS } from "../donnees.js";
import { ICO } from "../icones.js";
import { carte, lieCarte } from "../carte.js";
import { bande, ligneProjet } from "../composants.js";
import { blocImpactAccueil } from "./impact.js";
import { esc, ARR, SYNEX } from "../outils.js";

export function pageHome() {
  const f = DATA.projets.filter(p => p.feat).slice(0, 4);
  return `
<section class="hero">
<div class="hero-inner">
<span class="badge"><i aria-hidden="true"></i>Cabinet de conseil et bureau d'études · N'Djaména, Tchad</span>
<h1 class="hero-title page-title-anchor" tabindex="-1">Des données de terrain aux <span class="brush">décisions</span>.</h1>
<div class="hero-grid">
<p class="hero-lede">Synergie Sahel conçoit, déploie et évalue des programmes de développement dans les 23 provinces du Tchad : études et enquêtes, incubation, assistance technique et plateformes de données, pour les bailleurs et les institutions qui attendent des résultats vérifiables.</p>
<div class="hero-actions"><a class="btn btn-primary" href="/projets/">Voir nos références ${ARR}</a><a class="btn btn-ghost" href="/contact/">Discuter d'un mandat</a></div>
</div></div></section>
<section class="sec pb-xl map-section"><div class="map-card"><div class="map-grid">
<div>${carte("carte-home")}</div>
<div>
<div class="eyebrow">Couverture</div>
<p class="map-headline">Présents dans les 23 provinces, depuis quatre bureaux.</p>
<div class="stats">
<div class="stat"><span class="stat-num">23</span><span class="stat-label">provinces couvertes par nos mandats</span></div>
<div class="stat"><span class="stat-num">36+</span><span class="stat-label">mandats réalisés depuis 2018 pour des bailleurs institutionnels</span></div>
<div class="stat"><span class="stat-num">15 000+</span><span class="stat-label">bénéficiaires directs</span></div>
<div class="stat"><span class="stat-num">4</span><span class="stat-label">bureaux : N'Djaména, Sarh, Abéché, Am-Timan</span></div>
</div>
<p class="note"><a class="link-arrow" href="/projets/">Les mandats par province ${ARR}</a></p>
</div></div></div></section>
<section class="sec pb-xl">
<div class="head"><div><div class="eyebrow">Expertises</div><h2 class="h2">Six métiers, une même exigence de terrain.</h2></div><a class="link-arrow" href="/expertises/">Le détail des expertises ${ARR}</a></div>
<div class="rows">${DATA.expertises.map((e, i) => `<a class="row row--compact has-ico" href="/expertises/${e.s}/">${ICO[["chart","sprout","doc","target","screen","people"][i]]}<div><div class="row-title">${esc(e.k)}</div><div class="row-desc">${esc(e.t)}</div></div><span class="row-arrow" aria-hidden="true">&#8594;</span></a>`).join("")}</div>
</section>
<section class="sec pb-xl">
<div class="eyebrow eyebrow--sec">Résultats depuis 2018</div>
<div class="reach">
<div><div class="reach-num reach-num--accent">1 500+</div><div class="reach-title">jeunes entrepreneurs accompagnés</div></div>
<div><div class="reach-num">8 000+</div><div class="reach-title">femmes formées ou accompagnées</div></div>
<div><div class="reach-num">500+</div><div class="reach-title">entreprises créées ou formalisées</div></div>
</div>
<p class="note">Chiffres tirés de nos rapports de fin de mission.</p>
</section>
${blocImpactAccueil()}
<section class="sec pb-xl">
<div class="head"><div><div class="eyebrow">Références</div><h2 class="h2">Quatre mandats en cours ou récents.</h2></div><a class="link-arrow" href="/projets/">Toutes les références ${ARR}</a></div>
<div class="rows">${f.map(p => ligneProjet(p, true)).join("")}</div>
</section>
<section class="sec pb-xl">
<div class="head"><div><div class="eyebrow">Plateformes</div><h2 class="h2">Quatre outils conçus à N'Djaména.</h2></div><a class="link-arrow" href="/plateformes/">Les plateformes ${ARR}</a></div>
<a class="row row--lead has-ico" href="${SYNEX}">${ICO.target}<div><div class="row-title">Synex, la veille des conflits</div><div class="row-desc">Logone Oriental, Mandoul et Moyen-Chari sous veille continue : 378 événements recensés par le CRASH depuis novembre 2021, géolocalisés au village, avec la cartographie des services de prise en charge des VBG.</div></div><span class="arrow-circle" aria-hidden="true">&#8594;</span></a>
<div class="rows">${PLATS.slice(1).map(p => `<a class="row row--compact has-ico" href="${p.l[2] ? p.l[1] : "/plateformes/"}">${ICO[p.ic]}<div><div class="row-title">${esc(p.k.split(" · ")[0])}</div><div class="row-desc">${esc(p.t)}</div></div><span class="row-arrow" aria-hidden="true">&#8594;</span></a>`).join("")}</div>
</section>
<section class="sec pb-xxl">
<div class="eyebrow eyebrow--sec">Ils nous font confiance</div>
<div class="funders">${DATA.funders.map(x => `<div><b>${esc(x[0])}</b><span>${esc(x[1])}</span></div>`).join("")}</div>
</section>
${bande("Un programme à concevoir, une enquête à conduire, un dispositif à évaluer ?", "Nous contacter", "/contact/")}`;
}

/** Comportements de l'accueil : survol et clic sur la carte. */
export const lieAccueil = () => lieCarte("carte-home");
