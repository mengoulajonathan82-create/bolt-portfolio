import { asset } from '../lib/asset';
import { Github, Linkedin, Mail } from 'lucide-react';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-gray-950 text-white py-12 border-t border-gray-800">
      <div className="container mx-auto px-6">
        <div className="grid md:grid-cols-3 gap-8 mb-8">
          <div>
            <div className="flex items-center gap-3 mb-4">
              <img src={asset('images/logo.webp')} alt="" width={48} height={48} loading="lazy" />
              <h3 className="text-xl font-bold">Jonathan MENGOULA</h3>
            </div>
            <p className="text-gray-400 leading-relaxed">
              Étudiant en réseaux et sécurité, passionné par la cybersécurité, le développement et l'intelligence artificielle.
            </p>
          </div>
          <div>
            <h4 className="text-lg font-semibold mb-4">Navigation</h4>
            <ul className="space-y-2">
              {[
                { id: 'home', label: 'Accueil' },
                { id: 'about', label: 'À propos' },
                { id: 'projects', label: 'Projets' },
                { id: 'skills', label: 'Compétences' },
                { id: 'gallery', label: 'Galerie' },
                { id: 'contact', label: 'Contact' },
              ].map(({ id, label }) => (
                <li key={id}>
                  <a
                    href={`#${id}`}
                    className="text-gray-400 hover:text-emerald-400 transition-colors"
                  >
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-lg font-semibold mb-4">Réseaux Sociaux</h4>
            <div className="flex space-x-4">
              <a
                href="https://github.com/mengoulajonathan82-create"
                target="_blank"
                rel="noopener noreferrer"
                className="p-3 bg-gray-800 rounded-full hover:bg-emerald-500 transition-all duration-300 hover:scale-110"
                aria-label="GitHub"
              >
                <Github size={20} />
              </a>
              <a
                href="https://www.linkedin.com/in/jonathan-mengoula-4046a4335/"
                target="_blank"
                rel="noopener noreferrer"
                className="p-3 bg-gray-800 rounded-full hover:bg-emerald-500 transition-all duration-300 hover:scale-110"
                aria-label="LinkedIn"
              >
                <Linkedin size={20} />
              </a>
            
              <a
                href="mailto:mengoulajonathan82@gmail.com"
                className="p-3 bg-gray-800 rounded-full hover:bg-emerald-500 transition-all duration-300 hover:scale-110"
                aria-label="Email"
              >
                <Mail size={20} />
              </a>
            </div>
            <p className="text-gray-400 mt-4 text-sm">
              mengoulajonathan82@gmail.com
            </p>
          </div>
        </div>

        <div className="border-t border-gray-800 pt-8 text-center">
          <p className="text-gray-400">
            &copy; {currentYear} Jonathan MENGOULA. Tous droits réservés.
          </p>
          <p className="text-gray-500 text-sm mt-2">
            Développé avec React, TypeScript et Tailwind CSS
          </p>
        </div>
      </div>
    </footer>
  );
}
