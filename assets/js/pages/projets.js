// Rubrique Projets (/projets/) : références filtrables par domaine, par province (carte) ou par projet.
// Paramètres d'adresse : ?p=<province> présélectionne une province, ?projet=<index> un projet.
import { DATA } from "../donnees.js";
import { ICO } from "../icones.js";
import { carte, lieCarte, peindreProjet, choixProjet } from "../carte.js";
import { tete, ligneProjet, pubZottle, bande, lienFleche } from "../composants.js";
import { $, esc } from "../outils.js";
import { replierFiltres } from "../animations.js";

/* Blocs de couleur des domaines, en ouverture de page : chacun filtre la liste des références. */
const ICO_DOM = {
  "Études et enquêtes": "chart",
  Entrepreneuriat: "sprout",
  "Assistance technique": "doc",
  "Suivi-évaluation": "target",
  Numérique: "screen",
  "Genre et cohésion sociale": "people"
};
function blocsDomaines(th, nb) {
  return `<section class="blocs blocs--joint"><div class="blocs-grille blocs-grille--${th.length}">${th
    .map((t, i) => {
      const p = DATA.projets.find(x => x.th === t),
        n = nb(t);
      return `<a class="bloc bloc--${i + 1}" href="/projets/#references" data-t="${esc(t)}">${ICO[ICO_DOM[t]] || ""}<h2 class="bloc-t">${esc(t)}</h2><p class="bloc-d">${n} mandat${n > 1 ? "s" : ""}, dont « ${esc(p.t)} ».</p><span class="bloc-l" aria-hidden="true">&#8594;</span></a>`;
    })
    .join("")}</div></section>`;
}

export function pageProjets() {
  const th = ["Tous", ...new Set(DATA.projets.map(p => p.th))];
  const nb = t => (t === "Tous" ? DATA.projets.length : DATA.projets.filter(p => p.th === t).length);
  return (
    tete(`${DATA.projets.length} références, 23 provinces`, "") +
    blocsDomaines(th.slice(1), nb) +
    `
<section class="sec sec--large joint-blanc pt-xl pb-xxl" id="references"><div class="proj proj--3">
<aside class="filtres" aria-label="Filtres des références"><details class="filtres-box" open><summary>Filtrer les références</summary>
<p class="filtres-t">Domaine</p>
<div class="facets" id="pills">${th.map(t => `<button type="button" class="pill facet${t === "Tous" ? " on" : ""}" data-t="${esc(t)}"><span>${esc(t === "Tous" ? "Tous les domaines" : t)}</span><span class="facet-n">${nb(t)}</span></button>`).join("")}</div>
</details></aside>
<div class="liste"><div class="count" id="count" aria-live="polite">${DATA.projets.length} mandats</div><div class="rows" id="plist">${DATA.projets.map((p, i) => ligneProjet(p, false, i)).join("")}</div>
<p class="note">${lienFleche("Cartographie : les projets d'appui à l'entrepreneuriat au Tchad, tous bailleurs confondus", "/cartographie/")}</p></div>
<div class="side"><div class="map-card">${choixProjet("psel", DATA.projets, p => p.t)}${carte("carte-proj")}<p class="map-note" id="pnote" aria-live="polite"></p></div>
${pubZottle()}</div>
</div></section>` +
    `
${bande("Confier un mandat comparable au Tchad", "Nous contacter", "/contact/")}`
  );
}
export function lieProjets(q) {
  const par = new URLSearchParams(q || "");
  let theme = "Tous",
    prov = par.get("p") || "",
    sel = "";
  const draw = () => {
    let l = DATA.projets.map((p, i) => [p, i]);
    if (sel !== "") l = l.filter(([, i]) => i === +sel);
    else {
      l = l.filter(([p]) => theme === "Tous" || p.th === theme);
      if (prov) l = l.filter(([p]) => p.nat || (p.prov || []).includes(prov));
    }
    $("#plist").innerHTML =
      l.map(([p, i]) => ligneProjet(p, false, i)).join("") ||
      '<p class="note">Aucun mandat référencé pour ce filtre.</p>';
    $("#count").innerHTML =
      `${l.length} mandat${l.length > 1 ? "s" : ""}` +
      (prov ? ` · ${esc(prov)}<a href="/projets/" data-clr="p">Retirer la province</a>` : "") +
      (sel !== "" ? `<a href="/projets/" data-clr="s">Revenir à tous les projets</a>` : "");
    document.querySelectorAll("#carte-proj .pv").forEach(p => p.classList.toggle("sel", p.dataset.p === prov));
    peindreProjet("carte-proj", sel === "" ? null : DATA.projets[+sel], "pnote");
  };
  const choisir = i => {
    sel = String(i);
    prov = "";
    $("#psel").value = sel;
    draw();
  };
  $("#pills").addEventListener("click", e => {
    const b = e.target.closest("button");
    if (!b) return;
    document.querySelectorAll("#pills .pill").forEach(x => x.classList.toggle("on", x === b));
    theme = b.dataset.t;
    sel = "";
    $("#psel").value = "";
    draw();
  });
  document.querySelectorAll(".bloc[data-t]").forEach(b =>
    b.addEventListener("click", e => {
      e.preventDefault();
      const pill = [...document.querySelectorAll("#pills .pill")].find(x => x.dataset.t === b.dataset.t);
      if (pill) pill.click();
      document.getElementById("references").scrollIntoView({ behavior: "smooth", block: "start" });
    })
  );
  $("#psel").addEventListener("change", e => {
    sel = e.target.value;
    prov = "";
    draw();
  });
  $("#plist").addEventListener("click", e => {
    const b = e.target.closest(".row-map");
    if (!b) return;
    choisir(b.dataset.i);
    document.getElementById("carte-proj").scrollIntoView({ block: "nearest", behavior: "smooth" });
  });
  $("#count").addEventListener("click", e => {
    const a = e.target.closest("[data-clr]");
    if (!a) return;
    e.preventDefault();
    if (a.dataset.clr === "p") prov = "";
    else {
      sel = "";
      $("#psel").value = "";
    }
    history.replaceState(null, "", "/projets/");
    draw();
  });
  lieCarte("carte-proj", n => {
    prov = prov === n ? "" : n;
    sel = "";
    $("#psel").value = "";
    draw();
  });
  replierFiltres();
  const i0 = par.get("projet");
  if (i0 !== null && DATA.projets[+i0]) choisir(+i0);
  else if (prov) draw();
}
