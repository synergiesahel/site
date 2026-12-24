// Comportements animés, branchés par routeur.js après chaque affichage de page. Navigateur seulement.
/* Apparition des blocs au défilement : seuls les blocs encore sous l'écran sont animés, rien ne clignote à l'ouverture. */
let veille = null;
export function animer() {
  if (
    !("IntersectionObserver" in window) ||
    (window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches)
  )
    return;
  if (veille) veille.disconnect();
  veille = new IntersectionObserver(
    l =>
      l.forEach(x => {
        if (x.isIntersecting) {
          x.target.classList.add("vu");
          veille.unobserve(x.target);
        }
      }),
    { rootMargin: "0px 0px -8% 0px" }
  );
  document.querySelectorAll("#app > section:not(.ac)").forEach(sec => {
    if (sec.getBoundingClientRect().top > innerHeight * 0.92) {
      sec.classList.add("rv");
      veille.observe(sec);
    }
  });
  engrener();
}

/* Jointures entre sections (.joint) : elles s'engrènent à l'entrée dans l'écran. */
let mecaDefil = null;
function engrener() {
  if (mecaDefil) {
    removeEventListener("scroll", mecaDefil);
    removeEventListener("resize", mecaDefil);
    mecaDefil = null;
  }
  let reste = [...document.querySelectorAll("#app > .joint")];
  if (!reste.length) return;
  document.documentElement.classList.add("meca-pret");
  let attente = false;
  const maj = () => {
    attente = false;
    const h = innerHeight;
    reste = reste.filter(el => {
      const r = el.getBoundingClientRect();
      if (r.top > h * 0.88 || r.bottom < 0) return true;
      el.classList.add("engage");
      return false;
    });
    if (!reste.length) {
      removeEventListener("scroll", mecaDefil);
      removeEventListener("resize", mecaDefil);
    }
  };
  mecaDefil = () => {
    if (!attente) {
      attente = true;
      requestAnimationFrame(maj);
    }
  };
  addEventListener("scroll", mecaDefil, { passive: true });
  addEventListener("resize", mecaDefil);
  maj();
}
