interface BlurTextProps {
  text: string;
  /** Mots affichés en dégradé vert */
  highlight?: string[];
  active?: boolean;
}

/** Texte dont les mots passent du flou au net, l'un après l'autre. */
export default function BlurText({ text, highlight = [], active = true }: BlurTextProps) {
  const words = text.split(' ');
  return (
    <>
      {words.map((word, i) => (
        <span key={i}>
          <span
            className={`blur-word ${active ? 'is-visible' : ''} ${highlight.includes(word) ? 'text-gradient' : ''}`}
            style={{ transitionDelay: `${i * 110}ms`, animationDelay: `${i * 110}ms` }}
          >
            {word}
          </span>
          {i < words.length - 1 && ' '}
        </span>
      ))}
    </>
  );
}
