import { useInView } from '../hooks/useInView';
import BlurText from './BlurText';

interface SectionTitleProps {
  title: string;
  subtitle: string;
}

export default function SectionTitle({ title, subtitle }: SectionTitleProps) {
  const { ref, inView } = useInView<HTMLDivElement>();
  return (
    <div ref={ref} className="text-center mb-16">
      <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
        <BlurText text={title} active={inView} />
      </h2>
      <span aria-hidden="true" className={`title-line ${inView ? 'is-visible' : ''}`} />
      <p className={`reveal text-gray-400 max-w-2xl mx-auto ${inView ? 'is-visible' : ''}`}>{subtitle}</p>
    </div>
  );
}
