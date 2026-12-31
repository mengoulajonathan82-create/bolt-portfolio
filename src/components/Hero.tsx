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
    <section id="home" className="min-h-screen flex items-end md:items-center text-white relative overflow-hidden bg-gray-900">
      {/* Photo : en haut sur mobile, à droite sur ordinateur */}
      <div
        aria-hidden="true"
        className="hero-photo absolute top-0 right-0 w-full h-[56vh] md:w-[62%] md:h-full bg-cover bg-[50%_20%]"
        style={{ backgroundImage: `url('${asset('images/hero.webp')}')` }}
      />

      {/* Assombrit le haut de la photo pour que le menu reste lisible */}
      <div aria-hidden="true" className="absolute inset-x-0 top-0 h-32 bg-gradient-to-b from-gray-900 via-gray-900/80 to-transparent" />

      <div className="container mx-auto px-6 pb-14 pt-[36vh] md:py-28 relative z-10">
        <div className="max-w-2xl text-center md:text-left">
          <p className="rise text-sm md:text-base text-gray-300 mb-4">Bienvenue sur mon portfolio</p>

          <h1 className="mb-5 leading-none">
            <span className="block text-3xl md:text-5xl font-light tracking-wide mb-2">
              <BlurText text="Jonathan" />
            </span>
            <span className="block text-[clamp(3rem,15vw,4.5rem)] md:text-[clamp(4.5rem,8.2vw,7.5rem)] font-extrabold tracking-tight">
              <BlurText text="MENGOULA" highlight={['MENGOULA']} />
            </span>
          </h1>

          <span aria-hidden="true" className="hero-line mx-auto md:mx-0" />

          <p className="min-h-[2.5rem] mb-5 text-xl md:text-3xl text-emerald-400 font-light">
            {text}
            <span className="animate-pulse">|</span>
          </p>

          <p className="text-base md:text-lg text-gray-200 mb-9 max-w-xl mx-auto md:mx-0 rise" style={{ animationDelay: '350ms' }}>
            Étudiant en réseaux, cybersécurité et développement. Je conçois aussi des agents IA métiers et des automatisations au service d'infrastructures plus sûres.
          </p>

          <div className="flex flex-col md:flex-row items-center gap-6 rise" style={{ animationDelay: '500ms' }}>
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
              href={asset('documents/CV-Jonathan-MENGOULA.pdf')}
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
