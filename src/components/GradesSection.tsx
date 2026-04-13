import { motion } from 'framer-motion';
import { GRADES } from '../constants';
import SectionHeader from './SectionHeader';
import { useInView } from '../hooks/useInView';

export default function GradesSection() {
  const [ref, inView] = useInView(0.1);

  return (
    <section id="grades" className="relative">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-20 sm:py-28">
        <SectionHeader
          eyebrow="Classification Target"
          title="Five-Grade Severity Classification"
          description="APTOS 2019 fundus images are labeled across five clinically defined diabetic retinopathy severity levels, captured via Vision-Star cameras across Indian clinics."
        />

        <div ref={ref} className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3 sm:gap-4 mt-10">
          {GRADES.map((grade, i) => (
            <motion.div
              key={grade.grade}
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              className="group relative overflow-hidden rounded-xl border border-[var(--color-border)] bg-[var(--color-surface)] p-5 text-center hover:-translate-y-1.5 hover:shadow-lg transition-all duration-300 cursor-default"
              style={{
                borderColor: 'var(--color-border)',
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.borderColor = grade.borderColor;
                e.currentTarget.style.boxShadow = `0 8px 30px ${grade.bgColor}`;
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.borderColor = 'var(--color-border)';
                e.currentTarget.style.boxShadow = 'none';
              }}
            >
              {/* Top accent line */}
              <div
                className="absolute top-0 left-0 right-0 h-0.5"
                style={{ background: grade.color }}
              />

              <div
                className="font-display text-4xl sm:text-5xl font-bold leading-none"
                style={{ color: grade.color }}
              >
                {grade.grade}
              </div>
              <div className="mt-2 text-sm font-semibold text-[var(--color-heading)]">
                {grade.name}
              </div>
              <div className="mt-1 font-mono text-[10px] font-bold tracking-wider text-[var(--color-muted)]">
                {grade.tag}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
