/* Substack articles and the experience track. Copy as written. */

export type Article = { img: string; date: string; dateLabel: string; title: string; summary: string; href: string };
export type TrackItem = { when: string; title: string; desc: string; stat: string };

export const articles: Article[] = [
  {
    "img": "reading-recommendations.webp",
    "date": "2026-10-24",
    "dateLabel": "Oct 2026",
    "title": "How Spotify and Netflix Actually Decide What You See Next",
    "summary": "Recommendations narrow thousands of options, then rank the few most likely to fit you.",
    "href": "https://gunjanjain30.substack.com/p/how-spotify-and-netflix-actually"
  },
  {
    "img": "reading-spotify.webp",
    "date": "2026-09-23",
    "dateLabel": "Sep 2026",
    "title": "How Spotify Knows Which Songs Sound Similar",
    "summary": "Spotify compares audio features to find tracks that sound alike.",
    "href": "https://gunjanjain30.substack.com/p/how-spotify-knows-which-songs-sound"
  },
  {
    "img": "reading-agents.webp",
    "date": "2026-09-01",
    "dateLabel": "Sep 2026",
    "title": "From AI that responds to AI that acts.",
    "summary": "Agents plan steps, use tools, check results and adjust.",
    "href": "https://gunjanjain30.substack.com/p/from-ai-that-responds-to-ai-that"
  },
  {
    "img": "reading-preprocessing.webp",
    "date": "2026-04-25",
    "dateLabel": "Apr 2026",
    "title": "Why 90% of AI Models Fail: The Hidden Power of Data Preprocessing",
    "summary": "A practical guide to preparing real-world data before training a model.",
    "href": "https://gunjanjain30.substack.com/p/why-90-of-ai-models-fail-the-hidden"
  },
  {
    "img": "reading-bugs.webp",
    "date": "2026-04-21",
    "dateLabel": "Apr 2026",
    "title": "AI Can Find 20-Year-Old Bugs… But It’s Not What You Think",
    "summary": "What Claude Mythos found in old software bugs, and where the biggest claims need context.",
    "href": "https://gunjanjain30.substack.com/p/ai-can-find-20-year-old-bugs-but"
  },
  {
    "img": "reading-agi.webp",
    "date": "2026-04-17",
    "dateLabel": "Apr 2026",
    "title": "AI vs AGI — And What It Means for Your Future as a Developer",
    "summary": "Today’s AI handles narrow tasks; AGI would handle a wider range of work.",
    "href": "https://gunjanjain30.substack.com/p/ai-vs-agi-and-what-it-means-for-your"
  }
];

export const track: TrackItem[] = [
  {
    "when": "2023–26 · AIESEC",
    "title": "Lead a team",
    "desc": "I helped run teams, built dashboards and used them to track what was working.",
    "stat": "100+ members · ₹5L+ revenue raised"
  },
  {
    "when": "2026 · Elite RCM",
    "title": "Keep work moving",
    "desc": "I kept records current, tracked work across teams and handled client updates.",
    "stat": "Records, CRM and client updates"
  },
  {
    "when": "2026 · AI evaluation",
    "title": "Test the answer",
    "desc": "I wrote maths problems, checked numerical results in Python and graded AI answers step by step.",
    "stat": "500+ problems written · 95% review acceptance"
  }
];

export const writingChannels = [
  {
    title: 'Gunjan Decodes',
    label: 'Instagram',
    body: 'I tell the story behind a brand decision and share a lesson you can use.',
  },
  {
    title: "Gunjan's Substack",
    label: 'Substack',
    body: 'I break down how familiar products work and what their choices can teach us.',
  },
];
