import { motion } from 'framer-motion';
import { ArrowDown } from 'lucide-react';
import { SITE_BRAND } from '../data/siteContent';
import { usePoetryTheme } from '../context/ThemeContext';
import { OrnamentalDivider } from './OrnamentalDivider';

export function HeroSection() {
  const { activeTheme } = usePoetryTheme();

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <section
      id="home"
      aria-label="Hero"
      className="relative flex min-h-[100svh] w-full items-center overflow-hidden"
    >
      {/* Full-bleed castle & crimson princess background (strictly cover + center) */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage: "url('/images/hero-castle.jpg')",
        }}
        role="img"
        aria-label="Gothic castle across a moonlit river with a princess in a flowing crimson dress, red roses, and a golden rose"
      />

      {/* Subtle directional dark gradient for typography legibility — leaves princess & castle clear */}
      <div
        className="pointer-events-none absolute inset-0 theme-transition"
        style={{
          background:
            'linear-gradient(95deg, rgba(6, 4, 6, 0.88) 0%, rgba(7, 5, 7, 0.66) 34%, rgba(7, 5, 7, 0.16) 62%, rgba(7, 5, 7, 0.28) 100%)',
        }}
        aria-hidden="true"
      />
      {/* Top navbar feather + bottom seamless blend into next section */}
      <div
        className="pointer-events-none absolute inset-0 theme-transition"
        style={{
          background:
            'linear-gradient(180deg, rgba(5, 3, 5, 0.56) 0%, transparent 22%, transparent 66%, var(--theme-bg) 100%)',
        }}
        aria-hidden="true"
      />
      {/* Whisper of active theme atmosphere glow */}
      <div
        className="pointer-events-none absolute inset-0 opacity-45 mix-blend-screen theme-transition"
        style={{
          background:
            'radial-gradient(ellipse at 12% 72%, var(--theme-glow-primary) 0%, transparent 55%)',
        }}
        aria-hidden="true"
      />

      {/* Content positioned on the atmospheric left negative space */}
      <div className="relative z-10 mx-auto flex w-full max-w-7xl flex-col justify-center px-6 pb-24 pt-32 md:px-12 lg:pb-28 lg:pt-36">
        <div className="max-w-xl">
          <motion.p
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
            className="mb-5 font-sans text-[11px] font-light uppercase tracking-[0.42em] text-[var(--theme-accent)]/90 theme-transition"
          >
            A World of Unwritten Emotions
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.05, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="gold-foil-text font-display text-5xl font-medium tracking-[0.18em] drop-shadow-[0_10px_40px_rgba(0,0,0,0.85)] sm:text-6xl md:text-7xl lg:text-[5.25rem] lg:leading-[1.05]"
          >
            {SITE_BRAND.name}
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.95, delay: 0.48, ease: [0.22, 1, 0.36, 1] }}
            className="mt-4 font-editorial text-xl italic tracking-[0.04em] text-[var(--theme-accent-bright)]/95 drop-shadow-[0_4px_18px_rgba(0,0,0,0.85)] sm:text-2xl theme-transition"
          >
            {SITE_BRAND.tagline}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, scaleX: 0.6 }}
            animate={{ opacity: 1, scaleX: 1 }}
            transition={{ duration: 0.9, delay: 0.62, ease: [0.22, 1, 0.36, 1] }}
            className="my-7 flex origin-left justify-start"
          >
            <OrnamentalDivider motif={activeTheme.motif} compact className="!justify-start" />
          </motion.div>

          <motion.blockquote
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.95, delay: 0.72, ease: [0.22, 1, 0.36, 1] }}
            className="max-w-lg font-serif text-xl font-light italic leading-relaxed text-[var(--theme-text)]/92 drop-shadow-[0_4px_16px_rgba(0,0,0,0.85)] sm:text-[1.45rem]"
          >
            “{SITE_BRAND.heroQuote}”
          </motion.blockquote>

          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.92, ease: [0.22, 1, 0.36, 1] }}
            className="mt-10 flex flex-wrap items-center gap-4 sm:gap-5"
          >
            <button
              type="button"
              onClick={() => scrollToSection('collections')}
              className="group relative overflow-hidden border border-[var(--theme-accent)]/80 bg-black/45 px-7 py-3.5 font-sans text-[11px] font-normal uppercase tracking-[0.26em] text-[var(--theme-accent-bright)] backdrop-blur-sm transition-all duration-500 hover:border-[var(--theme-accent-bright)] hover:bg-[var(--theme-accent)]/15 hover:shadow-[0_0_32px_var(--theme-glow-secondary)]"
            >
              <span className="relative z-10">Explore My Poetry</span>
            </button>

            <button
              type="button"
              onClick={() => scrollToSection('about')}
              className="group relative border border-[var(--theme-text)]/28 bg-black/25 px-7 py-3.5 font-sans text-[11px] font-light uppercase tracking-[0.26em] text-[var(--theme-text)]/90 backdrop-blur-sm transition-all duration-500 hover:border-[var(--theme-accent)]/60 hover:text-[var(--theme-accent-bright)]"
            >
              About the Poet
            </button>
          </motion.div>
        </div>
      </div>

      {/* Subtle scroll invitation */}
      <motion.button
        type="button"
        onClick={() => scrollToSection('collections')}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 1.25 }}
        aria-label="Scroll to poetry collections"
        className="absolute bottom-7 left-1/2 z-10 flex -translate-x-1/2 flex-col items-center gap-2 text-[var(--theme-accent)]/75 transition-colors duration-500 hover:text-[var(--theme-accent-bright)]"
      >
        <span className="font-sans text-[9px] uppercase tracking-[0.38em]">
          Enter
        </span>
        <motion.span
          animate={{ y: [0, 5, 0] }}
          transition={{ duration: 2.6, repeat: Infinity, ease: 'easeInOut' }}
        >
          <ArrowDown className="h-3.5 w-3.5 stroke-[1.25]" />
        </motion.span>
      </motion.button>
    </section>
  );
}
