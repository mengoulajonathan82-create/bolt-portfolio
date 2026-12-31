export interface Project {
  title: string;
  description: string;
  technologies: string[];
  /** Fichier dans public/images/ ou URL https. Facultatif. */
  image?: string;
  /** Pour un logo : affiché en entier sur cette couleur de fond. */
  logoBackground?: string;
  github_url?: string;
  demo_url?: string;
}

// Pour ajouter un projet : copier un bloc { ... }, le coller en haut de la liste
// et déposer son image dans public/images/.
export const projects: Project[] = [
  {
    title: 'NetSecOps-AI',
    description:
      "Automatisation intelligente de la supervision et de la réponse aux incidents réseau. Dans un laboratoire GNS3 segmenté, la chaîne reçoit les événements Syslog, les fait analyser par une IA, filtre les faux positifs, alerte sur Telegram et applique une remédiation.",
    technologies: ['GNS3', 'FortiGate', 'n8n', 'Python', 'Netmiko', 'Google Gemini', 'Telegram Bot'],
    image: 'images/netsecops-ai.webp',
    github_url: 'https://github.com/mengoulajonathan82-create/NetSecOps-AI',
  },
  {
    title: 'Campus Food',
    description:
      "Participation au développement d'une application web qui met en relation les universités et les restaurants. Les étudiants commandent depuis la salle de cours et sont livrés dans leur établissement à l'heure de la pause.",
    technologies: ['Application web', 'Commande en ligne', 'Mobile Money', 'Suivi en direct'],
    image: 'images/campusfood.webp',
    logoBackground: '#fbf8f2',
    demo_url: 'https://13-37-203-59.sslip.io/?installer=1',
  },
  {
    title: 'Agent IA Community Manager',
    description:
      "Agent IA métier piloté depuis Telegram : il comprend les messages écrits et vocaux, crée les visuels, rédige les publications et les met en ligne sur Facebook après validation humaine.",
    technologies: ['n8n', 'Agents IA', 'Google Gemini', 'Groq', 'Telegram', 'Google Sheets'],
    image: 'images/agent-ia-community-manager.webp',
    // Dépôt privé : une fois rendu public, retirer les // de la ligne suivante.
    // github_url: 'https://github.com/mengoulajonathan82-create/n8n-ai-community-manager',
  },
];
