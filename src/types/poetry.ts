export type CategoryId =
  | 'love-romance'
  | 'one-sided-longing'
  | 'heartbreak-betrayal'
  | 'midnight-thoughts'
  | 'ambition-existence';

export type ThemeId = 'royal' | CategoryId;

export type MotifType = 'rose' | 'petal' | 'thorn' | 'moon' | 'crown';

export type ParticleEffect = 'embers' | 'petals' | 'rain' | 'stars' | 'sparks' | 'dust';

export interface ThemeAnimationProfile {
  /** Framer Motion easing curve tailored to the emotional mood */
  ease: [number, number, number, number];
  /** Transition duration in seconds */
  duration: number;
  /** Ambient particle layer rendered behind content */
  particles: ParticleEffect;
  /** Subtle ambient breathing speed in seconds */
  glowPulseSeconds: number;
  /** Entrance offset direction/magnitude in pixels */
  enterY: number;
}

export interface ThemeConfig {
  id: ThemeId;
  categoryId?: CategoryId;
  romanNumeral?: string;
  label: string;
  shortLabel: string;
  mood: string;
  poeticDescription: string;
  imagerySummary: string;
  /** Path relative to public/ */
  backgroundImage: string;
  /** Dedicated card thumbnail image */
  cardImage: string;
  /** Core CSS variable values injected onto :root */
  colors: {
    bg: string;
    bgElevated: string;
    bgOverlay: string;
    surface: string;
    surfaceBorder: string;
    accent: string;
    accentBright: string;
    accentMuted: string;
    secondary: string;
    text: string;
    textMuted: string;
    glowPrimary: string;
    glowSecondary: string;
    manuscriptBg: string;
    manuscriptInk: string;
    selectionBg: string;
  };
  /** Visual typography & ornament accents */
  motif: MotifType;
  cornerStyle: 'ornate' | 'minimal' | 'sharp' | 'arch' | 'imperial';
  atmosphereNote: string;
  animation: ThemeAnimationProfile;
}

export interface Poem {
  slug: string;
  numberLabel?: string;
  title: string;
  category: CategoryId;
  date: string;
  isoDate?: string;
  readingTime: string;
  featured?: boolean;
  artwork: string;
  introduction: string;
  epigraph?: string;
  /** Stanzas preserved verbatim as array of lines */
  stanzas: string[][];
  /** Optional closing signature or stanza note from original manuscript */
  closingNote?: string;
  /** Optional manuscript subtitle lines (e.g., "— Stanza 6 —" if present in original) */
  stanzaLabels?: Record<number, string>;
}

export interface FragmentQuote {
  id: string;
  lines: string[];
  poemSlug: string;
  poemTitle: string;
  category: CategoryId;
}
