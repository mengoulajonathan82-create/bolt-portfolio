export interface Certificate {
  title: string;
  issuer: string;
  date: string;
  description: string;
  skills: string[];
  /** Fichier dans public/images/ */
  image?: string;
  /** Lien public Credly */
  badgeUrl?: string;
  /** Fichier dans public/documents/ */
  pdfUrl?: string;
}

// Pour ajouter un certificat : copier un bloc { ... }, le coller en haut de la
// liste, déposer le badge dans public/images/ et le PDF dans public/documents/.
export const certificates: Certificate[] = [
  {
    title: "CCNA: Switching, Routing, and Wireless Essentials",
    issuer: "Cisco Networking Academy",
    date: "26/11/2026",
    description: "Cisco certifie que le titulaire de ce badge a réussi le cours Commutation, routage et réseaux sans fil : configuration sécurisée de LAN filaires et Wi-Fi, protocoles de redondance et résolution de problèmes.",
    skills: ["Access Connectivity", "Access Security", "First-hop Redundancy", "High Availability", "IP services", "Routing", "Switching Protocols", "Wireless LAN Controllers"],
    image: "images/ccna-switching-routing-wireless-essentials.png",
    badgeUrl: "https://www.credly.com/badges/4e839a5d-1dc3-423f-aacf-1bca844715f0/public_url",
    pdfUrl: "documents/CCNA-Switching-Routing-Wireless-Essentials.pdf",
  },
  {
    title: "CCNA: Introduction to Networks",
    issuer: "Cisco Networking Academy",
    date: "06/03/2026",
    description: "Cisco certifie que le titulaire de ce badge a réussi le cours Introduction aux réseaux et a obtenu ce niveau de reconnaissance étudiant.",
    skills: [ "Ethernet", "IP connectivity", "IP services", "IP Subnetting", "IPv4 And IPv6 Addressing", "Network Fundamentals", "Security Fundamentals", "Switching",],
    image: "images/ccna-introduction-to-networks.png",
    badgeUrl: "https://www.credly.com/badges/9fd8fa11-3395-47a1-b32b-692d32d45858/public_url",
    pdfUrl: "documents/CCNA-_Introduction_to_Networks_certificate.pdf",
  },
  {
      title: "Introduction à la Cybersécurité",
      issuer: "Cisco Networking Academy",
      date: "Jan 28, 2026",
      description: "Formation complète sur les fondamentaux de la cybersécurité et les meilleures pratiques de protection",
      skills: [
        "Cybersécurité & bonnes pratiques",
        "Réseaux & vulnérabilités",
        "Protection des données",
        "Détection des menaces",
        "Sécurité informatique"
      ],
      image: "images/introduction-to-cybersecurity.png",
      pdfUrl: "documents/Introduction_to_Cybersecurity_certificate.pdf",
      badgeUrl: "https://www.credly.com/badges/1e2b3be8-a838-421d-bc5d-62bacff09261/public_url",
    },
  {
    title: "Introduction to Packet Tracer",
    issuer: "Cisco Networking Academy",
    date: "Jan 31, 2026",
    image: "images/introduction-to-packet-tracer.png",
    description: "Prise en main de Cisco Packet Tracer : création et simulation de réseaux et d'objets connectés",
    skills: [
      "Cisco Packet Tracer",
      "IoT Simulation",
      "Network Simulation"
    ],
    badgeUrl: "https://www.credly.com/badges/3112d4b7-e7c3-4f1a-b926-cf7fec034c31/public_url",
    pdfUrl: "documents/IntrotoPacketTracer.pdf",
  },
  {
    title: "Fortinet Certified Associate Cybersecurity",
    issuer: "Fortinet",
    date: "27/02/2026",
    description: "La certification Fortinet Certified Associate in Cybersecurity valide que son titulaire est capable d'effectuer des opérations de haut niveau sur un équipement FortiGate.",
    skills: ["Antivirus", "Application Control", "Authentication", "Cybersecurity", "Firewall", "FortiGate", "Intrusion Detection Systems", "SSL Inspection", "Virtual Private Networks (VPN)", "Web Filtering"],
    image: "images/fortinet-certified-associate-cybersecurity.1.png",
    badgeUrl: "https://www.credly.com/badges/fb22e8a4-4d29-471c-be69-9b0d88a5ec48/public_url",
    pdfUrl: "documents/Fortinet Certified Associate in Cybersecurity.pdf",
  },
  {
    title: "Fortinet Certified Fundamentals Cybersecurity",
    issuer: "Fortinet",
    date: "27/02/2026",
    description: "La certification Fortinet Certified Fundamentals in Cybersecurity valide que son titulaire a maîtrisé les compétences techniques et les connaissances requises pour tout poste de débutant en cybersécurité",
    skills: [ "Application Security",
      "Cybersecurity",
      "Malware Attacks",
      "Network Security",
      "Secure SD-WAN",
      "Security Operations",
      "Social Engineering",],
    image: "images/fortinet-certified-fundamentals-cybersecurity.png",
    badgeUrl: "https://www.credly.com/badges/3f55308f-77b1-44a3-9bd9-a1434459236b/public_url",
    pdfUrl: "documents/Fortinet Certified Fundamentals in Cybersecurity.pdf",
  },
];
