import { useState } from 'react';
import { ExternalLink, FolderGit2, Github, Maximize2 } from 'lucide-react';
import { projects, type Project } from '../data/projects';
import { asset } from '../lib/asset';
import Lightbox from './Lightbox';
import Reveal from './Reveal';
import SectionTitle from './SectionTitle';

export default function Projects() {
  const [selected, setSelected] = useState<Project | null>(null);

  return (
    <section id="projects" className="py-20 bg-gray-800">
      <div className="container mx-auto px-6">
        <SectionTitle
          title="Projets"
          subtitle="Une sélection de mes réalisations techniques en réseaux, cybersécurité, développement et intelligence artificielle"
        />

        {projects.length === 0 && (
          <p className="text-gray-400 text-center">Aucun projet à afficher pour le moment.</p>
        )}

        <div className="flex flex-wrap justify-center gap-8">
          {projects.map((project, index) => (
            <Reveal key={project.title} delay={(index % 3) * 100} className="w-full md:w-[calc(50%-1rem)] lg:w-[calc(33.333%-1.334rem)]">
              <article className="card-glow group h-full flex flex-col bg-gray-900 rounded-lg overflow-hidden">
                {project.image ? (
                  <button
                    type="button"
                    onClick={() => setSelected(project)}
                    aria-label={`Agrandir l'image du projet ${project.title}`}
                    className="relative block w-full aspect-video overflow-hidden"
                    style={{ backgroundColor: project.logoBackground }}
                  >
                    <img
                      src={asset(project.image)}
                      alt=""
                      loading="lazy"
                      className={`w-full h-full transition-transform duration-700 ease-smooth group-hover:scale-105 ${
                        project.logoBackground ? 'object-contain p-4' : 'object-cover object-top'
                      }`}
                    />
                    <span className="absolute top-3 right-3 p-2 rounded-full bg-gray-900/80 text-emerald-400">
                      <Maximize2 size={16} />
                    </span>
                  </button>
                ) : (
                  <div className="aspect-video grid place-items-center bg-gradient-to-br from-emerald-900/60 to-gray-900 text-emerald-400">
                    <FolderGit2 size={56} strokeWidth={1.25} />
                  </div>
                )}

                <div className="p-6 flex flex-col flex-1">
                  <h3 className="text-xl font-bold text-white mb-3">{project.title}</h3>
                  <p className="text-gray-400 mb-4 text-sm leading-relaxed flex-1">{project.description}</p>

                  <div className="flex flex-wrap gap-2 mb-4">
                    {project.technologies.map((tech) => (
                      <span key={tech} className="px-3 py-1 bg-gray-800 text-emerald-400 text-xs rounded-full">
                        {tech}
                      </span>
                    ))}
                  </div>

                  <div className="flex space-x-4">
                    {project.github_url && (
                      <a
                        href={project.github_url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center space-x-2 text-gray-400 hover:text-emerald-400 transition-colors"
                      >
                        <Github size={18} />
                        <span className="text-sm">Code</span>
                      </a>
                    )}
                    {project.demo_url && (
                      <a
                        href={project.demo_url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center space-x-2 text-gray-400 hover:text-emerald-400 transition-colors"
                      >
                        <ExternalLink size={18} />
                        <span className="text-sm">Démo</span>
                      </a>
                    )}
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>

      {selected?.image && (
        <Lightbox src={asset(selected.image)} alt={selected.title} onClose={() => setSelected(null)} />
      )}
    </section>
  );
}
