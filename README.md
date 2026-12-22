# NADEEMZ — Between Ink and Emotions

A Gothic Romantic editorial poetry website crafted with React, Vite, Tailwind CSS v4, Framer Motion, and Lucide icons.

## Project Architecture

- `src/data/themes.ts` — **Centralized Dynamic Theme Registry.** Defines `royal` plus all five poetry categories (`love-romance`, `one-sided-longing`, `heartbreak-betrayal`, `midnight-thoughts`, `ambition-existence`). Every theme switches background artwork, color variables, typography accents, SVG motifs, particle atmosphere, and Framer Motion transition profiles smoothly over ~850–1000ms.
- `src/data/poems.ts` — **Poetry Manuscripts.** Contains Nadeemz's original poems preserved verbatim.
- `src/data/fragments.ts` — **Fragments of the Soul.** Curated individual lines linked to their source poems.
- `src/data/siteContent.ts` — Brand taglines, navigation, About the Poet copy, and Instagram/contact details.
- `src/context/ThemeContext.tsx` — Manages active theme/category state and injects CSS custom properties onto `document.documentElement`.
- `src/pages/HomePage.tsx` — Editorial landing page: Hero, Theme Switcher Bar, Collections, Featured Poem, Fragments, About, Contact.
- `src/pages/PoetryArchivePage.tsx` — Filterable full poetry archive (`/poetry`).
- `src/pages/PoemReaderPage.tsx` — Distraction-free vintage literary manuscript reader (`/poems/:slug`) with Night Ink / Parchment toggle, font scaling, progress bar, Copy & Share, and Next/Previous navigation.

## Adding a New Poem

1. Open `src/data/poems.ts`.
2. Append a new entry to the `POEMS` array:

```ts
{
  slug: 'your-poem-slug',
  numberLabel: 'Poetry 24',
  title: 'Your Poem Title',
  category: 'midnight-thoughts', // love-romance | one-sided-longing | heartbreak-betrayal | midnight-thoughts | ambition-existence
  date: 'December 2026',
  readingTime: '2 min read',
  artwork: '/images/theme-midnight-thoughts.jpg',
  introduction: 'A short poetic introduction.',
  stanzas: [
    ['First line of stanza one,', 'Second line of stanza one.'],
    ['First line of stanza two,', 'Second line of stanza two.'],
  ],
}
```

Category counts, cards, archive filters, and `/poems/your-poem-slug` update automatically.

## Replacing Artwork

Place images inside `public/images/` matching these filenames (or update the paths in `src/data/themes.ts`, `src/data/poems.ts`, and `src/data/siteContent.ts`):

| File | Purpose |
| --- | --- |
| `public/images/hero-castle.jpg` | Full-screen hero background (16:9 recommended) |
| `public/images/theme-love-romance.jpg` | Love & Romance category & backdrop |
| `public/images/theme-one-sided-longing.jpg` | One-Sided Love & Longing category & backdrop |
| `public/images/theme-heartbreak-betrayal.jpg` | Heartbreak & Betrayal category & backdrop |
| `public/images/theme-midnight-thoughts.jpg` | Midnight Thoughts category & backdrop |
| `public/images/theme-ambition-existence.jpg` | Ambition & Existence category & backdrop |
| `public/images/featured-how-i-lost-my-rose.jpg` | Featured poem artwork |
| `public/images/poet-portrait.jpg` | About the Poet portrait |
| `public/images/fragments-bg.jpg` | Fragments of the Soul atmospheric background |

## Running Locally & Deploying

```bash
npm install
npm run dev      # Local development server
npm run build    # Production build into dist/
npm run preview  # Preview production build locally
```

SPA fallback rules are pre-configured in `vercel.json` (Vercel) and `public/_redirects` (Netlify).

> **Note for Windows Users with Controlled Folder Access:** If Windows Defender blocks `npm install` or `node.exe` inside `E:\Documents\...`, copy the project folder to a location outside `Documents` (e.g., `E:\Projects\nadeemz-site`) before running `npm install`, or allow `node.exe` in Windows Security → Ransomware protection.
