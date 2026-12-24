// Ouverture de la page Plateformes : des fiches saisies hors connexion restent dans quatre téléphones, puis rejoignent
// la base au retour du réseau. Une démonstration au chargement, puis le visiteur coupe et rétablit le réseau lui-même.
// Navigateur seulement ; rien ne bouge entre deux gestes.
import { $, calme, typo } from "./outils.js";

const HAUT = 4; // fiches par colonne, comme dans site.css (.rx-fiches)

/** Branche la scène ; renvoie la fonction qui l'arrête. */
export function lancerReseau() {
  const scene = $(".rx");
  if (!scene) return () => {};
  const bouton = scene.querySelector(".rx-bouton"),
    etat = scene.querySelector(".rx-etat"),
    lignes = [...scene.querySelectorAll(".rx-l")].map((e, r) => ({
      e,
      r,
      n: Number(e.dataset.n),
      m: 0,
      q: 0,
      fiches: [...e.querySelectorAll(".rx-fiches i")]
    }));
  let coupe = false,
    vols = [],
    tour = 0;

  const ecrire = l => {
    l.e.style.setProperty("--n", l.n);
    l.e.style.setProperty("--m", l.m);
  };
  /* Fin d'un envoi : les fiches sont dans la base, les téléphones sont vides. */
  function arriver() {
    if (!vols.length) return;
    const finis = vols;
    vols = [];
    lignes.forEach(l => {
      l.m = l.q;
      ecrire(l);
      l.fiches.forEach(f => f.classList.remove("est-la"));
    });
    finis.forEach(v => v.cancel());
  }
  function dire(texte, action) {
    etat.textContent = typo(texte);
    bouton.textContent = action;
    scene.classList.toggle("est-coupe", coupe);
  }
  function couper() {
    arriver();
    coupe = true;
    tour++;
    const colonnes = Number(getComputedStyle(scene).getPropertyValue("--cols")),
      plein = lignes.some(l => l.n + l.m + 3 > colonnes);
    lignes.forEach(l => {
      if (plein) [l.n, l.m] = [Number(l.e.dataset.n), 0];
      ecrire(l);
      l.q = 1 + ((l.r * 2 + tour) % 3);
      l.fiches.forEach((f, i) => {
        f.style.setProperty("--d", `${((i * 5 + l.r * 7) % 12) * 130}ms`);
        f.classList.toggle("est-la", i < l.q * HAUT);
      });
    });
    dire("Réseau coupé : les fiches restent dans le téléphone.", "Rétablir le réseau");
  }
  function retablir() {
    coupe = false;
    lignes.forEach(l => {
      l.n += l.m;
      l.m = 0;
      ecrire(l);
    });
    dire("Réseau rétabli : les fiches rejoignent la base.", "Couper le réseau");
    const pas = parseFloat(getComputedStyle(lignes[0].fiches[0]).width);
    vols = lignes.flatMap(l => {
      const x =
        l.e.querySelector(".rx-base").getBoundingClientRect().left +
        l.n * pas -
        l.fiches[0].parentElement.getBoundingClientRect().left;
      return l.fiches.slice(0, l.q * HAUT).map((f, i) =>
        f.animate([{ transform: "none" }, { transform: `translateX(${x}px)` }], {
          duration: calme() ? 1 : 1000,
          delay: calme() ? 0 : 260 + (l.q - 1 - Math.floor(i / HAUT)) * 130 + ((i * 3 + l.r) % HAUT) * 70,
          easing: "cubic-bezier(0.6, 0, 0.2, 1)",
          fill: "both"
        })
      );
    });
    const envoi = vols;
    Promise.all(envoi.map(v => v.finished)).then(
      () => envoi === vols && arriver(),
      () => {}
    );
  }

  /* Démonstration, une seule fois, quand la scène est à l'écran. */
  let minuteurs = [];
  const oeil = new IntersectionObserver(
    ([x]) => {
      if (!x.isIntersecting) return;
      oeil.disconnect();
      if (!calme()) minuteurs = [setTimeout(couper, 700), setTimeout(retablir, 3300)];
    },
    { threshold: 0.5 }
  );
  oeil.observe(scene);
  bouton.onclick = () => {
    oeil.disconnect();
    minuteurs.forEach(clearTimeout);
    etat.setAttribute("role", "status");
    if (coupe) retablir();
    else couper();
  };
  return () => {
    oeil.disconnect();
    minuteurs.forEach(clearTimeout);
    const v = vols;
    vols = [];
    v.forEach(x => x.cancel());
  };
}
