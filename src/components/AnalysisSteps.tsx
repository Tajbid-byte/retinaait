import { motion } from 'framer-motion';
import type { AnalysisStep } from '../types';
import { CheckCircle2, Loader2 } from 'lucide-react';

interface AnalysisStepsProps {
  steps: AnalysisStep[];
  currentLabel: string;
}

export default function AnalysisSteps({ steps, currentLabel }: AnalysisStepsProps) {
  return (
    <div className="flex-1 flex flex-col items-center justify-center gap-5">
      {/* Spinner */}
      <div className="relative">
        <div className="w-14 h-14 border-[3px] border-[var(--color-border)] border-t-[var(--color-accent)] rounded-full animate-spin" />
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="w-8 h-8 rounded-full bg-[var(--color-accent)]/10" />
        </div>
      </div>

      {/* Current Step Label */}
      <motion.p
        key={currentLabel}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="font-mono text-xs text-[var(--color-muted)] tracking-[0.2em] uppercase"
      >
        {currentLabel}
      </motion.p>

      {/* Steps List */}
      <div className="flex flex-col gap-2.5 w-56">
        {steps.map((step) => (
          <div
            key={step.id}
            className={`flex items-center gap-3 text-sm transition-colors duration-300 ${
              step.status === 'done'
                ? 'text-[var(--color-emerald)]'
                : step.status === 'active'
                ? 'text-[var(--color-accent)]'
                : 'text-[var(--color-muted)]'
            }`}
          >
            {step.status === 'done' ? (
              <CheckCircle2 size={14} className="flex-shrink-0" />
            ) : step.status === 'active' ? (
              <Loader2 size={14} className="flex-shrink-0 animate-spin" />
            ) : (
              <div className="w-[14px] h-[14px] flex items-center justify-center flex-shrink-0">
                <div className="w-1.5 h-1.5 rounded-full bg-[var(--color-border)]" />
              </div>
            )}
            <span className="text-xs">{step.label}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
