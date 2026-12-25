# Gunjan Jain | Gen AI Developer

[![Live](https://img.shields.io/badge/live-gunjannnn30.github.io-a4f6d7.svg)](https://gunjannnn30.github.io/)
[![HTML](https://img.shields.io/badge/HTML-one%20file%20%C2%B7%20no%20build%20step-e34f26.svg?style=flat&logo=html5&logoColor=white)](index.html)
[![JavaScript](https://img.shields.io/badge/JavaScript-no%20framework-f7df1e.svg?style=flat&logo=javascript&logoColor=black)](index.html)
[![Accessibility](https://img.shields.io/badge/works%20without%20JavaScript-yes-brightgreen.svg)](#accessibility)
[![Hosting](https://img.shields.io/badge/hosting-GitHub%20Pages-222.svg?style=flat&logo=github&logoColor=white)](#deploying)

> A dark portfolio with fifteen project cards, audio walkthroughs, project search, experience, writing and contact sections. One HTML file, no framework, no build step, and the same content is readable with JavaScript turned off.

**Live:** https://gunjannnn30.github.io/

---

## Why I built this

A portfolio has one job: let someone who is deciding whether to interview me understand what I build in about two minutes, without a login and without a call.

The usual answers to that are a template site, a Notion page, or a React app. Each has a cost I did not want to pay:

- **A template** looks like every other template, and the work ends up as a grid of screenshots with one-line captions. That is fine for a designer with beautiful screens; it says nothing about how I think about a problem.
- **A Notion page** is quick, but it cannot show a working demo, and it does not survive a link preview or a slow phone connection.
- **A React app** would be more maintainable for a team and is overkill for five sections. It also adds a build step, a dependency tree and a deploy pipeline to a page that changes once a month.

So the constraint I set was: **one static file, no framework, no build step, and every project told as a decision rather than a thumbnail.** That constraint produced the interesting parts of this codebase:

1. **A tour, not a list.** Projects open one at a time, with a workflow strip, the choice I made, my part in the build, and the stack. The reader can also walk the tour with Previous/Next or jump from the tab strip.
2. **It works with JavaScript off.** The same fifteen stories are all present in the HTML in order; the script only hides the ones you are not looking at. Nothing is fetched to render a project.
3. **It respects the reader.** Reduced motion, keyboard navigation, visible focus, 44px targets, and no tracking of any kind.
4. **It stays current by itself.** The "What's new on GitHub" list asks GitHub's public API for my repositories, so a new project appears without me editing the page. If that request fails, a saved list is still there to read.

That last one is the only network call the page makes on its own, and the reason it is bounded, cached and failable is explained in [The code](#the-code-file-by-file).

---

## What is in it

Five sections, in this order:

| Stop | Section id | What it holds |
| :--- | :--- | :--- |
| 01 Portfolio | `#origin` | Name, roles, one-paragraph intro, three focus areas, availability, and a "what I work on" card with the tools behind each area. |
| 02 Projects | `#worlds` | Fifteen project cards, a tab strip built from them, Previous/Next controls, a compact/flat workflow toggle, and a collapsible live GitHub list. |
| 03 Experience | `#orbit` | Three highlight cards (leading a team, keeping work moving, testing the answer), the full role list, and the résumé. |
| 04 Writing | `#channels` | Gunjan Decodes on Instagram, the Substack, and six article cards that link out. |
| 05 Contact | `#signal` | Availability, email, GitHub and Substack. |

Each project card has the same anatomy, which is what makes the tour feel like one thing rather than fifteen pages:

```text
.station
├── .station-visual
│   ├── figure.project-media   cover illustration or real screenshot + caption
│   └── .views                  screenshot switcher (Orbitory only: cover, universe, industry, company)
└── .station-copy
    ├── .station-summary       number + category, title, one sentence
    ├── .station-detail
    │   ├── .workflow          3-step strip: how it works
    │   ├── details.story-more "My choices and tools": the decision, my part, the stack
    │   └── .station-link      "View code" / "Open demo"
```

### The projects on the tour

| Project | What it does | Tools or approach |
| --- | --- | --- |
| Document Search | Finds answers in local documents and checks their sources | Python, FastAPI, ChromaDB, Ollama |
| Fieldnote | Finds an answer in service manuals, photos and call notes, then shows the source | Python, CLIP, CLAP, Whisper, PostgreSQL |
| Orbitory | Two solar systems with ten sourced company books and downloadable PDFs | TypeScript, Next.js, Prisma, PostgreSQL |
| Pathforge | Learning game that rewards showing what you learned; wiki with lessons, quizzes and notes | TypeScript, Next.js, Prisma, PostgreSQL |
| TrackPulse | Keeps GitHub traffic past the two weeks GitHub keeps it, and logs who followed or left | TypeScript, Next.js, React, Recharts, GitHub API |
| InSync | Listens to a call, answers while it happens with a diagram, and keeps every note on your own machine | TypeScript, React, Vite, Tailwind, Mermaid, Web Speech |
| 100 Apps Research | Checks whether and how an AI assistant can connect to 100 apps | Python, public documentation, hand-checked sample |
| Skill2Career | Uses a person's skills or résumé to suggest roles and a learning plan | JavaScript, React, Node.js, MongoDB, Gemini |
| SentinelAI | Decides what an app may send to a model, what gets redacted, which model answers, and keeps a tamper-evident log | Python, FastAPI, Next.js, PostgreSQL, Alembic |
| MCP Security Gateway | Checks requests from AI assistants to tools; supervised college project | Python, MCP, Isolation Forest |
| Nexa | Group chat, files and threads that teams can host themselves | TypeScript, Next.js, Socket.IO, PostgreSQL |
| Kafal House | Sample café site with a menu, hours and a way to message the business | HTML, CSS, WhatsApp |
| This Portfolio | A short tour of projects and experience | HTML, CSS, JavaScript, GitHub Pages |
| Rampart | Practice app for explainable payment-risk checks, case review and account holds | Python, FastAPI, SQLite, HTML, CSS, JavaScript |
| Headspace | Shortens prompts with server-side AI or local browser-based trimming | TypeScript, React, Vite, localStorage |

---

## Small terms used in this repo

| Term | What it means here |
| :--- | :--- |
| **Static site** | The server sends the same HTML file to everyone. No server-side code runs per visitor, so there is nothing to keep running and nothing to break at 3am. |
| **GitHub Pages** | GitHub's free static hosting. It serves whatever is on the `main` branch at the repository root. |
| **No build step** | No compile, no bundle, no `npm install`. Edit `index.html`, commit, done. |
| **Station** | One project story: an `<article class="station">` with a visual and a copy column. The tour is a list of stations. |
| **Tablist pattern** | The ARIA pattern for a set of tabs and panels: `role="tablist"`, `role="tab"`, `role="tabpanel"`, `aria-selected`, and arrow-key movement. Screen readers announce it as tabs instead of as a list of links. |
| **`aria-controls` / `aria-labelledby`** | Attributes that point a tab at the panel it controls, and a panel back at its tab, so the relationship survives for assistive tech. |
| **`aria-live="polite"`** | Marks a region whose text changes ("Project 4 of 11") so a screen reader announces it without stealing focus. |
| **`hidden`** | The HTML attribute that removes an element from rendering and from the accessibility tree. The tour hides the other ten panels with it. |
| **Hash routing** | Using the part of the URL after `#` (`#w-orbitory`) to mean "this project". It survives a refresh, can be shared, and needs no router library. |
| **`history.replaceState`** | Updates the URL without adding a history entry per tab click, so the back button does not walk through fifteen projects. |
| **`matchMedia('(prefers-reduced-motion: reduce)')`** | The reader's operating-system setting for less motion. When it is on, this page drops the slide, the reveal, the orbit spin and the parallax. |
| **`IntersectionObserver`** | A browser API that reports when an element scrolls into view. Used to reveal sections once, instead of animating on every scroll event. |
| **`requestAnimationFrame`** | Runs a visual update just before the next paint. Used to keep scroll handlers from doing work more than once per frame. |
| **`sessionStorage`** | Per-tab storage that clears when the tab closes. Used to cache the GitHub list for an hour. |
| **TTL (time to live)** | How long a cache entry stays valid. Here: 60 minutes. |
| **Unauthenticated GitHub API** | `api.github.com` without a token. It allows 60 requests per hour per IP, which is why the result is cached and the page has a fallback. |
| **`srcset`** | A list of image files at different widths so the browser can download the smallest one that fits. Used for the Orbitory screenshots. |
| **`loading="lazy"`** | Tells the browser not to fetch an image until it is near the viewport. |
| **`<noscript>`** | Markup shown only when scripting is off. Here it offers the extra screenshots as plain links. |
| **Skip link** | A hidden-until-focused link that jumps past the navigation to the content. |
| **`:focus-visible`** | Styles keyboard focus but not a mouse click, so keyboard users see where they are without mouse users seeing a ring on every button. |
| **`clamp()`** | Keeps a size between a minimum and a maximum, e.g. `clamp(3.45rem, 8.8vw, 8.8rem)` for the name in the hero. |
| **CSS custom properties** | The `:root` variables (`--bg`, `--surface`, `--paper`, `--accent`, `--line`, `--gutter`) that the whole page reads. Every colour and radius in the stylesheet comes from this one list. |
| **SVG cover** | A drawn illustration used as a project's cover, so the page needs no screenshot for projects that are not deployed anywhere. |
| **WebP** | A modern image format that is much smaller than PNG/JPEG at the same quality. All the real screenshots here are WebP. |

---

## How the page is built

```text
index.html  (~88 KB, 500 lines)
├── <head>
│   ├── meta: charset, viewport, title, description, theme-color, canonical
│   ├── Open Graph tags (og:type, og:title, og:description, og:url)
│   ├── inline SVG favicon (data: URI — no extra request)
│   ├── Google Fonts: Inter, JetBrains Mono + preconnect
│   └── <style>  the whole design, hand-written
│       ├── tokens, base type, rail/gutter, dark backdrop
│       ├── header, hero, portrait card
│       ├── chapters, panels, stations, workflows
│       ├── experience track, writing grid, contact
│       ├── motion layer (reveal, orbit spin)
│       └── media queries at 980px, 760px, 620px, 380px + reduced motion
├── <body>
│   ├── skip link, sticky header with progress bar
│   ├── #origin   hero + "what I work on" card
│   ├── #worlds   15 project cards + rail controls + GitHub list
│   ├── #orbit    experience
│   ├── #channels writing + reading list
│   ├── #signal   contact
│   └── <footer>
└── three <script> blocks
    ├── 1. the tour: tabs, keyboard, hash, screenshot switcher, progress
    ├── 2. the GitHub list: fetch, validate, cache, render
    └── 3. the motion layer: reveal, hero parallax
```

There is no template engine and no component system. The repetition between stations is deliberate: each station is readable on its own in the HTML, which is what makes the no-JavaScript version work and what makes adding a project a copy-paste of a block you can read.

---

## The code, file by file

### 1. The tour (`<script>` block one)

**The tabs are built from the stations, not typed twice.** This is the single most important line of the design:

```js
const panels = $$('.station');
const tabButtons = panels.map((panel, i) => {
  const button = document.createElement('button');
  button.type = 'button';
  button.className = 'station-tab';
  button.id = `tab-${panel.id}`;
  button.setAttribute('role','tab');
  button.setAttribute('aria-controls',panel.id);
  const number = document.createElement('span');
  number.setAttribute('aria-hidden','true');
  number.textContent = `${i + 1}`.padStart(2, '0');
  button.append(number, $('h3', panel).textContent);
  tabs.append(button);
  ...
});
```

Adding a project means adding one `<article class="station">`. The tab, its number, its count, and its place in Previous/Next all follow. There is no second list to keep in sync, which is the bug this pattern removes.

**Selecting a panel** does four things at once: hides the others, fixes the tab order, updates the live status line, and writes the hash:

```js
function select(i, update = false) {
  if (!panels[i]) return;
  panels.forEach((panel, j) => {
    panel.hidden = i !== j;
    tabButtons[j].tabIndex = i === j ? 0 : -1;
    tabButtons[j].setAttribute('aria-selected', String(i === j));
  });
  previous.disabled = i === 0;
  next.disabled = i === panels.length - 1;
  status.textContent = `Project ${i + 1} of ${panels.length}`;
  ...
  if (update && location.hash !== `#${panels[i].id}`) history.replaceState(null, '', `#${panels[i].id}`);
  active = i;
}
```

`tabIndex` is the detail that makes the tablist keyboard-correct: only the selected tab is in the tab order, so Tab moves *out* of the strip instead of through fifteen buttons.

**Keyboard support** follows the ARIA pattern, including Home and End:

```js
button.addEventListener('keydown', e => {
  const keys = {ArrowRight:(i+1)%panels.length, ArrowLeft:(i+panels.length-1)%panels.length, Home:0, End:panels.length-1};
  if (!Object.hasOwn(keys,e.key)) return;
  e.preventDefault();
  const wanted = keys[e.key];
  select(wanted, true);
  tabButtons[wanted].focus({preventScroll:true});
});
```

`focus({preventScroll:true})` keeps the page from jumping when the focus moves along the strip, and the strip scrolls itself only when the chosen tab is outside the visible area.

**A shared link opens the right project.** On load and on every hash change:

```js
function matchHash() { return panels.findIndex(panel => `#${panel.id}` === location.hash); }
select(Math.max(0, matchHash()));
if (matchHash() >= 0) requestAnimationFrame(() => panels[active].scrollIntoView({block:'start',behavior:'instant'}));
```

If there is no hash, `matchHash()` returns -1 and `Math.max(0, -1)` selects the first project. `behavior:'instant'` on the initial jump is deliberate: a smooth scroll from the top of the page on load looks like the page is still loading.

**The screenshot switcher** (Orbitory has three real views) swaps `src`, `srcset`, `alt` and the caption from `data-` attributes on each button:

```js
$$('.views').forEach(view => {
  const figure = $(view.dataset.figure);
  if (!figure) return;
  view.hidden = false;                       // the buttons only appear if scripting works
  const image = $('img',figure), caption = $('figcaption',figure);
  $$('button',view).forEach(button => button.addEventListener('click', () => {
    if (button.dataset.srcset) image.setAttribute('srcset', button.dataset.srcset); else image.removeAttribute('srcset');
    image.src = button.dataset.src;
    image.alt = button.dataset.alt;
    caption.textContent = button.dataset.alt;
    $$('button',view).forEach(item => item.setAttribute('aria-pressed', String(item === button)));
  }));
});
```

The buttons start `hidden` in the HTML and are revealed by the script. That is the inverse of the usual pattern, and it is right here: a switcher that cannot switch is worse than no switcher.

**The progress bar and the current-section highlight** share one rAF-throttled handler:

```js
function drawProgress() {
  scan = false;
  const max = document.documentElement.scrollHeight - innerHeight;
  progress.style.transform = `scaleX(${max > 0 ? Math.min(1, Math.max(0,scrollY/max)) : 0})`;
  const here = $$('#top-nav a').filter(a => $(a.hash).getBoundingClientRect().top <= 145).at(-1);
  $$('#top-nav a').forEach(a => a === here ? a.setAttribute('aria-current','location') : a.removeAttribute('aria-current'));
}
const sched = () => { if (!scan) { scan = true; requestAnimationFrame(drawProgress); } };
addEventListener('scroll',sched,{passive:true}); addEventListener('resize',sched);
```

The `scan` flag is a one-line throttle: however fast the reader scrolls, layout is read at most once per frame. The `145` is the offset where a section counts as "here" — just below the sticky header.

### 2. The GitHub list (`<script>` block two)

The list is fetched only when the reader opens the section:

```js
const activity = document.querySelector('#github-activity');
if (activity.open) refresh();
activity.addEventListener('toggle', () => { if (activity.open) refresh(); });
```

`started` guards against a double fetch when the element starts open and the toggle fires as well.

**Validation is the interesting part.** Everything that comes back from the API is untrusted input rendered into the page, so it is filtered field by field:

```js
function clean(repo) {
  if (repo.private !== false || repo.fork || repo.archived || repo.disabled || repo.owner?.login?.toLowerCase() !== account) return null;
  if (typeof repo.name !== 'string' || !/^[a-z0-9._-]{1,100}$/i.test(repo.name) || repo.name.toLowerCase() === account) return null;
  const text = (value, len) => typeof value === 'string'
    ? value.replace(/[\u0000-\u001f\u007f\u202a-\u202e\u2066-\u2069]/g, ' ').trim().slice(0,len) : '';
  return {name:repo.name, desc:text(repo.description,180), lang:text(repo.language,24),
          stars:Math.max(0,Number(repo.stargazers_count) || 0), date:Date.parse(repo.pushed_at) || 0};
}
```

- Forks, archived and disabled repositories, and anything not owned by the account are dropped.
- The name must match a safe character set and cannot be the profile README repository.
- The description and language are stripped of control characters **and bidi override characters** (`\u202a`–`\u202e`, `\u2066`–`\u2069`), which is the one-line defence against a repository description that reverses the text around it.
- Stars are coerced to a number and floored at zero, so a missing field cannot render as `NaN`.

Rendering uses `textContent` and `document.createElement` throughout, never `innerHTML`, so a description containing `<script>` is shown as text rather than executed.

**Caching** is one hour, per tab:

```js
const key = 'portfolio-github-v3';
const timestamp = 60 * 60 * 1000;
try {
  const cache = JSON.parse(sessionStorage.getItem(key) || 'null');
  if (cache && Date.now() - cache.time < timestamp && Array.isArray(cache.rows)) {
    const rows = cache.rows.map(clean).filter(Boolean);
    if (rows.length) {render(rows,cache.time); return;}
  }
} catch (_) { /* visitors may block storage */ }
```

`sessionStorage` rather than `localStorage` because a fresh tab should not show a day-old list; the `-v3` in the key is the cache version, so a change to the shape retires old entries instead of crashing on them. The whole block is inside `try`, because storage throws in private modes and in some embedded browsers, and a portfolio should not break because of a cache.

**The fetch** has a five-second timeout, no credentials, and no retry:

```js
const response = await fetch(`https://api.github.com/users/${account}/repos?type=owner&sort=pushed&direction=desc&per_page=100`,
  {signal:AbortSignal.timeout(5000), credentials:'omit'});
if (!response.ok) throw new Error('GitHub unavailable');
```

`credentials:'omit'` means the request carries no cookies, so it cannot accidentally act as the visitor. Five seconds is chosen so a slow network gives up before the reader does.

**Failure is a designed state, not an error.** If anything throws, the status line changes to "Live updates are unavailable right now. This is the saved list." and the static list already in the HTML stays readable with its date. That is why the HTML ships with a real list in it rather than an empty `<ul>`.

### 3. The motion layer (`<script>` block three)

Everything in this block is gated on `prefers-reduced-motion`:

```js
const live = !reduce.matches;
if (live && 'IntersectionObserver' in window) { ... reveal ... }
```

**Reveal on scroll** observes a fixed set of elements, adds `.in` once, and stops observing:

```js
const shown = el => { const box = el.getBoundingClientRect(); return box.top < innerHeight * 0.94 && box.bottom > 0; };
const deepLink = Boolean(location.hash && document.querySelector(location.hash));
...
for (const el of targets) {
  if (deepLink || shown(el)) { el.classList.add('in'); continue; }
  el.classList.add('reveal');
  io.observe(el);
}
setTimeout(() => targets.forEach(el => el.classList.add('in')), 2600);
```

Two details worth calling out. Anything already on screen at load, and everything on a deep-linked page, is shown immediately instead of animating — a reader who arrived at `#w-nexa` should not watch the page fade in around them. And the 2.6-second timeout is a safety net: if the observer never fires for any reason, the content still appears. **Nothing on this page can stay invisible because a script failed.**

**Hover is a border and a 2px lift**, not a transform on every card: `border-color` goes from the hairline to a brighter line and the card rises two pixels over 200ms. The earlier build tilted cards toward the pointer; that was removed because a page that turns under the cursor reads as a demo of an effect rather than as someone's work.

**Hero parallax** moves the orbit rings by 7% of scroll, capped at 900px:

```js
const y = Math.min(scrollY, 900);
orbits.style.transform = `translate3d(0, ${(y * 0.07).toFixed(1)}px, 0)`;
```

The cap matters: without it the rings drift far off their layout position on a long page.

---

## Skills this repo demonstrates

**Languages**
- HTML5 written by hand: landmarks, headings in order, `<details>`, `<noscript>`, a real tablist
- CSS without a framework: custom properties, grid and flex layout, `clamp()`, transforms and perspective, sticky positioning, `backdrop-filter`, media queries, `prefers-reduced-motion`
- JavaScript (ES2020+) in three small scripts, no build step and no dependencies
- Inline SVG: the favicon as a `data:` URI, and one drawn cover per project

**Frameworks and libraries**
- No runtime framework or library. The browser APIs do the work: `IntersectionObserver`, `matchMedia`, `sessionStorage`, the History API, `fetch` with `AbortSignal.timeout`, `requestAnimationFrame`, `document.createElement` and `textContent` for rendering
- Google Fonts (Inter, JetBrains Mono) with local fallbacks

**APIs and services**
- GitHub REST API: unauthenticated, `type=owner`, 100 repositories per request, one-hour `sessionStorage` cache, saved list as the offline fallback
- GitHub Pages for hosting, with no build pipeline
- No analytics, no cookies, no tracking of any kind

**Concepts a reader can take away**
- The ARIA tablist pattern done properly: `role=tab`/`tabpanel`, `aria-selected`, `aria-controls`, roving `tabIndex`, Arrow/Home/End keys, a polite live region
- Hash routing with `history.replaceState`, so a project is linkable without filling the back button
- Treating a third-party API response as untrusted input: field validation, control and bidi character stripping, `textContent` rendering
- Progressive enhancement: the page is complete without JavaScript, and nothing can stay hidden because a script failed
- Cache design: a versioned key, a TTL, and a visible fallback when the request fails

## Accessibility

- **Skip link** at the top of the document, hidden until focused.
- **Landmarks:** `<header>`, `<main>`, `<section>`, `<footer>`, and one `<h1>` (the name).
- **The tour is a real tablist:** `role="tablist"` / `role="tab"` / `role="tabpanel"`, `aria-selected`, `aria-controls`, `aria-labelledby`, roving `tabIndex`, Arrow/Home/End keys, and a polite live region that announces "Project 4 of 15".
- **Focus is always visible:** `:focus-visible` draws a 2px accent outline with a 4px offset on links, buttons and summaries.
- **Touch targets are at least 44px** tall, including the tab strip and the small screenshot buttons.
- **Every project is visible in the strip:** the tabs wrap onto a second row rather than hiding fifteen names behind a horizontal scroll, so nothing on the page is reachable only by dragging.
- **`prefers-reduced-motion` is honoured** for the slide, the reveal, the orbit spin and the parallax, and the reduced-motion block also neutralises transitions and hover transforms.
- **Without JavaScript** every station is visible in order, the tabs and controls stay hidden, the extra Orbitory screenshots are offered as `<noscript>` links, and the saved GitHub list is readable with its date.
- **Colour:** body text is `#eef1f4` on `#05060a`, secondary text `#a2aab4`; the accent `#6fe3bd` is used for emphasis and never as the only signal for state. The primary button is a filled off-white, so the loudest thing on the page is an action, not a decoration.
- **No autoplay, no modal, no scroll hijack.** Nothing traps focus.

---

## Performance

- **One HTML request** for the page, one for the stylesheet-free fonts, and images as needed.
- **Inline SVG favicon** as a `data:` URI, so there is no 404 for `/favicon.ico`.
- **`preconnect`** to both Google Fonts hosts, with `Inter, system-ui, sans-serif` and `ui-monospace, Consolas` fallbacks so the layout holds if fonts fail.
- **`loading="lazy"` and `decoding="async"`** on every project image; `fetchpriority="high"` on the portrait, which is above the fold.
- **`srcset`** for the Orbitory screenshots: a 720px and a 1440px file, so a phone does not download the large one.
- **WebP** for all real screenshots.
- **Scroll work is rAF-throttled** and listeners are `passive`.
- **The GitHub request happens only when the section is opened**, and is cached for an hour.

---

## Customising it

1. **Run it locally.** From the repository root:

   ```bash
   python -m http.server 8000 --bind 127.0.0.1
   ```

   Then open `http://localhost:8000/`. Opening the file directly with `file://` mostly works, but the GitHub fetch will be blocked by the browser's origin rules, which is a useful thing to see once.

2. **Add a project.** Copy a neighbouring `<article class="station">` block, give it a new `id` (the convention here is `w-<project>`), update the `<span class="num">` number, the category, the title, the sentence, the three workflow steps, the "My choices and tools" details, and the links. The tab, its number and the count follow automatically. Add a cover: either a real screenshot in WebP (with a 720/1440 pair if it is large) or an original `cover-*.svg`.

3. **Remove a project.** Delete the whole `<article class="station">` block, then renumber the `num` spans in the stations after it. Nothing else refers to it — but if it also appears in the saved GitHub list at the bottom, remove that row too.

4. **Change the palette.** Every colour, radius and gutter is a custom property in `:root` at the top of the stylesheet. Changing `--accent`, `--surface` and `--line` restyles the whole page, and nothing below `:root` hard-codes a colour.

5. **Update the résumé.** Replace `Gunjan_Jain_Resume.pdf` with a file of the same name; the link in `#orbit` points at that path.

6. **Deploy.** GitHub Pages serves the root of `main`. Merge, wait for the build, then check the live link on a desktop browser and a phone.

---

## Images and access

- The portrait is Gunjan's existing photo. Pathforge and Orbitory show real product screenshots. Orbitory has three views. The `cover-*.svg` images are original project illustrations, not product screens.
- The arrows and project tabs work with touch or keyboard. A link to a project opens that project directly. With JavaScript off, the same stories are shown in order and the extra Orbitory images are links. Readers who request reduced motion get the same layout without the panel movement.
- The motion is CSS plus small scripts. There is no WebGL, no tracking code and no framework. Fonts load from Google Fonts and fall back to local fonts. Images below the opening panel load as needed.
- The résumé is available as a PDF from this repository. The experience section keeps the full role list, with the short version first.

---

## Known limits

- **The GitHub list is one unauthenticated request.** It returns the newest 100 public repositories, one page, sorted by last push. Anything older is not shown, and the 60-requests-per-hour limit per IP means a shared office network could exhaust it; the saved list is the fallback.
- **The saved list goes stale.** It is a snapshot from the day it was written, and it says so with a date. The live request replaces it when it succeeds.
- **Covers are illustrations for projects that are not deployed.** Orbitory and Pathforge have real screenshots because they run; a project with no public URL gets a drawn cover and a clear "View code" link instead of a fake screenshot.
- **It is one page by design.** There are no per-project routes, so a project cannot be shared as its own page — only as `#w-<project>`, which scrolls to the station and opens it.
- **No analytics, so there is no data** on which projects readers open. That is a deliberate trade for a page that does not track anyone; the cost is that ordering the tour is a judgement call rather than a measurement.
- **The stylesheet is large** (most of the 91 KB file) and is not minified, because it is meant to be read. A production build could cut it by half; it would also stop being the documentation for the design.

---

## Frequently asked questions

### Why one file instead of React or a static site generator?

Because the page has five sections, fifteen stories and three small scripts, and it changes once a month. A framework would add a dependency tree, a build step and a deploy pipeline to buy component reuse I do not need. One file also means the page can be read as source: a reader who opens view-source sees the whole thing, which for a portfolio is a feature.

### How does the tour work with JavaScript turned off?

All fifteen cards are in the HTML, in order, with `hidden` applied by the script rather than by the markup. With no script, nothing is hidden: the reader scrolls through every project. The tabs and the Previous/Next controls are also hidden until the script reveals them, so there are no dead buttons. The one loss is the screenshot switcher, which is replaced by plain links inside `<noscript>`.

### Why does the URL change when I click a project?

So a project can be linked to and survives a refresh. The script uses `history.replaceState`, so clicking through the tour does not fill the back button with fifteen entries; pressing back leaves the site rather than walking the tour backwards. A `hashchange` listener means a pasted `#w-nexa` link opens that project even in an already-loaded tab.

### Why fetch the repository list from GitHub instead of writing it into the page?

Because a hard-coded list goes stale the moment a new project is pushed, and updating it is exactly the kind of small chore that stops happening. The fetch means a new public repository appears with its real description, language and star count. The cost is a dependency on a third-party API, which is why there is a saved list underneath it and a five-second timeout.

### What happens if GitHub is rate-limited or offline?

Nothing visible breaks. The status line changes to "Live updates are unavailable right now. This is the saved list.", and the list that shipped in the HTML stays readable with the date it was captured. If a cached copy exists in the tab and is under an hour old, that is used instead of making the request at all.

### Why is the cache in sessionStorage and not localStorage?

A new tab should get a fresh list. `localStorage` would keep showing a day-old list to someone opening the site a week later, and the whole point of the section is recency. The cache key is versioned (`portfolio-github-v3`) so a change to the stored shape retires old entries instead of breaking on them.

### Why validate the API response so carefully? It is your own repository list.

Because it is still untrusted input rendered into the page. A description is a text field, and a text field can contain control characters or bidi overrides that reorder the text around it, or a name that is not safe in a URL. The `clean()` function drops forks, archived and disabled repositories, anything not owned by the account, names that fail a character check, and strips control and bidi characters from every string. Rendering uses `textContent`, so nothing in a description is ever parsed as HTML.

### Why do some projects have drawn covers instead of screenshots?

Because a screenshot needs a deployed app, and several of these run locally or were built for a brief. A drawn cover with a caption that says what it illustrates is honest; a screenshot of a mock-up would not be. Orbitory and Pathforge show real screenshots, including three views of Orbitory, because they run.

### How is the site accessible without being a mess of ARIA?

Most of it is ordinary HTML: landmarks, headings in order, real `<button>` and `<a>` elements, labels, and a skip link. ARIA is used only where the pattern needs it — the tablist, the live region for the project count, and `aria-pressed` on the screenshot buttons. The reduced-motion support is one media query plus a guard in the scripts, and the no-JavaScript path works because the content is in the HTML rather than assembled by script.

### Why do the workflow steps look flat now?

They are the part of a project story that is easiest to skim past, so they need weight, but perspective and stacked shadows made them look like a 2014 app screenshot. The steps now sit in one hairline box, each on its own surface with a numbered label, and the last step carries the accent because it is the payoff. The "Compact view" button switches them to single-line rows for anyone reading on a small screen.

### Is there analytics?

No. No analytics, no pixels, no cookies, no fingerprinting. The only outbound requests are Google Fonts on load, the GitHub API when the section is opened, and whatever the reader clicks. The cost is that I cannot measure which projects get read; the benefit is that the page can say it does not track anyone, which for a page aimed at hiring managers is the better trade.

### Why is the résumé a PDF in the repository?

Because a PDF is what an applicant tracking system expects, and hosting it next to the page means one link works for a person and for a recruiter's parser. It is a static file with no script in it.

### How do I add a project without breaking the tour?

Copy an existing `<article class="station">`, give it a unique `id` starting with `w-`, update its number and copy, and add a cover. The tab strip, the numbering, the count and the Previous/Next limits are all derived from the stations, so there is no second place to edit. If you remove a station instead, renumber the `num` spans in the ones after it, because those numbers are written into the markup.

### Why is there only one stylesheet now?

The page went through three palettes: a warm first draft, a cooler "systems view" layer, and now a near-black one. Each earlier restyle was a block of overrides stacked on the last, so the file carried two dead palettes and a set of rules that fought each other. The current build throws that away and writes the stylesheet once against the same markup: one `:root` token list, one rule per component, no overrides. The markup, the scripts and every word on the page are unchanged from the previous build, which is what made the swap safe.

### What would you change with more time?

Three things. Give each project its own URL (`/work/orbitory`) so it can be shared as a page rather than a hash, which means a small build step or a server rewrite. Measure which stories get opened, in a way that does not track individuals — a server-side count per hash would do. And split the stylesheet out of the HTML so it can be cached separately; the current single file is a readability choice, not a performance one.

---

## The best-practice pass (24 December 2026)

I read through what working developers and hiring managers say makes a portfolio work in 2026, then changed only the parts of this site that were weaker than that bar. The design was left alone.

**What a reader now gets in the first few seconds**

- Every project shows its proof before you open anything: a one-line row of facts under the summary (tests, timings, evaluation scores, cutoffs), and the tool chips next to it. Those facts were already on the page, buried inside the collapsed "My choices" panel, where a reader skimming for six seconds would never see them.
- Each experience card carries one concrete number instead of only a sentence: 100+ members and ₹5L+ revenue raised at AIESEC, 500+ problems written and 95% review acceptance on AI evaluation. The numbers come from the full work history below, unchanged.
- The résumé is one click from anywhere: it sits in the header as "Résumé ↗", the hero button opens the PDF directly rather than scrolling to a section, and the contact card offers it next to "Email me".
- Contact now leads with one action, "Email me", instead of a bare address.

**What search engines and link previews get**

- `og-card.png` plus `og:image`, `og:title`, `og:description` and `twitter:card` meta, so a link shared on LinkedIn or WhatsApp shows a card with the name, the role and the one-line pitch instead of a blank box.
- A `Person` schema block (name, role, location, education, GitHub, Substack, Instagram, what I work on) so search results can attribute the page to me.
- The favicon now uses the mint accent the rest of the site uses, instead of the old orange dot left over from the previous theme.
- `portrait.jpg` is preloaded and marked high priority, since it is the largest thing above the fold.

**Smaller fixes**

- On a phone the header drops the "Start" link (the logo already goes home) so all six links fit on one row instead of scrolling off the edge.
- Project tabs are slightly tighter on small screens so they pair up two per row.
- The footer says when the page was last updated, and the scroll-spy script no longer breaks on the header link that has no section.

## The UI and mobile pass (24 December 2026)

Same content, same tour order, same words. This pass was about how the page behaves on a phone and how the first minute reads.

**The problem it fixed, measured on a 390px phone before the change:** the projects section started 1,631px down (about two screens), the first project 2,195px down (2.6 screens), and the contact section 6,051px down (7 screens). The project tab strip alone was 242px tall, seven rows of buttons, before any project was visible.

**What changed**

- **One-row header on phones.** Brand, then a menu button that opens the five section links plus Email me. The old header stacked the brand and a six-link row and took about 90px of an 844px screen the whole way down. With JavaScript off the links stay visible in a normal row, so nothing is lost.
- **A project picker instead of the tab wall.** On phones the fifteen project tabs are replaced by a native select ("01 · Document Search") with a "01 / 15" counter. One tap opens the whole list, nothing is hidden behind a sideways drag, and the control is 48px tall. Back and Next stay at the bottom, and Next now scrolls back to the picker.
- **A quieter hero.** The research/build/test diagram and the three "what I work on" rows are hidden below 760px, since the chips and the summary line above already cover that ground. The portrait card becomes a compact ID card. Projects now start around 1,080px down instead of 1,631px.
- **A bottom action bar.** After the hero, a two-button bar (Email me, Resume) follows the reader on phones, so the next step is always one tap away on a seven-screen page.
- **Bigger type where it matters.** Project summaries, experience copy and the proof line go up to 16px and 12px; the workflow steps become a single column so each step is one line instead of three wrapped fragments.
- **Cheaper on a phone.** No backdrop blur on the sticky header, no parallax, no orbit animation, no hero background grid: those were the most expensive paint layers on a low-end phone.

**On the theme.** The dark palette and the mint accent stay: that is the identity Gunjan asked for and it still matches what the strongest portfolios do. What changed is the amount of decoration competing for attention. The 72px grid overlay is gone, the two nebula washes are about a third weaker, and headings now use Inter Tight against Inter body copy, which gives the name and section titles a sharper, less default look without introducing a second personality.

## The display and progress pass (24 December 2026)

The third pass on the same day. The question was how the sections are shown, and whether the tour could give a reader a sense of progress without turning into a game.

**What changed**

- **A progress meter on the tour.** "N of 15 explored" with fifteen small bars, one per project, plus a "Next unseen" button. Opening a project marks it. The count is stored in the browser only, never sent anywhere, and it resets if the reader clears site data. Nothing is scored and nothing is awarded: it is a reading position, the same idea as a progress bar in a long article.
- **An all-projects view.** A "See all 15" button swaps the tour for a grid of all fifteen projects with their number, name and kind, and a tick on any project already opened. It answers the question the tab row used to answer badly: what is the range here, at a glance. Picking a card opens that stop.
- **A tool map under the tour.** Every tool that appears in more than one project, listed with the projects that use it, built by reading the tool lists already in each project block. It shows how the work connects instead of asserting that it does, and every chip jumps to its stop. It sits behind a one-line summary on phones so the page stays short there, and it leaves out HTML, CSS and JavaScript, which say nothing about the work.
- **Section labels.** The toolbar now says "Project tour" rather than "Project explorer", so the two views are told apart by what they do.

**What was deliberately not added.** No points, no badges, no confetti, no streaks, no timers, no sound. No count that rewards opening things quickly. No leaderboard, no "achievement unlocked", and nothing that rewards opening a project without reading it: the marker is a reading position, not a reward.

**Why this shape.** Gamification on a portfolio earns its place only when it helps a stranger decide where to look next. Progress through a long page and a map of the whole range both do that. Everything else turns a hiring decision into a game the reader did not ask to play.

## The four features added on 25 December 2026

These four were added in one pass and are the parts of the page a hiring manager is least likely to have seen on another portfolio.

### 1. Shipping heatmap and clickable architecture

**The grid** (`#shipping`, `.heat`): 838 contributions in 2026, one square per day from 1 January to 25 December, laid out as 53 columns of seven. Each cell carries its date and count in `data-tip`, so hovering or focusing a day names it. The section says plainly that the numbers were **read from GitHub on 25 December 2026** and are not a live feed: per-day history costs one API call per repository, so it is refreshed by hand each week.

**The month chart** (`#shipping .months`): the same year added up by month, drawn in plain SVG because a chart library would cost more bytes than the chart itself. Bars with a month baseline and a value axis, both labelled, and a label above the chart so it is not read as part of the legend. The months are lopsided and are published as they are: November 4, December 183 (79 of them on 17 December). Both were checked against GitHub's per-month pages before publishing; they are real, not a data error.

The grid and the chart sit in one `.ship-body` column, 760px wide, with the same left edge and about 70-128px between them, so they read as two views of one thing rather than two widgets stacked.

**Clickable architecture**: four projects (Document Search, Fieldnote, Orbitory, TrackPulse) open a `.arch` block with three parts each. Clicking a part reveals a real excerpt from that file in the repository, with the path shown, taken from the GitHub contents API and pasted into the HTML. Nine projects have no architecture block because there is no code to show; that is stated rather than faked.

### 2. Embedded live demos

Five projects embed their deployed app in an iframe: TrackPulse, SentinelAI, Skill2Career, Kafal House and Composio. Nothing loads until the reader clicks **Load the live demo**, so the page still makes no third-party request on its own and the reader's bandwidth is respected. Three projects (Orbitory, Pathforge, InSync) send `X-Frame-Options: DENY`, so the card says the demo refuses to be framed and links out instead. Four projects (Document Search, Fieldnote, MCP server, Nexa) have no hosted demo and say so.

### 3. The 30-second view, live proof, and ask-my-work

- **30-second view**: a **30-SECOND VIEW** button in the header sets `html.quick`. Every section except `#quick` is hidden, leaving one screen: what she does, three proof numbers, and three actions (projects, résumé, email). The button becomes **FULL SITE** to go back. The address `#quick` works as a direct link, so it can be sent to a recruiter on its own.
- **Live proof** (`.live[data-repo]`): each project fetches its repository from the GitHub API and prints `live · pushed <date> · <stars> · <language>`, cached in `sessionStorage` for an hour. If the call fails, a saved line with its read date is shown instead, so the card is never blank and never claims freshness it cannot prove.
- **Ask my work** (`#ask`): a text box that answers from the page itself. A small synonym map plus a per-project evidence table means a question like "has she done RAG" returns the three closest projects with the sentence from that project that matched, and a link that jumps to it. It runs in the browser, sends nothing anywhere, and says so when it finds nothing rather than inventing an answer.

### 4. Decode clips

Fifteen clips, one per project, each a 20-second spoken walkthrough of what the project does and the one decision behind it. The words are the same script the card prints, so a reader can read or listen. Files live in `audio/` as mono 64 kbps MP3, loudness-normalised to -16 LUFS, 10-19 seconds each, 1.63 MB for all fifteen. Each player uses `preload="metadata"`, so nothing downloads until the reader presses play. Playback was checked on desktop and at 390px wide, with the audio clock advancing in both.

The voice is an Indian English neural voice. It is a synthetic voice, not a recording of her, and the page does not claim otherwise.

### 5. A calmer project card

Each project card now opens with only what a stranger needs to decide whether to look further: the cover, the name, one sentence, the proof line, and two buttons (**View code**, and **Open demo** where a demo exists). Everything else (the workflow, the choices, the architecture excerpt, the demo frame, the decode player) sits behind one **See how it is built** disclosure, closed by default.

Nothing was removed to do this. Every function that was on the card is still on the card, one click away, and opening the disclosure spans the full card width so the detail has room to breathe. On a phone the order is cover, sentence, buttons, disclosure, so the first screen is a picture and a sentence rather than a wall of text.

### Design pass applied to all four

Every section above follows the same rule: fewer elements, more space between them, and larger type. Body text is 17-18px with looser line height, section spacing is on a 96-140px rhythm, and the project cards breathe at one idea per screen width.

---

## Repository layout

```text
index.html                    the whole site (markup, styles, three scripts)
Gunjan_Jain_Resume.pdf        the résumé linked from #orbit
portrait.jpg                  the photo in the hero card
cover-*.svg                   original cover illustrations, one per project
orbitory-*.webp               real Orbitory screenshots (720 and 1440 widths)
pathforge*.webp               real Pathforge screenshots
reading-*.webp                article thumbnails for the writing section
og-card.png                   the 1200x630 preview card shown when the link is shared
README.md                     this file
```

## Notes

- Everything is served from the root of `main` by GitHub Pages.
- The page has no build step, no dependencies and no server. If it renders locally, it will render live.
- Fonts are the only third-party request on load. GitHub's public API is the only other outbound request, and only when the reader opens that section.
