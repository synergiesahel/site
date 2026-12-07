// Rubrique Projets (/projets/) : références filtrables par domaine, par province (carte) ou par projet.
// Paramètres d'adresse : ?p=<province> présélectionne une province, ?projet=<index> un projet.
import { DATA } from "../donnees.js";
import { carte, lieCarte, peindreProjet, choixProjet } from "../carte.js";
import { tete, ligneProjet, pubZottle } from "../composants.js";
import { $, esc, ARR } from "../outils.js";

export function pageProjets() {
  const th = ["Tous", ...new Set(DATA.projets.map(p => p.th))];
  return tete(`${DATA.projets.length} références, 23 provinces.`, "Filtrez par domaine, choisissez un projet pour voir ses provinces sur la carte, ou cliquez sur une province pour lire les mandats qui y ont été conduits.") + `
<section class="sec pb-xxl"><div class="proj">
<div><div class="pills" id="pills">${th.map(t => `<button class="pill${t === "Tous" ? " on" : ""}" data-t="${esc(t)}">${esc(t)}</button>`).join("")}</div>
<div class="count" id="count" aria-live="polite">${DATA.projets.length} mandats</div><div class="rows" id="plist">${DATA.projets.map((p, i) => ligneProjet(p, false, i)).join("")}</div>
<p class="note"><a class="link-arrow" href="/cartographie/">Cartographie : les projets d'appui à l'entrepreneuriat au Tchad, tous bailleurs confondus ${ARR}</a></p></div>
<div class="side"><div class="map-card">${choixProjet("psel", DATA.projets, p => p.t)}${carte("carte-proj")}<p class="map-note" id="pnote" aria-live="polite"></p></div>
${pubZottle()}</div>
</div></section>`;
}
export function lieProjets(q) {
  const par = new URLSearchParams(q || "");
  let theme = "Tous", prov = par.get("p") || "", sel = "";
  const draw = () => {
    let l = DATA.projets.map((p, i) => [p, i]);
    if (sel !== "") l = l.filter(([, i]) => i === +sel);
    else {
      l = l.filter(([p]) => theme === "Tous" || p.th === theme);
      if (prov) l = l.filter(([p]) => p.nat || (p.prov || []).includes(prov));
    }
    $("#plist").innerHTML = l.map(([p, i]) => ligneProjet(p, false, i)).join("") || '<p class="note">Aucun mandat référencé pour ce filtre.</p>';
    $("#count").innerHTML = `${l.length} mandat${l.length > 1 ? "s" : ""}` + (prov ? ` · ${esc(prov)}<a href="/projets/" data-clr="p">Retirer la province</a>` : "") + (sel !== "" ? `<a href="/projets/" data-clr="s">Revenir à tous les projets</a>` : "");
    document.querySelectorAll("#carte-proj .pv").forEach(p => p.classList.toggle("sel", p.dataset.p === prov));
    peindreProjet("carte-proj", sel === "" ? null : DATA.projets[+sel], "pnote");
  };
  const choisir = i => { sel = String(i); prov = ""; $("#psel").value = sel; draw(); };
  $("#pills").addEventListener("click", e => {
    const b = e.target.closest("button"); if (!b) return;
    document.querySelectorAll("#pills .pill").forEach(x => x.classList.toggle("on", x === b));
    theme = b.dataset.t; sel = ""; $("#psel").value = ""; draw();
  });
  $("#psel").addEventListener("change", e => { sel = e.target.value; prov = ""; draw(); });
  $("#plist").addEventListener("click", e => { const b = e.target.closest(".row-map"); if (!b) return; choisir(b.dataset.i); document.getElementById("carte-proj").scrollIntoView({ block: "nearest", behavior: "smooth" }); });
  $("#count").addEventListener("click", e => { const a = e.target.closest("[data-clr]"); if (!a) return; e.preventDefault(); if (a.dataset.clr === "p") prov = ""; else { sel = ""; $("#psel").value = ""; } history.replaceState(null, "", "/projets/"); draw(); });
  lieCarte("carte-proj", n => { prov = prov === n ? "" : n; sel = ""; $("#psel").value = ""; draw(); });
  const i0 = par.get("projet"); if (i0 !== null && DATA.projets[+i0]) choisir(+i0); else if (prov) draw();
}
