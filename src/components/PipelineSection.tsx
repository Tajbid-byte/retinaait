import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown } from 'lucide-react';
import { PIPELINE_PHASES } from '../constants';
import SectionHeader from './SectionHeader';
import { useInView } from '../hooks/useInView';

const colorMap: Record<string, { bg: string; text: string; border: string }> = {
  accent: { bg: 'bg-[var(--color-accent)]/10', text: 'text-[var(--color-accent)]', border: 'border-[var(--color-accent)]/20' },
  blue: { bg: 'bg-[var(--color-blue)]/10', text: 'text-[var(--color-blue)]', border: 'border-[var(--color-blue)]/20' },
  purple: { bg: 'bg-[var(--color-purple)]/10', text: 'text-[var(--color-purple)]', border: 'border-[var(--color-purple)]/20' },
};

export default function PipelineSection() {
  const [openPhase, setOpenPhase] = useState<number>(0);
  const [ref, inView] = useInView(0.1);

  return (
    <section id="pipeline" className="relative">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-20 sm:py-28">
        <SectionHeader
          eyebrow="Methodology"
          title="Three-Phase Research Pipeline"
          description="A rigorous end-to-end pipeline from raw fundus image collection through explainable ensemble classification."
        />

        <div ref={ref} className="flex flex-col gap-3 mt-10">
          {PIPELINE_PHASES.map((phase, idx) => {
            const isOpen = openPhase === idx;
            const colors = colorMap[phase.color] || colorMap.accent;

            return (
              <motion.div
                key={phase.number}
                initial={{ opacity: 0, y: 16 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: idx * 0.1, duration: 0.5 }}
                className="rounded-xl bg-[var(--color-surface)] border border-[var(--color-border)] overflow-hidden"
              >
                <button
                  className="w-full flex items-center gap-4 px-5 sm:px-6 py-4 text-left hover:bg-white/[0.01] transition-colors"
                  onClick={() => setOpenPhase(isOpen ? -1 : idx)}
                >
                  <div className={`w-9 h-9 rounded-lg flex items-center justify-center font-mono text-xs font-bold ${colors.bg} ${colors.text} border ${colors.border} flex-shrink-0`}>
                    {phase.number}
                  </div>
                  <span className="font-display text-base sm:text-lg font-semibold text-[var(--color-heading)] flex-1">
                    {phase.title}
                  </span>
                  <ChevronDown
                    size={18}
                    className={`text-[var(--color-muted)] transition-transform duration-300 ${isOpen ? 'rotate-180' : ''}`}
                  />
                </button>

                <AnimatePresence>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3 }}
                      className="overflow-hidden"
                    >
                      <div className="px-5 sm:px-6 pb-5 sm:pb-6">
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                          {phase.steps.map((step, si) => (
                            <motion.div
                              key={step.name}
                              initial={{ opacity: 0, y: 8 }}
                              animate={{ opacity: 1, y: 0 }}
                              transition={{ delay: si * 0.06 }}
                              className="p-4 rounded-lg bg-[var(--color-elevated)] border border-[var(--color-border)] hover:border-[var(--color-border-light)] transition-colors"
                            >
                              <h4 className="text-sm font-semibold text-[var(--color-heading)] mb-1.5">
                                {step.name}
                              </h4>
                              <p className="text-xs text-[var(--color-subtle)] leading-relaxed font-light">
                                {step.description}
                              </p>
                            </motion.div>
                          ))}
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
