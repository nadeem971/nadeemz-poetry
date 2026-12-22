import { useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { Check, Copy, Share2, ArrowRight } from 'lucide-react';
import { FRAGMENTS } from '../data/fragments';
import { THEME_CONFIGS } from '../data/themes';
import { usePoetryTheme } from '../context/ThemeContext';
import { OrnamentalDivider, OrnateCorners } from './OrnamentalDivider';
import type { FragmentQuote } from '../types/poetry';

export function FragmentsSection() {
  const { activeTheme } = usePoetryTheme();
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [toast, setToast] = useState<string | null>(null);

  const showToast = (msg: string) => {
    setToast(msg);
    window.setTimeout(() => setToast(null), 2400);
  };

  const formatQuote = (frag: FragmentQuote) =>
    `“${frag.lines.join('\n')}”\n— Nadeemz, ${frag.poemTitle}`;

  const handleCopy = async (frag: FragmentQuote) => {
    const text = formatQuote(frag);
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      const textarea = document.createElement('textarea');
      textarea.value = text;
      textarea.style.position = 'fixed';
      textarea.style.opacity = '0';
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      document.body.removeChild(textarea);
    }
    setCopiedId(frag.id);
    showToast('Line copied to clipboard.');
    window.setTimeout(() => setCopiedId((prev) => (prev === frag.id ? null : prev)), 2000);
  };

  const handleShare = async (frag: FragmentQuote) => {
    const shareUrl = `${window.location.origin}/poems/${frag.poemSlug}`;
    const text = formatQuote(frag);
    if (navigator.share) {
      try {
        await navigator.share({
          title: `${frag.poemTitle} — Nadeemz`,
          text,
          url: shareUrl,
        });
        return;
      } catch (err) {
        if ((err as Error).name === 'AbortError') return;
      }
    }
    try {
      await navigator.clipboard.writeText(`${text}\n${shareUrl}`);
      showToast('Quote & link copied for sharing.');
    } catch {
      showToast('Could not share automatically — please use Copy.');
    }
  };

  return (
    <section
      id="fragments"
      aria-labelledby="fragments-heading"
      className="relative overflow-hidden py-24 sm:py-32"
    >
      {/* Dedicated low-key atmospheric rose & shadow backdrop */}
      <div
        className="pointer-events-none absolute inset-0 bg-cover bg-center bg-no-repeat opacity-42"
        style={{ backgroundImage: "url('/images/fragments-bg.jpg')" }}
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute inset-0 theme-transition"
        style={{
          background:
            'linear-gradient(180deg, var(--theme-bg) 0%, rgba(6,4,6,0.62) 22%, rgba(6,4,6,0.62) 78%, var(--theme-bg) 100%)',
        }}
        aria-hidden="true"
      />

      <div className="relative z-10 mx-auto max-w-7xl px-6 md:px-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.9, ease: activeTheme.animation.ease }}
          className="mx-auto max-w-3xl text-center"
        >
          <p className="font-sans text-[11px] font-light uppercase tracking-[0.42em] text-[var(--theme-accent)] theme-transition">
            Selected Lines
          </p>
          <h2
            id="fragments-heading"
            className="mt-4 font-display text-3xl font-normal tracking-[0.14em] text-[var(--theme-text)] sm:text-4xl md:text-5xl"
          >
            FRAGMENTS OF THE SOUL
          </h2>
          <p className="mt-4 font-serif text-xl italic text-[var(--theme-text-muted)]">
            Single breaths lifted from longer confessions.
          </p>
          <OrnamentalDivider motif={activeTheme.motif} className="mt-7" />
        </motion.div>

        <div className="mt-16 grid gap-8 md:grid-cols-2">
          {FRAGMENTS.map((frag, idx) => {
            const catTheme = THEME_CONFIGS[frag.category];
            const isCopied = copiedId === frag.id;

            return (
              <motion.figure
                key={frag.id}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{
                  duration: 0.85,
                  delay: (idx % 2) * 0.12,
                  ease: activeTheme.animation.ease,
                }}
                className="group relative flex flex-col justify-between overflow-hidden border border-[var(--theme-border)] bg-black/48 p-8 backdrop-blur-md theme-transition hover:border-[var(--theme-accent)]/55 sm:p-11"
              >
                <OrnateCorners className="opacity-50 group-hover:opacity-100" />

                {/* Oversized serif opening quotation mark */}
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute -top-2 left-6 font-editorial text-8xl leading-none text-[var(--theme-accent)]/18 select-none"
                >
                  “
                </span>

                <blockquote className="relative z-10 pt-5 font-editorial text-2xl font-normal italic leading-[1.52] text-[var(--theme-text)] sm:text-[1.72rem]">
                  {frag.lines.map((line, i) => (
                    <span key={i} className="block">
                      {line}
                    </span>
                  ))}
                </blockquote>

                <figcaption className="relative z-10 mt-9 flex flex-wrap items-center justify-between gap-4 border-t border-[var(--theme-border)]/70 pt-5">
                  <div>
                    <Link
                      to={`/poems/${frag.poemSlug}`}
                      className="inline-flex items-center gap-2 font-sans text-[10px] uppercase tracking-[0.26em] text-[var(--theme-accent-bright)] transition-all duration-300 hover:gap-3"
                    >
                      <span>{frag.poemTitle}</span>
                      <ArrowRight className="h-3 w-3" />
                    </Link>
                    <p
                      className="mt-1 font-serif text-xs italic"
                      style={{ color: catTheme.colors.accentMuted }}
                    >
                      {catTheme.label}
                    </p>
                  </div>

                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => handleCopy(frag)}
                      aria-label={`Copy quote from ${frag.poemTitle}`}
                      className="inline-flex items-center gap-1.5 border border-[var(--theme-border)] px-3 py-1.5 font-sans text-[9px] uppercase tracking-[0.22em] text-[var(--theme-text)]/80 transition-colors duration-300 hover:border-[var(--theme-accent)] hover:text-[var(--theme-accent-bright)]"
                    >
                      {isCopied ? (
                        <>
                          <Check className="h-3 w-3 text-[var(--theme-accent-bright)]" />
                          <span>Copied</span>
                        </>
                      ) : (
                        <>
                          <Copy className="h-3 w-3" />
                          <span>Copy</span>
                        </>
                      )}
                    </button>
                    <button
                      type="button"
                      onClick={() => handleShare(frag)}
                      aria-label={`Share quote from ${frag.poemTitle}`}
                      className="inline-flex items-center gap-1.5 border border-[var(--theme-border)] px-3 py-1.5 font-sans text-[9px] uppercase tracking-[0.22em] text-[var(--theme-text)]/80 transition-colors duration-300 hover:border-[var(--theme-accent)] hover:text-[var(--theme-accent-bright)]"
                    >
                      <Share2 className="h-3 w-3" />
                      <span>Share</span>
                    </button>
                  </div>
                </figcaption>
              </motion.figure>
            );
          })}
        </div>
      </div>

      {/* Subtle transient feedback toast */}
      <AnimatePresence>
        {toast && (
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 10 }}
            transition={{ duration: 0.35 }}
            role="status"
            aria-live="polite"
            className="fixed bottom-8 left-1/2 z-50 -translate-x-1/2 border border-[var(--theme-accent)]/70 bg-[#0d090b]/95 px-6 py-3 font-sans text-[11px] uppercase tracking-[0.24em] text-[var(--theme-accent-bright)] shadow-[0_18px_45px_rgba(0,0,0,0.65)] backdrop-blur-md"
          >
            {toast}
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
