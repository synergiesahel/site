// Serveur local pour consulter le site comme sur GitHub Pages : un dossier sert son index.html,
// une adresse inconnue reçoit 404.html avec le code 404.
// Usage : npm run serveur   (ou node outils/serveur.mjs [port] [dossier]) puis ouvrir http://localhost:8000/
// Le dossier servi est la racine du dépôt, ou celui donné en second argument (contrôles qualité : copie de main).
import { createServer } from "node:http";
import { readFile, stat } from "node:fs/promises";
import { dirname, extname, join, normalize, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const RACINE = resolve(process.argv[3] || join(dirname(fileURLToPath(import.meta.url)), ".."));
const PORT = Number(process.argv[2] || process.env.PORT || 8000);
const TYPES = {
  ".html": "text/html; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".mjs": "text/javascript; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".svg": "image/svg+xml",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".ico": "image/x-icon",
  ".webp": "image/webp",
  ".xml": "application/xml; charset=utf-8",
  ".txt": "text/plain; charset=utf-8",
  ".woff2": "font/woff2"
};

async function fichier(chemin) {
  try {
    const s = await stat(chemin);
    if (s.isDirectory()) return fichier(join(chemin, "index.html"));
    return chemin;
  } catch {
    return null;
  }
}

createServer(async (req, res) => {
  const adresse = decodeURIComponent(new URL(req.url, "http://localhost").pathname);
  const demande = normalize(join(RACINE, adresse));
  /* Hors du dossier du site, ou fichier caché (.git, .github) : refusé */
  if (!demande.startsWith(RACINE) || adresse.split("/").some(p => p.startsWith("."))) {
    res.writeHead(404).end();
    return;
  }
  /* Comme GitHub Pages : /projets redirige vers /projets/ quand c'est un dossier */
  if (!adresse.endsWith("/") && !extname(adresse)) {
    const s = await stat(demande).catch(() => null);
    if (s && s.isDirectory()) {
      res.writeHead(301, { Location: adresse + "/" }).end();
      return;
    }
  }
  const trouve = await fichier(demande);
  const chemin = trouve || join(RACINE, "404.html");
  res.writeHead(trouve ? 200 : 404, {
    "Content-Type": TYPES[extname(chemin)] || "application/octet-stream",
    "Cache-Control": "no-store"
  });
  res.end(await readFile(chemin));
}).listen(PORT, () => console.log(`Site servi sur http://localhost:${PORT}/ (Ctrl+C pour arrêter)`));
