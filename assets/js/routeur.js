// Routeur : navigation sans rechargement avec de vraies adresses (/projets/, /impact/<slug>/).
// Au premier affichage, le HTML écrit par outils/generer.mjs est conservé tel quel s'il correspond au script
// (même empreinte data-h) : seuls les comportements sont branchés. Navigateur seulement.
import { PAGES, P404 } from "./pages.js";
import { $, SITE, empreinte } from "./outils.js";
import { lancerCarrousel, lancerLogos, animer, jouerVolets } from "./animations.js";

/** Clé de PAGES correspondant à une adresse (« projets », « expertises/suivi-evaluation »), ou null. */
const cle = (chemin = location.pathname) => {
  const p = decodeURIComponent(chemin)
    .replace(/index\.html$/, "")
    .replace(/^\/+|\/+$/g, "");
  return p in PAGES ? p : null;
};
let premier = true;

/** Affiche la page de l'adresse courante, met à jour le titre, la description, l'adresse canonique et le menu. */
function route() {
  const k = cle(),
    page = k === null ? P404 : PAGES[k],
    q = location.search.slice(1),
    app = $("#app");
  const html = page.r(q),
    id = k === null ? "404" : k;
  /* Au premier affichage, le HTML déjà présent est conservé s'il correspond à la version du script. */
  if (!(premier && app.dataset.route === id && app.dataset.h === empreinte(html))) app.innerHTML = html;
  app.dataset.route = id;
  document
    .querySelectorAll("[data-nav]")
    .forEach(a =>
      a.dataset.nav === page.nav ? a.setAttribute("aria-current", "page") : a.removeAttribute("aria-current")
    );
  document.title = page.t;
  const md = $('meta[name="description"]');
  if (md && page.d) md.setAttribute("content", page.d);
  const lc = $('link[rel="canonical"]');
  if (lc && k !== null) lc.setAttribute("href", SITE + "/" + (k ? k + "/" : ""));
  if (page.b) page.b(q);
  lancerCarrousel();
  lancerLogos();
  if (!premier) {
    jouerVolets();
    window.scrollTo(0, 0);
    const t = $(".page-title-anchor");
    if (t) t.focus({ preventScroll: true });
  }
  premier = false;
  animer();
}
/** Convertit les anciennes adresses en #/, intercepte les clics sur les liens internes, affiche la page. */
export function demarrer() {
  /* Anciennes adresses en #/rubrique : conversion vers /rubrique/ */
  const h = location.hash;
  if (h.indexOf("#/") === 0) {
    const [p, q] = h.slice(2).split("?"),
      c = "/" + (p ? p.replace(/^\/+|\/+$/g, "") + "/" : "") + (q ? "?" + q : "");
    if (cle(c.split("?")[0]) === null) {
      location.replace(c);
      return;
    }
    history.replaceState(null, "", c);
  }
  document.addEventListener("click", e => {
    if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    const a = e.target.closest("a[href]");
    if (!a || a.target || a.hasAttribute("download")) return;
    const u = new URL(a.href, location.href);
    if (u.origin !== location.origin || cle(u.pathname) === null) return;
    if (u.pathname === location.pathname && u.search === location.search && u.hash) return;
    e.preventDefault();
    if (u.pathname + u.search !== location.pathname + location.search)
      history.pushState(null, "", u.pathname + u.search);
    route();
  });
  window.addEventListener("popstate", route);
  route();
}
