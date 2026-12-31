# gunjannnn30.github.io

Gunjan Jain's portfolio. It is one page with twenty-three engineering projects, and every project can be explained out loud: each card has a short audio walkthrough, a timeline of what the recording covers, the numbers that back it up, and a written case file with the real code.

Live at **https://gunjannnn30.github.io/**

---

## 1. Why this exists

A CV lists jobs. A GitHub profile lists repositories. Neither one tells a reader, in two minutes, what a person can actually build.

This site is built to do that one thing: let someone who has never met Gunjan understand what she has made, how it works, and what proof exists, without opening twenty-three repositories. That is why every project has:

- **A short recording.** Most visitors will not read a case study, but they will press play. Fifteen seconds of her explaining the system is worth more than a paragraph.
- **A timeline.** While the audio plays, the steps highlight, so the words and the screen stay in step.
- **Numbers.** "124 tests, 84% coverage" is checkable. "Passionate about quality" is not.
- **A case file.** The code that actually runs, the decision behind it, and the file it lives in.

The rule for every sentence on the page: if a reader could not repeat it back and point at the thing it describes, it does not belong.

---

## 2. What the page contains

1. **Hero.** Who she is, where she is, what she builds, three numbers, and three ways to act (email, résumé, listen to a project).
2. **Work.** twenty-three project cards in a horizontal rail, plus a search box that answers questions about the work in plain words.
3. **Proof.** A GitHub contribution calendar for the year and the same counts added up by month.
4. **Experience.** Three rows that summarise the roles; a sheet opens the full history.
5. **Writing.** Her Instagram series and Substack, and the six most recent articles.
6. **Contact.** Email, phone, GitHub, Substack, résumé.

Case files and the full work history open in sheets over the page. Project covers open in a lightbox.

---

## 3. How the repository is laid out

The repository root **is** the published site. GitHub Pages serves `main`, `/` (the root folder), so the built files have to sit next to the audio and the images.

```
/                        the built site, served by GitHub Pages
  index.html             the page itself
  index-*.js             the application code, hashed so browsers never serve a stale copy
  StarScene-*.js         the 3D background, a separate file loaded after the page appears
  style-*.css            all the styles
  fraunces-*.woff2       the display font, self-hosted
  inter-latin.woff2      the body font, self-hosted
  .nojekyll              tells GitHub Pages to serve the files as they are
  audio/                 the walkthrough recordings
  cover-*.svg            one illustration per project
  reading-*.webp         article images
  gunjan-photo-*.jpg     the hero photo
  og-card.png            the picture that shows up when the link is shared
  Gunjan_Jain_Resume.pdf the résumé the buttons point at
  app/                   the source project that builds everything above
```

Everything in the root that ends in `.js`, `.css` or is `index.html` is **build output**. Do not edit those by hand: edit `app/` and rebuild. Everything else in the root is a real asset that the build points at.

---

## 4. Inside `app/`

```
app/
  index.html            the template Vite starts from
  package.json          the list of tools and the commands
  package-lock.json     the exact version of every tool, so installs are identical
  vite.config.ts        build settings (see "base path" below)
  tsconfig.json         TypeScript's rules for the project
  tailwind.config.ts    the design tokens handed to Tailwind
  postcss.config.js     lets Tailwind turn its classes into real CSS
  src/
    main.tsx            mounts React onto the page
    App.tsx             the order of the sections and the state for sheets and the lightbox
    styles.css          design tokens, base styles, component styles
    lib/search.ts       the search that answers questions about the work
    data/               all of the words and numbers on the page
    components/         one file per piece of the page
    hooks/              small reusable behaviours
```

### The data folder is where the content lives

Nothing on the page is typed inside a component. The content lives in typed files so it can be corrected in one place:

| File | What is in it |
| --- | --- |
| `data/projects.ts` | all twenty-three projects: title, one-line description, the spoken answer, audio file, duration, the three timeline steps, the proof numbers, links, stack |
| `data/evidence.ts` | one line of proof per project, used by the search |
| `data/caseStudies.ts` | the case-file sheets and the full work history, kept as the HTML they were written in |
| `data/contributions.ts` | a saved GitHub contribution snapshot, used until the live fetch succeeds |
| `data/site.ts` | navigation, hero copy, section headings, contact details |
| `data/writing.ts` | the Substack articles and the three experience rows |

---

