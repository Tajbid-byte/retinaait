import { useRef, useState, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Upload, Camera, RotateCcw, Zap, ImageIcon } from 'lucide-react';

interface UploadZoneProps {
  onFileSelected: (file: File) => void;
  isAnalyzing: boolean;
}

export default function UploadZone({ onFileSelected, isAnalyzing }: UploadZoneProps) {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [preview, setPreview] = useState<string | null>(null);
  const [isDragging, setIsDragging] = useState(false);
  const [currentFile, setCurrentFile] = useState<File | null>(null);

  const handleFile = useCallback((file: File) => {
    if (!file.type.startsWith('image/')) return;
    setCurrentFile(file);
    const reader = new FileReader();
    reader.onload = (e) => {
      setPreview(e.target?.result as string);
    };
    reader.readAsDataURL(file);
    onFileSelected(file);
  }, [onFileSelected]);

  const handleDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    const file = e.dataTransfer.files[0];
    if (file) handleFile(file);
  }, [handleFile]);

  const handleChange = useCallback(() => {
    if (currentFile) {
      onFileSelected(currentFile);
    }
  }, [currentFile, onFileSelected]);

  return (
    <div
      className={`relative group rounded-2xl border-2 border-dashed min-h-[380px] flex flex-col items-center justify-center p-6 sm:p-8 cursor-pointer transition-all duration-300 overflow-hidden ${
        isDragging
          ? 'border-[var(--color-accent)] bg-[var(--color-accent)]/[0.03]'
          : 'border-[var(--color-border)] bg-[var(--color-surface)] hover:border-[var(--color-accent)]/40 hover:bg-[var(--color-accent)]/[0.02]'
      }`}
      onClick={() => !preview && fileInputRef.current?.click()}
      onDrop={handleDrop}
      onDragOver={(e) => { e.preventDefault(); setIsDragging(true); }}
      onDragLeave={() => setIsDragging(false)}
    >
      <input
        ref={fileInputRef}
        type="file"
        accept="image/*"
        className="hidden"
        onChange={(e) => {
          const file = e.target.files?.[0];
          if (file) handleFile(file);
        }}
      />

      <AnimatePresence mode="wait">
        {!preview ? (
          <motion.div
            key="upload"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="flex flex-col items-center text-center"
          >
            <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-[var(--color-accent)]/10 to-[var(--color-blue)]/10 border border-[var(--color-accent)]/15 flex items-center justify-center mb-5 group-hover:scale-105 group-hover:-rotate-3 transition-transform duration-300">
              <Camera size={28} className="text-[var(--color-accent)]" />
            </div>

            <h3 className="text-lg font-semibold text-[var(--color-heading)] mb-2">
              Drop your fundus image here
            </h3>
            <p className="text-sm text-[var(--color-muted)] leading-relaxed mb-5 max-w-[280px]">
              Any retinal photograph — different images produce different results.
            </p>

            <div className="flex flex-wrap gap-2 justify-center mb-6">
              {['JPG', 'PNG', 'WEBP', 'BMP', 'TIFF'].map((fmt) => (
                <span key={fmt} className="font-mono text-[10px] font-bold px-2.5 py-1 rounded bg-[var(--color-elevated)] text-[var(--color-subtle)] tracking-wider">
                  {fmt}
                </span>
              ))}
            </div>

            <button
              onClick={(e) => { e.stopPropagation(); fileInputRef.current?.click(); }}
              className="inline-flex items-center gap-2 px-5 py-2.5 bg-gradient-to-r from-[var(--color-accent)] to-[var(--color-blue)] text-white text-sm font-semibold rounded-xl shadow-lg shadow-[var(--color-accent)]/15 hover:shadow-[var(--color-accent)]/30 hover:-translate-y-0.5 transition-all duration-300"
            >
              <Upload size={16} />
              Choose File
            </button>
          </motion.div>
        ) : (
          <motion.div
            key="preview"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            className="flex flex-col items-center gap-4 w-full"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative w-full max-h-[260px] rounded-xl overflow-hidden border border-[var(--color-border)]">
              <img
                src={preview}
                alt="Fundus preview"
                className="w-full h-full object-contain bg-black/30"
                style={{ maxHeight: '260px' }}
              />
              {isAnalyzing && (
                <div className="absolute inset-0 bg-black/40 flex items-center justify-center">
                  <div className="w-8 h-8 border-2 border-[var(--color-border)] border-t-[var(--color-accent)] rounded-full animate-spin" />
                </div>
              )}
            </div>

            <div className="flex gap-3">
              <button
                onClick={() => fileInputRef.current?.click()}
                disabled={isAnalyzing}
                className="inline-flex items-center gap-2 px-4 py-2 text-sm font-medium text-[var(--color-primary-text)] border border-[var(--color-border)] rounded-xl hover:border-[var(--color-accent)] hover:text-[var(--color-accent)] transition-all disabled:opacity-40"
              >
                <RotateCcw size={14} />
                Change
              </button>
              <button
                onClick={handleChange}
                disabled={isAnalyzing}
                className="inline-flex items-center gap-2 px-5 py-2 bg-gradient-to-r from-[var(--color-accent)] to-[var(--color-blue)] text-white text-sm font-semibold rounded-xl shadow-lg shadow-[var(--color-accent)]/15 hover:shadow-[var(--color-accent)]/30 hover:-translate-y-0.5 transition-all disabled:opacity-50"
              >
                <Zap size={14} />
                Re-Analyze
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Drag overlay */}
      <AnimatePresence>
        {isDragging && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="absolute inset-0 flex flex-col items-center justify-center bg-[var(--color-accent)]/5 border-2 border-[var(--color-accent)] rounded-2xl z-10"
          >
            <ImageIcon size={40} className="text-[var(--color-accent)] mb-3" />
            <span className="text-sm font-semibold text-[var(--color-accent)]">Drop image here</span>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
