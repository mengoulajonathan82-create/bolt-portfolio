import { useState, useEffect } from 'react';
import { Github, Linkedin, Mail, Download } from 'lucide-react';
import { asset } from '../lib/asset';
import BlurText from './BlurText';

export default function Hero() {
  const [text, setText] = useState('');
  const fullText = 'Étudiant IT, Cybersécurité & IA';
  const [index, setIndex] = useState(0);

  useEffect(() => {
    if (index < fullText.length) {
      const timeout = setTimeout(() => {
        setText(fullText.slice(0, index + 1));
        setIndex(index + 1);
      }, 100);
      return () => clearTimeout(timeout);
    }
  }, [index]);

  return (
    <section
      id="home"
      className="min-h-screen flex items-center justify-center text-white relative overflow-hidden bg-cover bg-center md:bg-fixed"
      style={{ backgroundImage: `url('${asset('images/hero.webp')}')` }}
    >
      {/* Overlay sombre pour améliorer la lisibilité du texte */}
      <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/65 to-gray-900"></div>

      <div className="container mx-auto px-6 py-20 relative z-10">
        <div className="max-w-4xl mx-auto text-center">
          <div className="mb-8 rise">
            <p className="text-sm text-gray-300 mb-6">Bienvenue sur mon portfolio</p>
          </div>

          <h1 className="text-5xl md:text-7xl font-bold mb-4">
            <BlurText text="Jonathan MENGOULA" highlight={['MENGOULA']} />
          </h1>

          <div className="h-16 mb-8">
            <p className="text-2xl md:text-3xl text-emerald-400 font-light">
              {text}
              <span className="animate-pulse">|</span>
            </p>
          </div>

          <p className="text-xl text-gray-200 mb-12 max-w-2xl mx-auto rise" style={{ animationDelay: '350ms' }}>
            Étudiant en réseaux, cybersécurité et développement. Je conçois aussi des agents IA métiers et des automatisations au service d'infrastructures plus sûres.
          </p>

          <div className="flex flex-col items-center space-y-6 rise" style={{ animationDelay: '500ms' }}>
            <div className="flex justify-center space-x-6">
              <a
                href="https://github.com/mengoulajonathan82-create"
                aria-label="GitHub"
                target="_blank"
                rel="noopener noreferrer"
                className="p-3 bg-gray-800 rounded-full hover:bg-emerald-500 transition-all duration-300 hover:scale-110"
              >
                <Github size={24} />
              </a>
              <a
                aria-label="LinkedIn"
                href="https://www.linkedin.com/in/jonathan-mengoula-4046a4335/"
                target="_blank"
                rel="noopener noreferrer"
                className="p-3 bg-gray-800 rounded-full hover:bg-emerald-500 transition-all duration-300 hover:scale-110"
              >
                <Linkedin size={24} />
              </a>
              <a
                aria-label="Email"
                href="mailto:mengoulajonathan82@gmail.com"
                className="p-3 bg-gray-800 rounded-full hover:bg-emerald-500 transition-all duration-300 hover:scale-110"
              >
                <Mail size={24} />
              </a>
            </div>

            <a
              href={asset('documents/cv.pdf')}
              download="CV-Jonathan-MENGOULA.pdf"
              className="inline-flex items-center space-x-2 btn-orbit text-white font-semibold py-3 px-8 rounded-full"
            >
              <Download size={20} />
              <span>Télécharger mon CV</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