## 5. The tech stack, piece by piece

This section explains every tool and why it is there, in plain words.

### Vite

**What it is:** a build tool. It takes the source files and turns them into the handful of files a browser can load.

**Why it is here:** it starts instantly in development, and it produces a small production build. It also does one thing this repository depends on: it can put the built files at the root of the site with hashed names, so the audio and images that already live there are untouched.

**Terms:**
- **Build:** the step that converts source code into files a browser can run directly.
- **Bundler:** the part of the build that follows every `import` and packs the modules into a few files.
- **Hash:** a short fingerprint in the file name (`index-Bompu8mT.js`). When the code changes, the name changes, so a browser that cached the old file fetches the new one instead of showing a stale page.
- **`base`:** the folder the site is served from. This site is served from the domain root, so `base` is `/`. If it were served from `https://example.com/portfolio/`, `base` would be `/portfolio/` and every asset URL would start with it.
- **`assetsDir: ''`:** normally Vite puts built files in an `assets/` folder. Here it is set to an empty string so they land in the root, next to the audio. That keeps every file a flat path, which matters because of how the files are uploaded (see "Deploy").

### React

**What it is:** a library for building a page out of components, where each component is a function that returns markup.

**Why it is here:** the page has real behaviour: the audio players that must not talk over each other, a rail that knows which card is active, a search box, sheets, a lightbox, a contribution graph. React keeps that state in one place instead of scattered across a single script.

**Terms:**
- **Component:** a function that returns a piece of the page. `ProjectCard` returns one card.
- **Props:** the values a parent passes into a component. `<ProjectCard project={...} active={...} />`.
- **State:** a value the component remembers between renders, such as "is this audio playing".
- **Render:** React calling a component again to update what is on screen.
- **Hook:** a function that lets a component use state or run code at a certain time. `useState`, `useEffect`, `useRef`.
- **Effect:** code that runs after a render, used here to attach listeners, fetch data, or clean up.
- **Ref:** a way to hold onto a DOM element or a value without re-rendering.

### TypeScript

**What it is:** JavaScript with types.

**Why it is here:** the page holds twenty-three projects with a fixed shape. If a project is missing its audio file or its duration, TypeScript refuses to build, so the mistake is caught on the build machine instead of by a visitor pressing play on nothing.

**Terms:**
- **Type:** a description of what a value looks like. `Project` says a project has a `title`, an `audio`, a `duration` and so on.
- **Strict mode:** the strictest set of checks. It turns "maybe undefined" into a build error instead of a runtime crash.
- **`tsc --noEmit`:** the type checker running without producing output. It is the first half of `npm run build`.

### Tailwind CSS

**What it is:** a way of styling by composing small class names (`flex`, `mt-6`, `text-ink-2`) instead of writing a stylesheet for every component.

**Why it is here:** it keeps the spacing and the type sizes consistent, because the available classes come from one config. Nothing on the page sets a font size or a margin outside that scale.

**Terms:**
- **Utility class:** a class that does one thing, like `gap-4`.
- **Design token:** a named value, like `--t-3` for a heading size or `--green` for the accent. Tokens are defined once in `styles.css` and referenced everywhere, so changing one value changes the whole page consistently.
- **Config:** `tailwind.config.ts` maps the tokens into class names, so `text-t3` means "the third step of the type scale".
- **`@layer components`:** where the few reusable multi-class patterns live, such as `.btn`, `.card`, `.heat`.

### React Three Fiber and three.js

**What they are:** three.js draws 3D in the browser. React Three Fiber lets that be written as React components.

**Why they are here:** the background is the thing Gunjan asked for: a real universe, moving, and still dark. It is a layered nebula plus three depths of stars, drawn on a canvas behind the page.

**How it stays cheap:**
- It is a **lazy chunk**: `StarScene-*.js` is loaded after the page is already visible, so the first paint on a phone is the page, not the stars.
- It falls back to a **still image** when the device has four cores or fewer, when memory is low, when the screen is narrower than 640px, when the reader has asked for reduced motion, or when it measures under about 40 frames per second.
- It pauses when the tab is hidden.

