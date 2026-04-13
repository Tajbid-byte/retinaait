const footerLinks = [
  { label: 'Screening', href: '#screen' },
  { label: 'Pipeline', href: '#pipeline' },
  { label: 'Models', href: '#models' },
  { label: 'Results', href: '#results' },
  { label: 'XAI', href: '#xai' },
];

export default function Footer() {
  return (
    <footer className="relative z-10 border-t border-[var(--color-border)] bg-[var(--color-void)]/50 backdrop-blur-md">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8 flex flex-col sm:flex-row items-center justify-between gap-6">
        <div className="font-display text-lg font-bold text-[var(--color-heading)]">
          Retina<span className="text-[var(--color-accent)]">AI</span>
        </div>

        <nav className="flex flex-wrap items-center justify-center gap-6">
          {footerLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className="text-xs text-[var(--color-muted)] hover:text-[var(--color-accent)] transition-colors"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <p className="text-xs text-[var(--color-subtle)] font-mono tracking-wider">
          CNN–CatBoost · APTOS 2019 · LIME XAI
        </p>
      </div>
    </footer>
  );
}
