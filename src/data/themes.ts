import type { CategoryId, ThemeConfig, ThemeId } from '../types/poetry';

/**
 * Centralized Theme & Visual Identity Registry.
 * Every poetry category transforms the site's background imagery, palette,
 * ambient glow, decorative SVG motifs, border geometry, particle atmosphere,
 * and motion choreography through CSS variables and React state.
 */
export const THEME_CONFIGS: Record<ThemeId, ThemeConfig> = {
  royal: {
    id: 'royal',
    label: 'Nadeemz Royal',
    shortLabel: 'Royal',
    mood: 'Dark Romantic & Sovereign',
    poeticDescription:
      'Moonlit castles, velvet crimson, antique gold ink, and stories written between silence and eternity.',
    imagerySummary: 'Gothic castle, crimson gown, moonlight river, red and golden roses',
    backgroundImage: '/images/hero-castle.jpg',
    cardImage: '/images/hero-castle.jpg',
    colors: {
      bg: '#070507',
      bgElevated: '#100a0e',
      bgOverlay: 'rgba(7, 5, 7, 0.72)',
      surface: 'rgba(18, 12, 16, 0.72)',
      surfaceBorder: 'rgba(207, 168, 95, 0.24)',
      accent: '#cfa85f',
      accentBright: '#e8cb8a',
      accentMuted: '#8d703b',
      secondary: '#7a1929',
      text: '#f2ece1',
      textMuted: '#b7aa9b',
      glowPrimary: 'rgba(122, 25, 41, 0.28)',
      glowSecondary: 'rgba(207, 168, 95, 0.16)',
      manuscriptBg: '#120d10',
      manuscriptInk: '#ece2d0',
      selectionBg: 'rgba(122, 25, 41, 0.65)',
    },
    motif: 'rose',
    cornerStyle: 'ornate',
    atmosphereNote: 'Crimson velvet shadows beneath a sovereign full moon.',
    animation: {
      ease: [0.22, 1, 0.36, 1],
      duration: 0.9,
      particles: 'dust',
      glowPulseSeconds: 9,
      enterY: 26,
    },
  },

  'love-romance': {
    id: 'love-romance',
    categoryId: 'love-romance',
    romanNumeral: 'I',
    label: 'Love & Romance',
    shortLabel: 'Love',
    mood: 'Passionate & Mysterious',
    poeticDescription:
      'Verses lit by amber candlelight—devotion spoken in hushed vows, crimson roses, and the sacred hush of two souls.',
    imagerySummary: 'Red roses, flickering candles, Gothic arched balconies',
    backgroundImage: '/images/theme-love-romance.jpg',
    cardImage: '/images/theme-love-romance.jpg',
    colors: {
      bg: '#120408',
      bgElevated: '#1d070e',
      bgOverlay: 'rgba(18, 4, 8, 0.76)',
      surface: 'rgba(30, 8, 15, 0.72)',
      surfaceBorder: 'rgba(215, 176, 106, 0.28)',
      accent: '#d7b06a',
      accentBright: '#f0cfa0',
      accentMuted: '#993249',
      secondary: '#8f1b32',
      text: '#f5ece6',
      textMuted: '#c5ada8',
      glowPrimary: 'rgba(143, 27, 50, 0.36)',
      glowSecondary: 'rgba(215, 176, 106, 0.18)',
      manuscriptBg: '#19080d',
      manuscriptInk: '#f3e5db',
      selectionBg: 'rgba(143, 27, 50, 0.72)',
    },
    motif: 'rose',
    cornerStyle: 'ornate',
    atmosphereNote: 'Warm candlelight swaying against dark burgundy silk.',
    animation: {
      ease: [0.25, 0.9, 0.35, 1],
      duration: 0.95,
      particles: 'embers',
      glowPulseSeconds: 7.5,
      enterY: 22,
    },
  },

  'one-sided-longing': {
    id: 'one-sided-longing',
    categoryId: 'one-sided-longing',
    romanNumeral: 'II',
    label: 'One-Sided Love & Longing',
    shortLabel: 'Longing',
    mood: 'Nostalgic & Melancholic',
    poeticDescription:
      'Golden hours remembered after dusk—unreturned tenderness, faded yellow roses, and prayers sent silently into the wind.',
    imagerySummary: 'Lonely yellow roses, moonlit gardens, golden sunsets',
    backgroundImage: '/images/theme-one-sided-longing.jpg',
    cardImage: '/images/theme-one-sided-longing.jpg',
    colors: {
      bg: '#0c0b09',
      bgElevated: '#16140f',
      bgOverlay: 'rgba(12, 11, 9, 0.78)',
      surface: 'rgba(24, 21, 16, 0.74)',
      surfaceBorder: 'rgba(214, 185, 110, 0.25)',
      accent: '#d8bc73',
      accentBright: '#eed796',
      accentMuted: '#8a7a4f',
      secondary: '#6e5c31',
      text: '#f0ead9',
      textMuted: '#b7ae98',
      glowPrimary: 'rgba(216, 188, 115, 0.22)',
      glowSecondary: 'rgba(110, 92, 49, 0.26)',
      manuscriptBg: '#14120e',
      manuscriptInk: '#ede4cb',
      selectionBg: 'rgba(138, 114, 52, 0.65)',
    },
    motif: 'petal',
    cornerStyle: 'arch',
    atmosphereNote: 'Faded yellow petals drifting over rain-cooled stone.',
    animation: {
      ease: [0.19, 1, 0.22, 1],
      duration: 1.0,
      particles: 'petals',
      glowPulseSeconds: 11,
      enterY: 30,
    },
  },

  'heartbreak-betrayal': {
    id: 'heartbreak-betrayal',
    categoryId: 'heartbreak-betrayal',
    romanNumeral: 'III',
    label: 'Heartbreak & Betrayal',
    shortLabel: 'Heartbreak',
    mood: 'Cold, Emotional & Dramatic',
    poeticDescription:
      'Vows carried away by dark rivers—rain-streaked windows, abandoned castles, and roses that withered before morning.',
    imagerySummary: 'Rainy windows, abandoned castles, fading flowers',
    backgroundImage: '/images/theme-heartbreak-betrayal.jpg',
    cardImage: '/images/theme-heartbreak-betrayal.jpg',
    colors: {
      bg: '#060608',
      bgElevated: '#100d10',
      bgOverlay: 'rgba(6, 6, 8, 0.80)',
      surface: 'rgba(16, 14, 17, 0.76)',
      surfaceBorder: 'rgba(155, 160, 168, 0.22)',
      accent: '#a93744',
      accentBright: '#cf6b77',
      accentMuted: '#6f747d',
      secondary: '#4a1219',
      text: '#e7e4e2',
      textMuted: '#999da4',
      glowPrimary: 'rgba(120, 22, 34, 0.30)',
      glowSecondary: 'rgba(110, 118, 130, 0.16)',
      manuscriptBg: '#0c0b0d',
      manuscriptInk: '#e1dedc',
      selectionBg: 'rgba(120, 22, 34, 0.7)',
    },
    motif: 'thorn',
    cornerStyle: 'sharp',
    atmosphereNote: 'Cold storm rain tapping upon leaded glass and ash.',
    animation: {
      ease: [0.32, 0, 0.24, 1],
      duration: 0.85,
      particles: 'rain',
      glowPulseSeconds: 8,
      enterY: 18,
    },
  },

  'midnight-thoughts': {
    id: 'midnight-thoughts',
    categoryId: 'midnight-thoughts',
    romanNumeral: 'IV',
    label: 'Midnight Thoughts',
    shortLabel: 'Midnight',
    mood: 'Philosophical & Mysterious',
    poeticDescription:
      'Quiet reckonings written after the world falls silent—starlit libraries, silver ink, and questions left unanswered until dawn.',
    imagerySummary: 'Moonlight, stars, old Gothic libraries',
    backgroundImage: '/images/theme-midnight-thoughts.jpg',
    cardImage: '/images/theme-midnight-thoughts.jpg',
    colors: {
      bg: '#040914',
      bgElevated: '#0a1428',
      bgOverlay: 'rgba(4, 9, 20, 0.80)',
      surface: 'rgba(10, 20, 40, 0.74)',
      surfaceBorder: 'rgba(182, 198, 224, 0.24)',
      accent: '#b9c9e3',
      accentBright: '#e3ecfa',
      accentMuted: '#637696',
      secondary: '#1c335d',
      text: '#ebf0f8',
      textMuted: '#99aac4',
      glowPrimary: 'rgba(54, 88, 148, 0.30)',
      glowSecondary: 'rgba(185, 201, 227, 0.14)',
      manuscriptBg: '#081020',
      manuscriptInk: '#e4ebf6',
      selectionBg: 'rgba(38, 68, 122, 0.7)',
    },
    motif: 'moon',
    cornerStyle: 'minimal',
    atmosphereNote: 'Silver moonlight falling across silent bookshelves.',
    animation: {
      ease: [0.22, 1, 0.36, 1],
      duration: 1.0,
      particles: 'stars',
      glowPulseSeconds: 10,
      enterY: 20,
    },
  },

  'ambition-existence': {
    id: 'ambition-existence',
    categoryId: 'ambition-existence',
    romanNumeral: 'V',
    label: 'Ambition & Existence',
    shortLabel: 'Ambition',
    mood: 'Powerful & Contemplative',
    poeticDescription:
      'Ashes forged into resolve—solitary peaks, storm-broken citadels, and souls rebuilt by purpose instead of longing.',
    imagerySummary: 'Mountains, dramatic skies, distant castles',
    backgroundImage: '/images/theme-ambition-existence.jpg',
    cardImage: '/images/theme-ambition-existence.jpg',
    colors: {
      bg: '#0b0805',
      bgElevated: '#16110a',
      bgOverlay: 'rgba(11, 8, 5, 0.78)',
      surface: 'rgba(22, 16, 10, 0.74)',
      surfaceBorder: 'rgba(212, 165, 79, 0.28)',
      accent: '#d4a54f',
      accentBright: '#f0cc7e',
      accentMuted: '#7f5e2c',
      secondary: '#5e3d19',
      text: '#f3ebdc',
      textMuted: '#baa88d',
      glowPrimary: 'rgba(180, 124, 42, 0.28)',
      glowSecondary: 'rgba(94, 61, 25, 0.28)',
      manuscriptBg: '#130e09',
      manuscriptInk: '#efe3c8',
      selectionBg: 'rgba(138, 92, 28, 0.68)',
    },
    motif: 'crown',
    cornerStyle: 'imperial',
    atmosphereNote: 'Burnished bronze twilight breaking over mountain spires.',
    animation: {
      ease: [0.16, 1, 0.3, 1],
      duration: 0.85,
      particles: 'sparks',
      glowPulseSeconds: 7,
      enterY: 32,
    },
  },
};

