# gunjannnn30.github.io

**The personal site of Gunjan Jain — a 3D, interactive portfolio built as a single HTML file with no framework and no build step.**

**Live: https://gunjannnn30.github.io/**

One page. Near-black, one orange accent, condensed display type, mono labels. The depth is CSS 3D and a hand-written canvas starfield, and the whole thing falls back to a clean, readable static page when motion is off or JavaScript never runs.

---

## Contents

1. [What this is](#what-this-is)
2. [The idea](#the-idea)
3. [Stack and skills this repo uses](#stack-and-skills-this-repo-uses)
4. [Repository structure](#repository-structure)
5. [Run it locally](#run-it-locally)
6. [Deploy it](#deploy-it)
7. [How the page is built](#how-the-page-is-built)
8. [The interactions, and what happens without them](#the-interactions-and-what-happens-without-them)
9. [Performance decisions](#performance-decisions)
10. [Accessibility decisions](#accessibility-decisions)
11. [Assets and where they came from](#assets-and-where-they-came-from)
12. [Known limits](#known-limits)
13. [Editing the content](#editing-the-content)
14. [Who built it](#who-built-it)

---

## What this is

A portfolio for Gunjan Jain: nine shipped systems with real engineering detail, the full work history from her LinkedIn record, a readable version of her résumé with the PDF one click away, and two Instagram accounts she runs.

It is not a template. There is no framework, no bundler, no `node_modules`, and no runtime dependency beyond Google Fonts. Open `index.html` and it works.

## The idea

A chart of one person's system. Sections are regions you travel through, scroll is distance, and a small constellation in the bottom bar fills in as you pass each one. The theme lives in the visuals and the micro-labels; the reading is deliberately plain, because a recruiter who never plays with the page still has to read the whole thing top to bottom.

Nothing is hidden behind an interaction. Every project in the draggable rail is also written out in full further down the page, and every interaction has a plain fallback.

## Stack and skills this repo uses

| Area | What is used |
| --- | --- |
| Markup | HTML5, semantic sections, `aria-label` on every region |
| Styling | Hand-written CSS: custom properties, grid, flexbox, `clamp()` fluid type, `backdrop-filter`, `prefers-reduced-motion`, container-free responsive breakpoints at 1080 / 1000 / 860 / 640 px |
| 3D | CSS `perspective`, `transform-style: preserve-3d`, per-element `rotateY`/`translateZ`, pointer-driven tilt |
| Graphics | `<canvas>` 2D starfield (three depth layers, DPR-capped), inline SVG for every architecture diagram and the orbit rings |
| JavaScript | One vanilla IIFE, no libraries: `IntersectionObserver`, `requestAnimationFrame`, pointer events, `matchMedia`, `scrollTo({behavior})` |
| Images | WebP at two widths, `loading="lazy"`, explicit `width`/`height`, `decoding="async"` |
| Fonts | Anton (display), Inter (body), JetBrains Mono (labels), loaded with `display=swap` |
| Hosting | GitHub Pages, `main` branch, repo root, no build step |

## Repository structure

```
.
├── index.html                  # the entire site: markup, CSS, JS
├── portrait.jpg                # hero portrait, 456x570, 25 KB
├── Gunjan_Jain_Resume.pdf      # the downloadable résumé, 69 KB
├── pathforge.webp              # product shot, 1280w
├── pathforge-720.webp          # product shot, 720w
├── orbitory-universe.webp      # product shot, 1440w
├── orbitory-universe-720.webp
├── orbitory-galaxy.webp
├── orbitory-galaxy-720.webp
├── orbitory-planet.webp
├── orbitory-planet-720.webp
├── src/                        # the sources index.html is assembled from
│   ├── 01-head.html            # doctype, meta, all CSS
│   ├── 02-body-top.html        # nav, hero, marquee, project rail
│   ├── 03-worlds.html          # generated: the nine project cards
│   ├── 04-orbit.html           # generated: the full work history
│   ├── 05-more.html            # generated: case study + smaller builds
│   ├── 06-mid.html             # about, résumé, side projects
│   ├── 07-end.html             # contact, footer, bottom bar
│   ├── app.js                  # all the JavaScript
│   ├── gen_worlds.py           # emits 03-worlds.html
│   ├── gen_orbit.py            # emits 04-orbit.html
│   └── gen_more.py             # emits 05-more.html
└── README.md
```

`index.html` is the deployable artifact. `src/` is kept because the experience section is 17 roles and roughly 90 bullets, and hand-maintaining that in HTML is how it gets out of date.

## Run it locally

No install, no server required:

```bash
git clone https://github.com/Gunjannnn30/gunjannnn30.github.io.git
cd gunjannnn30.github.io
open index.html            # macOS
# xdg-open index.html      # Linux
# start index.html         # Windows
```

If you would rather serve it over HTTP (fonts and some browser behaviours are closer to production that way):

```bash
python3 -m http.server 8000
# then open http://localhost:8000
```

To regenerate the generated sections after editing the data in `src/`:

```bash
python3 src/gen_worlds.py
python3 src/gen_orbit.py
python3 src/gen_more.py
python3 - <<'PY'
S='src/'
parts=[open(S+f).read() for f in ['01-head.html','02-body-top.html','03-worlds.html','05-more.html']]
mid=open(S+'06-mid.html').read().replace('<div id="orbitMount"></div>', open(S+'04-orbit.html').read())
out=''.join(parts)+mid+open(S+'07-end.html').read()+'\n<script>\n'+open(S+'app.js').read()+'\n</script>\n</body>\n</html>\n'
open('index.html','w').write(out)
PY
```

The generators need only the Python standard library.

## Deploy it

GitHub Pages serves the repository root of `main` directly.

```bash
git add -A
git commit -m "what changed"
git push origin main
```

Then **Settings → Pages → Deploy from a branch → `main` / `/ (root)`**. A push takes about 30 to 60 seconds to appear. Hard-refresh once if you are looking at a cached copy; `?v=2` on the URL skips the cache without changing anything.

No build step runs on the server. What is in the repo is what is served.

## How the page is built

Seven regions, each with a number, a name and a one-line description before any detail:

| # | Region | What is in it |
| --- | --- | --- |
| 001 | Hello | Hero, portrait, at-a-glance card, three actions |
| 002 | Work | Draggable 3D rail of nine projects, then all nine written out in full |
| 003 | Experience | Every role from the LinkedIn record, with its real bullets |
| 004 | About | Three paragraphs, five working rules |
| 005 | Résumé | The one page, readable, plus the PDF |
| 006 | Side projects | The two Instagram accounts |
| 007 | Contact | Links, availability |

**The project cards** carry, in order: a plain one-line description, what it does, what was hard, what her part was, the stack, and the links. Six of the nine also carry an inline SVG diagram of how the system is wired (request path, retrieval pipeline, reward flow, data model), generated from the same data that writes the card rather than drawn by hand.

**The experience section** is the LinkedIn export, in full: 17 roles, technical bullets first inside each one, then the programme and people work. A three-column jump list at the top makes it scannable without shortening it.

## The interactions, and what happens without them

| Interaction | Plain fallback |
| --- | --- |
| Draggable 3D project rail with momentum and snap | Native horizontal scroll with snap points; the full text of every project is below it |
| Pointer-driven tilt and moving light on the portrait card | Static card |
| Parallax on the orbit rings and project images | Static |
| Scroll-linked orange line down the experience timeline | Fully drawn line |
| Reveal-on-scroll | Everything visible immediately |
| Lagging cursor ring that grows on links | Hidden on touch devices and when motion is reduced |
| Starfield drifting behind the page | One static frame |
| Orbitory's three product views swapping on hover | Three visible thumbnails; tapping swaps the large image |

## Performance decisions

- **One file, one request** for markup, styles and behaviour. Gzipped, the page is about 26 KB of HTML.
- **No JavaScript libraries.** The whole behaviour layer is one file of plain JavaScript.
- **No WebGL.** Depth is CSS transforms, which the compositor handles without a GPU context, so there is no context loss, no shader compile, and no fallback path to maintain.
- **Device pixel ratio capped at 2** for the canvas, so a 3x phone does not render three times the pixels for stars.
- **The starfield pauses** when the tab is hidden, and the animation loop is a single `requestAnimationFrame`.
- **Images:** WebP, two widths, `loading="lazy"` below the fold, `decoding="async"`, and `width`/`height` on every one so nothing shifts as it loads. Total image weight is about 280 KB for all eight files; a phone at 720px loads roughly 110 KB of it.
- **Fonts:** three families, `display=swap`, preconnected, with system fallbacks so the first paint is never blank.
- **Scroll work is throttled** to one `requestAnimationFrame` per scroll event, and the layout reads are batched in that one frame.

## Accessibility decisions

- `prefers-reduced-motion: reduce` turns motion off rather than slowing it down: the starfield draws one frame, the rail loses its 3D tilt, reveals are disabled, and the cursor ring is removed.
- The page is fully readable with JavaScript disabled. The `.js` class that hides elements before reveal is added by script, so the no-script state is the finished state.
- Every diagram has `role="img"` and an `aria-label` describing what it shows; every decorative SVG and the canvas are `aria-hidden`.
- The rail is a focusable element with arrow-key navigation, and the arrows are real buttons.
- Headings run h1 → h2 → h3 without skips; links say where they go; the bottom bar is a `nav` with labelled links.
- Text keeps at least 4.5:1 contrast against what sits behind it; the orange is used for accents and large type, not body copy.

## Assets and where they came from

| File | Source |
| --- | --- |
| `portrait.jpg` | Cropped from a photo Gunjan supplied; duotone applied to sit in the dark design |
| `pathforge*.webp` | Screenshot of the live Pathforge app |
| `orbitory-universe*.webp` | Screenshot of the live Orbitory universe view |
| `orbitory-galaxy*.webp` | Screenshot of the live Orbitory galaxy view |
| `orbitory-planet*.webp` | Screenshot of the live Orbitory planet view |
| `Gunjan_Jain_Resume.pdf` | Her current résumé, the same file linked on Google Drive |
| Everything else | Generated: inline SVG diagrams, CSS, canvas |

No stock photography, no invented product screenshots. Where there is no real image, the page uses a diagram of the actual system instead.

## Known limits

- **The portrait is a tight crop of a mirror selfie.** At card size it is slightly soft, and she is looking at the screen rather than the lens. A straight-on, eye-level shot in daylight would replace it in five minutes.
- **The rail is drag-only on a desktop with a mouse.** Trackpads and touch scroll it natively, and the arrows work, but a mouse wheel over the rail does not move it horizontally, because hijacking vertical wheel is worse than the missing gesture.
- **The page is long** (about 15,000px at 1440 wide) because the experience section is complete. The jump list exists for that reason.
- **The composio accuracy table scrolls horizontally on a phone** rather than shrinking to unreadable type.
- **Google Fonts is the one external request.** Self-hosting would remove it, at the cost of three more files in the repo.
- **No dark/light toggle.** The design is dark by intent.

## Editing the content

- **Project cards:** edit the `W.append(...)` blocks in `src/gen_worlds.py`, then rerun it. Each block takes a name, a one-liner, a description, the hard part, her part, tags and links.
- **Experience:** edit the `E.append(...)` blocks in `src/gen_orbit.py`. Bullets are plain strings; `<b>` is allowed.
- **Everything else:** edit the `src/*.html` part files and reassemble with the snippet in [Run it locally](#run-it-locally).
- **Colours and type:** the `:root` block at the top of `src/01-head.html`. `--orange` is the only accent; `--ink`, `--paper` and `--line` carry the rest.

## Who built it

Gunjan Jain. Design, markup, CSS, JavaScript and content. Built with AI assistance and reviewed line by line, which the site says on it too.

- Email: gunjan.workbusiness@gmail.com
- GitHub: [@Gunjannnn30](https://github.com/Gunjannnn30)
- LinkedIn: [linkedin.com/in/gunjan-jain30](https://www.linkedin.com/in/gunjan-jain30)

---

© 2026 Gunjan Jain. Content and images are hers; the code is free to learn from.
