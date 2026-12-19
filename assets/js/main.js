// Point d'entrée dans le navigateur, chargé par toutes les pages (<script type="module">).
// Les pages arrivent déjà écrites en HTML : ce script ajoute la navigation sans rechargement et les comportements.
import { chargerImpact } from "./pages/impact.js";
import { majPagesImpact } from "./pages.js";
import { demarrer } from "./routeur.js";

/* Menu mobile : le bouton ouvre et ferme le menu ; un clic sur un lien ou la touche Échap le referme. */
const bouton = document.querySelector(".nav-bouton");
const menu = document.getElementById("menu-principal");
if (bouton && menu) {
  const basculer = ouvert => {
    bouton.setAttribute("aria-expanded", String(ouvert));
    menu.classList.toggle("est-ouvert", ouvert);
  };
  bouton.addEventListener("click", () => basculer(bouton.getAttribute("aria-expanded") !== "true"));
  menu.addEventListener("click", e => {
    if (e.target.closest("a")) basculer(false);
  });
  document.addEventListener("keydown", e => {
    if (e.key === "Escape" && bouton.getAttribute("aria-expanded") === "true") {
      basculer(false);
      bouton.focus();
    }
  });
}

/* Les récits Impact sont relus en ligne (modifications faites depuis /admin/), puis le routeur démarre. */
chargerImpact().then(() => {
  majPagesImpact();
  demarrer();
});
