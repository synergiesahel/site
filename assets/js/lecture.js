// Étape lue d'un récit qui défile, à côté d'un panneau fixe (Notre histoire, Impact, Expertises). Navigateur seulement.

/** Hauteur de lecture, en part de l'écran : une étape commence quand son haut la franchit. */
export const SEUIL = 0.55;
/** Lecture d'une suite d'étapes : { i, q }. i : étape en cours, -1 avant la première ; q : part déjà lue, de 0 à 1.
 *  boites : [{ top, height }] par rapport à l'écran ; h : hauteur de l'écran. */
export function lire(boites, h) {
  const y = h * SEUIL;
  let i = -1;
  boites.forEach((b, k) => {
    if (b.top < y) i = k;
  });
  if (i < 0) return { i, q: 0 };
  return { i, q: Math.min(1, (y - boites[i].top) / boites[i].height) };
}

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
      if (e.getBoundingClientRect().top < innerHeight * SEUIL) i = k;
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
