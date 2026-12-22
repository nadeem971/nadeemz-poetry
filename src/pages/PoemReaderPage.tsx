import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { AnimatePresence, motion, useScroll, useSpring } from 'framer-motion';
import {
  ArrowLeft,
  ArrowRight,
  Check,
  Copy,
  Moon,
  ScrollText,
  Share2,
} from 'lucide-react';
import { POEMS, getPoemBySlug } from '../data/poems';
import { THEME_CONFIGS } from '../data/themes';
import { usePoetryTheme } from '../context/ThemeContext';
import { OrnamentalDivider, OrnateCorners } from '../components/OrnamentalDivider';
import { SITE_BRAND } from '../data/siteContent';

type PaperMode = 'obsidian' | 'parchment';
type FontScale = 'normal' | 'large' | 'grand';

export function PoemReaderPage() {
  const { slug } = useParams<{ slug: string }>();
  const poem = slug ? getPoemBySlug(slug) : undefined;
  const { setTheme } = usePoetryTheme();

  const [paperMode, setPaperMode] = useState<PaperMode>('obsidian');
  const [fontScale, setFontScale] = useState<FontScale>('normal');
  const [copied, setCopied] = useState(false);
  const [toast, setToast] = useState<string | null>(null);

  const { scrollYProgress } = useScroll();
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 32,
    restDelta: 0.001,
  });

  // Shift site atmosphere dynamically to match this poem's emotional category
  useEffect(() => {
    if (poem) {
      setTheme(poem.category);
      document.title = `${poem.title} — ${SITE_BRAND.name}`;
      const metaDesc = document.querySelector('meta[name="description"]');
      if (metaDesc) {
        metaDesc.setAttribute('content', poem.introduction);
      }
    } else {
      document.title = `Manuscript Not Found — ${SITE_BRAND.name}`;
    }
  }, [poem, setTheme]);

  const showToast = (msg: string) => {
    setToast(msg);
    window.setTimeout(() => setToast(null), 2400);
  };

  if (!poem) {
    return (
      <main className="flex min-h-[85vh] items-center justify-center px-6 py-32 text-center">
        <div className="relative max-w-lg border border-[var(--theme-border)] bg-[var(--theme-surface)] p-12 backdrop-blur-md">
          <OrnateCorners />
          <h1 className="font-display text-3xl tracking-[0.12em] text-[var(--theme-text)]">
            Manuscript Lost to Mist
          </h1>
          <p className="mt-4 font-serif text-lg italic text-[var(--theme-text-muted)]">
            We could not find the poem you were looking for.
          </p>
          <Link
            to="/poetry"
            className="mt-8 inline-flex items-center gap-2 border border-[var(--theme-accent)]/80 px-6 py-3 font-sans text-[10px] uppercase tracking-[0.26em] text-[var(--theme-accent-bright)] transition-colors hover:bg-[var(--theme-accent)]/15"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>Return to Archive</span>
          </Link>
        </div>
      </main>
    );
  }

  const categoryTheme = THEME_CONFIGS[poem.category];
  const currentIdx = POEMS.findIndex((p) => p.slug === poem.slug);
  const prevPoem = currentIdx > 0 ? POEMS[currentIdx - 1] : null;
  const nextPoem =
    currentIdx >= 0 && currentIdx < POEMS.length - 1
      ? POEMS[currentIdx + 1]
      : null;

  const fullPoemText = `${poem.title}\n\n${poem.stanzas
    .map((stanza) => stanza.join('\n'))
    .join('\n\n')}\n\n— ${SITE_BRAND.name}`;

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(fullPoemText);
    } catch {
      const ta = document.createElement('textarea');
      ta.value = fullPoemText;
      document.body.appendChild(ta);
      ta.select();
      document.execCommand('copy');
      document.body.removeChild(ta);
    }
    setCopied(true);
    showToast('Full poem copied to clipboard.');
    window.setTimeout(() => setCopied(false), 2200);
  };

  const handleShare = async () => {
    const url = window.location.href;
    if (navigator.share) {
      try {
        await navigator.share({
          title: `${poem.title} — ${SITE_BRAND.name}`,
          text: poem.introduction,
          url,
        });
        return;
      } catch (err) {
        if ((err as Error).name === 'AbortError') return;
      }
    }
    try {
      await navigator.clipboard.writeText(url);
      showToast('Manuscript link copied.');
    } catch {
      showToast('Copy the URL from your address bar to share.');
    }
  };

  const verseSizeClass =
    fontScale === 'grand'
      ? 'text-[1.45rem] sm:text-[1.72rem] leading-[1.95]'
      : fontScale === 'large'
      ? 'text-[1.28rem] sm:text-[1.48rem] leading-[1.9]'
      : 'text-[1.15rem] sm:text-[1.32rem] leading-[1.86]';

  const isParchment = paperMode === 'parchment';

  return (
    <main className="relative min-h-screen pb-28 pt-28 sm:pt-32">
      {/* Subtle reading progress hairline at top under navbar */}
      <motion.div
        style={{ scaleX: smoothProgress }}
        className="fixed left-0 right-0 top-20 z-40 h-[2px] origin-left bg-gradient-to-r from-[var(--theme-accent-muted)] via-[var(--theme-accent-bright)] to-[var(--theme-accent)]"
        aria-hidden="true"
      />

      <div className="mx-auto max-w-4xl px-5 sm:px-8">
        {/* Back navigation + reader toolbar */}
        <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
          <Link
            to="/poetry"
            className="inline-flex items-center gap-2.5 font-sans text-[10px] uppercase tracking-[0.28em] text-[var(--theme-accent)] transition-all duration-300 hover:-translate-x-1 hover:text-[var(--theme-accent-bright)]"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>Back to Poetry</span>
          </Link>

          <div className="flex flex-wrap items-center gap-2">
            {/* Paper theme toggle */}
            <button
              type="button"
              onClick={() =>
                setPaperMode((prev) =>
                  prev === 'obsidian' ? 'parchment' : 'obsidian'
                )
              }
              aria-label="Toggle manuscript paper style"
              className="inline-flex items-center gap-2 border border-[var(--theme-border)] bg-black/40 px-3.5 py-2 font-sans text-[10px] uppercase tracking-[0.2em] text-[var(--theme-text)]/85 backdrop-blur-sm transition-colors hover:border-[var(--theme-accent)] hover:text-[var(--theme-accent-bright)]"
            >
              {isParchment ? (
                <>
                  <Moon className="h-3.5 w-3.5 text-[var(--theme-accent)]" />
                  <span>Night Ink</span>
                </>
              ) : (
                <>
                  <ScrollText className="h-3.5 w-3.5 text-[var(--theme-accent)]" />
                  <span>Parchment</span>
                </>
              )}
            </button>

            {/* Font size toggle */}
            <div
              className="flex items-center border border-[var(--theme-border)] bg-black/40 backdrop-blur-sm"
              role="group"
              aria-label="Poem text size"
            >
              {(
                [
                  { id: 'normal', label: 'A' },
                  { id: 'large', label: 'A+' },
                  { id: 'grand', label: 'A++' },
                ] as { id: FontScale; label: string }[]
              ).map((opt) => (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => setFontScale(opt.id)}
                  className={`px-3 py-2 font-sans text-[10px] tracking-[0.12em] transition-colors ${
                    fontScale === opt.id
                      ? 'bg-[var(--theme-accent)]/20 text-[var(--theme-accent-bright)]'
                      : 'text-[var(--theme-text-muted)] hover:text-[var(--theme-text)]'
                  }`}
                >
                  {opt.label}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Dedicated Vintage Literary Manuscript Surface */}
        <motion.article
          key={poem.slug}
          initial={{ opacity: 0, y: 26 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.95, ease: categoryTheme.animation.ease }}
          className={`relative overflow-hidden border transition-colors duration-700 ${
            isParchment
              ? 'manuscript-parchment border-[#8b6d43]/55'
              : 'manuscript-obsidian border-[var(--theme-border)]'
          }`}
        >
          {/* Decorative inset double border */}
          <span
            className={`pointer-events-none absolute inset-3 sm:inset-5 border ${
              isParchment
                ? 'border-[#6f522e]/30'
                : 'border-[var(--theme-accent)]/22'
            }`}
            aria-hidden="true"
          />
          <OrnateCorners
            className={
              isParchment
                ? '!border-[#6f522e]/55 !h-9 !w-9'
                : '!h-9 !w-9 opacity-75'
            }
          />

          {/* Manuscript Artwork Header */}
          <div className="relative h-64 overflow-hidden sm:h-80 md:h-96">
            <img
              src={poem.artwork}
              alt={`Manuscript artwork for ${poem.title}`}
              className="h-full w-full object-cover"
            />
            <div
              className="absolute inset-0"
              style={{
                background: isParchment
                  ? 'linear-gradient(180deg, rgba(20,14,10,0.18) 0%, rgba(235,222,194,0.92) 96%, #efe5ce 100%)'
                  : `linear-gradient(180deg, rgba(6,4,6,0.22) 0%, ${categoryTheme.colors.manuscriptBg}e8 92%, ${categoryTheme.colors.manuscriptBg} 100%)`,
              }}
              aria-hidden="true"
            />
          </div>

          {/* Header Metadata & Title */}
          <div className="relative z-10 px-8 pb-16 pt-2 sm:px-14 md:px-20 md:pb-24">
            <div className="text-center">
              <p
                className={`font-sans text-[10px] uppercase tracking-[0.38em] ${
                  isParchment ? 'text-[#7a5832]' : 'text-[var(--theme-accent)]'
                }`}
              >
                {categoryTheme.label}
              </p>

              {poem.numberLabel && (
                <p
                  className={`mt-2 font-serif text-sm italic tracking-[0.18em] ${
                    isParchment ? 'text-[#6c5238]' : 'text-[var(--theme-text-muted)]'
                  }`}
                >
                  {poem.numberLabel}
                </p>
              )}

              <h1
                className={`mt-4 font-display text-3xl font-normal tracking-[0.08em] sm:text-5xl md:text-[3.35rem] md:leading-[1.12] ${
                  isParchment ? 'text-[#2c1a14]' : 'gold-foil-text'
                }`}
              >
                {poem.title}
              </h1>

              <div
                className={`mt-5 flex flex-wrap items-center justify-center gap-3 font-sans text-[10px] uppercase tracking-[0.24em] ${
                  isParchment ? 'text-[#6f553b]' : 'text-[var(--theme-text-muted)]'
                }`}
              >
                <span>{poem.date}</span>
                <span aria-hidden="true">·</span>
                <span>{poem.readingTime}</span>
                <span aria-hidden="true">·</span>
                <span>{poem.stanzas.length} Stanzas</span>
              </div>

              <OrnamentalDivider
                motif={categoryTheme.motif}
                className={`my-9 ${isParchment ? '!text-[#7a5832]' : ''}`}
              />

              {poem.epigraph && (
                <p
                  className={`mb-8 font-serif text-lg italic ${
                    isParchment ? 'text-[#5b3d2c]' : 'text-[var(--theme-accent-bright)]/90'
                  }`}
                >
                  {poem.epigraph}
                </p>
              )}
            </div>

            {/* Poem Stanzas — preserved verbatim */}
            <div className="mx-auto max-w-xl space-y-10 text-left sm:space-y-11">
              {poem.stanzas.map((stanza, stanzaIdx) => {
                const stanzaLabel = poem.stanzaLabels?.[stanzaIdx];
                return (
                  <div key={stanzaIdx}>
                    {stanzaLabel && (
                      <p
                        className={`mb-5 text-center font-serif text-sm italic tracking-[0.22em] ${
                          isParchment ? 'text-[#7a5832]' : 'text-[var(--theme-accent)]/85'
                        }`}
                      >
                        — {stanzaLabel} —
                      </p>
                    )}

                    <div
                      className={`font-serif font-normal tracking-[0.012em] ${verseSizeClass} ${
                        stanzaIdx === 0 ? 'poem-drop-cap' : ''
                      }`}
                    >
                      {stanza.map((line, lineIdx) => (
                        <p key={lineIdx} className="min-h-[1.2em]">
                          {line}
                        </p>
                      ))}
                    </div>

                    {stanzaIdx < poem.stanzas.length - 1 && (
                      <div
                        className={`mt-9 flex items-center justify-center gap-2 ${
                          isParchment
                            ? 'text-[#7a5832]/50'
                            : 'text-[var(--theme-accent)]/40'
                        }`}
                        aria-hidden="true"
                      >
                        <span className="h-px w-8 bg-current" />
                        <span className="h-1 w-1 rotate-45 bg-current" />
                        <span className="h-px w-8 bg-current" />
                      </div>
                    )}
                  </div>
                );
              })}
            </div>

            {/* Closing Manuscript Ornament & Signature */}
            <div className="mt-16 text-center">
              <OrnamentalDivider
                motif={categoryTheme.motif}
                compact
                className={isParchment ? '!text-[#7a5832]' : ''}
              />
              {poem.closingNote && (
                <p
                  className={`mt-6 font-serif text-lg italic ${
                    isParchment ? 'text-[#5b3d2c]' : 'text-[var(--theme-accent-bright)]/90'
                  }`}
                >
                  {poem.closingNote}
                </p>
              )}
              <p
                className={`mt-4 font-script text-4xl ${
                  isParchment ? 'text-[#4e2a20]' : 'gold-foil-text'
                }`}
              >
                {SITE_BRAND.signature}
              </p>

              {/* Copy & Share Actions */}
              <div className="mt-10 flex flex-wrap items-center justify-center gap-3">
                <button
                  type="button"
                  onClick={handleCopy}
                  className={`inline-flex items-center gap-2 border px-5 py-2.5 font-sans text-[10px] uppercase tracking-[0.24em] transition-colors ${
                    isParchment
                      ? 'border-[#6f522e]/50 text-[#3f291c] hover:bg-[#6f522e]/10'
                      : 'border-[var(--theme-border)] text-[var(--theme-text)]/88 hover:border-[var(--theme-accent)] hover:text-[var(--theme-accent-bright)]'
                  }`}
                >
                  {copied ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
                  <span>{copied ? 'Copied' : 'Copy Poem'}</span>
                </button>
                <button
                  type="button"
                  onClick={handleShare}
                  className={`inline-flex items-center gap-2 border px-5 py-2.5 font-sans text-[10px] uppercase tracking-[0.24em] transition-colors ${
                    isParchment
                      ? 'border-[#6f522e]/50 text-[#3f291c] hover:bg-[#6f522e]/10'
                      : 'border-[var(--theme-border)] text-[var(--theme-text)]/88 hover:border-[var(--theme-accent)] hover:text-[var(--theme-accent-bright)]'
                  }`}
                >
                  <Share2 className="h-3.5 w-3.5" />
                  <span>Share Link</span>
                </button>
              </div>
            </div>
          </div>
        </motion.article>

        {/* Previous / Next Manuscript Navigation */}
        <nav
          aria-label="Adjacent poems"
          className="mt-12 grid gap-5 sm:grid-cols-2"
        >
          {prevPoem ? (
            <Link
              to={`/poems/${prevPoem.slug}`}
              className="group border border-[var(--theme-border)] bg-[var(--theme-surface)] p-6 backdrop-blur-sm transition-colors hover:border-[var(--theme-accent)]/60"
            >
              <span className="inline-flex items-center gap-2 font-sans text-[9px] uppercase tracking-[0.28em] text-[var(--theme-text-muted)]">
                <ArrowLeft className="h-3 w-3 transition-transform group-hover:-translate-x-1" />
                Previous Manuscript
              </span>
              <p className="mt-2 font-editorial text-xl text-[var(--theme-text)] transition-colors group-hover:text-[var(--theme-accent-bright)]">
                {prevPoem.title}
              </p>
            </Link>
          ) : (
            <div />
          )}

          {nextPoem && (
            <Link
              to={`/poems/${nextPoem.slug}`}
              className="group border border-[var(--theme-border)] bg-[var(--theme-surface)] p-6 text-right backdrop-blur-sm transition-colors hover:border-[var(--theme-accent)]/60"
            >
              <span className="inline-flex items-center justify-end gap-2 font-sans text-[9px] uppercase tracking-[0.28em] text-[var(--theme-text-muted)]">
                Next Manuscript
                <ArrowRight className="h-3 w-3 transition-transform group-hover:translate-x-1" />
              </span>
              <p className="mt-2 font-editorial text-xl text-[var(--theme-text)] transition-colors group-hover:text-[var(--theme-accent-bright)]">
                {nextPoem.title}
              </p>
            </Link>
          )}
        </nav>
      </div>

      <AnimatePresence>
        {toast && (
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 10 }}
            role="status"
            aria-live="polite"
            className="fixed bottom-8 left-1/2 z-50 -translate-x-1/2 border border-[var(--theme-accent)]/70 bg-[#0d090b]/95 px-6 py-3 font-sans text-[11px] uppercase tracking-[0.24em] text-[var(--theme-accent-bright)] shadow-[0_18px_45px_rgba(0,0,0,0.65)] backdrop-blur-md"
          >
            {toast}
          </motion.div>
        )}
      </AnimatePresence>
    </main>
  );
}
