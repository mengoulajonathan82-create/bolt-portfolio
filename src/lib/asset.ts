/**
 * Construit l'URL d'un fichier du dossier `public/` en tenant compte du
 * sous-dossier GitHub Pages (`/bolt-portfolio/`).
 * Les URL externes (https://...) sont renvoyées telles quelles.
 */
export function asset(path: string): string {
  if (/^(https?:|data:)/.test(path)) return path;
  return import.meta.env.BASE_URL + encodeURI(path.replace(/^\//, ''));
}
