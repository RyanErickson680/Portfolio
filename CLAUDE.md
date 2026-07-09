# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## What this is

A personal portfolio site for Ryan Erickson, built with Next.js (App Router), TypeScript, and Tailwind CSS v4. Single page (`/`) composed of Hero/About, Experience, Projects, and Contact sections, plus a downloadable resume PDF.

## Commands

```bash
npm run dev      # start dev server (Turbopack) at http://localhost:3000
npm run build    # production build (also runs the TypeScript check)
npm run start    # serve the production build
npm run lint     # eslint (flat config via eslint-config-next)
```

There is no test suite configured.

## Important: non-standard Next.js version

This project is pinned to `next@16.2.10`, a version ahead of what most training data covers — APIs and conventions may differ from what you expect. **Before writing Next.js-specific code** (routing, data fetching, config, metadata, etc.), check `node_modules/next/dist/docs/01-app/` for the current App Router API rather than relying on memorized Next.js behavior.

## Architecture

- `src/app/layout.tsx` — root layout; sets fonts (Geist via `next/font/google`) and page metadata. Wraps `<body>` in a flex column so `main` sections can stack top-to-bottom.
- `src/app/page.tsx` — the entire site is one page that composes the section components in order: `Nav`, `Hero`, `Experience`, `Projects`, `Contact`.
- `src/components/` — one component per page section (`Nav.tsx`, `Hero.tsx`, `Experience.tsx`, `Projects.tsx`, `Contact.tsx`, `Footer.tsx`), plus shared bits: `SectionHeading.tsx` (the numbered `01 — Title` heading used by Experience/Projects/Contact) and `icons.tsx` (hand-rolled inline SVG icons — no icon library dependency). Nav links are in-page anchors (`#about`, `#experience`, `#projects`, `#contact`) matching each section's `id`.
- `src/data/portfolio.ts` — **single source of truth for all content** (profile info incl. hero stats/tagline, experience entries, projects, skills, education). All components import from here rather than hardcoding text. To update resume content (a new job, project, or skill), edit this file — no component changes needed unless the shape of the data changes.
- `public/resume/` — the resume PDF, linked from the Hero section via `profile.resumeUrl`.

## Styling / design system

Tailwind CSS v4, configured via `@import "tailwindcss"` in `src/app/globals.css` (no `tailwind.config.js` — theme tokens are defined inline with `@theme`). Design direction is an "embedded systems / robotics datasheet" motif — deliberate, not generic SaaS-portfolio styling:

- **Color tokens** are CSS variables in `globals.css` (`--background`, `--foreground`, `--muted`, `--border`, `--surface`, `--accent`, `--accent-soft`), redefined under `@media (prefers-color-scheme: dark)` — no manual theme toggle. `--accent` is amber/copper (evokes solder/PCB/LED), used sparingly for emphasis (labels, markers, hover states, buttons), not as a background fill. Tokens are re-exposed as Tailwind utilities (`text-accent`, `border-border`, `bg-surface`, etc.) via the `@theme inline` block, so always prefer those over raw Tailwind palette classes (`zinc-*`, `amber-*`) to keep light/dark consistent.
- **Recurring motifs**: a faint dot/line grid on `body` (graph-paper/blueprint feel); `font-mono` (Geist Mono) for labels, nav, stat/tag chips, and dates — `font-sans` (Geist) stays reserved for prose; the Hero is framed as a component "datasheet" card (rev number, stat `<dl>` grid); Experience uses a diamond/via-style timeline marker; Projects cards get animated corner brackets on hover (`CornerBrackets` in `Projects.tsx`, a viewfinder/targeting-reticle reference to Ryan's vision-systems work) and are numbered `P01`, `P02`, …; sections are numbered via `SectionHeading` (`01`, `02`, `03`); a small pulsing accent dot (`.pulse-dot` keyframe) marks "live" status in the Nav and Footer.
- Sections use a consistent `max-w-3xl` centered container.

When adding new sections or components, match this system rather than introducing new colors/fonts — pull from the existing CSS variables and reuse `SectionHeading`/`icons.tsx` where applicable.

## Path alias

`@/*` maps to `src/*` (see `tsconfig.json`).
