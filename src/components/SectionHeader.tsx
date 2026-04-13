import { motion } from 'framer-motion';
import { useInView } from '../hooks/useInView';

interface SectionHeaderProps {
  eyebrow: string;
  title: string;
  description?: string;
}

export default function SectionHeader({ eyebrow, title, description }: SectionHeaderProps) {
  const [ref, inView] = useInView(0.2);

  return (
    <div ref={ref}>
      <motion.p
        initial={{ opacity: 0, y: 12 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.5 }}
        className="font-mono text-[10px] sm:text-xs font-bold tracking-[0.25em] uppercase text-[var(--color-accent)] mb-3"
      >
        {eyebrow}
      </motion.p>
      <motion.h2
        initial={{ opacity: 0, y: 16 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.6, delay: 0.1 }}
        className="font-display text-2xl sm:text-3xl md:text-4xl font-bold text-[var(--color-heading)] tracking-tight leading-tight"
      >
        {title}
      </motion.h2>
      {description && (
        <motion.p
          initial={{ opacity: 0, y: 12 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="mt-4 text-sm sm:text-base text-[var(--color-subtle)] leading-relaxed max-w-xl font-light"
        >
          {description}
        </motion.p>
      )}
    </div>
  );
}
