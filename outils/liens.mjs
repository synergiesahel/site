// Contrôle des liens du site avec linkinator : démarre le serveur local, parcourt toutes les pages à partir de
// l'accueil et signale chaque lien cassé (fichier absent, adresse en erreur).
// Usage : npm run liens                (liens internes seulement, sans accès à Internet)
//         npm run liens -- --externes  (liens internes et liens vers les autres sites)
// À lancer après npm run generer. Code de sortie 1 s'il reste un lien cassé.
import { spawn } from "node:child_process";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { LinkChecker } from "linkinator";

const RACINE = join(dirname(fileURLToPath(import.meta.url)), "..");
const PORT = 8123;
const BASE = `http://127.0.0.1:${PORT}/`;
const externes = process.argv.includes("--externes");

const serveur = spawn(process.execPath, [join(RACINE, "outils/serveur.mjs"), String(PORT)], { stdio: "ignore" });
await new Promise(r => setTimeout(r, 500));

try {
  const verificateur = new LinkChecker();
  const resultat = await verificateur.check({
    path: BASE,
    recurse: true,
    concurrency: 8,
    timeout: 20000,
    retryErrors: true,
    retryErrorsCount: 2,
    /* Sans --externes, seuls les liens vers le serveur local sont suivis. */
    linksToSkip: async lien => !externes && !lien.startsWith(BASE)
  });
  const casses = resultat.links.filter(l => l.state === "BROKEN");
  const internes = resultat.links.filter(l => l.url.startsWith(BASE) && l.state === "OK").length;
  const ext = resultat.links.filter(l => !l.url.startsWith(BASE) && l.state === "OK").length;
  for (const l of casses) console.log(`CASSÉ ${l.status || "sans réponse"}  ${l.url}  (dans ${l.parent || "?"})`);
  console.log(
    `${internes} liens internes valides` +
      (externes ? `, ${ext} liens externes valides` : ", liens externes non vérifiés") +
      `, ${casses.length} lien(s) cassé(s).`
  );
  process.exitCode = casses.length ? 1 : 0;
} finally {
  serveur.kill();
}
