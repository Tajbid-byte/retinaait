import { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import type { AnalysisResult } from '../types';
import { GRADE_COLORS, GRADE_NAMES, MODEL_NAMES } from '../constants';
import { AlertTriangle, Shield, Info } from 'lucide-react';

interface ResultPanelProps {
  result: AnalysisResult;
}

function ProgressBar({
  value,
  color,
  delay = 0,
}: {
  value: number;
  color: string;
  delay?: number;
}) {
  return (
    <div className="flex-1 h-1.5 bg-[var(--color-border)] rounded-full overflow-hidden">
      <motion.div
        initial={{ width: 0 }}
        animate={{ width: `${value}%` }}
        transition={{ duration: 1.2, delay, ease: [0.4, 0, 0.2, 1] }}
        className="h-full rounded-full"
        style={{ background: color }}
      />
    </div>
  );
}

function LIMECanvas({ grade, color, limeWeights }: { grade: number; color: string; limeWeights: Record<string, number> }) {
  const origRef = useRef<HTMLCanvasElement>(null);
  const limeRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    drawFundus(origRef.current);
    drawLIME(limeRef.current, grade, color, limeWeights);
  }, [grade, color, limeWeights]);

  return (
    <div className="grid grid-cols-2 gap-3">
      <div className="text-center">
        <canvas ref={origRef} width={200} height={160} className="w-full rounded-lg border border-[var(--color-border)]" />
        <p className="font-mono text-[10px] text-[var(--color-muted)] tracking-wider mt-2">ORIGINAL</p>
      </div>
      <div className="text-center">
        <canvas ref={limeRef} width={200} height={160} className="w-full rounded-lg border border-[var(--color-border)]" />
        <p className="font-mono text-[10px] text-[var(--color-muted)] tracking-wider mt-2">LIME HEATMAP</p>
      </div>
    </div>
  );
}

function drawFundus(canvas: HTMLCanvasElement | null) {
  if (!canvas) return;
  const ctx = canvas.getContext('2d')!;
  const w = canvas.width, h = canvas.height, cx = w / 2, cy = h / 2, r = Math.min(w, h) * 0.42;
  ctx.fillStyle = '#060810';
  ctx.fillRect(0, 0, w, h);
  const g = ctx.createRadialGradient(cx, cy, 0, cx, cy, r);
  g.addColorStop(0, '#1c0900');
  g.addColorStop(0.65, '#0b0400');
  g.addColorStop(1, 'transparent');
  ctx.beginPath(); ctx.arc(cx, cy, r, 0, Math.PI * 2); ctx.fillStyle = g; ctx.fill();
  const dg = ctx.createRadialGradient(cx - 20, cy - 10, 1, cx - 20, cy - 10, 14);
  dg.addColorStop(0, '#ffe090');
  dg.addColorStop(0.5, '#c09040');
  dg.addColorStop(1, 'transparent');
  ctx.beginPath(); ctx.arc(cx - 20, cy - 10, 14, 0, Math.PI * 2); ctx.fillStyle = dg; ctx.fill();
  ctx.strokeStyle = 'rgba(180,55,45,.5)';
  ctx.lineWidth = 1.1;
  const vessels = [[cx - 20, cy - 10, cx + 48, cy + 28], [cx - 20, cy - 10, cx + 12, cy - 52], [cx - 20, cy - 10, cx - 60, cy + 32], [cx - 20, cy - 10, cx - 42, cy - 48]];
  vessels.forEach(([x1, y1, x2, y2]) => {
    ctx.beginPath();
    ctx.moveTo(x1, y1);
    ctx.quadraticCurveTo((x1 + x2) / 2 + 15 * (Math.random() - 0.5), (y1 + y2) / 2 + 15 * (Math.random() - 0.5), x2, y2);
    ctx.stroke();
  });
}

