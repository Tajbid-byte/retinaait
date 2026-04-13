import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MODELS } from '../constants';
import SectionHeader from './SectionHeader';
import { useInView } from '../hooks/useInView';

export default function ModelsSection() {
  const [selectedModel, setSelectedModel] = useState<string | null>(null);
  const [ref, inView] = useInView(0.1);

  const selected = MODELS.find((m) => m.name === selectedModel);

  return (
    <section id="models" className="relative">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-20 sm:py-28">
        <SectionHeader
          eyebrow="Base Models"
          title="8 Transfer Learning Architectures"
          description="Each architecture contributes a unique inductive bias — enabling powerful ensemble diversity for DR grading."
        />

        <div ref={ref} className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3 mt-10">
          {MODELS.map((model, i) => (
            <motion.button
              key={model.name}
              initial={{ opacity: 0, y: 16 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: i * 0.06, duration: 0.5 }}
              onClick={() => setSelectedModel(selectedModel === model.name ? null : model.name)}
              className={`p-4 rounded-xl border text-center transition-all duration-300 hover:-translate-y-1 ${
                selectedModel === model.name
                  ? 'border-[var(--color-accent)] bg-[var(--color-accent)]/[0.04] shadow-lg shadow-[var(--color-accent)]/10'
                  : 'border-[var(--color-border)] bg-[var(--color-surface)] hover:border-[var(--color-accent)]/30'
              }`}
            >
              <span className="text-2xl block mb-2">{model.icon}</span>
              <div className="text-xs sm:text-sm font-bold text-[var(--color-heading)] mb-1">{model.name}</div>
              <div className="text-[10px] sm:text-xs text-[var(--color-muted)] font-light">{model.type}</div>
            </motion.button>
          ))}
        </div>

        <AnimatePresence>
          {selected && (
            <motion.div
              initial={{ opacity: 0, y: -8, height: 0 }}
              animate={{ opacity: 1, y: 0, height: 'auto' }}
              exit={{ opacity: 0, y: -8, height: 0 }}
              transition={{ duration: 0.3 }}
              className="overflow-hidden"
            >
              <div className="mt-5 p-5 rounded-xl bg-[var(--color-accent)]/[0.03] border border-[var(--color-accent)]/15">
                <p className="text-sm font-semibold text-[var(--color-accent)] mb-2">{selected.name}</p>
                <p className="text-sm text-[var(--color-secondary)] leading-relaxed font-light">
                  {selected.description}
                </p>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
