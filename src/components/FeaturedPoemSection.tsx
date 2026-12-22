import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, BookOpen } from 'lucide-react';
import { getFeaturedPoem } from '../data/poems';
import { THEME_CONFIGS } from '../data/themes';
import { usePoetryTheme } from '../context/ThemeContext';
import { OrnamentalDivider, OrnateCorners } from './OrnamentalDivider';

export function FeaturedPoemSection() {
  const poem = getFeaturedPoem();
  const categoryTheme = THEME_CONFIGS[poem.category];
  const { activeTheme } = usePoetryTheme();
  const excerptLines = poem.stanzas[0] ?? [];

  return (
    <section
      id="featured"
      aria-labelledby="featured-heading"
      className="relative py-24 sm:py-32"
    >
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.9, ease: activeTheme.animation.ease }}
          className="mb-14 text-center"
        >
          <p className="font-sans text-[11px] font-light uppercase tracking-[0.42em] text-[var(--theme-accent)] theme-transition">
            Featured Manuscript
          </p>
          <h2
            id="featured-heading"
            className="mt-4 font-display text-2xl font-normal tracking-[0.16em] text-[var(--theme-text)] sm:text-3xl"
          >
            SIGNATURE WORK
          </h2>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 1.0, ease: activeTheme.animation.ease }}
          className="relative grid overflow-hidden border border-[var(--theme-border)] bg-[var(--theme-surface)] backdrop-blur-md theme-transition lg:grid-cols-12"
        >
          <OrnateCorners />

          {/* Artwork Column */}
          <div className="relative min-h-[340px] overflow-hidden lg:col-span-6 lg:min-h-[540px]">
            <img
              src={poem.artwork}
              alt={`Featured artwork for ${poem.title}`}
              loading="lazy"
              className="absolute inset-0 h-full w-full object-cover transition-transform duration-[1400ms] ease-out hover:scale-104"
            />
            <div
              className="absolute inset-0"
              style={{
                background:
                  'linear-gradient(90deg, transparent 50%, rgba(12, 10, 11, 0.85) 100%)',
              }}
              aria-hidden="true"
            />
            <div
              className="absolute inset-0 lg:hidden"
              style={{
                background:
                  'linear-gradient(180deg, transparent 45%, rgba(12, 10, 11, 0.92) 100%)',
              }}
              aria-hidden="true"
            />
          </div>

          {/* Editorial Content Column */}
          <div className="relative z-10 flex flex-col justify-center p-8 sm:p-12 lg:col-span-6 lg:p-14 xl:p-16">
            <div className="flex flex-wrap items-center gap-3 font-sans text-[10px] uppercase tracking-[0.28em]">
              <span
                className="border px-3 py-1"
                style={{
                  borderColor: `${categoryTheme.colors.accent}70`,
                  color: categoryTheme.colors.accentBright,
                }}
              >
                {categoryTheme.label}
              </span>
              <span className="text-[var(--theme-text-muted)]">{poem.date}</span>
            </div>

            <h3 className="gold-foil-text mt-6 font-display text-3xl font-normal leading-tight tracking-[0.08em] sm:text-4xl lg:text-5xl">
              {poem.title.toUpperCase()}
            </h3>

            <OrnamentalDivider
              motif={categoryTheme.motif}
              compact
              className="my-7 !justify-start"
            />

            <p className="font-serif text-lg leading-relaxed text-[var(--theme-text-muted)] sm:text-[1.15rem]">
              {poem.introduction}
            </p>

            {/* Opening stanza excerpt */}
            <blockquote className="mt-7 border-l border-[var(--theme-accent)]/55 pl-6 font-serif text-xl italic leading-relaxed text-[var(--theme-text)]/92 sm:text-[1.32rem]">
              {excerptLines.map((line, i) => (
                <span key={i} className="block">
                  {line}
                </span>
              ))}
            </blockquote>

            <div className="mt-10 flex flex-wrap items-center gap-5">
              <Link
                to={`/poems/${poem.slug}`}
                className="group inline-flex items-center gap-3 border border-[var(--theme-accent)]/85 bg-[var(--theme-accent)]/12 px-8 py-4 font-sans text-[11px] uppercase tracking-[0.28em] text-[var(--theme-accent-bright)] transition-all duration-500 hover:bg-[var(--theme-accent)]/22 hover:shadow-[0_0_32px_var(--theme-glow-secondary)]"
              >
                <BookOpen className="h-4 w-4 stroke-[1.35]" />
                <span>Read Full Poem</span>
                <ArrowRight className="h-4 w-4 stroke-[1.35] transition-transform duration-500 group-hover:translate-x-1" />
              </Link>
              <span className="font-serif text-sm italic text-[var(--theme-text-muted)]">
                {poem.stanzas.length} stanzas · {poem.readingTime}
              </span>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
