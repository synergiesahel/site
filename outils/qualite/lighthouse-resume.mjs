// Résumé des scores Lighthouse (exécution médiane de chaque adresse), écrit dans la console et dans le
// résumé de l'exécution GitHub Actions. À lancer après lhci autorun (dossier rapport-qualite/lighthouse).
import { existsSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { RACINE, rapport } from "./commun.mjs";

const MANIFESTE = join(RACINE, "rapport-qualite/lighthouse/manifest.json");
const SEUILS = Object.fromEntries(
  Object.entries(
    JSON.parse(readFileSync(join(RACINE, "outils/qualite/lighthouserc.json"), "utf8")).ci.assert.assertions
  ).map(([cle, [, options]]) => [cle.replace("categories:", ""), options.minScore])
);
const NOMS = {
  performance: "Performance",
  accessibility: "Accessibilité",
  "best-practices": "Bonnes pratiques",
  seo: "Référencement"
};

if (!existsSync(MANIFESTE)) {
  rapport("## Lighthouse\n\nAucun résultat : Lighthouse n'a pas produit de rapport.\n");
} else {
  const lignes = JSON.parse(readFileSync(MANIFESTE, "utf8"))
    .filter(r => r.isRepresentativeRun)
    .map(r => {
      const cellules = Object.keys(NOMS).map(c => {
        const s = Math.round(r.summary[c] * 100);
        return s < SEUILS[c] * 100 ? `**${s} (seuil ${SEUILS[c] * 100})**` : String(s);
      });
      return `| ${new URL(r.url).pathname} | ${cellules.join(" | ")} |`;
    });
  rapport(
    `## Lighthouse (mobile, exécution médiane sur 3)\n\n| Page | ${Object.values(NOMS).join(" | ")} |\n| --- | --- | --- | --- | --- |\n${lignes.join("\n")}\n\nSeuils : ${Object.entries(
      SEUILS
    )
      .map(([c, s]) => `${NOMS[c]} ${s * 100}`)
      .join(", ")}. Rapports complets : fichier « rapport-qualite-lighthouse » joint à l'exécution.\n`
  );
}
