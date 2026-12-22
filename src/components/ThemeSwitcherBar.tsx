import { motion } from 'framer-motion';
import { Sparkles } from 'lucide-react';
import { CATEGORY_THEMES, THEME_CONFIGS } from '../data/themes';
import { usePoetryTheme } from '../context/ThemeContext';
import type { ThemeId } from '../types/poetry';

interface ThemeSwitcherBarProps {
  /** Compact inline style for Archive page */
  compact?: boolean;
  onAfterSelect?: (themeId: ThemeId) => void;
}

export function ThemeSwitcherBar({
  compact = false,
  onAfterSelect,
}: ThemeSwitcherBarProps) {
  const { activeThemeId, activeTheme, setTheme } = usePoetryTheme();

  const handleSelect = (id: ThemeId) => {
    setTheme(id);
    onAfterSelect?.(id);
  };

  return (
    <div
      className={`relative border-y border-[var(--theme-border)] bg-[var(--theme-bg-elevated)]/80 backdrop-blur-md theme-transition ${
        compact ? 'py-4' : 'py-5'
      }`}
    >
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-6 lg:flex-row lg:px-12">
        <div className="flex items-center gap-3 text-center lg:text-left">
          <Sparkles className="h-3.5 w-3.5 shrink-0 text-[var(--theme-accent)] theme-transition" />
          <div>
            <p className="font-sans text-[10px] uppercase tracking-[0.3em] text-[var(--theme-text-muted)]">
              Atmosphere
            </p>
            <p className="font-serif text-sm italic text-[var(--theme-accent-bright)] theme-transition">
              {activeTheme.label} — {activeTheme.mood}
            </p>
          </div>
        </div>

        <div
          role="tablist"
          aria-label="Poetry collection visual themes"
          className="flex flex-wrap items-center justify-center gap-2"
        >
          <button
            type="button"
            role="tab"
            aria-selected={activeThemeId === 'royal'}
            onClick={() => handleSelect('royal')}
            className={`relative px-3.5 py-1.5 font-sans text-[10px] uppercase tracking-[0.22em] transition-colors duration-500 ${
              activeThemeId === 'royal'
                ? 'text-[var(--theme-accent-bright)]'
                : 'text-[var(--theme-text-muted)] hover:text-[var(--theme-text)]'
            }`}
          >
            {activeThemeId === 'royal' && (
              <motion.span
                layoutId="activeThemePill"
                transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
                className="absolute inset-0 border border-[var(--theme-accent)]/60 bg-[var(--theme-accent)]/10"
              />
            )}
            <span className="relative z-10">{THEME_CONFIGS.royal.shortLabel}</span>
          </button>

          {CATEGORY_THEMES.map((theme) => {
            const isActive = activeThemeId === theme.id;
            return (
              <button
                key={theme.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => handleSelect(theme.id)}
                className={`relative flex items-center gap-2 px-3.5 py-1.5 font-sans text-[10px] uppercase tracking-[0.22em] transition-colors duration-500 ${
                  isActive
                    ? 'text-[var(--theme-accent-bright)]'
                    : 'text-[var(--theme-text-muted)] hover:text-[var(--theme-text)]'
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="activeThemePill"
                    transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
                    className="absolute inset-0 border border-[var(--theme-accent)]/60 bg-[var(--theme-accent)]/12"
                  />
                )}
                <span
                  className="relative z-10 h-1.5 w-1.5 rounded-full"
                  style={{ backgroundColor: theme.colors.accent }}
                  aria-hidden="true"
                />
                <span className="relative z-10">{theme.shortLabel}</span>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
