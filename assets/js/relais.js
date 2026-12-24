// Ouverture de la page Expertises : six photos se relaient à côté du titre. Chacune répond à une expertise, dont le
// dessin s'allume dessous ; survoler ou cibler une expertise appelle sa photo. Navigateur seulement.
import { $, calme } from "./outils.js";

const DUREE = 6000;

/** Lance le relais ; renvoie la fonction qui l'arrête. */
export function lancerRelais() {
  const sec = $(".xo");
  if (!sec) return () => {};
  const photos = [...sec.querySelectorAll(".oz-photo")],
    lignes = [...sec.querySelectorAll(".xp li")],
    liste = sec.querySelector(".xp"),
    bouton = sec.querySelector(".oz-pause");
  let i = 0,
    arret = calme(),
    tenu = false,
    visible = false,
    minuteur = 0;

  const charger = k => (photos[k % photos.length].querySelector("img").loading = "eager");
  function armer() {
    clearTimeout(minuteur);
    const marche = !arret && !tenu && visible && !document.hidden;
    sec.classList.toggle("en-marche", marche);
    if (marche) {
      charger(i + 1);
      minuteur = setTimeout(() => montrer(i + 1), DUREE);
    }
  }
  function montrer(j) {
    i = j % photos.length;
    charger(i);
    photos.forEach((p, k) => p.classList.toggle("est-la", k === i));
    lignes.forEach((l, k) => l.classList.toggle("est-la", k === i));
    armer();
  }
  const lacher = () => {
    if (!tenu) return;
    tenu = false;
    armer();
  };
  lignes.forEach((l, k) => {
    const tenir = () => {
      tenu = true;
      montrer(k);
    };
    l.addEventListener("pointerenter", e => e.pointerType === "mouse" && tenir());
    l.addEventListener("focusin", e => e.target.matches(":focus-visible") && tenir());
  });
  liste.addEventListener("pointerleave", lacher);
  liste.addEventListener("focusout", e => !liste.contains(e.relatedTarget) && lacher());
  bouton.onclick = () => {
    arret = !arret;
    bouton.classList.toggle("est-arrete", arret);
    bouton.setAttribute("aria-label", arret ? "Relancer l'animation" : "Mettre en pause l'animation");
    armer();
  };
  const oeil = new IntersectionObserver(l => {
    visible = l[l.length - 1].isIntersecting;
    armer();
  });
  oeil.observe(sec);
  document.addEventListener("visibilitychange", armer);
  sec.classList.add("suit");
  montrer(0);
  return () => {
    clearTimeout(minuteur);
    oeil.disconnect();
    document.removeEventListener("visibilitychange", armer);
  };
}
