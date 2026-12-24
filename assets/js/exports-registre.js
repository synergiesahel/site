// Page Cartographie : la carte affichée en PNG ou en SVG, et les fiches en CSV. Navigateur seulement.
import { CORDIS, CORDIS_MAJ } from "./donnees.js";
import { MAP } from "./carte-tchad.js";
import { $, esc } from "./outils.js";

const nommees = p => (p.nat ? [] : p.prov || []);

/** Propose un fichier à l'enregistrement. */
function sauver(nom, blob) {
  const a = document.createElement("a");
  a.href = URL.createObjectURL(blob);
  a.download = nom;
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(a.href), 2000);
}
const nomFichier = (titre, ext) =>
  `cartographie-entrepreneuriat-${titre
    .normalize("NFD")
    .toLowerCase()
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "")
    .slice(0, 40)}.${ext}`;

function carteSvg({ projets, province, titre }) {
  const nb = n => projets.filter(p => nommees(p).includes(n)).length,
    nat = projets.filter(p => p.nat).length,
    W = MAP.w + 80,
    H = MAP.h + 290;
  const teinte = k => (k >= 4 ? "#B98E76" : k >= 2 ? "#D7BBAA" : k ? "#EBDCD2" : "#F5F2EF");
  const formes = Object.entries(MAP.paths)
    .map(
      ([n, d]) =>
        `<path d="${d}" fill="${n === province ? "#7A3B17" : teinte(nb(n))}" stroke="#fff" stroke-width="1.4"/>`
    )
    .join("");
  const nombres = Object.entries(MAP.cent)
    .filter(([n]) => nb(n))
    .map(
      ([n, c]) =>
        `<text x="${c[0]}" y="${c[1] + 5}" text-anchor="middle" font-size="15" font-weight="700" fill="${n === province ? "#fff" : "#4A2410"}">${nb(n)}</text>`
    )
    .join("");
  const cle = [
    ["#EBDCD2", "1 projet"],
    ["#D7BBAA", "2 ou 3"],
    ["#B98E76", "4 et plus"]
  ]
    .map(
      ([c, t], i) =>
        `<rect x="${i * 190}" y="0" width="22" height="22" rx="4" fill="${c}"/><text x="${i * 190 + 32}" y="17" font-size="15" fill="#1A1814">${t}</text>`
    )
    .join("");
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" width="${W * 2}" height="${H * 2}" font-family="Inter, Arial, sans-serif"><rect width="${W}" height="${H}" fill="#fff"/>
<text x="40" y="52" font-size="24" font-weight="700" fill="#1A1814">Entrepreneuriat et secteur privé au Tchad</text>
<text x="40" y="84" font-size="17" fill="#6F6355">${esc(titre)}${province ? ` · ${esc(province)} en évidence` : ""}</text>
<g transform="translate(40,110)">${formes}${nombres}</g>
<g transform="translate(40,${H - 138})">${cle}</g>
<text x="40" y="${H - 86}" font-size="13" fill="#6F6355">Nombre de projets du registre qui nomment la province.</text>
<text x="40" y="${H - 66}" font-size="13" fill="#6F6355">${nat ? `Programmes nationaux ou régionaux non représentés : ${nat}.` : ""}</text>
<text x="40" y="${H - 40}" font-size="13" fill="#6F6355">Source : Synergie Sahel, Cartographie de l'appui à l'entrepreneuriat, ${esc(CORDIS_MAJ)}.</text>
<text x="40" y="${H - 20}" font-size="13" fill="#6F6355">synergiesahel.org/cartographie</text></svg>`;
}

/* Colonnes du fichier CSV : [nom, valeur]. */
const COLONNES = [
  ["sigle", p => p.s],
  ["intitule", p => p.t],
  ["bailleurs", p => p.b.join(", ")],
  ["mise_en_oeuvre", p => p.op],
  ["montant_publie", p => p.m],
  ["periode", p => p.an],
  ["statut", p => p.st],
  ["type_appui", p => p.ty],
  ["domaines", p => p.dm.join(", ")],
  ["couverture_nationale", p => (p.nat ? "oui" : "non")],
  ["provinces_nommees", p => (p.prov || []).join(", ")],
  ["zone", p => p.zo],
  ["cibles", p => p.c],
  ["objet", p => p.d],
  ["contact", p => (p.ct ? p.ct[0] : "")],
  ["page_contact", p => (p.ct ? p.ct[1] : "")],
  ["sources", p => p.src.map(s => s[1]).join(" ")]
];
/* La marque d'ordre des octets en tête fait lire les accents à Excel. */
const csv = l =>
  "\ufeff" +
  [
    COLONNES.map(([k]) => k).join(";"),
    ...l.map(p => COLONNES.map(([, f]) => `"${String(f(p) || "").replace(/"/g, '""')}"`).join(";"))
  ].join("\r\n");
const fichierCsv = l => new Blob([csv(l)], { type: "text/csv;charset=utf-8" });

/** Branche les boutons ; etat() : { projets, province, titre } de la sélection affichée. */
export function lierExports(etat) {
  $("#cx-svg").addEventListener("click", () => {
    const e = etat();
    sauver(nomFichier(e.titre, "svg"), new Blob([carteSvg(e)], { type: "image/svg+xml" }));
  });
  $("#cx-png").addEventListener("click", () => {
    const e = etat(),
      im = new Image();
    im.onload = () => {
      const c = document.createElement("canvas");
      c.width = im.width;
      c.height = im.height;
      c.getContext("2d").drawImage(im, 0, 0);
      c.toBlob(b => sauver(nomFichier(e.titre, "png"), b), "image/png");
    };
    /* Adresse data: et non blob:, que la politique de sécurité du site refuse aux images. */
    im.src = "data:image/svg+xml;charset=utf-8," + encodeURIComponent(carteSvg(e));
  });
  $("#cx-csv").addEventListener("click", () => {
    const e = etat();
    sauver(nomFichier(e.titre, "csv"), fichierCsv(e.projets));
  });
  $("#cx-csv2").addEventListener("click", () =>
    sauver("cartographie-entrepreneuriat-registre.csv", fichierCsv(CORDIS))
  );
}
