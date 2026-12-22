import { AnimatePresence, motion } from 'framer-motion';
import { ArrowLeft, ArrowRight, Feather } from 'lucide-react';
import { Link } from 'react-router-dom';
import { CATEGORY_THEMES, THEME_CONFIGS } from '../data/themes';
import { getPoemsByCategory } from '../data/poems';
import { usePoetryTheme } from '../context/ThemeContext';
import { OrnamentalDivider, OrnateCorners } from './OrnamentalDivider';
import { PoemCard } from './PoemCard';
import type { CategoryId } from '../types/poetry';

export function CollectionsSection() {
  const { activeTheme, selectedCategory, selectCategory, resetToRoyal } =
    usePoetryTheme();

  const handleExploreCategory = (categoryId: CategoryId) => {
    selectCategory(categoryId);
    const section = document.getElementById('collections');
    if (section) {
      section.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const activeCategoryTheme = selectedCategory
    ? THEME_CONFIGS[selectedCategory]
    : null;
  const activePoems = selectedCategory
    ? getPoemsByCategory(selectedCategory)
    : [];

  return (
    <section
      id="collections"
      aria-labelledby="collections-heading"
      className="relative py-24 sm:py-32"
    >
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        {/* Section Heading */}
        <motion.div
          initial={{ opacity: 0, y: 22 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.9, ease: activeTheme.animation.ease }}
          className="mx-auto max-w-3xl text-center"
        >
          <p className="font-sans text-[11px] font-light uppercase tracking-[0.42em] text-[var(--theme-accent)] theme-transition">
            Curated Chapters
          </p>
          <h2
            id="collections-heading"
            className="mt-4 font-display text-3xl font-normal tracking-[0.14em] text-[var(--theme-text)] sm:text-4xl md:text-5xl"
          >
            ENTER THE WORLD OF WORDS
          </h2>
          <p className="mt-4 font-serif text-xl italic text-[var(--theme-text-muted)] sm:text-2xl">
            “Every collection carries a different piece of the soul.”
          </p>
          <OrnamentalDivider motif={activeTheme.motif} className="mt-7" />
        </motion.div>

        {/* Animated View Switch: All Collections vs Active Collection Poems */}
        <AnimatePresence mode="wait">
          {!selectedCategory ? (
            <motion.div
              key="all-collections"
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -18 }}
              transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
              className="mt-16 grid gap-7 md:grid-cols-2 lg:grid-cols-6"
            >
              {CATEGORY_THEMES.map((theme, idx) => {
                const count = getPoemsByCategory(theme.categoryId!).length;
                // First two cards span 3 columns each (grand editorial duo); next three span 2 columns each (balanced triptych)
                const colSpanClass =
                  idx < 2 ? 'lg:col-span-3' : 'lg:col-span-2';
                const aspectClass =
                  idx < 2 ? 'aspect-[16/10]' : 'aspect-[4/3] lg:aspect-[4/5]';

                return (
                  <motion.button
                    key={theme.id}
                    type="button"
                    onClick={() => handleExploreCategory(theme.categoryId!)}
                    initial={{ opacity: 0, y: 28 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.12 }}
                    transition={{
                      duration: 0.85,
                      delay: idx * 0.08,
                      ease: theme.animation.ease,
                    }}
                    className={`group relative ${colSpanClass} ${aspectClass} overflow-hidden border border-[var(--theme-border)] bg-black/50 text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--theme-accent)]`}
                  >
                    {/* Background photography */}
                    <img
                      src={theme.cardImage}
                      alt={`${theme.label} — ${theme.imagerySummary}`}
                      loading="lazy"
                      className="absolute inset-0 h-full w-full object-cover transition-transform duration-[1200ms] ease-out group-hover:scale-107"
                    />

                    {/* Atmospheric gradient specific to each category */}
                    <div
                      className="absolute inset-0 transition-opacity duration-700"
                      style={{
                        background: `linear-gradient(180deg, ${theme.colors.bg}22 0%, ${theme.colors.bg}78 46%, ${theme.colors.bg}ee 100%)`,
                      }}
                    />

                    {/* Accent border gleam on hover */}
                    <span
                      className="pointer-events-none absolute inset-3 border opacity-0 transition-all duration-700 group-hover:inset-4 group-hover:opacity-70"
                      style={{ borderColor: theme.colors.accent }}
                      aria-hidden="true"
                    />

                    {/* Corner numeral & poem count */}
                    <div className="absolute inset-x-7 top-6 flex items-center justify-between">
                      <span
                        className="font-display text-sm tracking-[0.28em]"
                        style={{ color: theme.colors.accentBright }}
                      >
                        {theme.romanNumeral}
                      </span>
                      <span
                        className="border px-3 py-1 font-sans text-[9px] uppercase tracking-[0.26em] backdrop-blur-sm"
                        style={{
                          borderColor: `${theme.colors.accent}66`,
                          color: theme.colors.accentBright,
                          backgroundColor: `${theme.colors.bg}99`,
                        }}
                      >
                        {count === 0
                          ? 'Opening Soon'
                          : count === 1
                          ? '1 Poem'
                          : `${count} Poems`}
                      </span>
                    </div>

                    {/* Content */}
                    <div className="absolute inset-x-7 bottom-7">
                      <p
                        className="font-sans text-[10px] uppercase tracking-[0.3em] opacity-90"
                        style={{ color: theme.colors.accent }}
                      >
                        {theme.mood}
                      </p>
                      <h3 className="mt-2 font-display text-2xl font-normal tracking-[0.08em] text-[#f5efe6] sm:text-[1.65rem]">
                        {theme.label}
                      </h3>
                      <p className="mt-3 max-w-md font-serif text-[1.05rem] leading-relaxed text-[#e6dfd4]/85">
                        {theme.poeticDescription}
                      </p>
                      <div
                        className="mt-5 inline-flex items-center gap-2.5 font-sans text-[10px] uppercase tracking-[0.28em] transition-all duration-500 group-hover:gap-4"
                        style={{ color: theme.colors.accentBright }}
                      >
                        <span>Explore Collection</span>
                        <ArrowRight className="h-3.5 w-3.5 stroke-[1.4]" />
                      </div>
                    </div>
                  </motion.button>
                );
              })}
            </motion.div>
          ) : (
            <motion.div
              key={`collection-${selectedCategory}`}
              initial={{ opacity: 0, y: activeTheme.animation.enterY }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -18 }}
              transition={{
                duration: activeTheme.animation.duration,
                ease: activeTheme.animation.ease,
              }}
              className="mt-14"
            >
              {/* Active Theme Banner */}
              <div className="relative overflow-hidden border border-[var(--theme-border)] bg-[var(--theme-surface)] p-8 backdrop-blur-md theme-transition sm:p-12">
                <OrnateCorners />
                <div className="absolute inset-0 opacity-22">
                  <img
                    src={activeCategoryTheme?.backgroundImage}
                    alt=""
                    aria-hidden="true"
                    className="h-full w-full object-cover"
                  />
                </div>
                <div
                  className="absolute inset-0"
                  style={{
                    background:
                      'linear-gradient(100deg, var(--theme-bg) 0%, var(--theme-bg-overlay) 70%, transparent 100%)',
                  }}
                  aria-hidden="true"
                />

                <div className="relative z-10 flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
                  <div className="max-w-2xl">
                    <button
                      type="button"
                      onClick={resetToRoyal}
                      className="mb-6 inline-flex items-center gap-2.5 font-sans text-[10px] uppercase tracking-[0.28em] text-[var(--theme-accent)] transition-all duration-300 hover:-translate-x-1 hover:text-[var(--theme-accent-bright)]"
                    >
                      <ArrowLeft className="h-3.5 w-3.5" />
                      <span>Return to All Collections</span>
                    </button>

                    <p className="font-sans text-[10px] uppercase tracking-[0.34em] text-[var(--theme-accent)]">
                      Chapter {activeCategoryTheme?.romanNumeral} ·{' '}
                      {activeCategoryTheme?.mood}
                    </p>
                    <h3 className="mt-2 font-display text-3xl font-normal tracking-[0.1em] text-[var(--theme-text)] sm:text-4xl">
                      {activeCategoryTheme?.label}
                    </h3>
                    <p className="mt-4 font-serif text-lg italic leading-relaxed text-[var(--theme-text)]/85 sm:text-xl">
                      {activeCategoryTheme?.poeticDescription}
                    </p>
                    <p className="mt-3 font-serif text-sm tracking-[0.06em] text-[var(--theme-text-muted)]">
                      Atmosphere: {activeCategoryTheme?.atmosphereNote}
                    </p>
                  </div>

                  {/* Quick sibling category switch */}
                  <div className="flex flex-wrap gap-2">
                    {CATEGORY_THEMES.map((cat) => {
                      const current = cat.categoryId === selectedCategory;
                      return (
                        <button
                          key={cat.id}
                          type="button"
                          onClick={() => selectCategory(cat.categoryId!)}
                          className={`border px-3.5 py-2 font-sans text-[10px] uppercase tracking-[0.2em] transition-all duration-500 ${
                            current
                              ? 'border-[var(--theme-accent)] bg-[var(--theme-accent)]/15 text-[var(--theme-accent-bright)]'
                              : 'border-[var(--theme-border)] bg-black/30 text-[var(--theme-text-muted)] hover:border-[var(--theme-accent)]/50 hover:text-[var(--theme-text)]'
                          }`}
                        >
                          {cat.shortLabel}
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>

              {/* Poems inside active category */}
              {activePoems.length > 0 ? (
                <div className="mt-10 grid gap-8 md:grid-cols-2">
                  {activePoems.map((poem, index) => (
                    <PoemCard key={poem.slug} poem={poem} index={index} />
                  ))}
                </div>
              ) : (
                <div className="relative mt-10 overflow-hidden border border-[var(--theme-border)] bg-[var(--theme-surface)] px-8 py-16 text-center backdrop-blur-md">
                  <OrnateCorners />
                  <Feather className="mx-auto h-7 w-7 stroke-[1.1] text-[var(--theme-accent)]" />
                  <h4 className="mt-5 font-display text-2xl tracking-[0.12em] text-[var(--theme-text)]">
                    Ink Still Drying
                  </h4>
                  <p className="mx-auto mt-4 max-w-xl font-serif text-lg italic leading-relaxed text-[var(--theme-text-muted)]">
                    No manuscripts have been placed inside{' '}
                    <span className="text-[var(--theme-accent-bright)]">
                      {activeCategoryTheme?.label}
                    </span>{' '}
                    yet. When your next poem is ready, add it to{' '}
                    <code className="border border-[var(--theme-border)] bg-black/40 px-2 py-0.5 font-sans text-xs not-italic text-[var(--theme-accent-bright)]">
                      src/data/poems.ts
                    </code>{' '}
                    and it will illuminate this chapter automatically.
                  </p>
                  <div className="mt-8 flex flex-wrap justify-center gap-4">
                    <button
                      type="button"
                      onClick={resetToRoyal}
                      className="border border-[var(--theme-accent)]/70 px-6 py-3 font-sans text-[10px] uppercase tracking-[0.26em] text-[var(--theme-accent-bright)] transition-colors duration-300 hover:bg-[var(--theme-accent)]/15"
                    >
                      Explore Other Chapters
                    </button>
                    <Link
                      to="/poetry"
                      className="border border-[var(--theme-border)] px-6 py-3 font-sans text-[10px] uppercase tracking-[0.26em] text-[var(--theme-text)]/85 transition-colors duration-300 hover:border-[var(--theme-accent)]/50 hover:text-[var(--theme-accent-bright)]"
                    >
                      View Full Archive
                    </Link>
                  </div>
                </div>
              )}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
