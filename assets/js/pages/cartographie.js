// Cartographie de l'appui à l'entrepreneuriat (/cartographie/), appelée CORDIS Entrepreneuriat dans le code.
// Registre filtrable (src/data/cartographie.json), lecture par province, carte qui suit les filtres,
// exports PNG, SVG et CSV. Paramètres d'adresse : ?p=<province>, ?projet=<index>.
import { CORDIS, CORDIS_MAJ, DOMS } from "../donnees.js";
import { MAP } from "../carte-tchad.js";
import { carteGen, lieCarte, peindreProjet, choixProjet } from "../carte.js";
import { bande, tete, pubZottle, enteteSection } from "../composants.js";
import { $, esc, typo } from "../outils.js";
import { replierFiltres } from "../animations.js";

/* Champs d'une fiche : voir docs/contenu.md, section « cartographie.json ». */
const tyC = t =>
  typo(t).replace(
    /(\d) (millions?|milliards?|USD|EUR|FCFA|MPME|jeunes|personnes|projets|provinces|ans|OSC|bénéficiaires)/g,
    "$1 $2"
  );
const cNom = p => p.s || p.t;
const cLocal = n => CORDIS.filter(p => !p.nat && (p.prov || []).includes(n));
const cNat = CORDIS.filter(p => p.nat).length;
const cProvs = new Set(CORDIS.flatMap(p => p.prov || []));
const cBailleurs = [...new Set(CORDIS.flatMap(p => p.b))].sort((a, b) => a.localeCompare(b, "fr"));
const ST_CLS = { "En cours": "s-on", Achevé: "s-end", "En préparation": "s-prep" };

const cCompte = (l, f) => {
  const m = new Map();
  l.forEach(p => f(p).forEach(k => m.set(k, (m.get(k) || 0) + 1)));
  return [...m].sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0], "fr"));
};
const cBarres = (l, max) =>
  `<ul class="bars">${l.map(([k, n]) => `<li><span class="bars-k">${esc(k)}</span><span class="bars-b"><i style="width:${Math.round((n / max) * 100)}%"></i></span><span class="bars-n">${n}</span></li>`).join("")}</ul>`;
