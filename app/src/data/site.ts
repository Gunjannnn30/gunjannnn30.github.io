/* Copy that is not project data. Wording is hers; keep it as written. */

export const email = 'gunjan.workbusiness@gmail.com';
export const mailto = `mailto:${email}?subject=Role%20at%20your%20team`;

export const nav = [
  { id: 'work', label: 'Work' },
  { id: 'proof', label: 'Proof' },
  { id: 'experience', label: 'Experience' },
  { id: 'writing', label: 'Writing' },
  { id: 'contact', label: 'Contact' },
] as const;

export const hero = {
  place: 'Dehradun, India',
  firstName: 'Gunjan',
  lastName: 'Jain',
  roleLead: 'Gen AI developer.',
  role: 'I build retrieval systems with source-linked answers and guardrails for AI agents that use tools.',
  availability: 'Open to jobs and internships. Ready to start now.',
  stats: [
    { value: '15', label: 'projects', sub: 'with audio' },
    { value: '876', label: 'contributions', sub: 'in 2026', id: 'hero-contribution-total' },
    { value: '124', label: 'tests passing', sub: 'in SentinelAI' },
  ],
  photo: '/gunjan-photo-2026-12-25.jpg',
  photoCaption: 'B.Tech in Computer Science, AI & Data Science · Graphic Era · Class of 2027.',
};

export const work = {
  label: '01 / engineering projects',
  titleLead: 'Fifteen projects.',
  titleRest: 'Press ',
  titleEm: 'play',
  titleTail: ' on any of them.',
  intro:
    'Each project has a short audio walkthrough, with the steps highlighted as it plays. The case file has the code and the choices behind it.',
  askTitle: 'Ask my work',
  askIntro: 'Type a tool, a problem or a word. It searches what is on this page.',
  askPlaceholder: 'has she done RAG?',
  chips: ['RAG', 'tests', 'Postgres', 'voice', 'security', 'deploy', 'agents'],
  chipsExtra: { label: 'python', query: 'what did she build with python' },
  railHint: 'Drag, scroll or use the arrow keys',
};

export const proof = {
  label: '02 / GitHub activity',
  snapshot: 'Saved GitHub snapshot from 25 Dec 2026.',
  liveNote:
    'Refreshes from GitHub when this page opens; the data service may cache results for up to one hour.',
};

export const experience = {
  label: '03 / experience',
  title: 'Professional experience.',
  intro: 'I started by testing and grading AI answers. Running teams came next.',
  more: 'Read the full work history',
};

export const writing = {
  label: '04 / writing',
  title: 'Writing.',
  intro: 'I write about how products and AI actually work, in plain words.',
  channels: [
    {
      label: 'Instagram',
      title: 'Gunjan Decodes',
      body: 'I tell the story behind a brand decision and share a lesson you can use.',
      cta: 'Watch Gunjan Decodes ↗',
      href: 'https://www.instagram.com/gunjan.decodes',
    },
    {
      label: 'Substack',
      title: "Gunjan's Substack",
      body: 'I break down how familiar products work and what their choices can teach us.',
      cta: 'Browse all articles ↗',
      href: 'https://gunjanjain30.substack.com/archive',
    },
  ],
};

export const contact = {
  label: '05 / contact',
  title: 'Contact.',
  big: 'Open to jobs and internships. ',
  bigEm: 'Ready to start now.',
  phone: { label: 'Phone', value: '+91 84392 23451', href: 'tel:+918439223451' },
  links: [
    { label: 'GitHub', value: 'Gunjannnn30 ↗', href: 'https://github.com/Gunjannnn30' },
    { label: 'Substack', value: 'gunjanjain30 ↗', href: 'https://gunjanjain30.substack.com/' },
    { label: 'Résumé', value: 'PDF ↗', href: '/Gunjan_Jain_Resume.pdf' },
  ],
};

export const footer = {
  copy: '© Gunjan Jain',
  updated: 'Last updated 25 Dec 2026',
  top: 'Back to the top ↑',
};

export const resumeHref = '/Gunjan_Jain_Resume.pdf';
