export interface Project {
  title: string;
  description: string;
  technologies: string[];
  /** Fichier dans public/images/ ou URL https. Facultatif. */
  image?: string;
  github_url?: string;
  demo_url?: string;
}

// Pour ajouter un projet : copier un bloc { ... }, le coller en haut de la liste
// et déposer son image dans public/images/.
export const projects: Project[] = [];
