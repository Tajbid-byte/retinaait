import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { ARCH_BLOCKS } from '../constants';
import SectionHeader from './SectionHeader';
import { useInView } from '../hooks/useInView';

const variantStyles: Record<string, string> = {
  input: 'bg-[var(--color-accent)]/8 border-[var(--color-accent)]/20 text-[var(--color-accent)]',
  pretrained: 'bg-[var(--color-emerald)]/8 border-[var(--color-emerald)]/20 text-[var(--color-emerald)]',
  feature: 'bg-[var(--color-amber)]/8 border-[var(--color-amber)]/20 text-[var(--color-amber)]',
  dropout: 'bg-[var(--color-rose)]/8 border-[var(--color-rose)]/20 text-[var(--color-rose)]',
  dense: 'bg-[var(--color-purple)]/8 border-[var(--color-purple)]/20 text-[var(--color-purple)]',
  output: 'bg-[var(--color-accent)]/15 border-[var(--color-accent)]/40 text-[var(--color-accent-light)]',
};

export default function ArchitectureSection() {
  const [ref, inView] = useInView(0.1);

  return (
    <section className="relative">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-20 sm:py-28">
        <SectionHeader
          eyebrow="Architecture"
          title="Transfer Learning Architecture"
          description="A unified template applied to all 8 backbone models, with a custom classification head and CatBoost meta-learner for ensemble stacking."
        />

        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="mt-10 flex flex-wrap items-center justify-center gap-2 sm:gap-3 p-6 sm:p-8 rounded-2xl bg-[var(--color-surface)] border border-[var(--color-border)]"
        >
          {ARCH_BLOCKS.map((block, i) => (
            <div key={i} className="flex items-center gap-2 sm:gap-3">
              <div className={`px-3 sm:px-4 py-2.5 rounded-lg border font-mono text-center ${variantStyles[block.variant]}`}>
                <div className="text-[10px] sm:text-xs font-bold leading-tight">{block.label}</div>
                <div className="text-[9px] sm:text-[10px] font-normal opacity-50 mt-0.5">{block.sublabel}</div>
              </div>
              {i < ARCH_BLOCKS.length - 1 && (
                <ArrowRight size={14} className="text-[var(--color-muted)] flex-shrink-0" />
              )}
            </div>
          ))}
        </motion.div>

        {/* Callout */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="mt-5 p-5 rounded-xl bg-[var(--color-accent)]/[0.03] border border-[var(--color-accent)]/10"
        >
          <p className="text-sm text-[var(--color-primary-text)] leading-relaxed font-light">
            <strong className="text-[var(--color-accent)] font-semibold">CNN–CatBoost Stacking:</strong>{' '}
            Softmax probability vectors (1×5) from each top-N CNN form a meta-feature matrix. A{' '}
            <strong className="text-[var(--color-accent)] font-semibold">CatBoost gradient boosting classifier</strong>{' '}
            serves as the final meta-learner — combining diverse model perspectives while LIME
            explainability is preserved at the individual CNN level.
          </p>
        </motion.div>
      </div>
    </section>
  );
}