function ficheCordis(p, i) {
  return `<article class="news-row pr cx">
<div class="news-date">${esc(p.an ? typo(p.an) : "Période non publiée")}</div>
<div><div class="cx-top"><span class="cx-st ${ST_CLS[p.st] || "s-na"}">${esc(p.st)}</span>${p.ss ? '<a class="cx-ss" href="/projets/">Mandat Synergie Sahel</a>' : ""}</div>
<h3 class="news-title">${p.s ? esc(p.s) : esc(p.t)}</h3>${p.s ? `<p class="cx-long">${esc(p.t)}</p>` : ""}
<p class="news-desc">${esc(tyC(p.d))}</p>
${p.m ? `<p class="news-res">${esc(tyC(p.m))}</p>` : ""}
<dl class="cx-dl"><div><dt>Bailleurs</dt><dd>${esc(p.b.join(", "))}</dd></div>${p.op ? `<div><dt>Mise en œuvre</dt><dd>${esc(p.op)}</dd></div>` : ""}<div><dt>Zone</dt><dd>${esc(tyC(p.zo || ""))}</dd></div>${p.c ? `<div><dt>Cibles</dt><dd>${esc(tyC(p.c))}</dd></div>` : ""}<div><dt>Domaines</dt><dd>${esc(p.dm.join(", "))}</dd></div>${p.ct ? `<div><dt>Contact</dt><dd>${esc(typo(p.ct[0]))} · <a class="cx-src" href="${esc(p.ct[1])}" target="_blank" rel="noopener">page source<span aria-hidden="true"> &#8599;</span></a></dd></div>` : ""}</dl>
<div class="news-meta"><b>${esc(p.ty)}</b> · ${p.src.map(s => `<a class="cx-src" href="${esc(s[1])}" target="_blank" rel="noopener">${esc(s[0])}<span aria-hidden="true"> &#8599;</span></a>`).join(" · ")}</div>
<button class="row-map" type="button" data-i="${i}" aria-label="Localiser ${esc(cNom(p))} sur la carte">Localiser</button></div><span></span></article>`;
}
/* Lecture d'une province : projets qui la nomment, bailleurs, domaines */
function ficheProvince(n) {
  const l = cLocal(n),
    dom = cCompte(l, p => p.dm),
    ba = cCompte(l, p => p.b);
  /* Deux provinces au même nombre de projets ont le même rang. */
  const nombres = Object.keys(MAP.paths).map(k => cLocal(k).length),
    pos = nombres.filter(x => x > l.length).length + 1,
    exaequo = nombres.filter(x => x === l.length).length > 1;
  return `<div class="pv-card"><div class="pv-head"><h3 class="h3">${esc(n)}</h3><p>${typo(l.length ? `${l.length} projet${l.length > 1 ? "s" : ""} nomme${l.length > 1 ? "nt" : ""} cette province, au ${pos}${pos === 1 ? "er" : "e"} rang sur 23${exaequo ? " à égalité" : ""}. ${cNat} programmes nationaux ou régionaux s'y ajoutent.` : `Aucun projet du registre ne nomme cette province. ${cNat} programmes nationaux ou régionaux la couvrent en principe.`)}</p></div>
${
  l.length
    ? `<div class="pv-cols"><div><h4>Domaines</h4>${cBarres(dom, l.length)}</div><div><h4>Bailleurs</h4>${cBarres(ba.slice(0, 7), l.length)}</div></div>
<h4>Projets</h4><ul class="pv-list">${l.map(p => `<li><button type="button" class="row-map" data-i="${CORDIS.indexOf(p)}">${esc(cNom(p))}</button><span>${esc(p.st)} · ${esc(p.b.join(", "))}${p.m ? " · " + esc(tyC(p.m)) : ""}</span></li>`).join("")}</ul>`
    : ""
}</div>`;
}
export function pageCordis() {
  const types = [...new Set(CORDIS.map(p => p.ty))],
    sts = ["Tous", ...new Set(CORDIS.map(p => p.st))];
  const provs = Object.keys(MAP.paths).sort((a, b) => a.localeCompare(b, "fr"));
  const dom = cCompte(CORDIS, p => p.dm),
    ba = cCompte(CORDIS, p => p.b),
    st = cCompte(CORDIS, p => [p.st]);
  const rang = Object.keys(MAP.paths)
    .map(k => [k, cLocal(k).length])
    .sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0], "fr"));
  const vides = rang.filter(r => !r[1]).map(r => r[0]),
    flou = CORDIS.filter(p => !p.nat && !(p.prov || []).length).length;
  return (
    tete(
      "Cartographie de l'appui à l'entrepreneuriat.",
      `Qui finance quoi, où et jusqu'à quand : les projets et dispositifs qui appuient l'entrepreneuriat et le secteur privé au Tchad, dont les projets agricoles et d'élevage à composante entreprise, avec leur bailleur, leur montant publié, leur zone et le lien vers la source.`,
      16
    ) +
    `
<section class="blocs"><div class="blocs-grille">
<div class="bloc bloc--chiffre bloc--1"><span class="bloc-n">${CORDIS.length}</span><p class="bloc-d">projets et dispositifs recensés</p></div>
<div class="bloc bloc--chiffre bloc--4"><span class="bloc-n">${cBailleurs.length}</span><p class="bloc-d">bailleurs et institutions de financement</p></div>
<div class="bloc bloc--chiffre bloc--5"><span class="bloc-n">${cProvs.size}/23</span><p class="bloc-d">provinces nommées par au moins une source</p></div>
</div></section>
<div class="pt-xl"></div>
<section class="sec sec--large pb-xl"><div class="proj proj--3">
<aside class="filtres" aria-label="Filtres du registre"><details class="filtres-box" open><summary>Filtrer</summary>
<label class="fld"><span>Recherche</span><input id="cx-q" type="search" placeholder="Sigle, bailleur, ville, filière" autocomplete="off"></label>
<p class="filtres-t">Domaine</p>
<div class="facets" id="cx-d">${["", ...DOMS].map(t => `<button type="button" class="pill facet${t ? "" : " on"}" data-t="${esc(t)}"><span>${esc(t || "Tous les domaines")}</span><span class="facet-n">${t ? CORDIS.filter(p => p.dm.includes(t)).length : CORDIS.length}</span></button>`).join("")}</div>
<p class="filtres-t">Statut</p>
<div class="facets" id="cx-st">${sts.map(t => `<button type="button" class="pill facet${t === "Tous" ? " on" : ""}" data-t="${esc(t)}"><span>${esc(t === "Tous" ? "Tous les statuts" : t)}</span><span class="facet-n">${t === "Tous" ? CORDIS.length : CORDIS.filter(p => p.st === t).length}</span></button>`).join("")}</div>
<label class="fld"><span>Bailleur</span><select id="cx-b"><option value="">Tous les bailleurs</option>${cBailleurs.map(b => `<option>${esc(b)}</option>`).join("")}</select></label>
<label class="fld"><span>Type d'appui</span><select id="cx-ty"><option value="">Tous les types</option>${types.map(t => `<option>${esc(t)}</option>`).join("")}</select></label>
<label class="fld"><span>Province</span><select id="cx-pv"><option value="">Toutes les provinces</option>${provs.map(t => `<option>${esc(t)}</option>`).join("")}</select></label>
<button type="button" class="row-map" id="cx-raz">Tout effacer</button>
</details></aside>
<div class="liste">
<h2 class="count" id="cx-count" aria-live="polite">${CORDIS.length} projets</h2>
<div id="cx-prov"></div>
<div class="rows" id="cx-list">${CORDIS.map(ficheCordis).join("")}</div>
</div>
<div class="side">
<div class="map-card">${choixProjet("cx-p", CORDIS, cNom)}
${carteGen("carte-cordis", n => cLocal(n).length, `<span><span class="ld ld-1"></span>1 projet</span><span><span class="ld ld-2"></span>2 ou 3</span><span><span class="ld ld-3"></span>4 et plus</span>`, "Carte des 23 provinces du Tchad avec le nombre de projets du registre qui les nomment, selon les filtres choisis")}
<p class="map-note" id="cx-note" aria-live="polite"></p>
<div class="map-dl"><button type="button" class="btn btn-ghost" id="cx-png" aria-label="Télécharger la carte (PNG)">Carte (PNG)</button><button type="button" class="btn btn-ghost" id="cx-svg" aria-label="Télécharger la carte au format SVG">SVG</button><button type="button" class="btn btn-ghost" id="cx-csv" aria-label="Télécharger les données (CSV) de la sélection">Données (CSV)</button></div></div>
${pubZottle()}
</div>
</div></section>
<section class="sec band band--tint pb-xl">${enteteSection("Principaux enseignements du registre")}
<div class="cx-ana">
<div><h3 class="h3">Par domaine</h3>${cBarres(dom, CORDIS.length)}<p class="note">${typo("Un projet peut relever de plusieurs domaines.")}</p></div>
<div><h3 class="h3">Par bailleur</h3>${cBarres(ba.slice(0, 8), ba[0][1])}<p class="note">${typo(`Les huit premiers sur ${ba.length}. Un projet cofinancé compte pour chacun de ses bailleurs.`)}</p></div>
<div><h3 class="h3">Par province</h3>${cBarres(rang.filter(r => r[1]).slice(0, 8), rang[0][1])}<p class="note">${typo(`Provinces les plus souvent nommées. ${vides.length ? "Aucune source ne nomme ces provinces : " + vides.join(", ") + "." : "Toutes les provinces sont nommées au moins une fois."}`)}</p></div>
<div><h3 class="h3">Par statut</h3>${cBarres(st, CORDIS.length)}<p class="note">${typo(`Le registre compte ${cNat} programmes à couverture nationale ou régionale, ainsi que ${flou} projets dont la source ne nomme pas toutes les provinces : ces derniers n'apparaissent pas sur la carte.`)}</p></div>
</div></section>
<section class="sec pb-xl">${enteteSection("Comment le registre est établi")}
<div class="cx-met">
<div><h3 class="h3">Périmètre</h3><p>${typo("Entrent dans le registre les projets et dispositifs actifs au Tchad depuis 2017 qui financent, forment ou accompagnent des entrepreneurs, des coopératives ou des entreprises, ainsi que les projets agricoles et d'élevage dont une composante porte sur les chaînes de valeur, les sous-projets de promoteurs ou le secteur privé.")}</p></div>
<div><h3 class="h3">Sources</h3><p>${typo("Chaque fiche repose sur une page publique consultée : fiche projet ou communiqué du bailleur en premier lieu, presse tchadienne à défaut. Le lien figure sur la fiche. Les montants restent dans la devise de la source et ne sont pas additionnés, car plusieurs sont régionaux ou incluent des cofinancements.")}</p></div>
<div><h3 class="h3">Limites</h3><p>${typo(`Le registre n'est pas exhaustif. Un champ absent signifie que la source ne donne pas l'information. Les projets marqués « Statut non publié » demandent une confirmation auprès du bailleur. Un contact n'est indiqué que s'il figure sur une page publique du bailleur ou du projet ; le téléphone et le courriel se lisent sur cette page, qui fait foi. La carte ne compte que les provinces nommées par une source. Dernière mise à jour : ${CORDIS_MAJ}.`)}</p></div>
<div><h3 class="h3">Citer et réutiliser</h3><p>${typo(`Synergie Sahel, Cartographie de l'appui à l'entrepreneuriat et au secteur privé au Tchad, version du ${CORDIS_MAJ}, synergiesahel.org/cartographie.`)}</p><p><button type="button" class="row-map" id="cx-csv2" aria-label="Télécharger le registre (CSV) en entier">Registre (CSV)</button></p></div>
</div></section>
${bande("Signaler un projet absent ou une fiche à corriger", "Nous écrire", "/contact/")}`
  );
}
export function lieCordis(q) {
  const par = new URLSearchParams(q || "");
  let st = "Tous",
    dm = "",
    prov = par.get("p") || "",
    sel = "";
  const v = id => document.getElementById(id).value,
    norm = s => s.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "");
  const courant = (sansProv, sauf) => {
    const mot = norm(v("cx-q").trim()),
      b = v("cx-b"),
      ty = v("cx-ty"),
      d = sauf === "d" ? "" : dm,
      s0 = sauf === "st" ? "Tous" : st;
    let l = CORDIS.map((p, i) => [p, i]);
    if (sel !== "") return l.filter(([, i]) => i === +sel);
    return l.filter(
      ([p]) =>
        (s0 === "Tous" || p.st === s0) &&
        (!b || p.b.includes(b)) &&
        (!ty || p.ty === ty) &&
        (!d || p.dm.includes(d)) &&
        (sansProv || !prov || p.nat || (p.prov || []).includes(prov)) &&
        (!mot || norm([p.s, p.t, p.d, p.op, p.zo, p.c, p.b.join(" "), p.ty, p.dm.join(" ")].join(" ")).includes(mot))
    );
  };
  const titre = () => {
    const f = [
      dm,
      v("cx-b"),
      v("cx-ty"),
      st === "Tous" ? "" : st,
      v("cx-q").trim() ? "« " + v("cx-q").trim() + " »" : ""
    ].filter(Boolean);
    return sel !== "" ? cNom(CORDIS[+sel]) : f.length ? f.join(" · ") : "Tous les projets";
  };
  const comptes = () => {
    const l = courant(true),
      c = {};
    Object.keys(MAP.paths).forEach(n => (c[n] = l.filter(([p]) => !p.nat && (p.prov || []).includes(n)).length));
    return c;
  };
  const draw = () => {
    const l = courant(false),
      c = comptes();
    $("#cx-list").innerHTML =
      l.map(([p, i]) => ficheCordis(p, i)).join("") || '<p class="note">Aucun projet ne correspond à ces filtres.</p>';
    $("#cx-count").innerHTML =
      `${l.length} projet${l.length > 1 ? "s" : ""}` +
      (prov ? ` · ${esc(prov)}<a href="#" data-clr="p" aria-label="Retirer la province">Retirer</a>` : "") +
      (sel !== "" ? `<a href="#" data-clr="s" aria-label="Tout afficher, tous les projets">Tout afficher</a>` : "");
    $("#cx-prov").innerHTML = prov && sel === "" ? ficheProvince(prov) : "";
    $("#cx-pv").value = prov;
    const nd = courant(false, "d").map(([p]) => p),
      ns = courant(false, "st").map(([p]) => p);
    document.querySelectorAll("#cx-d .facet").forEach(x => {
      const t = x.dataset.t,
        n = t ? nd.filter(p => p.dm.includes(t)).length : nd.length;
      x.querySelector(".facet-n").textContent = n;
      x.classList.toggle("vide", !n);
    });
    document.querySelectorAll("#cx-st .facet").forEach(x => {
      const t = x.dataset.t,
        n = t === "Tous" ? ns.length : ns.filter(p => p.st === t).length;
      x.querySelector(".facet-n").textContent = n;
      x.classList.toggle("vide", !n);
    });
    document.querySelectorAll("#carte-cordis .pv").forEach(x => {
      const n = c[x.dataset.p];
      x.classList.toggle("sel", x.dataset.p === prov);
      x.classList.toggle("on", n > 0);
      x.classList.toggle("on2", n >= 2 && n < 4);
      x.classList.toggle("on3", n >= 4);
    });
    peindreProjet("carte-cordis", sel === "" ? null : CORDIS[+sel], "cx-note");
  };
  const choisir = i => {
    sel = String(i);
    prov = "";
    $("#cx-p").value = sel;
    draw();
  };
  const libre = () => {
    sel = "";
    $("#cx-p").value = "";
  };
  ["cx-q", "cx-b", "cx-ty"].forEach(id =>
    document.getElementById(id).addEventListener("input", () => {
      libre();
      draw();
    })
  );
  $("#cx-pv").addEventListener("change", e => {
    prov = e.target.value;
    libre();
    draw();
  });
  $("#cx-p").addEventListener("change", e => {
    sel = e.target.value;
    prov = "";
    draw();
  });
  $("#cx-st").addEventListener("click", e => {
    const bt = e.target.closest("button");
    if (!bt) return;
    document.querySelectorAll("#cx-st .pill").forEach(x => x.classList.toggle("on", x === bt));
    st = bt.dataset.t;
    libre();
    draw();
  });
  $("#cx-d").addEventListener("click", e => {
    const bt = e.target.closest("button");
    if (!bt) return;
    document.querySelectorAll("#cx-d .facet").forEach(x => x.classList.toggle("on", x === bt));
    dm = bt.dataset.t;
    libre();
    draw();
  });
  $("#cx-raz").addEventListener("click", () => {
    ["cx-q", "cx-b", "cx-ty"].forEach(id => {
      document.getElementById(id).value = "";
    });
    st = "Tous";
    dm = "";
    prov = "";
    libre();
    document
      .querySelectorAll("#cx-d .facet, #cx-st .facet")
      .forEach(x => x.classList.toggle("on", x.dataset.t === "" || x.dataset.t === "Tous"));
    draw();
  });
  replierFiltres();
  const versCarte = e => {
    const bt = e.target.closest(".row-map");
    if (!bt || !bt.dataset.i) return;
    choisir(bt.dataset.i);
    document.getElementById("carte-cordis").scrollIntoView({ block: "nearest", behavior: "smooth" });
  };
  $("#cx-list").addEventListener("click", versCarte);
  $("#cx-prov").addEventListener("click", versCarte);
  $("#cx-count").addEventListener("click", e => {
    const a = e.target.closest("[data-clr]");
    if (!a) return;
    e.preventDefault();
    if (a.dataset.clr === "p") prov = "";
    else libre();
    draw();
  });
  lieCarte(
    "carte-cordis",
    n => {
      prov = prov === n ? "" : n;
      libre();
      draw();
    },
    n => {
      const c = comptes()[n];
      return `<b>${esc(n)}</b><span class="n">${c} projet${c > 1 ? "s" : ""} pour ces filtres</span>`;
    }
  );
  /* Exports : la carte telle qu'affichée, et le registre en CSV */
  const sauver = (nom, blob) => {
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = nom;
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(a.href), 2000);
  };
  const carteSvg = () => {
    const c = comptes(),
      p = sel === "" ? null : CORDIS[+sel],
      W = MAP.w + 80,
      H = MAP.h + 290,
      x = s => esc(String(s));
    const teinte = n => {
      if (p) return p.nat ? "#C9A894" : (p.prov || []).includes(n) ? "#7A3B17" : "#F5F2EF";
      const k = c[n];
      return k >= 4 ? "#B98E76" : k >= 2 ? "#D7BBAA" : k ? "#EBDCD2" : "#F5F2EF";
    };
    let g = "";
    Object.entries(MAP.paths).forEach(([n, d]) => {
      g += `<path d="${d}" fill="${n === prov && !p ? "#7A3B17" : teinte(n)}" stroke="#fff" stroke-width="1.4"/>`;
    });
    let t = "";
    Object.entries(MAP.cent).forEach(([n, ce]) => {
      const k = p ? 0 : c[n];
      if (k)
        t += `<text x="${ce[0]}" y="${ce[1] + 5}" text-anchor="middle" font-size="15" font-weight="700" fill="${n === prov ? "#fff" : "#4A2410"}">${k}</text>`;
    });
    const lg = p
      ? [
          ["#7A3B17", "Provinces nommées"],
          ["#C9A894", "Couverture nationale"]
        ]
      : [
          ["#EBDCD2", "1 projet"],
          ["#D7BBAA", "2 ou 3"],
          ["#B98E76", "4 et plus"]
        ];
    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" width="${W * 2}" height="${H * 2}" font-family="Inter, Arial, sans-serif"><rect width="${W}" height="${H}" fill="#fff"/>
