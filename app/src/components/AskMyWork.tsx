import { useEffect, useMemo, useRef, useState } from 'react';
import { projects } from '../data/projects';
import { work } from '../data/site';
import { articles, track, writingChannels } from '../data/writing';
import { answerFor, buildIndex, search, type Doc, type Hit } from '../lib/search';

const docs: Doc[] = [
  ...projects.map((project) => ({
    id: project.id,
    kind: 'project' as const,
    title: project.title,
    meta: `${project.kind} ${project.stack.join(' ')}`,
    units: [
      project.line,
      project.answer,
      ...project.steps.map((step) => step.t),
      ...project.proof.map((stat) => `${stat.lead}: ${stat.detail}`),
      project.stack.length ? `Built with ${project.stack.join(', ')}.` : '',
      project.marginNote ?? '',
    ].filter(Boolean),
  })),
  ...track.map((item, index) => ({
    id: `experience-${index}`,
    kind: 'experience' as const,
    title: item.title,
    meta: `${item.when} experience role`,
    units: [item.desc, item.stat],
  })),
  ...writingChannels.map((channel) => ({
    id: `writing-${channel.title.replace(/\s+/g, '-').toLowerCase()}`,
    kind: 'writing' as const,
    title: channel.title,
    meta: `${channel.label} writing`,
    units: [channel.body],
  })),
  ...articles.map((article) => ({
    id: `article-${article.href.split('/').pop()}`,
    kind: 'article' as const,
    title: article.title,
    meta: `substack article ${article.dateLabel}`,
    units: [article.summary],
  })),
];

const index = buildIndex(docs);

const SECTION_FOR: Record<string, string> = { experience: 'experience', writing: 'writing', article: 'writing' };

type Props = {
  onJump: (id: string) => void;
};

export function AskMyWork({ onJump }: Props) {
  const [query, setQuery] = useState('');
  const [debounced, setDebounced] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const timer = window.setTimeout(() => setDebounced(query), 90);
    return () => window.clearTimeout(timer);
  }, [query]);

  const result = useMemo(() => {
    const trimmed = debounced.trim();
    if (trimmed.length < 2) return null;
    return search(index, trimmed, 3);
  }, [debounced]);

  const chips = [...work.chips, work.chipsExtra.label];
  const activeChip = work.chips.includes(query) ? query : query === work.chipsExtra.query ? work.chipsExtra.label : null;

  const goTo = (hit: Hit) => {
    if (hit.doc.kind === 'project') {
      onJump(hit.doc.id);
      return;
    }
    const section = SECTION_FOR[hit.doc.kind];
    if (section) document.getElementById(section)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const run = (value: string) => {
    setQuery(value);
    inputRef.current?.focus();
  };

  const top: Hit | undefined = result?.hits[0];

  return (
    <div className="mt-12 grid grid-cols-12 gap-x-8 gap-y-6 border-t border-line pt-8">
      <div className="col-span-12 lg:col-span-3">
        <h3 className="font-serif text-t3 text-ink">{work.askTitle}</h3>
        <p className="mt-2 max-w-[28ch] text-sm text-ink-2">{work.askIntro}</p>
      </div>

      <div className="col-span-12 lg:col-span-9">
        <div className="flex items-center gap-4 border-b border-line-2 pb-3 transition-colors duration-2 ease-ease focus-within:border-green">
          <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true" className="shrink-0 text-ink-3">
            <circle cx="7" cy="7" r="4.6" stroke="currentColor" strokeWidth="1.3" />
            <path d="M10.6 10.6 14 14" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" />
          </svg>
          <label htmlFor="ask-input" className="sr-only">
            Search the projects
          </label>
          <input
            id="ask-input"
            ref={inputRef}
            type="search"
            autoComplete="off"
            spellCheck={false}
            value={query}
            placeholder={work.askPlaceholder}
            onChange={(event) => setQuery(event.target.value)}
            onKeyDown={(event) => {
              if (event.key === 'Enter') {
                event.preventDefault();
                if (top) goTo(top);
              }
              if (event.key === 'Escape') setQuery('');
            }}
            className="w-full min-w-0 bg-transparent font-serif text-t3 text-ink outline-none placeholder:text-ink-3/80"
          />
          {query ? (
            <button
              type="button"
              onClick={() => setQuery('')}
              className="font-mono text-micro uppercase tracking-[0.16em] text-ink-3 hover:text-ink"
            >
              Clear
            </button>
          ) : null}
        </div>

        <div className="mt-4 flex flex-wrap gap-2" role="group" aria-label="Project search topics">
          {chips.map((chip) => {
            const value = chip === work.chipsExtra.label ? work.chipsExtra.query : chip;
            return (
              <button key={chip} type="button" className="chip" data-on={activeChip === chip} onClick={() => run(value)}>
                {chip}
              </button>
            );
          })}
        </div>

        <div aria-live="polite">
          {result && top ? (
            <div className="mt-6">
              <p className="max-w-[62ch] font-serif text-[1.15rem] leading-relaxed text-ink">
                {result.confident ? answerFor(debounced, top) : `Nothing on this page matches that closely. The nearest things are ${result.hits.map((hit) => hit.doc.title).join(', ')}.`}
              </p>
              <div className="mt-4 flex flex-wrap items-center gap-2">
                <span className="font-mono text-micro uppercase tracking-[0.14em] text-ink-3">
                  {result.confident ? 'Go to' : 'Nearest'}
                </span>
                {result.hits.map((hit) => (
                  <button key={hit.doc.id} type="button" className="chip" onClick={() => goTo(hit)}>
                    {hit.doc.title}
                  </button>
                ))}
              </div>
            </div>
          ) : null}
          {result && !top ? (
            <p className="mt-6 text-sm text-ink-3">
              Nothing on this page matches that closely. Try a project term such as RAG, tests, Postgres, voice,
              security or deploy.
            </p>
          ) : null}
        </div>
      </div>
    </div>
  );
}
