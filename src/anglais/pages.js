// Table des pages de la version anglaise. Copié par outils/anglais.mjs dans assets/en/js/pages.js.
// pages-source.js est la table française, traduite : chaque entrée reçoit ici son adresse anglaise.
import * as source from "./pages-source.js";
import { enAnglais, liensAnglais } from "./langue.js";

const traduite = p => ({
  ...p,
  parent: p.parent === undefined ? undefined : enAnglais(p.parent),
  r: q => liensAnglais(p.r(q))
});

export const PAGES = {};
export const P404 = traduite(source.P404);
function poser() {
  Object.keys(PAGES).forEach(k => delete PAGES[k]);
  Object.entries(source.PAGES).forEach(([k, p]) => {
    PAGES[enAnglais(k)] = traduite(p);
  });
}
poser();

export function majPagesImpact() {
  source.majPagesImpact();
  poser();
}