function drawLIME(canvas: HTMLCanvasElement | null, grade: number, color: string, limeWeights: Record<string, number>) {
  if (!canvas) return;
  const ctx = canvas.getContext('2d')!;
  const w = canvas.width, h = canvas.height, cx = w / 2, cy = h / 2, r = Math.min(w, h) * 0.42;
  ctx.fillStyle = '#060810';
  ctx.fillRect(0, 0, w, h);
  const g = ctx.createRadialGradient(cx, cy, 0, cx, cy, r);
  g.addColorStop(0, '#1c0900');
  g.addColorStop(0.65, '#0b0400');
  g.addColorStop(1, 'transparent');
  ctx.globalAlpha = 0.18;
  ctx.beginPath(); ctx.arc(cx, cy, r, 0, Math.PI * 2); ctx.fillStyle = g; ctx.fill();
  ctx.globalAlpha = 1;

  const m = color.match(/^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i);
  const rgb = m ? { r: parseInt(m[1], 16), g: parseInt(m[2], 16), b: parseInt(m[3], 16) } : { r: 0, g: 196, b: 160 };
  const intensity = (grade + 1) / 5;
  const totalW = Object.values(limeWeights).reduce((a, b) => a + b, 0) || 1;

  const regions = [
    { x: cx + 28, y: cy + 14, rx: 24, ry: 18, key: 'hemorrhages' },
    { x: cx + 10, y: cy + 38, rx: 20, ry: 16, key: 'microaneurysms' },
    { x: cx - 35, y: cy + 20, rx: 22, ry: 16, key: 'microaneurysms' },
    { x: cx + 40, y: cy - 4, rx: 18, ry: 14, key: 'exudates' },
    { x: cx - 8, y: cy + 46, rx: 16, ry: 13, key: 'vessels' },
    { x: cx - 44, y: cy - 10, rx: 20, ry: 16, key: 'neovascularization' },
    { x: cx + 18, y: cy - 32, rx: 16, ry: 12, key: 'vessels' },
    { x: cx - 22, y: cy - 40, rx: 14, ry: 11, key: 'hemorrhages' },
  ];

  regions.forEach((reg) => {
    const wt = (limeWeights[reg.key] || 0.1) / totalW;
    const alpha = Math.min(0.9, wt * 5 * intensity + 0.1);
    ctx.save();
    ctx.globalAlpha = alpha;
    const rg = ctx.createRadialGradient(reg.x, reg.y, 0, reg.x, reg.y, Math.max(reg.rx, reg.ry));
    rg.addColorStop(0, `rgba(${rgb.r},${rgb.g},${rgb.b},0.95)`);
    rg.addColorStop(1, `rgba(${rgb.r},${rgb.g},${rgb.b},0)`);
    ctx.beginPath();
    ctx.ellipse(reg.x, reg.y, reg.rx, reg.ry, 0, 0, Math.PI * 2);
    ctx.fillStyle = rg;
    ctx.fill();
    ctx.restore();
  });
}

