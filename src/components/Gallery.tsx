import { useState } from 'react';
import { Maximize2 } from 'lucide-react';
import { projects } from '../data/projects';
import { asset } from '../lib/asset';
import Lightbox from './Lightbox';
import Reveal from './Reveal';
import SectionTitle from './SectionTitle';

interface GalleryImage {
  src: string;
  caption: string;
  /** Couleur de fond des schémas et logos, affichés en entier. */
  background?: string;
}

const projectImages: GalleryImage[] = projects.flatMap(({ image, title, logoBackground }) =>
  image ? [{ src: image, caption: title, background: logoBackground }] : []
);

const images: GalleryImage[] = [
  ...projectImages,
  {
    src: 'images/topologie-vpn.webp',
    caption: 'Topologie multi-sites : VPN IPSec et WireGuard avec pfSense',
    background: '#ffffff',
  },
  {
    src: 'images/topologie_fortinet.png',
    caption: 'Réseau segmenté avec FortiGate et supervision Zabbix',
    background: '#ffffff',
  },
  {
    src: 'https://images.pexels.com/photos/2148222/pexels-photo-2148222.jpeg?auto=compress&cs=tinysrgb&w=1200',
    caption: 'Espace de développement',
  },
];

export default function Gallery() {
  const [selected, setSelected] = useState<GalleryImage | null>(null);

  return (
    <section id="gallery" className="py-20 bg-gray-900">
      <div className="container mx-auto px-6">
        <SectionTitle title="Galerie" subtitle="Découvrez mon univers professionnel et mes projets en images" />

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {images.map((image, index) => (
            <Reveal key={image.src} delay={(index % 3) * 100}>
              <button
                type="button"
                onClick={() => setSelected(image)}
                aria-label={`Agrandir : ${image.caption}`}
                className="card-glow group block w-full text-left rounded-xl overflow-hidden bg-gray-800"
              >
                <span className="relative block h-64 overflow-hidden"
                  style={{ backgroundColor: image.background }}>
                  <img
                    src={asset(image.src)}
                    alt=""
                    loading="lazy"
                    className={`w-full h-full transition-transform duration-700 ease-smooth group-hover:scale-105 ${
                      image.background ? 'object-contain p-2' : 'object-cover object-top'
                    }`}
                  />
                  <span className="absolute top-3 right-3 p-2 rounded-full bg-gray-900/80 text-emerald-400">
                    <Maximize2 size={16} />
                  </span>
                </span>
                <span className="block p-4 text-white font-semibold">{image.caption}</span>
              </button>
            </Reveal>
          ))}
        </div>
      </div>

      {selected && (
        <Lightbox src={asset(selected.src)} alt={selected.caption} onClose={() => setSelected(null)} />
      )}
    </section>
  );
}
