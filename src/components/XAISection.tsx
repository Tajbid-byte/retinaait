import { motion } from 'framer-motion';
import { Search, Brain, Scale, Building2 } from 'lucide-react';
import SectionHeader from './SectionHeader';
import { useInView } from '../hooks/useInView';

const cards = [
  {
    icon: Search,
    name: 'LIME Superpixel Maps',
    description:
      'LIME generates pixel-level importance maps highlighting which retinal regions most strongly influenced the model\'s prediction — enabling clinicians to validate AI reasoning against known pathology locations.',
  },
  {
    icon: Brain,
    name: 'Pathology Localization',
    description:
      'For Severe NPDR (Grade 3) cases, LIME correctly localizes microaneurysms, flame hemorrhages, and venous beading — the exact features ophthalmologists use for clinical grading.',
  },
  {
    icon: Scale,
    name: 'Accuracy–Explainability Balance',
    description:
      "CNN–CatBoost stacking preserves per-model interpretability. CatBoost feature importance over the probability meta-features further quantifies each CNN's contribution to the final decision.",
  },
  {
    icon: Building2,
    name: 'Clinical Translation',
    description:
      'LIME explanations provide ophthalmologists with trustworthy visual rationale — supporting informed decision-making and regulatory pathways for AI-assisted DR screening deployment.',
  },
];

export default function XAISection() {
  const [ref, inView] = useInView(0.1);

  return (
    <section id="xai" className="relative">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-20 sm:py-28">
        <SectionHeader
          eyebrow="Explainability"
          title="XAI Analysis with LIME"
          description="The core research contribution — high accuracy without sacrificing clinical explainability through Local Interpretable Model-agnostic Explanations."
        />

        <div ref={ref} className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-10">
          {cards.map((card, i) => {
            const Icon = card.icon;
            return (
              <motion.div
                key={card.name}
                initial={{ opacity: 0, y: 20 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: i * 0.1, duration: 0.5 }}
                className="group p-6 rounded-xl bg-[var(--color-surface)] border border-[var(--color-border)] hover:border-[var(--color-purple)]/30 hover:-translate-y-1 hover:shadow-xl hover:shadow-[var(--color-purple)]/5 transition-all duration-300"
              >
                <div className="w-12 h-12 rounded-xl bg-[var(--color-purple)]/8 border border-[var(--color-purple)]/15 flex items-center justify-center mb-4 group-hover:scale-105 transition-transform">
                  <Icon size={22} className="text-[var(--color-purple)]" />
                </div>
                <h3 className="font-display text-lg font-semibold text-[var(--color-heading)] mb-2">
                  {card.name}
                </h3>
                <p className="text-sm text-[var(--color-subtle)] leading-relaxed font-light">
                  {card.description}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
