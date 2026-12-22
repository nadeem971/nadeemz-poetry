import { Link } from 'react-router-dom';
import { Instagram } from 'lucide-react';
import { SITE_BRAND } from '../data/siteContent';
import { usePoetryTheme } from '../context/ThemeContext';
import { OrnamentalDivider } from './OrnamentalDivider';

export function Footer() {
  const { activeTheme } = usePoetryTheme();
  const year = new Date().getFullYear();

  return (
    <footer className="relative border-t border-[var(--theme-border)] bg-[#050406]/92 py-20 backdrop-blur-md theme-transition">
      <div className="mx-auto max-w-6xl px-6 text-center md:px-12">
        <Link
          to="/"
          className="gold-foil-text inline-block font-display text-3xl tracking-[0.34em] sm:text-4xl"
        >
          {SITE_BRAND.name}
        </Link>
        <p className="mt-3 font-editorial text-lg italic text-[var(--theme-accent-bright)]/85">
          {SITE_BRAND.tagline}
        </p>

        <OrnamentalDivider motif={activeTheme.motif} compact className="my-8" />

        <nav
          aria-label="Footer Navigation"
          className="flex flex-wrap items-center justify-center gap-x-8 gap-y-4 font-sans text-[10px] uppercase tracking-[0.28em] text-[var(--theme-text-muted)]"
        >
          <Link
            to="/#home"
            className="transition-colors duration-300 hover:text-[var(--theme-accent-bright)]"
          >
            Home
          </Link>
          <Link
            to="/poetry"
            className="transition-colors duration-300 hover:text-[var(--theme-accent-bright)]"
          >
            Poetry Collections
          </Link>
          <Link
            to="/#about"
            className="transition-colors duration-300 hover:text-[var(--theme-accent-bright)]"
          >
            About
          </Link>
          <Link
            to="/#contact"
            className="transition-colors duration-300 hover:text-[var(--theme-accent-bright)]"
          >
            Contact
          </Link>
          <a
            href={SITE_BRAND.instagramUrl}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 text-[var(--theme-accent)] transition-colors duration-300 hover:text-[var(--theme-accent-bright)]"
          >
            <Instagram className="h-3.5 w-3.5" />
            <span>{SITE_BRAND.instagramHandle}</span>
          </a>
        </nav>

        <p className="mx-auto mt-12 max-w-xl font-serif text-xl italic leading-relaxed text-[var(--theme-text)]/82 sm:text-2xl">
          “{SITE_BRAND.footerClosing}”
        </p>

        <p className="mt-10 font-sans text-[10px] uppercase tracking-[0.26em] text-[var(--theme-text-muted)]/60">
          © {year} {SITE_BRAND.name} · All Original Manuscripts Reserved
        </p>
      </div>
    </footer>
  );
}
