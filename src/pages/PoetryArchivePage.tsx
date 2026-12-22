import { useEffect } from 'react';
import { motion } from 'framer-motion';
import { Feather } from 'lucide-react';
import { POEMS, getPoemsByCategory } from '../data/poems';
import { CATEGORY_THEMES, THEME_CONFIGS } from '../data/themes';
import { usePoetryTheme } from '../context/ThemeContext';
import { PoemCard } from '../components/PoemCard';
import { OrnamentalDivider, OrnateCorners } from '../components/OrnamentalDivider';
import { SITE_BRAND } from '../data/siteContent';

export function PoetryArchivePage() {
  const { activeTheme, selectedCategory, selectCategory, resetToRoyal } =
    usePoetryTheme();

  useEffect(() => {
    const label = selectedCategory
      ? `${THEME_CONFIGS[selectedCategory].label} — ${SITE_BRAND.name}`
      : `Poetry Archive — ${SITE_BRAND.name}`;
    document.title = label;
    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) {
      metaDesc.setAttribute(
        'content',
        `Explore the complete Gothic romantic poetry archive of ${SITE_BRAND.name} across love, longing, heartbreak, midnight thoughts, and ambition.`
      );
    }
  }, [selectedCategory]);

  const visiblePoems = selectedCategory
    ? getPoemsByCategory(selectedCategory)
    : POEMS;

  return (
    <main className="min-h-screen pb-28 pt-32">
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        <motion.header
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, ease: activeTheme.animation.ease }}
          className="mx-auto max-w-3xl text-center"
        >
          <p className="font-sans text-[11px] font-light uppercase tracking-[0.42em] text-[var(--theme-accent)] theme-transition">
            Complete Archive
          </p>
          <h1 className="gold-foil-text mt-4 font-display text-4xl font-normal tracking-[0.14em] sm:text-5xl md:text-6xl">
            {selectedCategory ? activeTheme.label.toUpperCase() : 'THE ARCHIVE'}
          </h1>
          <p className="mt-4 font-serif text-xl italic text-[var(--theme-text-muted)] sm:text-2xl">
            {selectedCategory
              ? activeTheme.poeticDescription
              : 'Every manuscript preserved verbatim—choose a mood to shift the entire world.'}
          </p>
          <OrnamentalDivider motif={activeTheme.motif} className="mt-7" />
        </motion.header>

        {/* Category Filter Tabs */}
        <div
          role="tablist"
          aria-label="Filter poems by category"
          className="mt-12 flex flex-wrap items-center justify-center gap-2.5"
        >
          <button
            type="button"
            role="tab"
            aria-selected={selectedCategory === null}
            onClick={resetToRoyal}
            className={`border px-5 py-2.5 font-sans text-[10px] uppercase tracking-[0.26em] transition-all duration-500 ${
              selectedCategory === null
                ? 'border-[var(--theme-accent)] bg-[var(--theme-accent)]/15 text-[var(--theme-accent-bright)]'
                : 'border-[var(--theme-border)] bg-black/30 text-[var(--theme-text-muted)] hover:border-[var(--theme-accent)]/50 hover:text-[var(--theme-text)]'
            }`}
          >
            All ({POEMS.length})
          </button>

          {CATEGORY_THEMES.map((theme) => {
            const count = getPoemsByCategory(theme.categoryId!).length;
            const isSelected = selectedCategory === theme.categoryId;
            return (
              <button
                key={theme.id}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => selectCategory(theme.categoryId!)}
                className={`flex items-center gap-2 border px-5 py-2.5 font-sans text-[10px] uppercase tracking-[0.22em] transition-all duration-500 ${
                  isSelected
                    ? 'border-[var(--theme-accent)] bg-[var(--theme-accent)]/15 text-[var(--theme-accent-bright)]'
                    : 'border-[var(--theme-border)] bg-black/30 text-[var(--theme-text-muted)] hover:border-[var(--theme-accent)]/50 hover:text-[var(--theme-text)]'
                }`}
              >
                <span
                  className="h-1.5 w-1.5 rounded-full"
                  style={{ backgroundColor: theme.colors.accent }}
                  aria-hidden="true"
                />
                <span>
                  {theme.shortLabel} ({count})
                </span>
              </button>
            );
          })}
        </div>

        {/* Poem Grid or Opening-Soon State */}
        {visiblePoems.length > 0 ? (
          <div className="mt-14 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {visiblePoems.map((poem, index) => (
              <PoemCard key={poem.slug} poem={poem} index={index} />
            ))}
          </div>
        ) : (
          <div className="relative mx-auto mt-14 max-w-2xl overflow-hidden border border-[var(--theme-border)] bg-[var(--theme-surface)] px-8 py-16 text-center backdrop-blur-md">
            <OrnateCorners />
            <Feather className="mx-auto h-7 w-7 stroke-[1.1] text-[var(--theme-accent)]" />
            <h2 className="mt-5 font-display text-2xl tracking-[0.12em] text-[var(--theme-text)]">
              Manuscript Awaiting Ink
            </h2>
            <p className="mx-auto mt-4 max-w-lg font-serif text-lg italic leading-relaxed text-[var(--theme-text-muted)]">
              {activeTheme.label} currently has no poems published. Add a new entry in{' '}
              <code className="border border-[var(--theme-border)] bg-black/40 px-2 py-0.5 font-sans text-xs not-italic text-[var(--theme-accent-bright)]">
                src/data/poems.ts
              </code>{' '}
              with category{' '}
              <code className="border border-[var(--theme-border)] bg-black/40 px-2 py-0.5 font-sans text-xs not-italic text-[var(--theme-accent-bright)]">
                {selectedCategory}
              </code>
              .
            </p>
            <button
              type="button"
              onClick={resetToRoyal}
              className="mt-8 border border-[var(--theme-accent)]/75 px-6 py-3 font-sans text-[10px] uppercase tracking-[0.26em] text-[var(--theme-accent-bright)] transition-colors hover:bg-[var(--theme-accent)]/15"
            >
              Show All Manuscripts
            </button>
          </div>
        )}
      </div>
    </main>
  );
}
