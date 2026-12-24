// Routeur : navigation sans rechargement avec de vraies adresses (/projets/, /impact/<slug>/).
// Au premier affichage, le HTML écrit par outils/generer.mjs est conservé tel quel s'il correspond au script
// (même empreinte data-h) : seuls les comportements sont branchés. Navigateur seulement.
import { PAGES, P404 } from "./pages.js";
import { $, SITE, calme, empreinte } from "./outils.js";
import { autreLangue } from "./langue.js";
import { animer } from "./animations.js";
import { quitterAccueil } from "./mouvement.js";

/** Clé de PAGES correspondant à une adresse (« projets », « expertises/suivi-evaluation »), ou null. */
const cle = (chemin = location.pathname) => {
  const p = decodeURIComponent(chemin)
    .replace(/index\.html$/, "")
    .replace(/^\/+|\/+$/g, "");
  return p in PAGES ? p : null;
};
let premier = true,
  affichee = ""; // chemin et paramètres de la page affichée

/** Affiche la page de l'adresse courante, met à jour le titre, la description, l'adresse canonique et le menu. */
function afficher() {
  affichee = location.pathname + location.search;
  const k = cle(),
    page = k === null ? P404 : PAGES[k],
    q = location.search.slice(1),
    app = $("#app");
  const html = page.r(q),
    id = k === null ? "404" : k;
  quitterAccueil();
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
  const al = $("a[data-langue]");
  if (al) al.setAttribute("href", autreLangue(k));
  if (page.b) page.b(q);
  if (!premier) {
    window.scrollTo(0, 0);
    const t = $(".page-title-anchor");
    if (t) t.focus({ preventScroll: true });
  }
  premier = false;
  animer();
}
/** Changement de page : l'ancienne s'efface, la nouvelle monte légèrement (API View Transitions, styles « Changement
 * de page » de site.css). Sans cette API, ou si le visiteur demande moins d'animations, la page change aussitôt. */
function route() {
  if (premier || !document.startViewTransition || calme()) afficher();
  else document.startViewTransition(afficher);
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
  /* Un lien vers une ancre de la page (#...) déclenche aussi « popstate » : la page reste alors en place. */
  window.addEventListener("popstate", () => {
    if (location.pathname + location.search !== affichee) route();
  });
  route();
}
