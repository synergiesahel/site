// Comportements animés, branchés par routeur.js après chaque affichage de page. Navigateur seulement.
/* Filtres latéraux : repliés par défaut sur petit écran */
export function replierFiltres() {
  if (window.matchMedia && matchMedia("(max-width: 899px)").matches)
    document.querySelectorAll(".filtres-box").forEach(d => d.removeAttribute("open"));
}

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
  defilerBlocs();
  engrener();
}

/* Blocs mécaniques (.meca, onglets de la page Équipe) et jointures entre sections (.joint) : ils s'engrènent à l'entrée dans l'écran. */
let mecaDefil = null;
function engrener() {
  if (mecaDefil) {
    removeEventListener("scroll", mecaDefil);
    removeEventListener("resize", mecaDefil);
    mecaDefil = null;
  }
  /* Mesure par position et non par IntersectionObserver : un bloc encore masqué par son volet (clip-path) n'y est pas vu. */
  let reste = [...document.querySelectorAll(".meca .blocs-grille, .meca .bloc, #app > .joint")];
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

/* Blocs de couleur de la Cartographie : chaque bloc monte et prend sa couleur au rythme du défilement, colonne après colonne. */
let blocsDefil = null;
function defilerBlocs() {
  if (blocsDefil) {
    removeEventListener("scroll", blocsDefil);
    removeEventListener("resize", blocsDefil);
    blocsDefil = null;
  }
  const blocs = [...document.querySelectorAll(".bloc")].filter(b => !b.closest(".meca"));
  if (!blocs.length) return;
  let attente = false;
  const maj = () => {
    attente = false;
    const h = innerHeight;
    blocs.forEach(b => {
      const col = Math.round(b.offsetLeft / Math.max(1, b.offsetWidth));
      const top = b.getBoundingClientRect().top + col * h * 0.06;
      const p = Math.min(1, Math.max(0, (h - top) / (h * 0.5)));
      b.style.setProperty("--p", p.toFixed(3));
    });
  };
  blocsDefil = () => {
    if (!attente) {
      attente = true;
      requestAnimationFrame(maj);
    }
  };
  document.documentElement.classList.add("blocs-defil");
  addEventListener("scroll", blocsDefil, { passive: true });
  addEventListener("resize", blocsDefil);
  maj();
}
