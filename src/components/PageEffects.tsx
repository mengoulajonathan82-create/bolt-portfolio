import { useEffect, useRef } from 'react';

/** Barre de progression du défilement, lueurs d'ambiance et halo des cartes. */
export default function PageEffects() {
  const bar = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onScroll = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const ratio = max > 0 ? window.scrollY / max : 0;
      if (bar.current) bar.current.style.transform = `scaleX(${ratio})`;
    };
    const onPointerMove = (e: PointerEvent) => {
      const card = (e.target as Element).closest?.<HTMLElement>('.card-glow');
      if (!card) return;
      const rect = card.getBoundingClientRect();
      card.style.setProperty('--mx', `${e.clientX - rect.left}px`);
      card.style.setProperty('--my', `${e.clientY - rect.top}px`);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    document.addEventListener('pointermove', onPointerMove, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      document.removeEventListener('pointermove', onPointerMove);
    };
  }, []);

  return (
    <>
      <div ref={bar} aria-hidden="true" className="scroll-progress" />
      <div aria-hidden="true" className="ambient" />
    </>
  );
}
