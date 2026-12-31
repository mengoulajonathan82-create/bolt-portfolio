import { useEffect, useRef } from 'react';
import { X } from 'lucide-react';

interface LightboxProps {
  src: string;
  alt: string;
  onClose: () => void;
}

/** Affiche une image en grand. Fermeture : Échap, clic ou bouton. */
export default function Lightbox({ src, alt, onClose }: LightboxProps) {
  const ref = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = ref.current;
    // Repli pour les navigateurs sans showModal (iOS < 15.4)
    if (dialog?.showModal) dialog.showModal();
    else dialog?.setAttribute('open', '');
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = '';
      dialog?.close?.();
    };
  }, []);

  return (
    <dialog ref={ref} className="lightbox" aria-label={alt} onCancel={onClose} onClick={onClose}>
      <button
        type="button"
        onClick={onClose}
        aria-label="Fermer l'image"
        className="absolute top-4 right-4 p-3 rounded-full bg-gray-800 text-white hover:bg-emerald-500 transition-colors"
      >
        <X size={22} />
      </button>
      <figure className="flex flex-col items-center gap-4">
        <img src={src} alt={alt} className="max-w-[92vw] max-h-[82vh] object-contain rounded-lg bg-white" />
        <figcaption className="text-gray-200 text-center px-4">{alt}</figcaption>
      </figure>
    </dialog>
  );
}
