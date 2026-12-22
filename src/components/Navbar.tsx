import { useEffect, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { Menu, X } from 'lucide-react';
import { NAV_LINKS, SITE_BRAND } from '../data/siteContent';
import { usePoetryTheme } from '../context/ThemeContext';
import { OrnamentalDivider } from './OrnamentalDivider';

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();
  const { activeTheme } = usePoetryTheme();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 48);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [location.pathname, location.hash]);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileOpen]);

  const handleNavClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    href: string,
    sectionId: string | null
  ) => {
    if (!sectionId) {
      return;
    }

    e.preventDefault();
    setMobileOpen(false);

    if (location.pathname !== '/') {
      navigate(`/#${sectionId}`);
      return;
    }

    if (sectionId === 'home') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else {
      const target = document.getElementById(sectionId);
      if (target) {
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }
    window.history.replaceState(null, '', href);
  };

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-all duration-700 ${
          scrolled || mobileOpen
            ? 'border-b border-[var(--theme-border)] bg-[var(--theme-bg)]/88 backdrop-blur-md shadow-[0_12px_40px_rgba(0,0,0,0.45)]'
            : 'border-b border-transparent bg-gradient-to-b from-black/65 via-black/25 to-transparent'
        }`}
      >
        <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-6 md:px-12">
          {/* Brand Wordmark */}
          <Link
            to="/"
            onClick={(e) => handleNavClick(e, '/#home', 'home')}
            className="group relative flex items-center gap-3 focus:outline-none"
            aria-label="NADEEMZ Home"
          >
            <span className="font-display text-xl tracking-[0.34em] text-[var(--theme-accent-bright)] transition-all duration-500 group-hover:tracking-[0.38em] sm:text-2xl">
              {SITE_BRAND.name}
            </span>
          </Link>

          {/* Desktop Navigation */}
          <nav
            aria-label="Primary Navigation"
            className="hidden items-center gap-1 md:flex"
          >
            {NAV_LINKS.map((link, idx) => {
              const isActive =
                link.href === '/poetry'
                  ? location.pathname === '/poetry' ||
                    location.pathname.startsWith('/poems/')
                  : location.pathname === '/' &&
                    (link.sectionId === 'home'
                      ? !location.hash || location.hash === '#home'
                      : location.hash === `#${link.sectionId}`);

              return (
                <div key={link.label} className="flex items-center">
                  <Link
                    to={link.href}
                    onClick={(e) =>
                      handleNavClick(e, link.href, link.sectionId)
                    }
                    className={`group relative px-4 py-2 font-sans text-[11px] font-light tracking-[0.26em] transition-colors duration-500 ${
                      isActive
                        ? 'text-[var(--theme-accent-bright)]'
                        : 'text-[var(--theme-text)]/80 hover:text-[var(--theme-accent-bright)]'
                    }`}
                  >
                    {link.label}
                    <span
                      className={`absolute bottom-0.5 left-4 right-4 h-px origin-center bg-[var(--theme-accent)] transition-transform duration-500 ${
                        isActive
                          ? 'scale-x-100'
                          : 'scale-x-0 group-hover:scale-x-100'
                      }`}
                    />
                  </Link>
                  {idx < NAV_LINKS.length - 1 && (
                    <span
                      className="h-3 w-px bg-[var(--theme-accent)]/25"
                      aria-hidden="true"
                    />
                  )}
                </div>
              );
            })}
          </nav>

          {/* Mobile Drawer Trigger */}
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex h-10 w-10 items-center justify-center border border-[var(--theme-border)] text-[var(--theme-accent-bright)] transition-colors duration-300 hover:border-[var(--theme-accent)] md:hidden"
            aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </header>

      {/* Mobile Fullscreen Gothic Menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-0 z-40 flex flex-col items-center justify-center bg-[var(--theme-bg)]/97 px-8 backdrop-blur-xl md:hidden"
          >
            <nav
              aria-label="Mobile Navigation"
              className="flex flex-col items-center gap-7 text-center"
            >
              {NAV_LINKS.map((link, idx) => (
                <motion.div
                  key={link.label}
                  initial={{ opacity: 0, y: 18 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 10 }}
                  transition={{
                    duration: 0.5,
                    delay: 0.06 * idx,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                >
                  <Link
                    to={link.href}
                    onClick={(e) =>
                      handleNavClick(e, link.href, link.sectionId)
                    }
                    className="font-display text-2xl tracking-[0.3em] text-[var(--theme-text)] transition-colors duration-300 hover:text-[var(--theme-accent-bright)]"
                  >
                    {link.label}
                  </Link>
                </motion.div>
              ))}
            </nav>

            <OrnamentalDivider motif={activeTheme.motif} compact className="mt-12" />
            <p className="mt-4 font-serif text-base italic text-[var(--theme-text-muted)]">
              {SITE_BRAND.tagline}
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
