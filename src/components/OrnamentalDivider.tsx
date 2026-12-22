import type { MotifType } from '../types/poetry';

interface OrnamentalDividerProps {
  motif?: MotifType;
  className?: string;
  compact?: boolean;
}

function MotifGlyph({ motif }: { motif: MotifType }) {
  switch (motif) {
    case 'rose':
      return (
        <svg viewBox="0 0 28 28" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.1">
          <path d="M14 5c2.2 0 4 1.6 4 3.8 0 1.9-1.4 3.3-4 4.2-2.6-.9-4-2.3-4-4.2C10 6.6 11.8 5 14 5Z" />
          <path d="M9.5 11.5C7 10.6 5.5 12.2 6 14.5c.4 2 2.4 3.4 8 4.5 5.6-1.1 7.6-2.5 8-4.5.5-2.3-1-3.9-3.5-3" />
          <path d="M14 19v5M14 21.5c-2.2-1.4-4-1.4-5.2-.4M14 21.5c2.2-1.4 4-1.4 5.2-.4" />
          <circle cx="14" cy="9" r="1.2" fill="currentColor" stroke="none" />
        </svg>
      );
    case 'petal':
      return (
        <svg viewBox="0 0 28 28" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.1">
          <path d="M14 4c4.8 4.5 6.4 10.2 3.2 15.6-1.4 2.4-2.6 3.5-3.2 4.4-.6-.9-1.8-2-3.2-4.4C7.6 14.2 9.2 8.5 14 4Z" />
          <path d="M14 7.5v13.5" strokeOpacity="0.6" />
          <circle cx="14" cy="24" r="1" fill="currentColor" stroke="none" />
        </svg>
      );
    case 'thorn':
      return (
        <svg viewBox="0 0 28 28" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.1">
          <path d="M14 3l2.2 6.8L23 14l-6.8 4.2L14 25l-2.2-6.8L5 14l6.8-4.2L14 3Z" />
          <circle cx="14" cy="14" r="1.8" fill="currentColor" stroke="none" />
        </svg>
      );
    case 'moon':
      return (
        <svg viewBox="0 0 28 28" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.1">
          <path d="M18.8 18.9A7.8 7.8 0 0 1 9.1 9.2a7.9 7.9 0 0 1 1.6-3.7A8.8 8.8 0 1 0 22.5 17.3a7.9 7.9 0 0 1-3.7 1.6Z" />
          <circle cx="19.5" cy="8.5" r="1.1" fill="currentColor" stroke="none" />
          <circle cx="22" cy="12" r="0.65" fill="currentColor" stroke="none" />
        </svg>
      );
    case 'crown':
      return (
        <svg viewBox="0 0 28 28" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.1">
          <path d="M5 19l1.8-9.2 4.5 4.2L14 7.5l2.7 6.5 4.5-4.2L23 19H5Z" />
          <path d="M6.5 22h15" />
          <circle cx="14" cy="5.5" r="1" fill="currentColor" stroke="none" />
        </svg>
      );
  }
}

export function OrnamentalDivider({
  motif = 'rose',
  className = '',
  compact = false,
}: OrnamentalDividerProps) {
  return (
    <div
      className={`flex items-center justify-center gap-4 text-[var(--theme-accent)] theme-transition ${className}`}
      aria-hidden="true"
    >
      <span
        className={`h-px bg-gradient-to-r from-transparent via-[var(--theme-accent)]/60 to-[var(--theme-accent)] theme-transition ${
          compact ? 'w-12 sm:w-20' : 'w-16 sm:w-32 md:w-44'
        }`}
      />
      <span className="h-1.5 w-1.5 rotate-45 border border-[var(--theme-accent)]/70 theme-transition" />
      <span className="opacity-90">
        <MotifGlyph motif={motif} />
      </span>
      <span className="h-1.5 w-1.5 rotate-45 border border-[var(--theme-accent)]/70 theme-transition" />
      <span
        className={`h-px bg-gradient-to-l from-transparent via-[var(--theme-accent)]/60 to-[var(--theme-accent)] theme-transition ${
          compact ? 'w-12 sm:w-20' : 'w-16 sm:w-32 md:w-44'
        }`}
      />
    </div>
  );
}

/** Delicate Gothic architectural corner flourishes driven by active theme cornerStyle */
export function OrnateCorners({
  className = '',
}: {
  className?: string;
}) {
  const cornerBase =
    'pointer-events-none absolute h-7 w-7 border-[var(--theme-accent)]/45 theme-transition';
  return (
    <>
      <span className={`${cornerBase} left-2 top-2 border-l border-t ${className}`} aria-hidden="true" />
      <span className={`${cornerBase} right-2 top-2 border-r border-t ${className}`} aria-hidden="true" />
      <span className={`${cornerBase} bottom-2 left-2 border-b border-l ${className}`} aria-hidden="true" />
      <span className={`${cornerBase} bottom-2 right-2 border-b border-r ${className}`} aria-hidden="true" />
    </>
  );
}
