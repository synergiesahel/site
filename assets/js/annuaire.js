// Ouverture de la page Équipe : un point par personne, rangé par groupe, et une recherche de compétence.
// Au chargement, les points dispersés se rassemblent ; ensuite, un mot allume les personnes qui le portent dans leur
// fonction, leur spécialité ou leur parcours. PERSONNES sert aussi à dessiner la page (pages/equipe.js, dans Node).
import { DATA } from "./donnees.js";
import { $, calme, esc, typo } from "./outils.js";

const sansAccents = s =>
  s
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase();
export const ancre = s =>
  sansAccents(s)
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
const enMots = s => sansAccents(s).match(/[a-z0-9]+/g) || [];

/** Entrée de l'équipe qui désigne les enquêteurs et coachs des provinces, sans être une personne. */
export const PROVINCES = "Équipe provinciale";

/** Groupes de la page : { t : titre, id : ancre, l : personnes }. Une personne : { n : nom, r : fonction, x : parcours,
 * id, w : mots }. */
const personne = (n, r, texte) => ({ n, r, x: texte, id: ancre(n), w: enMots(`${n} ${r} ${texte}`) });
export const GROUPES = [
  ...DATA.team.map(g => ({
    t: g.g,
    id: "groupe-" + ancre(g.g),
    l: g.p.filter(m => m.n !== PROVINCES).map(m => personne(m.n, m.r, m.bio))
  })),
  ...DATA.assoc.map(([t, l]) => ({ t, id: ancre(t), l: l.map(c => personne(c[0], c[1], c[2])) }))
];
const PERSONNES = GROUPES.flatMap(g => g.l);

/* Un mot cherché en vaut un autre s'il en est le début, ou s'ils ont l'essentiel en commun : « hydraulique » trouve
   « hydraulicien », « agronomie » trouve « agronome ». */
function proche(q, m) {
  if (m.startsWith(q)) return true;
  let i = 0;
  while (i < q.length && q[i] === m[i]) i++;
  return i >= 5 && i >= q.length * 0.7;
}
const VIDES = new Set(["de", "du", "des", "la", "le", "les", "et", "en", "d", "l", "a", "un", "une"]);
const demande = texte => enMots(texte).filter(m => m.length > 1 && !VIDES.has(m));
const porte = (q, t) => q.some(m => enMots(t).some(w => proche(m, w)));
/** Personnes dont la fiche porte tous les mots de la recherche ; d'abord celles dont c'est la fonction ou la spécialité. */
export function chercher(texte) {
  const q = demande(texte),
    rang = p => (porte(q, `${p.n} ${p.r}`) ? 0 : 1);
  return q.length
    ? PERSONNES.filter(p => q.every(m => p.w.some(w => proche(m, w)))).sort((a, b) => rang(a) - rang(b))
    : [];
}
/** Fonction d'une personne, suivie du passage de son parcours qui répond à la recherche si la fonction n'y répond pas. */
export function pourquoi(p, texte) {
  const q = demande(texte);
  if (porte(q, `${p.n} ${p.r}`)) return p.r;
  const trouve = [...p.x.matchAll(/[^.,:;()\n]+/g)].find(m => porte(q, m[0]));
  if (!trouve) return p.r;
  /* La majuscule de début de phrase tombe ; celle d'un nom propre ou d'un sigle reste (RENFORT, Coginta). */
  const passage = trouve[0].trim(),
    debut = /(^|\.)\s*$/.test(p.x.slice(0, trouve.index)),
    nom = p.n.split(" ").includes(passage.split(" ")[0]) || /^[A-Z]{2}/.test(passage);
  return `${p.r} : ${debut && !nom ? passage[0].toLowerCase() + passage.slice(1) : passage}`;
}

const MONTREES = 5;
/** Branche la scène ; renvoie la fonction qui l'arrête. */
export function lancerAnnuaire() {
  const scene = $(".an");
  if (!scene) return () => {};
  const champ = scene.querySelector("input"),
    puces = [...scene.querySelectorAll(".an-puce")],
    etat = scene.querySelector(".an-etat"),
    liste = scene.querySelector(".an-liste"),
    points = [...scene.querySelectorAll(".an-l i")];
  let demo = 0,
    dire = 0,
    propose = false; // le mot du champ vient de la page (exemple, bouton), pas du visiteur

  function montrer(texte) {
    const l = chercher(texte),
      dedans = new Set(l),
      vide = !demande(texte).length;
    points.forEach((p, i) => p.classList.toggle("est-la", dedans.has(PERSONNES[i])));
    scene.classList.toggle("a-choix", l.length > 0);
    puces.forEach(b => b.setAttribute("aria-pressed", sansAccents(b.textContent) === sansAccents(texte.trim())));
    liste.innerHTML = l
      .slice(0, MONTREES)
      .map(
        (p, i) =>
          `<li style="--i:${i}"><a href="#${p.id}"><b>${esc(p.n)}</b><span>${esc(typo(pourquoi(p, texte)))}</span></a></li>`
      )
      .join("");
    const n = l.length,
      reste = n - MONTREES;
    const phrase = vide
      ? ""
      : n
        ? `${n} personne${n > 1 ? "s" : ""}${reste > 0 ? `, dont ${MONTREES} ci-dessous` : ""}`
        : "Aucune fiche ne porte ce mot.";
    clearTimeout(dire);
    dire = setTimeout(() => (etat.textContent = phrase), vide ? 0 : 120);
  }
  const choisir = texte => {
    clearTimeout(demo);
    propose = texte !== "";
    champ.value = texte;
    montrer(texte);
  };
  /* Le visiteur entre dans le champ : le mot proposé s'efface à la souris ou au doigt, et se remplace au clavier. */
  champ.addEventListener("pointerdown", () => propose && choisir(""));
  champ.addEventListener("focus", () => {
    clearTimeout(demo);
    if (propose) champ.select();
  });
  champ.addEventListener("input", () => {
    clearTimeout(demo);
    propose = false;
    montrer(champ.value);
  });
  puces.forEach(b =>
    b.addEventListener("click", () => choisir(b.getAttribute("aria-pressed") === "true" ? "" : b.textContent))
  );
  /* Première recherche faite pour le visiteur, une fois les points rangés. */
  demo = setTimeout(() => choisir(puces[0].textContent), calme() ? 0 : 2300);
  return () => {
    clearTimeout(demo);
    clearTimeout(dire);
  };
}
