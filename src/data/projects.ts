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
export const projects: Project[] = [
  {
    title: 'Portfolio Personnel',
    description:
      "Mon portfolio personnel développé avec React et TypeScript. Interface moderne avec thème cyber-sombre, animations fluides et design responsive.",
    technologies: ['React', 'TypeScript', 'Tailwind CSS', 'Vite'],
    image: 'images/projet-portfolio.webp',
  },
  {
    title: 'ReactWeather',
    description:
      "Application météo temps réel utilisant les API météorologiques. Affichage des prévisions sur 7 jours avec interface futuriste et données détaillées.",
    technologies: ['React', 'API REST', 'Chart.js', 'CSS Modules'],
    image: 'images/projet-weather.webp',
  },
  {
    title: 'Cyber-Gear E-commerce',
    description:
      "Plateforme e-commerce complète avec panier d'achat, paiement sécurisé et gestion des commandes. Design inspiré de l'univers cyberpunk.",
    technologies: ['Node.js', 'MongoDB', 'Express', 'JWT'],
    image: 'images/projet-ecommerce.webp',
  },
  {
    title: 'Cybernetic Chronicles',
    description:
      "Blog technique sur la cybersécurité avec articles, tutoriels et analyses de vulnérabilités. Système de commentaires et newsletter intégrés.",
    technologies: ['Next.js', 'Markdown', 'Prisma', 'PostgreSQL'],
    image: 'images/projet-blog.webp',
  },
];
