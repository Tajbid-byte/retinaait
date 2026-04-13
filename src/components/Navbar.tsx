import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, Activity } from 'lucide-react';

const navLinks = [
  { label: 'Screening', href: '#screen' },
  { label: 'Pipeline', href: '#pipeline' },
  { label: 'Models', href: '#models' },
  { label: 'Results', href: '#results' },
  { label: 'XAI', href: '#xai' },
];

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 h-16 glass border-b border-[var(--color-border)]">
      <div className="max-w-7xl mx-auto h-full px-4 sm:px-6 lg:px-8 flex items-center justify-between">
        {/* Logo */}
        <a href="#" className="flex items-center gap-2.5 no-underline group">
          <div className="w-9 h-9 rounded-lg bg-gradient-to-br from-[var(--color-accent)] to-[var(--color-blue)] flex items-center justify-center text-white text-sm font-bold shadow-lg shadow-[var(--color-accent)]/20 group-hover:shadow-[var(--color-accent)]/40 transition-shadow">
            👁
          </div>
          <span className="font-display text-xl font-bold text-[var(--color-heading)] tracking-tight">
            Retina<span className="text-[var(--color-accent)]">AI</span>
          </span>
        </a>

        {/* Desktop Links */}
        <ul className="hidden md:flex items-center gap-1">
          {navLinks.map((link) => (
            <li key={link.label}>
              <a
                href={link.href}
                className="px-4 py-2 text-xs font-semibold uppercase tracking-wider text-[var(--color-subtle)] hover:text-[var(--color-accent)] transition-colors rounded-lg hover:bg-[var(--color-accent)]/5"
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        {/* Status Badge */}
        <div className="hidden sm:flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[var(--color-accent)]/5 border border-[var(--color-accent)]/15">
          <div className="w-1.5 h-1.5 rounded-full bg-[var(--color-accent)] animate-pulse-dot" />
          <span className="font-mono text-[10px] font-bold tracking-wider text-[var(--color-accent)]">
            CNN–CatBoost Live
          </span>
          <Activity size={12} className="text-[var(--color-accent)]" />
        </div>

        {/* Mobile Toggle */}
        <button
          onClick={() => setMobileOpen(!mobileOpen)}
          className="md:hidden p-2 rounded-lg text-[var(--color-subtle)] hover:text-[var(--color-accent)] hover:bg-[var(--color-accent)]/5 transition-colors"
        >
          {mobileOpen ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="md:hidden absolute top-16 left-0 right-0 glass border-b border-[var(--color-border)] p-4"
          >
            <div className="flex flex-col gap-1">
              {navLinks.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className="px-4 py-3 text-sm font-medium text-[var(--color-secondary)] hover:text-[var(--color-accent)] hover:bg-[var(--color-accent)]/5 rounded-lg transition-colors"
                >
                  {link.label}
                </a>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
