# gunjannnn30.github.io

Gunjan Jain's portfolio: fifteen engineering projects, each with a short audio walkthrough, a step timeline and a written case file, plus a GitHub contribution graph, her experience, her writing and her contact details.

Live at **https://gunjannnn30.github.io/**

## How the site is put together

The repository root **is** the published site. GitHub Pages serves it from `main`, `/` (root), so the built files have to sit next to the audio, the cover art and the photos.

```
/                     built site: index.html, hashed JS and CSS, fonts, .nojekyll
  audio/              the fifteen walkthrough recordings
  cover-*.svg         one cover illustration per project
  reading-*.webp      Substack article images
  gunjan-photo-*.jpg  hero photo
  og-card.png         social sharing card (1200x630)
  app/                the source project (Vite + React + TypeScript + Tailwind)
```

The root files are build output. Do not edit them by hand: edit `app/` and rebuild.

## Stack

- **Vite 5** for the build, with `base: '/'` and `assetsDir: ''` so the hashed files land at the root of the site.
- **React 18** with **TypeScript** in strict mode. One page, no router.
- **Tailwind CSS 3** for layout and utilities, driven by design tokens defined once in `app/src/styles.css` (one fluid type scale, one 4px spacing scale, one easing family).
- **React Three Fiber** and **three.js** for the background: a layered nebula plus three depths of stars. It is loaded lazily, after first paint, and it falls back to a still poster when the device is low on cores or memory, the screen is small, the reader prefers reduced motion, or the frame rate drops below 40.
- **Fraunces** (display) and **Inter** (body), self-hosted as woff2 at the repo root and preloaded.

## Run it locally

```bash
cd app
npm install
npm run dev        # http://localhost:5173
npm run build      # type-checks, then writes app/dist
npm run preview    # serves the built output
```

## Deploy

```bash
cd app
npm run build
# copy the build over the site at the repo root
cp dist/index.html dist/*.js dist/*.css ../
```

Then commit the changed root files. GitHub Pages rebuilds from `main` automatically, usually within a minute.

Two rules that matter for this repository:

1. **Keep the asset paths.** The build references `/audio/...`, `/cover-*.svg`, `/gunjan-photo-2026-12-25.jpg` and the rest at the repo root, exactly where they already live.
2. **Keep `.nojekyll`.** Without it Pages runs the files through Jekyll, which ignores files and folders that start with an underscore.

## What is in `app/src`

```
main.tsx            mounts the app
App.tsx             section order, sheet state, contribution total
styles.css          design tokens, base styles, component styles
data/projects.ts    all fifteen projects: copy, steps, durations, numbers, links
data/evidence.ts    one line of proof per project, used by the page search
data/caseStudies.ts the case-file sheets and the full work history
data/contributions.ts  saved GitHub snapshot, used until the live fetch lands
data/site.ts        nav, hero, section copy, contact
data/writing.ts     Substack articles and the experience track
lib/search.ts       tf-idf retrieval with stemming and a synonym map
components/         Nav, Hero, Starfield, StarScene, ProjectRail, ProjectCard,
                    AskMyWork, Contributions, Experience, Writing, Contact,
                    Sheet, MobileBar, Reveal
hooks/              active-section tracking, reduced-motion
```

## Accessibility and performance notes

- Every control is a real button or link, with visible focus rings and a sensible tab order.
- The audio buttons carry labels naming the project and its length; the rail is keyboard navigable with arrows, Home and End, and says so.
- The page respects `prefers-reduced-motion`: reveals become instant and the 3D field is replaced by a still image.
- No horizontal overflow at any width from 390 to 1920 (measured).
- The 3D bundle is a separate lazy chunk, so the first paint on a phone is the page, not the stars.

## History

This site began as a single hand-written `index.html` with inline CSS and JavaScript. It was rebuilt on Vite, React, TypeScript and Tailwind in December 2026, keeping the design, the copy and the audio walkthroughs. The earlier README is kept as `README-2026-12-25-single-file.md`.
