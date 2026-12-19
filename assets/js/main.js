// Point d'entrée dans le navigateur, chargé par toutes les pages (<script type="module">).
// Les pages arrivent déjà écrites en HTML : ce script ajoute la navigation sans rechargement et les comportements.
import { chargerImpact } from "./pages/impact.js";
import { majPagesImpact } from "./pages.js";
import { demarrer } from "./routeur.js";

/* Les récits Impact sont relus en ligne (modifications faites depuis /admin/), puis le routeur démarre. */
chargerImpact().then(() => {
  majPagesImpact();
  demarrer();
});
