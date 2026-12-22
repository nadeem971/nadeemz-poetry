import { motion } from 'framer-motion';
import { Instagram, Mail, Feather } from 'lucide-react';
import { ABOUT_CONTENT, SITE_BRAND } from '../data/siteContent';
import { usePoetryTheme } from '../context/ThemeContext';
import { OrnamentalDivider, OrnateCorners } from './OrnamentalDivider';

export function AboutSection() {
  const { activeTheme } = usePoetryTheme();

  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="relative py-24 sm:py-32"
    >
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        <div className="grid items-center gap-14 lg:grid-cols-12 lg:gap-16">
          {/* Portrait Column */}
          <motion.div
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 1.0, ease: activeTheme.animation.ease }}
            className="relative mx-auto w-full max-w-md lg:col-span-5 lg:max-w-none"
          >
            {/* Offset architectural gold frame */}
            <div
              className="pointer-events-none absolute -bottom-4 -right-4 left-4 top-4 border border-[var(--theme-accent)]/35 theme-transition"
              aria-hidden="true"
            />
            <div className="relative aspect-[3/4] overflow-hidden border border-[var(--theme-border)] bg-black/50">
              <img
                src={ABOUT_CONTENT.portraitImage}
                alt={ABOUT_CONTENT.portraitAlt}
                loading="lazy"
                className="h-full w-full object-cover transition-transform duration-[1400ms] ease-out hover:scale-103"
              />
              <div
                className="absolute inset-0"
                style={{
                  background:
                    'linear-gradient(180deg, transparent 58%, rgba(7, 5, 7, 0.72) 100%)',
                }}
                aria-hidden="true"
              />
              <OrnateCorners className="opacity-70" />
            </div>
          </motion.div>

          {/* Editorial Bio Column */}
          <motion.div
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 1.0, delay: 0.12, ease: activeTheme.animation.ease }}
            className="lg:col-span-7"
          >
            <p className="font-sans text-[11px] font-light uppercase tracking-[0.42em] text-[var(--theme-accent)] theme-transition">
              {ABOUT_CONTENT.eyebrow}
            </p>
            <h2
              id="about-heading"
              className="mt-4 font-display text-3xl font-normal leading-tight tracking-[0.12em] text-[var(--theme-text)] sm:text-4xl md:text-5xl"
            >
              {ABOUT_CONTENT.heading}
            </h2>

            <OrnamentalDivider
              motif={activeTheme.motif}
              compact
              className="my-7 !justify-start"
            />

            <div className="space-y-5 font-serif text-lg leading-[1.8] text-[var(--theme-text)]/88 sm:text-[1.18rem]">
              {ABOUT_CONTENT.introduction.map((para, i) => (
                <p key={i}>{para}</p>
              ))}
            </div>

            {/* Philosophy Callout */}
            <div className="mt-9 border-l border-[var(--theme-accent)]/60 bg-[var(--theme-surface)]/70 p-6 backdrop-blur-sm theme-transition sm:p-7">
              <div className="flex items-center gap-2.5 font-sans text-[10px] uppercase tracking-[0.3em] text-[var(--theme-accent)]">
                <Feather className="h-3.5 w-3.5" />
                <span>{ABOUT_CONTENT.philosophyTitle}</span>
              </div>
              <p className="mt-3 font-serif text-lg italic leading-relaxed text-[var(--theme-text)]/92 sm:text-[1.12rem]">
                “{ABOUT_CONTENT.philosophy}”
              </p>
            </div>

            {/* Literary Interests */}
            <div className="mt-9">
              <h3 className="font-sans text-[10px] uppercase tracking-[0.32em] text-[var(--theme-text-muted)]">
                {ABOUT_CONTENT.interestsTitle}
              </h3>
              <ul className="mt-4 flex flex-wrap gap-2.5">
                {ABOUT_CONTENT.interests.map((interest) => (
                  <li
                    key={interest}
                    className="border border-[var(--theme-border)] bg-black/35 px-4 py-1.5 font-serif text-sm italic tracking-[0.04em] text-[var(--theme-text)]/85 theme-transition"
                  >
                    {interest}
                  </li>
                ))}
              </ul>
            </div>

            {/* Signature & Social Links */}
            <div className="mt-11 flex flex-wrap items-end justify-between gap-6 border-t border-[var(--theme-border)] pt-7">
              <div>
                <p className="font-sans text-[10px] uppercase tracking-[0.28em] text-[var(--theme-text-muted)]">
                  Signed in Ink
                </p>
                <p className="gold-foil-text mt-1 font-script text-5xl leading-none">
                  {SITE_BRAND.signature}
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-3">
                <a
                  href={SITE_BRAND.instagramUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 border border-[var(--theme-border)] px-4 py-2.5 font-sans text-[10px] uppercase tracking-[0.22em] text-[var(--theme-text)]/85 transition-all duration-500 hover:border-[var(--theme-accent)] hover:text-[var(--theme-accent-bright)]"
                >
                  <Instagram className="h-3.5 w-3.5" />
                  <span>{SITE_BRAND.instagramHandle}</span>
                </a>
                <a
                  href={`mailto:${SITE_BRAND.contactEmail}`}
                  className="inline-flex items-center gap-2 border border-[var(--theme-border)] px-4 py-2.5 font-sans text-[10px] uppercase tracking-[0.22em] text-[var(--theme-text)]/85 transition-all duration-500 hover:border-[var(--theme-accent)] hover:text-[var(--theme-accent-bright)]"
                >
                  <Mail className="h-3.5 w-3.5" />
                  <span>Write</span>
                </a>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