**Terms:**
- **Canvas:** the element the 3D is drawn into.
- **Shader:** a small program that runs on the graphics card. Two are used here: one draws the stars (each with its own twinkle) and one draws the nebula.
- **fbm:** "fractal Brownian motion", a way of stacking noise at several scales to make clouds that look natural instead of random.
- **Domain warping:** using one noise field to distort the coordinates of another, which is what gives the nebula its folded, layered look.
- **Additive blending:** adding a pixel's colour to what is already there, which makes overlapping stars glow instead of flattening each other.
- **DPR:** device pixel ratio. It is capped at 1.75 so a high-density phone screen does not render four times the pixels for a background nobody is reading.
- **`prefers-reduced-motion`:** a setting a reader can turn on in their operating system to ask for less movement. The whole page respects it.

### Fraunces and Inter

**What they are:** Fraunces is the serif used for headings and numbers. Inter is the sans used for body text. Both are self-hosted as `.woff2` files in the repository root.

**Why self-hosted:** one less connection to a third party, no request to Google on load, and the exact files are pinned. They are preloaded in `index.html` so the first text appears in the right typeface instead of switching mid-read.

**Terms:**
- **woff2:** a compressed font format built for the web.
- **Preload:** telling the browser to fetch a file early because it will certainly be needed.
- **`font-display: swap`:** show the text immediately in a fallback font, then swap in the real one, instead of showing nothing while the font loads.
- **Subset:** a font file trimmed to only the characters needed. These are the Latin subsets.

### The search in `lib/search.ts`

**What it is:** a small search engine that runs entirely in the browser, over the page's own content.

**Why it is here:** a visitor should be able to ask "has she done anything with postgres?" and get an answer, not a list of links.

**How it works, in order:**
1. **Index.** Every project, experience row, writing channel and article becomes a document. Each document is broken into small passages.
2. **Tokenise.** Lowercase, strip punctuation, drop common words ("the", "she", "anything"), and reduce the rest to a stem: "testing" and "tests" both become "test".
3. **Expand.** A small synonym map adds near-matches: `rag` also looks for `retrieval`, `citation`, `embedding`; `deploy` also looks for `hosted`, `production`.
4. **Score.** Each document is scored with **tf-idf** weighting, adjusted for length with the **BM25** formula. A term that appears in many documents counts for less (idf). A term that appears many times in one document counts for more, but with diminishing returns (tf), and long documents are not allowed to win just by being long (BM25 length normalisation).
5. **Separate title signal.** A word in a title counts for a little, capped, so a two-line row cannot beat a real project on density alone.
6. **Answer.** The best passage of the best document becomes a sentence. Below a score threshold the page says nothing matched closely and offers the nearest three.
7. **Navigate.** The matched project appears as a chip that scrolls the rail to that card.

**Terms:**
- **tf:** term frequency, how often a word appears in a document.
- **idf:** inverse document frequency, how rare a word is across all documents. Rare words carry more meaning.
- **tf-idf:** tf multiplied by idf: the standard way to weigh a word by how much it says about one document.
- **BM25:** a refinement of tf-idf that stops long documents dominating and stops a word repeated twenty times counting twenty times as much.
- **Stemming:** cutting a word to its root so different forms match. "Rendering" and "render" become "render".
- **Stop word:** a common word that carries no meaning for search.
- **Passage:** the small piece of text an answer is built from, so the answer can point at where it came from.

### GitHub Pages

**What it is:** free static hosting from a GitHub repository. It serves files; it does not run a server.

**Why it is here:** the site is static. Nothing needs a server, so nothing needs to be paid for or maintained.

**Terms:**
- **Static site:** files that are served as they are. No database, no server-side code.
- **Branch deploy:** Pages is configured to publish the `main` branch, root folder. Every commit to `main` triggers a rebuild.
- **`.nojekyll`:** an empty file that tells Pages to skip Jekyll. Jekyll is a blog engine Pages runs by default, and it ignores files and folders whose names start with an underscore. Without this file, a build could silently lose files.

---

## 6. Run it locally

```bash
cd app
npm install       # install the tools (once)
npm run dev       # http://localhost:5173, reloads as you edit
npm run build     # type-check, then write app/dist
npm run preview   # serve the built output to check it before deploying
```

`npm install` reads `package-lock.json`, so you get the same versions as the last person who ran it.

---

## 7. Deploy

```bash
cd app
npm run build
cp dist/index.html dist/*.js dist/*.css ../
```

Then commit the changed files in the root. Pages rebuilds within a minute or so.

Two rules that matter:

