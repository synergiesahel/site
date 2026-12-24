// Page « Notre histoire » : la carte de points suit la lecture ; à chaque étape, ses provinces s'allument.
// Navigateur seulement ; les étapes gardent leur carte fixe sur écran étroit (site.css).
import { cartePoints, foyer, poserTete } from "./carte-points.js";
import { suivreLecture } from "./lecture.js";
import { MAP } from "./carte-tchad.js";
import { $ } from "./outils.js";

/** Lance la carte ; renvoie la fonction qui l'arrête. */
export function lancerParcours() {
  const sec = $(".hi");
  if (!sec) return () => {};
  const etapes = [...sec.querySelectorAll(".hi-etape")],
    an = sec.querySelector(".hi-p-an"),
    lieu = sec.querySelector(".hi-p-lieu"),
    axe = sec.querySelector(".hi-axe"),
    grand = matchMedia("(min-width: 900px)");
  let active = -1;

  const vues = etapes.map(e => {
    const prov = e.dataset.prov ? e.dataset.prov.split("|") : [],
      reunies = "reunies" in e.dataset,
      nat = "nat" in e.dataset && !reunies;
    return {
      force: n => (nat ? 0.55 : prov.includes(n) ? 1 : 0),
      partout: nat,
      de: foyer(prov),
      noms: nat ? ["N'Djaména"] : prov.length <= 3 ? prov : [],
      ronds: reunies ? Object.keys(MAP.paths) : []
    };
  });
  const tete = () => poserTete(sec);
  tete();
  const carte = cartePoints(sec.querySelector(".hi-scene"), {
    marges: r => ({ haut: lieu.offsetTop + lieu.offsetHeight + 18, bas: r.height - axe.offsetTop + 18 }),
    montree: () => grand.matches,
    pret() {
      active = -1;
      lecture.relire();
    }
  });
  if (!carte) return () => {};

  function choisir(i) {
    if (i === active) return;
    active = i;
    const e = etapes[i];
    an.textContent = e.querySelector(".hi-lieu b").textContent;
    lieu.textContent = e.querySelector(".hi-lieu span").textContent;
    ["--d", "--l"].forEach(p => axe.style.setProperty(p, e.style.getPropertyValue(p)));
    etapes.forEach((x, k) => x.classList.toggle("est-la", k === i));
    carte.montrer(vues[i]);
  }
  const lecture = suivreLecture(etapes, () => grand.matches, choisir);
  addEventListener("resize", tete);
  return () => {
    carte.arreter();
    lecture.arreter();
    removeEventListener("resize", tete);
  };
}
