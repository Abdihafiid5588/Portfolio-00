# Futuristic Portfolio (Vite + React + Tailwind + Framer Motion + GSAP)

A calm, futuristic, and highly polished developer portfolio. Built with React 18, Vite, TailwindCSS, Framer Motion for micro-interactions and layout transitions, GSAP + ScrollTrigger for scroll-driven parallax, and a tiny canvas particle background. Mobile- and a11y-first with reduced-motion safe defaults.

## How to run

```bash
npm ci
npm run dev
npm run build
npm run preview
```

## Env toggles

- `VITE_ENABLE_PARTICLES=false` — disable floating particles layer
- `VITE_PARALLAX_INTENSITY=0.6` — tweak scroll parallax strength (0–1)
- `PREFER_REDUCED_MOTION=true` — debug reduced-motion behavior on desktop

Create a `.env` file in the project root to override these.

## Where to change colors and fonts

- Tokens and global styles: `src/styles/index.css`
- Tailwind theme mapping: `tailwind.config.cjs`
- Fonts are preloaded in `index.html` and referenced from `/public/fonts/*`. Replace with your own WOFF2 files and keep `font-display: swap`.

## Structure

- `src/components` — Header, Footer, ProjectCard, ProjectModal (lazy), ParticlesCanvas, ThemeToggle, etc.
- `src/sections` — Hero (parallax), Skills (animated progress), ProjectsGrid (filterable w/ AnimatePresence), About, Contact (accessible form)
- `src/utils` — `useLockBodyScroll`, `useRafThrottle`, `buildSrcSet`
- `src/styles/index.css` — Tailwind directives + custom tokens + helpers (noise overlay, glint)
- `scripts/optimize-images.js` — optional image optimizer with Sharp

## Accessibility

- Real `<h1>` in Hero and logical heading order
- Keyboard focus-visible styles for interactive elements
- `aria-live="polite"` success region in Contact
- Modal uses `aria-modal` + Escape to close and traps focus on open
- Respects `prefers-reduced-motion` and disables heavy animations where appropriate

## Performance

- Code-splitting via React.lazy for ProjectModal and Particles
- Lazy-loaded images with `loading="lazy"` and `srcset`
- Preload hero image and fonts in `index.html`
- Canvas particles disabled on mobile and reduced-motion

## Replace resume

- Replace `public/resume.pdf` with your file.

## Optional image optimization

Use the included script to generate AVIF/WebP variants and multiple widths. Requires `sharp` (install only if you need it).

```bash
npm i -D sharp
npm run optimize-images
```

## Notes

- GSAP ScrollTrigger contexts are cleaned up on unmount.
- Tweak parallax intensity via `VITE_PARALLAX_INTENSITY`.
- No Three.js — particles layer is a tiny custom canvas.
