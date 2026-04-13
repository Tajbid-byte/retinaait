import { motion } from 'framer-motion';
import { ArrowDown, Eye } from 'lucide-react';

const stats = [
  { value: '8+', label: 'CNN Models' },
  { value: '94%', label: 'Ensemble Accuracy' },
  { value: '5', label: 'DR Grades' },
  { value: 'LIME', label: 'Explainability' },
];

export default function Hero() {
  return (
    <section className="relative min-h-screen flex flex-col items-center justify-center px-4 sm:px-6 pt-24 pb-16 overflow-hidden">
      {/* Background Effects */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 right-0 w-[60%] h-[50%] bg-[radial-gradient(ellipse_at_top_right,rgba(0,212,170,0.06),transparent_60%)]" />
        <div className="absolute bottom-0 left-0 w-[50%] h-[40%] bg-[radial-gradient(ellipse_at_bottom_left,rgba(59,158,255,0.05),transparent_60%)]" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[40%] h-[30%] bg-[radial-gradient(ellipse,rgba(139,92,246,0.03),transparent_70%)]" />
        {/* Grid */}
        <div className="absolute inset-0 opacity-[0.03]"
          style={{
            backgroundImage: `linear-gradient(var(--color-border) 1px, transparent 1px), linear-gradient(90deg, var(--color-border) 1px, transparent 1px)`,
            backgroundSize: '60px 60px'
          }}
        />
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-4xl mx-auto text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1, duration: 0.6 }}
          className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[var(--color-accent)]/5 border border-[var(--color-accent)]/15 mb-8"
        >
          <Eye size={14} className="text-[var(--color-accent)]" />
          <span className="font-mono text-[10px] sm:text-xs font-bold tracking-[0.2em] uppercase text-[var(--color-accent)]">
            APTOS 2019 · Transfer Learning · LIME XAI
          </span>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.25, duration: 0.7 }}
          className="font-display text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-[var(--color-heading)] leading-[1.05] tracking-tight"
        >
          Intelligent Screening for{' '}
          <em className="text-gradient italic">Diabetic Retinopathy</em>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4, duration: 0.7 }}
          className="mt-6 text-base sm:text-lg text-[var(--color-subtle)] leading-relaxed max-w-2xl mx-auto font-light"
        >
          Mitigating the Accuracy–Explainability Trade-Off through CNN–CatBoost stacking
          across 8 transfer learning architectures with LIME-based clinical transparency.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.55, duration: 0.7 }}
          className="flex flex-wrap items-center justify-center gap-3 mt-10"
        >
          <a
            href="#screen"
            className="group inline-flex items-center gap-2 px-7 py-3.5 bg-gradient-to-r from-[var(--color-accent)] to-[var(--color-blue)] text-white text-sm font-semibold rounded-xl shadow-lg shadow-[var(--color-accent)]/20 hover:shadow-[var(--color-accent)]/40 hover:-translate-y-0.5 transition-all duration-300"
          >
            <ArrowDown size={16} className="group-hover:translate-y-0.5 transition-transform" />
            Start Screening
          </a>
          <a
            href="#pipeline"
            className="inline-flex items-center gap-2 px-6 py-3.5 text-sm font-medium text-[var(--color-primary-text)] border border-[var(--color-border)] rounded-xl hover:border-[var(--color-accent)] hover:text-[var(--color-accent)] hover:-translate-y-0.5 transition-all duration-300"
          >
            View Pipeline
          </a>
        </motion.div>

        {/* Stats */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.7, duration: 0.7 }}
          className="mt-16 sm:mt-20 inline-flex flex-wrap justify-center rounded-2xl border border-[var(--color-border)] overflow-hidden glass-card"
        >
          {stats.map((stat, i) => (
            <div
              key={stat.label}
              className={`px-6 sm:px-10 py-5 text-center ${
                i < stats.length - 1 ? 'border-r border-[var(--color-border)]' : ''
              } min-w-[120px]`}
            >
              <div className="font-display text-2xl sm:text-3xl font-bold text-[var(--color-heading)]">
                {stat.value.includes('%') || stat.value.includes('+') ? (
                  <>
                    {stat.value.replace(/[%+]/, '')}
                    <span className="text-[var(--color-accent)]">
                      {stat.value.match(/[%+]/)?.[0]}
                    </span>
                  </>
                ) : (
                  stat.value
                )}
              </div>
              <div className="mt-1 text-[10px] sm:text-xs font-semibold uppercase tracking-wider text-[var(--color-muted)]">
                {stat.label}
              </div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