export default function ResultPanel({ result }: ResultPanelProps) {
  const grade = Math.max(0, Math.min(4, result.grade));
  const color = GRADE_COLORS[grade];
  const probs = result.probabilities || [0, 0, 0, 0, 0];
  const modelScores = result.model_scores || {};
  const urgencyClass =
    result.urgency === 'urgent' || result.urgency === 'emergency'
      ? 'border-l-[var(--color-rose)]'
      : result.urgency === 'moderate'
      ? 'border-l-[var(--color-amber)]'
      : 'border-l-[var(--color-accent)]';

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="flex flex-col gap-5"
    >
      {/* Grade Hero */}
      <div className="flex items-center gap-4 p-4 rounded-xl bg-[var(--color-elevated)] border border-[var(--color-border)]">
        <div className="font-display text-4xl sm:text-5xl font-bold" style={{ color }}>
          Grade {result.grade}
        </div>
        <div>
          <div className="text-sm sm:text-base font-semibold text-[var(--color-heading)]">
            {result.grade_name}
          </div>
          <div className="text-xs text-[var(--color-subtle)] mt-0.5 leading-relaxed">
            {result.findings}
          </div>
        </div>
      </div>

      {/* Confidence */}
      <div>
        <p className="font-mono text-[10px] font-bold tracking-[0.2em] uppercase text-[var(--color-muted)] mb-2">
          Ensemble Confidence
        </p>
        <div className="flex items-center gap-3">
          <span className="text-xs text-[var(--color-secondary)] w-20 flex-shrink-0">Certainty</span>
          <ProgressBar value={Math.round((result.confidence || 0) * 100)} color="linear-gradient(90deg, var(--color-accent), var(--color-blue))" />
          <span className="font-mono text-xs font-bold text-[var(--color-accent)] min-w-[40px] text-right">
            {Math.round((result.confidence || 0) * 100)}%
          </span>
        </div>
      </div>

      {/* Grade Probabilities */}
      <div>
        <p className="font-mono text-[10px] font-bold tracking-[0.2em] uppercase text-[var(--color-muted)] mb-3">
          Grade Probabilities
        </p>
        <div className="flex flex-col gap-2">
          {GRADE_NAMES.map((name, i) => (
            <div key={name} className="flex items-center gap-3">
              <span className="text-xs text-[var(--color-secondary)] w-28 flex-shrink-0 truncate">{name}</span>
              <ProgressBar value={Math.round((probs[i] || 0) * 100)} color={GRADE_COLORS[i]} delay={i * 0.1} />
              <span className="font-mono text-[11px] font-bold min-w-[36px] text-right" style={{ color: GRADE_COLORS[i] }}>
                {Math.round((probs[i] || 0) * 100)}%
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Model Agreement */}
      <div>
        <p className="font-mono text-[10px] font-bold tracking-[0.2em] uppercase text-[var(--color-muted)] mb-3">
          Model Agreement
        </p>
        <div className="grid grid-cols-2 gap-2">
          {MODEL_NAMES.map((name, i) => {
            const score = modelScores[name] || 0;
            return (
              <div key={name} className="p-3 rounded-lg bg-[var(--color-elevated)] border border-[var(--color-border)]">
                <p className="text-xs font-semibold text-[var(--color-primary-text)] mb-2 truncate">{name}</p>
                <div className="h-1 bg-[var(--color-border)] rounded-full overflow-hidden mb-1.5">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: `${Math.round(score * 100)}%` }}
                    transition={{ duration: 1.2, delay: 0.3 + i * 0.1 }}
                    className="h-full rounded-full bg-gradient-to-r from-[var(--color-purple)] to-[var(--color-blue)]"
                  />
                </div>
                <p className="font-mono text-[10px] text-[var(--color-muted)]">{Math.round(score * 100)}% confidence</p>
              </div>
            );
          })}
        </div>
      </div>

      {/* LIME */}
      <div>
        <p className="font-mono text-[10px] font-bold tracking-[0.2em] uppercase text-[var(--color-muted)] mb-3">
          LIME Explanation Map
        </p>
        <LIMECanvas grade={grade} color={color} limeWeights={result.lime_weights || {}} />
      </div>

      {/* Recommendation */}
      <div className={`p-4 rounded-r-xl bg-[var(--color-elevated)] border-l-[3px] ${urgencyClass}`}>
        <div className="flex items-start gap-2.5">
          {result.urgency === 'urgent' || result.urgency === 'emergency' ? (
            <AlertTriangle size={16} className="text-[var(--color-rose)] mt-0.5 flex-shrink-0" />
          ) : (
            <Shield size={16} className="text-[var(--color-accent)] mt-0.5 flex-shrink-0" />
          )}
          <p className="text-sm text-[var(--color-primary-text)] leading-relaxed font-light">
            {result.recommendation}
          </p>
        </div>
      </div>

      {/* Disclaimer */}
      <div className="flex items-start gap-2.5 p-3 rounded-lg bg-[var(--color-elevated)] border border-[var(--color-border)]">
        <Info size={14} className="text-[var(--color-muted)] mt-0.5 flex-shrink-0" />
        <p className="font-mono text-[10px] text-[var(--color-muted)] leading-relaxed">
          {result.disclaimer}
        </p>
      </div>
    </motion.div>
  );
}
