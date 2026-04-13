import { useState } from 'react';
import { motion } from 'framer-motion';
import { RESULTS_6FOLD, RESULTS_4FOLD, RESULTS_ENSEMBLE } from '../constants';
import SectionHeader from './SectionHeader';
import { useInView } from '../hooks/useInView';

interface TableRow {
  model: string;
  accuracy: number;
  precision: number;
  f1: number;
  recall: number;
  tag: string;
  highlight: boolean;
}

function MetricBar({ value, delay = 0 }: { value: number; delay?: number }) {
  const [ref, inView] = useInView(0.3);
  return (
    <div ref={ref} className="flex items-center gap-2.5">
      <div className="flex-1 h-1 bg-[var(--color-border)] rounded-full overflow-hidden min-w-[60px]">
        <motion.div
          initial={{ width: 0 }}
          animate={inView ? { width: `${value}%` } : { width: 0 }}
          transition={{ duration: 1, delay, ease: [0.4, 0, 0.2, 1] }}
          className="h-full rounded-full bg-gradient-to-r from-[var(--color-blue)] to-[var(--color-accent)]"
        />
      </div>
      <span className="font-mono text-[11px] font-bold text-[var(--color-accent)] min-w-[40px] text-right">
        {value}%
      </span>
    </div>
  );
}

function ResultsTable({ rows }: { rows: TableRow[] }) {
  return (
    <div className="overflow-x-auto -mx-2 px-2">
      <table className="w-full text-left">
        <thead>
          <tr>
            {['Model', 'Accuracy', 'Precision', 'F1-Score', 'Recall', ''].map((h) => (
              <th key={h} className="font-mono text-[10px] font-bold tracking-[0.15em] uppercase text-[var(--color-muted)] pb-3 px-3 first:pl-4 border-b border-[var(--color-border)]">
                {h}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row, i) => (
            <tr
              key={row.model}
              className={`group transition-colors ${
                row.highlight
                  ? 'bg-[var(--color-accent)]/[0.03]'
                  : 'hover:bg-white/[0.01]'
              }`}
            >
              <td className={`py-3 px-3 first:pl-4 text-sm ${row.highlight ? 'font-semibold text-[var(--color-heading)] border-l-2 border-l-[var(--color-accent)]' : 'text-[var(--color-primary-text)]'} border-b border-[var(--color-border)]/50`}>
                {row.model}
              </td>
              <td className="py-3 px-3 border-b border-[var(--color-border)]/50"><MetricBar value={row.accuracy} delay={i * 0.05} /></td>
              <td className="py-3 px-3 border-b border-[var(--color-border)]/50"><MetricBar value={row.precision} delay={i * 0.05 + 0.05} /></td>
              <td className="py-3 px-3 border-b border-[var(--color-border)]/50"><MetricBar value={row.f1} delay={i * 0.05 + 0.1} /></td>
              <td className="py-3 px-3 border-b border-[var(--color-border)]/50"><MetricBar value={row.recall} delay={i * 0.05 + 0.15} /></td>
              <td className="py-3 px-3 border-b border-[var(--color-border)]/50">
                {row.tag && (
                  <span className={`font-mono text-[10px] font-bold tracking-wider px-2 py-0.5 rounded ${
                    row.tag === 'BEST' || row.tag === 'TOP'
                      ? 'bg-[var(--color-accent)]/10 text-[var(--color-accent)] border border-[var(--color-accent)]/20'
                      : 'bg-[var(--color-emerald)]/8 text-[var(--color-emerald)] border border-[var(--color-emerald)]/15'
                  }`}>
                    {row.tag}
                  </span>
                )}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

const tabs = [
  { id: '6fold', label: '6-Fold', data: RESULTS_6FOLD },
  { id: '4fold', label: '4-Fold', data: RESULTS_4FOLD },
  { id: 'ensemble', label: 'Ensemble Final', data: RESULTS_ENSEMBLE },
];

export default function ResultsSection() {
  const [activeTab, setActiveTab] = useState('6fold');

  const currentTab = tabs.find((t) => t.id === activeTab)!;

  return (
    <section id="results" className="relative">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-20 sm:py-28">
        <SectionHeader
          eyebrow="Evaluation"
          title="Performance Benchmarks"
          description="Comparative results across all 8 architectures, K-fold configurations, and the final CNN–CatBoost stacking ensemble on the APTOS 2019 test set."
        />

        <div className="mt-10">
          {/* Tabs */}
          <div className="flex gap-0 border-b border-[var(--color-border)] mb-6">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`relative px-5 py-2.5 font-mono text-xs font-bold tracking-wider uppercase transition-colors ${
                  activeTab === tab.id
                    ? 'text-[var(--color-accent)]'
                    : 'text-[var(--color-muted)] hover:text-[var(--color-secondary)]'
                }`}
              >
                {tab.label}
                {activeTab === tab.id && (
                  <motion.div
                    layoutId="tab-indicator"
                    className="absolute bottom-0 left-0 right-0 h-0.5 bg-[var(--color-accent)]"
                    transition={{ type: 'spring', bounce: 0.2, duration: 0.5 }}
                  />
                )}
              </button>
            ))}
          </div>

          <ResultsTable rows={currentTab.data} />

          {activeTab === 'ensemble' && (
            <motion.div
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              className="mt-5 p-5 rounded-xl bg-[var(--color-accent)]/[0.03] border border-[var(--color-accent)]/10"
            >
              <p className="text-sm text-[var(--color-primary-text)] leading-relaxed font-light">
                The <strong className="text-[var(--color-accent)] font-semibold">CNN–CatBoost stacking ensemble</strong> achieves
                +2.9% accuracy over the best single model. CatBoost learns inter-model complementarity from the probability
                meta-features — while LIME explainability is fully preserved at the individual CNN level.
              </p>
            </motion.div>
          )}
        </div>
      </div>
    </section>
  );
}