export const CATEGORY_ORDER: CategoryId[] = [
  'love-romance',
  'one-sided-longing',
  'heartbreak-betrayal',
  'midnight-thoughts',
  'ambition-existence',
];

export const CATEGORY_THEMES: ThemeConfig[] = CATEGORY_ORDER.map(
  (id) => THEME_CONFIGS[id]
);

/** Utility to apply a theme's CSS custom properties smoothly to the document root. */
export function applyThemeCssVariables(theme: ThemeConfig): void {
  const root = document.documentElement;
  const { colors } = theme;
  root.style.setProperty('--theme-bg', colors.bg);
  root.style.setProperty('--theme-bg-elevated', colors.bgElevated);
  root.style.setProperty('--theme-bg-overlay', colors.bgOverlay);
  root.style.setProperty('--theme-surface', colors.surface);
  root.style.setProperty('--theme-border', colors.surfaceBorder);
  root.style.setProperty('--theme-accent', colors.accent);
  root.style.setProperty('--theme-accent-bright', colors.accentBright);
  root.style.setProperty('--theme-accent-muted', colors.accentMuted);
  root.style.setProperty('--theme-secondary', colors.secondary);
  root.style.setProperty('--theme-text', colors.text);
  root.style.setProperty('--theme-text-muted', colors.textMuted);
  root.style.setProperty('--theme-glow-primary', colors.glowPrimary);
  root.style.setProperty('--theme-glow-secondary', colors.glowSecondary);
  root.style.setProperty('--theme-manuscript-bg', colors.manuscriptBg);
  root.style.setProperty('--theme-manuscript-ink', colors.manuscriptInk);
  root.style.setProperty('--theme-selection-bg', colors.selectionBg);
  root.setAttribute('data-theme', theme.id);
}
