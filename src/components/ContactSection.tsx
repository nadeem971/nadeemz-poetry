import { useState, type FormEvent } from 'react';
import { motion } from 'framer-motion';
import { Check, Instagram, Mail, Send } from 'lucide-react';
import { SITE_BRAND } from '../data/siteContent';
import { usePoetryTheme } from '../context/ThemeContext';
import { OrnamentalDivider, OrnateCorners } from './OrnamentalDivider';

export function ContactSection() {
  const { activeTheme } = usePoetryTheme();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim()) {
      setError('Please leave your name, email, and a few words before sealing your letter.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setError('Please enter a valid email address.');
      return;
    }
    setError(null);
    setSubmitted(true);
  };

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="relative py-24 sm:py-32"
    >
      <div className="mx-auto max-w-5xl px-6 md:px-12">
        <motion.div
          initial={{ opacity: 0, y: 22 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.9, ease: activeTheme.animation.ease }}
          className="text-center"
        >
          <p className="font-sans text-[11px] font-light uppercase tracking-[0.42em] text-[var(--theme-accent)] theme-transition">
            Correspondence
          </p>
          <h2
            id="contact-heading"
            className="mt-4 font-display text-3xl font-normal tracking-[0.14em] text-[var(--theme-text)] sm:text-4xl"
          >
            LEAVE A LETTER
          </h2>
          <p className="mx-auto mt-4 max-w-xl font-serif text-xl italic text-[var(--theme-text-muted)]">
            For collaborations, readings, quiet thoughts, or words that stayed with you.
          </p>
          <OrnamentalDivider motif={activeTheme.motif} className="mt-7" />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 26 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.95, delay: 0.1, ease: activeTheme.animation.ease }}
          className="relative mt-14 grid gap-12 overflow-hidden border border-[var(--theme-border)] bg-[var(--theme-surface)] p-8 backdrop-blur-md theme-transition sm:p-12 md:grid-cols-12"
        >
          <OrnateCorners />

          {/* Direct Channels */}
          <div className="flex flex-col justify-between gap-8 md:col-span-5">
            <div>
              <h3 className="font-display text-xl tracking-[0.1em] text-[var(--theme-accent-bright)]">
                Reach Nadeemz
              </h3>
              <p className="mt-4 font-serif text-lg leading-relaxed text-[var(--theme-text-muted)]">
                Every reader who lingers here carries a piece of the story. Send a note or find fresh lines on Instagram.
              </p>

              <div className="mt-8 space-y-4">
                <a
                  href={SITE_BRAND.instagramUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="group flex items-center gap-3.5 text-[var(--theme-text)]/88 transition-colors duration-300 hover:text-[var(--theme-accent-bright)]"
                >
                  <span className="flex h-10 w-10 items-center justify-center border border-[var(--theme-border)] transition-colors duration-300 group-hover:border-[var(--theme-accent)]">
                    <Instagram className="h-4 w-4 text-[var(--theme-accent)]" />
                  </span>
                  <div>
                    <p className="font-sans text-[9px] uppercase tracking-[0.28em] text-[var(--theme-text-muted)]">
                      Instagram
                    </p>
                    <p className="font-serif text-lg">{SITE_BRAND.instagramHandle}</p>
                  </div>
                </a>

                <a
                  href={`mailto:${SITE_BRAND.contactEmail}`}
                  className="group flex items-center gap-3.5 text-[var(--theme-text)]/88 transition-colors duration-300 hover:text-[var(--theme-accent-bright)]"
                >
                  <span className="flex h-10 w-10 items-center justify-center border border-[var(--theme-border)] transition-colors duration-300 group-hover:border-[var(--theme-accent)]">
                    <Mail className="h-4 w-4 text-[var(--theme-accent)]" />
                  </span>
                  <div>
                    <p className="font-sans text-[9px] uppercase tracking-[0.28em] text-[var(--theme-text-muted)]">
                      Direct Mail
                    </p>
                    <p className="font-serif text-lg">{SITE_BRAND.contactEmail}</p>
                  </div>
                </a>
              </div>
            </div>

            <p className="font-serif text-sm italic text-[var(--theme-text-muted)]">
              “{SITE_BRAND.secondaryTagline}”
            </p>
          </div>

          {/* Correspondence Form */}
          <div className="md:col-span-7">
            {submitted ? (
              <div className="flex h-full min-h-[280px] flex-col items-center justify-center border border-[var(--theme-accent)]/35 bg-black/30 p-8 text-center">
                <span className="flex h-12 w-12 items-center justify-center rounded-full border border-[var(--theme-accent)]/60 bg-[var(--theme-accent)]/10 text-[var(--theme-accent-bright)]">
                  <Check className="h-5 w-5" />
                </span>
                <h4 className="mt-5 font-display text-2xl tracking-[0.1em] text-[var(--theme-text)]">
                  Letter Sealed
                </h4>
                <p className="mt-3 max-w-md font-serif text-lg italic leading-relaxed text-[var(--theme-text-muted)]">
                  Thank you, {name}. Your note is ready locally (connect a form endpoint like Formspree or email service when deploying to receive submissions automatically).
                </p>
                <div className="mt-7 flex flex-wrap justify-center gap-3">
                  <a
                    href={`mailto:${SITE_BRAND.contactEmail}?subject=${encodeURIComponent(
                      `Letter from ${name}`
                    )}&body=${encodeURIComponent(message)}`}
                    className="border border-[var(--theme-accent)]/75 px-5 py-2.5 font-sans text-[10px] uppercase tracking-[0.24em] text-[var(--theme-accent-bright)] transition-colors hover:bg-[var(--theme-accent)]/15"
                  >
                    Open in Mail Client
                  </a>
                  <button
                    type="button"
                    onClick={() => {
                      setSubmitted(false);
                      setName('');
                      setEmail('');
                      setMessage('');
                    }}
                    className="border border-[var(--theme-border)] px-5 py-2.5 font-sans text-[10px] uppercase tracking-[0.24em] text-[var(--theme-text-muted)] transition-colors hover:border-[var(--theme-accent)]/50 hover:text-[var(--theme-text)]"
                  >
                    Write Another
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-6">
                <div className="grid gap-6 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="mb-2 block font-sans text-[10px] uppercase tracking-[0.26em] text-[var(--theme-accent)]"
                    >
                      Your Name
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="A wandering reader"
                      className="w-full border-b border-[var(--theme-border)] bg-transparent py-2.5 font-serif text-lg text-[var(--theme-text)] placeholder:text-[var(--theme-text-muted)]/45 focus:border-[var(--theme-accent)] focus:outline-none theme-transition"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="contact-email"
                      className="mb-2 block font-sans text-[10px] uppercase tracking-[0.26em] text-[var(--theme-accent)]"
                    >
                      Your Email
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="you@example.com"
                      className="w-full border-b border-[var(--theme-border)] bg-transparent py-2.5 font-serif text-lg text-[var(--theme-text)] placeholder:text-[var(--theme-text-muted)]/45 focus:border-[var(--theme-accent)] focus:outline-none theme-transition"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="mb-2 block font-sans text-[10px] uppercase tracking-[0.26em] text-[var(--theme-accent)]"
                  >
                    Your Message
                  </label>
                  <textarea
                    id="contact-message"
                    rows={4}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Write whatever lingers between ink and silence..."
                    className="w-full resize-none border border-[var(--theme-border)] bg-black/25 p-4 font-serif text-lg text-[var(--theme-text)] placeholder:text-[var(--theme-text-muted)]/45 focus:border-[var(--theme-accent)] focus:outline-none theme-transition"
                  />
                </div>

                {error && (
                  <p className="font-serif text-sm italic text-[#e18b8b]" role="alert">
                    {error}
                  </p>
                )}

                <button
                  type="submit"
                  className="inline-flex items-center gap-3 border border-[var(--theme-accent)]/80 bg-[var(--theme-accent)]/12 px-8 py-3.5 font-sans text-[10px] uppercase tracking-[0.28em] text-[var(--theme-accent-bright)] transition-all duration-500 hover:bg-[var(--theme-accent)]/22 hover:shadow-[0_0_28px_var(--theme-glow-secondary)]"
                >
                  <Send className="h-3.5 w-3.5 stroke-[1.4]" />
                  <span>Seal & Send Letter</span>
                </button>
              </form>
            )}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