1. **Keep the asset paths.** The build references `/audio/...`, `/cover-*.svg`, `/gunjan-photo-2026-12-25.jpg` and the rest at the repository root, exactly where they live. If an asset moves, the page shows a hole.
2. **Never leave the root without a valid `index.html`.** The site is live at all times. Build first, check `app/dist/index.html` points at files that exist, then replace.

The font files (`fraunces-latin.woff2`, `fraunces-italic-latin.woff2`, `inter-latin.woff2`) live in the root too, and only change if the typefaces change.

---

## 8. Accessibility and performance

- Every control is a real `<button>` or `<a>`, so keyboard and screen readers work without special handling.
- Focus is always visible: a green outline with an offset, everywhere.
- The rail is keyboard navigable with the arrow keys, Home and End, and its label says so.
- The lightbox traps focus while open, closes on Escape, on the backdrop and on its button, moves with the arrow keys, and returns focus to the thumbnail that opened it.
- Audio buttons carry labels naming the project and the length. Only one recording plays at a time, and playback pauses when the card leaves the screen or the tab is hidden.
- The whole page respects `prefers-reduced-motion`: reveals become instant, the 3D field is replaced by a still image.
- There is no horizontal overflow at any width from 390 to 1920, measured at 390, 768, 1280, 1440, 1536 and 1920.
- The main JavaScript file is about 300 kB (89 kB compressed). The 3D code is a separate 220 kB compressed file that loads after first paint.

---

## 9. Small glossary of things named in the code

| Term | Meaning here |
| --- | --- |
| `sheet` | A panel that slides over the page: a case file or the full work history |
| `rail` | The horizontal strip of project cards |
| `cover` | The illustration for a project |
| `lightbox` | The full-screen view of a cover |
| `chip` | A small rounded button, used for search topics and matched projects |
| `reveal` | The small fade-and-rise a block does the first time it scrolls into view |
| `veil` | A soft dark gradient behind text, so words stay readable over the background |
| `token` | A named design value (a colour, a size, a duration) defined once |
| `hook` | A reusable piece of behaviour, in `src/hooks` |
| `chunk` | One of the files the build produces |

---

## 10. Frequently asked questions

**Why not use a framework with a router?**
The site is one page. A router would add code for a problem the page does not have.

**Why is the built site in the root instead of a `dist/` folder?**
Because GitHub Pages is set to publish the `main` branch's root folder, and that is also where the audio, the covers and the fonts live. Keeping the built files there means every asset path is a plain, stable URL.

**Why is `base` set to `/`?**
Because the repository is named `gunjannnn30.github.io`, which makes it a user site served from the domain root. A project site, served from `/repository-name/`, would need `base` set to that folder instead. Getting this wrong is the usual cause of a page that loads with no styles.

**Why are the file names full of random letters?**
They are content hashes. Change the code and the name changes, so a browser cannot show an old cached version.

**Why is there a `.nojekyll` file?**
Pages runs Jekyll by default, and Jekyll ignores files and folders whose names begin with an underscore. `.nojekyll` switches Jekyll off so the files are served exactly as they are.

**Why does the background sometimes not move?**
Because on small screens, low-power devices, or when the reader asks for reduced motion, the animated background is replaced by a still image. That is deliberate: the page should be fast and calm on a phone.

**How does the search work without a server or an API key?**
All of the text is already on the page. The search builds an index in the browser when the page loads and scores it there. No request leaves the device.

**How do I add a project?**
Add an entry to `src/data/projects.ts` with its copy, audio file, duration, steps, numbers and links, put the audio in `audio/` and the cover in the root, then rebuild.

**How do I change the copy?**
Find it in `src/data/`. Nothing on the page is written inside a component.

**Why do some cards have a case file and some do not?**
A case file exists where there is real code worth showing. The newer projects (Rampart, Headspace) have a walkthrough and their links but no case file yet.

**What happens if the contribution data cannot be fetched?**
The page falls back to a saved snapshot, and the caption says so.

**Why is the audio lazy?**
The recordings come to about 1.3 MB. They are loaded only when someone presses play, so the page stays light.

---

## 11. History

This site started as a single hand-written `index.html` with inline CSS and JavaScript. It was rebuilt on Vite, React, TypeScript and Tailwind in December 2026, keeping the design, the copy and the audio walkthroughs. The earlier README is kept as `README-2026-12-25-single-file.md`.
