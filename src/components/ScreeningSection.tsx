import { useState, useCallback, useRef, useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Stethoscope, Wifi, WifiOff, CheckCircle2, XCircle, Server } from 'lucide-react';
import SectionHeader from './SectionHeader';
import UploadZone from './UploadZone';
import AnalysisSteps from './AnalysisSteps';
import ResultPanel from './ResultPanel';
import { API_BASE } from '../constants';
import { testConnection, analyzeImage } from '../api/client';
import type { AnalysisResult, AnalysisStep } from '../types';

const STEP_DEFS: { id: string; label: string }[] = [
  { id: 's1', label: 'Loading image' },
  { id: 's2', label: 'Extracting pixel features' },
  { id: 's3', label: 'CNN ensemble inference' },
  { id: 's4', label: 'CatBoost meta-learning' },
  { id: 's5', label: 'Generating LIME map' },
];

const STEP_LABELS = [
  'LOADING IMAGE...',
  'EXTRACTING FEATURES...',
  'CNN INFERENCE...',
  'CATBOOST META-LEARNING...',
  'GENERATING LIME MAP...',
];

export default function ScreeningSection() {
  const [apiUrl, setApiUrl] = useState(API_BASE);
  const [connectionStatus, setConnectionStatus] = useState<'idle' | 'testing' | 'connected' | 'failed'>('idle');
  const [connectionMsg, setConnectionMsg] = useState('');
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [result, setResult] = useState<AnalysisResult | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [steps, setSteps] = useState<AnalysisStep[]>(STEP_DEFS.map((s) => ({ ...s, status: 'pending' })));
  const [currentLabel, setCurrentLabel] = useState('');
  const stepTimerRef = useRef<ReturnType<typeof setInterval> | null>(null);

  const handleTestConnection = async () => {
    setConnectionStatus('testing');
    setConnectionMsg('');
    try {
      const data = await testConnection(apiUrl.replace(/\/$/, ''));
      setConnectionStatus('connected');
      setConnectionMsg(`Status: ${data.status} | Mode: ${data.mode}`);
    } catch {
      setConnectionStatus('failed');
      setConnectionMsg(`Cannot reach backend at ${apiUrl}`);
    }
  };

  const startStepAnimation = useCallback(() => {
    let idx = 0;
    setSteps(STEP_DEFS.map((s) => ({ ...s, status: 'pending' })));
    setCurrentLabel(STEP_LABELS[0]);

    if (stepTimerRef.current) clearInterval(stepTimerRef.current);
    stepTimerRef.current = setInterval(() => {
      setSteps((prev) =>
        prev.map((step, i) => {
          if (i < idx) return { ...step, status: 'done' };
          if (i === idx) return { ...step, status: 'active' };
          return { ...step, status: 'pending' };
        })
      );
      if (idx < STEP_LABELS.length) {
        setCurrentLabel(STEP_LABELS[idx]);
      }
      idx++;
    }, 600);
  }, []);

  const stopStepAnimation = useCallback(() => {
    if (stepTimerRef.current) clearInterval(stepTimerRef.current);
    setSteps(STEP_DEFS.map((s) => ({ ...s, status: 'done' })));
  }, []);

  useEffect(() => {
    return () => {
      if (stepTimerRef.current) clearInterval(stepTimerRef.current);
    };
  }, []);

  const handleFileSelected = useCallback(
    async (file: File) => {
      setIsAnalyzing(true);
      setResult(null);
      setError(null);
      startStepAnimation();

      try {
        const data = await analyzeImage(apiUrl.replace(/\/$/, ''), file);
        stopStepAnimation();
        setTimeout(() => {
          setResult(data);
          setIsAnalyzing(false);
        }, 200);
      } catch (e: any) {
        stopStepAnimation();
        setError(e.message || 'Analysis failed');
        setIsAnalyzing(false);
      }
    },
    [apiUrl, startStepAnimation, stopStepAnimation]
  );

  return (
    <section id="screen" className="relative">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-20 sm:py-28">
        <SectionHeader
          eyebrow="AI Screening Tool"
          title="Upload Any Retinal Image"
          description="Upload a fundus photograph — the backend extracts real pixel features and runs them through the CNN–CatBoost ensemble. Every image produces unique results."
        />

        {/* API URL Bar */}
        <div className="mt-8 p-3 sm:p-4 rounded-xl bg-[var(--color-surface)] border border-[var(--color-border)] flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
          <div className="flex items-center gap-2 flex-shrink-0">
            <Server size={14} className="text-[var(--color-accent)]" />
            <label className="font-mono text-[10px] font-bold tracking-widest uppercase text-[var(--color-accent)]">
              API
            </label>
          </div>
          <input
            type="text"
            value={apiUrl}
            onChange={(e) => setApiUrl(e.target.value)}
            className="flex-1 bg-[var(--color-elevated)] border border-[var(--color-border)] rounded-lg px-3 py-2 font-mono text-xs text-[var(--color-primary-text)] outline-none focus:border-[var(--color-accent)] transition-colors"
            placeholder="https://your-backend.onrender.com"
          />
          <button
            onClick={handleTestConnection}
            disabled={connectionStatus === 'testing'}
            className="inline-flex items-center justify-center gap-2 px-4 py-2 bg-gradient-to-r from-[var(--color-accent)] to-[var(--color-blue)] text-white font-mono text-xs font-bold tracking-wider rounded-lg hover:opacity-90 transition-opacity disabled:opacity-50 whitespace-nowrap"
          >
            {connectionStatus === 'testing' ? (
              <div className="w-3.5 h-3.5 border border-white/30 border-t-white rounded-full animate-spin" />
            ) : (
              <Wifi size={13} />
            )}
            Test
          </button>
        </div>

        {/* Connection Status */}
        <AnimatePresence>
          {connectionStatus !== 'idle' && connectionStatus !== 'testing' && (
            <motion.div
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              className={`mt-3 px-4 py-3 rounded-xl flex items-center gap-2.5 text-sm ${
                connectionStatus === 'connected'
                  ? 'bg-[var(--color-emerald)]/5 border border-[var(--color-emerald)]/20 text-[var(--color-emerald)]'
                  : 'bg-[var(--color-rose)]/5 border border-[var(--color-rose)]/20 text-[var(--color-rose)]'
              }`}
            >
              {connectionStatus === 'connected' ? <CheckCircle2 size={16} /> : <XCircle size={16} />}
              <span className="text-xs font-medium">
                {connectionStatus === 'connected' ? '✓ Backend connected! ' : '✗ Connection failed. '}
                {connectionMsg}
              </span>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Error */}
        <AnimatePresence>
          {error && (
            <motion.div
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              className="mt-3 px-4 py-3 rounded-xl bg-[var(--color-rose)]/5 border border-[var(--color-rose)]/20 text-[var(--color-rose)] flex items-center gap-2.5"
            >
              <WifiOff size={16} />
              <span className="text-xs font-medium">{error}</span>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Detection Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-5 mt-6">
          <UploadZone onFileSelected={handleFileSelected} isAnalyzing={isAnalyzing} />

          <div className="rounded-2xl border border-[var(--color-border)] bg-[var(--color-surface)] p-5 sm:p-6 flex flex-col min-h-[380px]">
            <AnimatePresence mode="wait">
              {isAnalyzing ? (
                <motion.div key="analyzing" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="flex-1 flex">
                  <AnalysisSteps steps={steps} currentLabel={currentLabel} />
                </motion.div>
              ) : result ? (
                <motion.div key="result" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
                  <ResultPanel result={result} />
                </motion.div>
              ) : (
                <motion.div
                  key="empty"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="flex-1 flex flex-col items-center justify-center gap-3 opacity-30"
                >
                  <Stethoscope size={48} strokeWidth={1} />
                  <p className="text-sm text-center text-[var(--color-muted)] leading-relaxed">
                    Upload a fundus image to begin
                    <br />
                    AI-powered DR screening
                  </p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