<text x="40" y="52" font-size="24" font-weight="700" fill="#1A1814">Entrepreneuriat et secteur privé au Tchad</text>
<text x="40" y="84" font-size="17" fill="#6F6355">${x(titre())}${prov && !p ? " · " + x(prov) + " en évidence" : ""}</text>
<g transform="translate(40,110)">${g}${t}</g>
<g transform="translate(40,${H - 138})">${lg.map((l, i) => `<rect x="${i * 190}" y="0" width="22" height="22" rx="4" fill="${l[0]}"/><text x="${i * 190 + 32}" y="17" font-size="15" fill="#1A1814">${l[1]}</text>`).join("")}</g>
<text x="40" y="${H - 86}" font-size="13" fill="#6F6355">Nombre de projets du registre qui nomment la province.</text>
<text x="40" y="${H - 66}" font-size="13" fill="#6F6355">${cNat} programmes nationaux ou régionaux ne sont pas représentés.</text>
<text x="40" y="${H - 40}" font-size="13" fill="#6F6355">Source : Synergie Sahel, Cartographie de l'appui à l'entrepreneuriat, ${x(CORDIS_MAJ)}.</text>
<text x="40" y="${H - 20}" font-size="13" fill="#6F6355">synergiesahel.org/cartographie</text></svg>`;
  };
  const nomFichier = ext =>
    "cartographie-entrepreneuriat-" +
    norm(titre())
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-|-$/g, "")
      .slice(0, 40) +
    "." +
    ext;
  $("#cx-svg").addEventListener("click", () =>
    sauver(nomFichier("svg"), new Blob([carteSvg()], { type: "image/svg+xml" }))
  );
  $("#cx-png").addEventListener("click", () => {
    const s = carteSvg(),
      im = new Image(),
      u = URL.createObjectURL(new Blob([s], { type: "image/svg+xml" }));
    im.onload = () => {
      const cv = document.createElement("canvas");
      cv.width = im.width;
      cv.height = im.height;
      cv.getContext("2d").drawImage(im, 0, 0);
      URL.revokeObjectURL(u);
      cv.toBlob(b => sauver(nomFichier("png"), b), "image/png");
    };
    im.src = u;
  });
  const csv = l => {
    const q = s => '"' + String(s == null ? "" : s).replace(/"/g, '""') + '"';
    return (
      "﻿" +
      [
        [
          "sigle",
          "intitule",
          "bailleurs",
          "mise_en_oeuvre",
          "montant_publie",
          "periode",
          "statut",
          "type_appui",
          "domaines",
          "couverture_nationale",
          "provinces_nommees",
          "zone",
          "cibles",
          "objet",
          "contact",
          "page_contact",
          "sources"
        ].join(";")
      ]
        .concat(
          l.map(([p]) =>
            [
              p.s,
              p.t,
              p.b.join(", "),
              p.op,
              p.m,
              p.an,
              p.st,
              p.ty,
              p.dm.join(", "),
              p.nat ? "oui" : "non",
              (p.prov || []).join(", "),
              p.zo,
              p.c,
              p.d,
              p.ct ? p.ct[0] : "",
              p.ct ? p.ct[1] : "",
              p.src.map(s => s[1]).join(" ")
            ]
              .map(q)
              .join(";")
          )
        )
        .join("\r\n")
    );
  };
  $("#cx-csv").addEventListener("click", () =>
    sauver(nomFichier("csv"), new Blob([csv(courant(false))], { type: "text/csv;charset=utf-8" }))
  );
  $("#cx-csv2").addEventListener("click", () =>
    sauver(
      "cartographie-entrepreneuriat-registre.csv",
      new Blob([csv(CORDIS.map((p, i) => [p, i]))], { type: "text/csv;charset=utf-8" })
    )
  );
  const i0 = par.get("projet");
  if (i0 !== null && CORDIS[+i0]) choisir(+i0);
  else if (prov) draw();
}
