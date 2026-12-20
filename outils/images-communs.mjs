// Règle commune au script des variantes (images.mjs) et au vérificateur (verifier.mjs).
export const LARGEURS_PHOTO = [480, 800, 1600];
export const LARGEURS_PORTRAIT = [96, 240];
/** Variantes attendues pour un fichier JPEG de largeur l : [[largeur, chemin relatif au dossier]]. */
export function variantes(fichier, l, largeurs) {
  const base = fichier.replace(/\.jpe?g$/i, "");
  const ws = [...new Set(largeurs.map(w => Math.min(w, l)))];
  return ws.map(w => [w, `webp/${base}-${w}.webp`]);
}
