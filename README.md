# Prakruthi S B — Portfolio

Personal portfolio for AI/ML and data science work. Built with **React 19 + TypeScript + Vite**, animated with **GSAP (ScrollTrigger)** and smooth-scrolled with **Lenis**.

## Run it locally

You need [Node.js](https://nodejs.org) 20 or newer.

```bash
npm install
npm run dev      # http://localhost:5173
```

Other scripts:

```bash
npm run build    # type-checks and builds to dist/
npm run preview  # serves the built site locally
npm run lint     # oxlint
```

## Deploy to GitHub Pages

1. Create a new repository on GitHub (for example `portfolio`, or `<your-username>.github.io` for a root URL).
2. Push this folder to the `main` branch:
   ```bash
   git init
   git add .
   git commit -m "Portfolio"
   git branch -M main
   git remote add origin https://github.com/<your-username>/<repo>.git
   git push -u origin main
   ```
3. On GitHub, open **Settings → Pages** and set **Source** to **GitHub Actions**.
4. The workflow in `.github/workflows/deploy.yml` builds and publishes the site on every push to `main`. The URL appears in **Actions** when it finishes.

The build uses relative paths (`base: './'` in `vite.config.ts`), so it works at `https://<user>.github.io/<repo>/`, at a root domain, or on Netlify/Vercel with no changes.

## Editing content

| What | Where |
| --- | --- |
| Projects, links, skills band | `src/data/content.ts` |
| Hero text and facts | `src/components/Hero.tsx` |
| Stats row | `src/components/Stats.tsx` |
| Certificates | `src/components/Recognition.tsx` |
| "How I work" text | `src/components/HowIWork.tsx` |
| Colours, fonts, spacing | top of `src/index.css` |
| Images (WebP) | `src/assets/img/` |

**Still to fill in:** the published paper's title, venue and link. Search for `[PAPER TITLE]` and the `Read the paper` link (`href: '#'`) in `src/data/content.ts`.

## How the motion works

- `src/hooks/useSmoothScroll.ts` — Lenis smooth scrolling, driven by GSAP's ticker so scroll animations stay in sync.
- `src/hooks/useSiteAnimations.ts` — all GSAP animations: the intro, word-by-word headings, image reveals and parallax, counters, the scroll-reactive skills band, the quote that lights up as you read it, the hide-on-scroll header and magnetic buttons.
- `src/components/Cursor.tsx` — custom cursor, only on devices with a mouse.

Everything is wrapped in `prefers-reduced-motion`: visitors who turn motion off get a still, fully readable page, with no smooth scrolling and nothing hidden.

## Tech

React 19 · TypeScript (strict) · Vite · GSAP + ScrollTrigger · @gsap/react · Lenis · Fontsource (self-hosted Fraunces, Inter, JetBrains Mono)
