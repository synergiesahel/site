// Étape lue d'un récit qui défile, à côté d'un panneau fixe (Notre histoire, Impact). Navigateur seulement.

/**
 * Appelle choisir(i) à chaque défilement : i est la dernière étape dont le haut a passé le milieu de l'écran.
 * actif() : faux tant que le panneau n'est pas affiché. Renvoie { relire, arreter }.
 */
export function suivreLecture(etapes, actif, choisir) {
  let attente = 0;
  const relire = () => {
    attente = 0;
    if (!actif()) return;
    let i = 0;
    etapes.forEach((e, k) => {
      if (e.getBoundingClientRect().top < innerHeight * 0.55) i = k;
    });
    choisir(i);
  };
  const defil = () => {
    if (!attente) attente = requestAnimationFrame(relire);
  };
  addEventListener("scroll", defil, { passive: true });
  return {
    relire,
    arreter() {
      removeEventListener("scroll", defil);
      cancelAnimationFrame(attente);
    }
  };
}
