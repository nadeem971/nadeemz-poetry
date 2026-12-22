import { useMemo } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { usePoetryTheme } from '../context/ThemeContext';
import type { ParticleEffect } from '../types/poetry';

interface ParticleSpec {
  id: number;
  left: string;
  top: string;
  size: number;
  duration: number;
  delay: number;
  opacity: number;
}

function createParticles(effect: ParticleEffect): ParticleSpec[] {
  const count = effect === 'rain' ? 26 : effect === 'stars' ? 30 : 18;
  return Array.from({ length: count }, (_, i) => {
    const seed = (i * 37 + 13) % 100;
    const seed2 = (i * 61 + 29) % 100;
    return {
      id: i,
      left: `${seed}%`,
      top: `${seed2}%`,
      size:
        effect === 'rain'
          ? 24 + (i % 5) * 14
          : effect === 'petals'
          ? 5 + (i % 4) * 3
          : effect === 'stars'
          ? 1.5 + (i % 3) * 1.1
          : 2.5 + (i % 4) * 1.2,
      duration:
        effect === 'rain'
          ? 1.8 + (i % 5) * 0.4
          : effect === 'stars'
          ? 3.8 + (i % 6) * 1.1
          : effect === 'petals'
          ? 14 + (i % 6) * 3
          : 11 + (i % 7) * 2.4,
      delay: (i % 9) * -1.7,
      opacity: 0.16 + ((i * 17) % 35) / 100,
    };
  });
}

function AmbientParticles({ effect }: { effect: ParticleEffect }) {
  const particles = useMemo(() => createParticles(effect), [effect]);

  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
      {particles.map((p) => {
        if (effect === 'rain') {
          return (
            <span
              key={p.id}
              className="absolute w-px bg-gradient-to-b from-transparent via-[var(--theme-text-muted)]/60 to-transparent"
              style={{
                left: p.left,
                top: `-${p.size}px`,
                height: `${p.size}px`,
                opacity: p.opacity * 0.55,
                animation: `fall-rain ${p.duration}s linear ${p.delay}s infinite`,
              }}
            />
          );
        }

        if (effect === 'petals') {
          return (
            <span
              key={p.id}
              className="absolute rounded-full"
              style={{
                left: p.left,
                top: '-16px',
                width: `${p.size * 1.5}px`,
                height: `${p.size * 0.85}px`,
                background:
                  'radial-gradient(circle at 30% 30%, var(--theme-accent-bright), var(--theme-accent-muted))',
                opacity: p.opacity * 0.55,
                animation: `drift-petal ${p.duration}s linear ${p.delay}s infinite`,
              }}
            />
          );
        }

        if (effect === 'stars') {
          return (
            <span
              key={p.id}
              className="absolute rounded-full bg-[var(--theme-accent-bright)]"
              style={{
                left: p.left,
                top: p.top,
                width: `${p.size}px`,
                height: `${p.size}px`,
                boxShadow: '0 0 8px var(--theme-accent-bright)',
                animation: `twinkle-star ${p.duration}s ease-in-out ${p.delay}s infinite`,
              }}
            />
          );
        }

        if (effect === 'embers' || effect === 'sparks') {
          return (
            <span
              key={p.id}
              className="absolute rounded-full"
              style={{
                left: p.left,
                bottom: '-10px',
                width: `${p.size}px`,
                height: `${p.size}px`,
                backgroundColor:
                  effect === 'embers'
                    ? 'var(--theme-accent-bright)'
                    : 'var(--theme-accent)',
                boxShadow: `0 0 ${p.size * 3}px var(--theme-accent)`,
                animation: `${
                  effect === 'embers' ? 'float-ember' : 'rise-spark'
                } ${p.duration}s linear ${p.delay}s infinite`,
              }}
            />
          );
        }

        // Default subtle gold dust
        return (
          <span
            key={p.id}
            className="absolute rounded-full bg-[var(--theme-accent)]"
            style={{
              left: p.left,
              top: p.top,
              width: `${p.size}px`,
              height: `${p.size}px`,
              opacity: p.opacity * 0.45,
              boxShadow: '0 0 10px var(--theme-accent)',
              animation: `float-dust ${p.duration}s ease-in-out ${p.delay}s infinite`,
            }}
          />
        );
      })}
    </div>
  );
}

/**
 * Global fixed atmospheric layer.
 * Crossfades theme background image, color veil, ambient radial glows, film grain,
 * and mood-specific particles smoothly over 900ms with zero flashing or layout shifts.
 */
export function AtmosphereBackdrop() {
  const { activeTheme } = usePoetryTheme();

  return (
    <div
      className="pointer-events-none fixed inset-0 -z-10 overflow-hidden bg-[var(--theme-bg)] theme-transition"
      aria-hidden="true"
    >
      {/* Crossfading full-bleed background photograph */}
      <AnimatePresence mode="sync">
        <motion.div
          key={activeTheme.id}
          initial={{ opacity: 0, scale: 1.04 }}
          animate={{ opacity: 0.24, scale: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.95, ease: activeTheme.animation.ease }}
          className="absolute inset-0 bg-cover bg-center bg-no-repeat will-change-[opacity,transform]"
          style={{
            backgroundImage: `url(${activeTheme.backgroundImage})`,
          }}
        />
      </AnimatePresence>

      {/* Atmospheric base tint overlay */}
      <div
        className="absolute inset-0 theme-transition"
        style={{
          background:
            'linear-gradient(180deg, var(--theme-bg) 0%, var(--theme-bg-overlay) 45%, var(--theme-bg) 100%)',
        }}
      />

      {/* Ambient theme radial light pools */}
      <div
        className="absolute -left-1/4 -top-1/4 h-[85vh] w-[85vw] rounded-full blur-[120px] theme-transition"
        style={{
          background: 'radial-gradient(circle, var(--theme-glow-primary) 0%, transparent 65%)',
          animation: `slow-glow ${activeTheme.animation.glowPulseSeconds}s ease-in-out infinite`,
        }}
      />
      <div
        className="absolute -bottom-1/4 -right-1/4 h-[80vh] w-[80vw] rounded-full blur-[120px] theme-transition"
        style={{
          background: 'radial-gradient(circle, var(--theme-glow-secondary) 0%, transparent 68%)',
          animation: `slow-glow ${activeTheme.animation.glowPulseSeconds + 2.5}s ease-in-out infinite reverse`,
        }}
      />

      {/* Subtle mood particles */}
      <AnimatePresence mode="wait">
        <motion.div
          key={`particles-${activeTheme.animation.particles}`}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.8 }}
          className="absolute inset-0"
        >
          <AmbientParticles effect={activeTheme.animation.particles} />
        </motion.div>
      </AnimatePresence>

      {/* Fine dark-room film grain */}
      <div className="film-grain absolute inset-0 opacity-60 mix-blend-screen" />

      {/* Outer cinematic vignette */}
      <div
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse at center, transparent 42%, rgba(0, 0, 0, 0.72) 100%)',
        }}
      />
    </div>
  );
}
