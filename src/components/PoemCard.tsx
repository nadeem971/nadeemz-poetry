import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, BookOpen } from 'lucide-react';
import type { Poem } from '../types/poetry';
import { THEME_CONFIGS } from '../data/themes';

interface PoemCardProps {
  poem: Poem;
  index?: number;
}

export function PoemCard({ poem, index = 0 }: PoemCardProps) {
  const categoryTheme = THEME_CONFIGS[poem.category];
  const openingCouple = poem.stanzas[0]?.slice(0, 2) ?? [];

  return (
    <motion.article
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{
        duration: 0.85,
        delay: Math.min(index * 0.1, 0.4),
        ease: categoryTheme.animation.ease,
      }}
      className="group relative flex h-full flex-col overflow-hidden border border-[var(--theme-border)] bg-[var(--theme-surface)] backdrop-blur-sm theme-transition hover:border-[var(--theme-accent)]/60"
    >
      {/* Artwork header */}
      <Link
        to={`/poems/${poem.slug}`}
        className="relative block aspect-[16/10] overflow-hidden"
        aria-label={`Read ${poem.title}`}
      >
        <img
          src={poem.artwork}
          alt={`Artwork for ${poem.title}`}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-1000 ease-out group-hover:scale-105"
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(180deg, rgba(6,4,6,0.12) 0%, rgba(6,4,6,0.82) 100%)',
          }}
        />
        <div className="absolute left-5 top-5 flex items-center gap-2">
          <span
            className="border px-3 py-1 font-sans text-[9px] uppercase tracking-[0.26em] backdrop-blur-sm"
            style={{
              borderColor: `${categoryTheme.colors.accent}66`,
              color: categoryTheme.colors.accentBright,
              backgroundColor: 'rgba(8, 6, 8, 0.55)',
            }}
          >
            {categoryTheme.shortLabel}
          </span>
        </div>
        {poem.numberLabel && (
          <span className="absolute bottom-4 right-5 font-serif text-xs italic tracking-[0.14em] text-[var(--theme-text)]/70">
            {poem.numberLabel}
          </span>
        )}
      </Link>

      {/* Editorial body */}
      <div className="flex flex-1 flex-col p-7">
        <div className="flex items-center justify-between gap-2 font-sans text-[10px] uppercase tracking-[0.24em] text-[var(--theme-text-muted)]">
          <span>{poem.date}</span>
          <span>{poem.readingTime}</span>
        </div>

        <Link to={`/poems/${poem.slug}`} className="mt-3 block">
          <h3 className="font-editorial text-2xl font-normal tracking-[0.02em] text-[var(--theme-text)] transition-colors duration-500 group-hover:text-[var(--theme-accent-bright)]">
            {poem.title}
          </h3>
        </Link>

        <div className="my-4 h-px w-12 bg-[var(--theme-accent)]/45 transition-all duration-700 group-hover:w-20 group-hover:bg-[var(--theme-accent)]" />

        {/* Authentic opening couplet preview */}
        <p className="font-serif text-[1.08rem] italic leading-relaxed text-[var(--theme-text)]/82">
          {openingCouple.map((line, i) => (
            <span key={i} className="block">
              {line}
            </span>
          ))}
        </p>

        <p className="mt-4 line-clamp-2 font-serif text-[0.98rem] leading-relaxed text-[var(--theme-text-muted)]">
          {poem.introduction}
        </p>

        <div className="mt-auto pt-7">
          <Link
            to={`/poems/${poem.slug}`}
            className="inline-flex items-center gap-2.5 font-sans text-[10px] uppercase tracking-[0.28em] text-[var(--theme-accent)] transition-all duration-500 hover:gap-3.5 hover:text-[var(--theme-accent-bright)]"
          >
            <BookOpen className="h-3.5 w-3.5 stroke-[1.4]" />
            <span>Read Manuscript</span>
            <ArrowRight className="h-3.5 w-3.5 stroke-[1.4]" />
          </Link>
        </div>
      </div>
    </motion.article>
  );
}
