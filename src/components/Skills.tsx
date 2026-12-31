import { Bot, Shield, Terminal, Network, Server, Code, Database, Award, ExternalLink } from 'lucide-react';
import { certificates } from '../data/certificates';
import { asset } from '../lib/asset';
import Reveal from './Reveal';
import SectionTitle from './SectionTitle';

const skillCategories = [
  {
    title: 'Intelligence artificielle & Automatisation',
    icon: <Bot className="text-emerald-400" size={24} />,
    skills: ['Agents IA métiers', 'n8n', 'Google Gemini', 'Groq', 'Intégration d\'API', 'Automatisation NetSecOps', 'Bots Telegram'],
    wide: true
  },
  {
    title: 'Cybersécurité',
    icon: <Shield className="text-emerald-400" size={24} />,
    skills: ['Pentest', 'CTF', 'FortiGate', 'IDS/IPS']
  },
  {
    title: 'Réseaux',
    icon: <Network className="text-emerald-400" size={24} />,
    skills: ['Cisco', 'TCP/IP', 'VPN', 'VLAN', 'Firewall']
  },
  {
    title: 'Systèmes',
    icon: <Server className="text-emerald-400" size={24} />,
    skills: ['Linux', 'VMware', 'Docker', 'Active Directory', 'Ubuntu']
  },
  {
    title: 'Développement',
    icon: <Code className="text-emerald-400" size={24} />,
    skills: ['Python', 'Bash', 'Assembly x86', 'C', 'Git']
  },
  {
    title: 'Bases de données',
    icon: <Database className="text-emerald-400" size={24} />,
    skills: ['PostgreSQL', 'MySQL', 'MariaDB', 'SQL']
  },
  {
    title: 'Terminal & Scripts',
    icon: <Terminal className="text-emerald-400" size={24} />,
    skills: ['Bash', 'PowerShell', 'tmux']
  }
];

export default function Skills() {
  return (
    <section id="skills" className="py-20 bg-gray-900">
      <div className="container mx-auto px-6">
        <SectionTitle
          title="Compétences"
          subtitle="Expertise technique développée à travers projets académiques et expériences professionnelles"
        />

        {/* Compétences */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-20">
          {skillCategories.map((category, index) => (
            <Reveal key={index} delay={(index % 3) * 100} className={`h-full ${category.wide ? 'md:col-span-2 lg:col-span-3' : ''}`}>
            <div className="card-glow h-full bg-gray-800 rounded-lg p-6">
              <div className="flex items-center space-x-3 mb-4">
                {category.icon}
                <h3 className="text-xl font-bold text-white">{category.title}</h3>
              </div>
              <div className="flex flex-wrap gap-2">
                {category.skills.map((skill, skillIndex) => (
                  <span
                    key={skillIndex}
                    className="px-3 py-1.5 bg-gray-900 text-gray-300 text-sm rounded-full hover:bg-emerald-500 hover:text-white transition-colors duration-300 cursor-default"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
            </Reveal>
          ))}
        </div>

        {/* Section Certificats - AVEC CADRE POUR IMAGES */}
        <div className="mt-16 max-w-6xl mx-auto">
          <h3 className="text-3xl font-bold text-white text-center mb-12">
            Certifications & Formations
          </h3>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {certificates.map((cert, index) => (
              <Reveal key={index} delay={(index % 3) * 100} className="h-full">
              <div className="card-glow group h-full bg-gray-800/50 border border-gray-700 rounded-xl overflow-hidden">
                {/* Contenu de la carte */}
                <div className="p-6">
                  {/* En-tête avec icône et badge */}
                  <div className="flex items-start justify-between mb-4">
                    <div className="p-3 bg-emerald-500/20 rounded-lg">
                      <Award className="w-6 h-6 text-emerald-400" />
                    </div>
                    {cert.badgeUrl && (
                      <span className="px-3 py-1 bg-emerald-500/20 text-emerald-400 text-xs font-medium rounded-full border border-emerald-500/30">
                        Badge en ligne
                      </span>
                    )}
                  </div>
                  {/* CADRE POUR L'IMAGE DU CERTIFICAT */}
                <div className="w-full h-40 bg-gray-900 border-b border-gray-700 overflow-hidden flex items-center justify-center">
                  {cert.image ? (
                    <img 
                      src={asset(cert.image)} 
                      alt={cert.title}
                      loading="lazy"
                      className="w-full h-full object-contain p-2 transition-transform duration-700 ease-smooth group-hover:scale-105"
                    />
                  ) : (
                    <div className="flex flex-col items-center justify-center text-gray-600">
                      <Award className="w-12 h-12 mb-2 opacity-30" />
                      <span className="text-xs">Image non disponible</span>
                    </div>
                  )}
                </div>

                  {/* Titre et métadonnées */}
                  <div className="mb-4">
                    <h4 className="text-lg font-bold text-white mb-2">{cert.title}</h4>
                    <div className="flex flex-col gap-1">
                      <span className="font-medium text-emerald-400">{cert.issuer}</span>
                      <span className="text-sm text-gray-400">{cert.date}</span>
                    </div>
                  </div>

                  {/* Description */}
                  <p className="text-sm text-gray-300 mb-4">{cert.description}</p>

                  {/* Compétences */}
                  <div className="flex flex-wrap gap-2 mb-4">
                    {cert.skills.map((skill, i) => (
                      <span
                        key={i}
                        className="px-3 py-1 bg-transparent text-gray-300 text-xs rounded-full border border-gray-600"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>

                  {/* Boutons */}
                  <div className="space-y-2">
                    {cert.badgeUrl && (
                      <a
                        href={cert.badgeUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center justify-center gap-2 w-full px-4 py-2.5 bg-blue-600 hover:bg-blue-700 text-white text-sm font-medium rounded-lg transition-all duration-300 transform hover:scale-105 shadow-lg shadow-blue-600/25"
                      >
                        <ExternalLink className="w-4 h-4" />
                        <span>Voir le badge</span>
                      </a>
                    )}

                    {cert.pdfUrl && (
                      <a
                        href={asset(cert.pdfUrl)}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center justify-center gap-2 w-full px-4 py-2.5 bg-white hover:bg-gray-100 text-gray-900 text-sm font-medium rounded-lg transition-all duration-300 transform hover:scale-105 shadow-lg shadow-white/25"
                      >
                        <ExternalLink className="w-4 h-4" />
                        <span>Voir le certificat (PDF)</span>
                      </a>
                    )}
                  </div>
                </div>
              </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
