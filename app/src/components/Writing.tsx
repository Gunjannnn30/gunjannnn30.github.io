import { useRef, useState } from 'react';
import { writing } from '../data/site';
import { articles } from '../data/writing';
import { Reveal } from './Reveal';

export function Writing() {
  const railRef = useRef<HTMLUListElement>(null);
  const [index, setIndex] = useState(0);
  const [atEnd, setAtEnd] = useState(false);

  const go = (target: number) => {
    const rail = railRef.current;
    if (!rail) return;
    const clamped = Math.max(0, Math.min(articles.length - 1, target));
    const card = rail.children[clamped] as HTMLElement | undefined;
    if (!card) return;
    const offset = card.getBoundingClientRect().left - rail.getBoundingClientRect().left;
    rail.scrollTo({ left: rail.scrollLeft + offset, behavior: 'smooth' });
    setIndex(clamped);
    setAtEnd(clamped === articles.length - 1);
  };

  return (
    <section id="writing" className="relative py-section">
      <div className="shell">
        <Reveal>
          <div className="grid grid-cols-12 items-end gap-x-8 gap-y-6 border-t border-line pt-6">
            <div className="col-span-12 lg:col-span-7">
              <p className="u-label">{writing.label}</p>
              <h2 className="mt-4 font-serif text-t6 text-ink">{writing.title}</h2>
            </div>
            <p className="col-span-12 max-w-[36ch] text-base text-ink-2 lg:col-span-4 lg:col-start-9">{writing.intro}</p>
          </div>
        </Reveal>

        <div className="mt-12 grid gap-x-10 gap-y-10 md:grid-cols-2">
          {writing.channels.map((channel, i) => (
            <Reveal key={channel.title} delay={i * 80}>
              <div className="border-t border-line pt-5">
                <p className="u-label">{channel.label}</p>
                <h3 className="mt-3 font-serif text-t3 text-ink">{channel.title}</h3>
                <p className="mt-2 max-w-[38ch] text-base text-ink-2">{channel.body}</p>
                <a href={channel.href} target="_blank" rel="noopener" className="link-u mt-5 font-mono text-micro uppercase tracking-[0.16em] text-ink-2">
                  {channel.cta}
                </a>
              </div>
            </Reveal>
          ))}
        </div>

        <div className="mt-14 flex items-center gap-5">
          <div className="flex items-center gap-2">
            <button type="button" onClick={() => go(index - 1)} disabled={index === 0} aria-label="Previous article" className="play h-10 w-10 disabled:opacity-30">
              <svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true">
                <path d="M10.5 3.5 5 8l5.5 4.5" stroke="currentColor" strokeWidth="1.3" fill="none" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </button>
            <button type="button" onClick={() => go(index + 1)} disabled={atEnd} aria-label="Next article" className="play h-10 w-10 disabled:opacity-30">
              <svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true">
                <path d="m5.5 3.5 5.5 4.5-5.5 4.5" stroke="currentColor" strokeWidth="1.3" fill="none" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </button>
          </div>
          <p className="font-mono text-micro tracking-[0.18em] text-ink-3" role="status" aria-live="polite">
            <span className="text-ink">{String(index + 1).padStart(2, '0')}</span> / {String(articles.length).padStart(2, '0')}
          </p>
          <div className="relative hidden h-px flex-1 bg-line sm:block" aria-hidden="true">
            <span
              className="absolute inset-y-0 left-0 block bg-green transition-transform duration-2 ease-ease"
              style={{ width: `${100 / articles.length}%`, transform: `translateX(${index * 100}%)` }}
            />
          </div>
        </div>
      </div>

      <Reveal className="mt-6">
        <div className="shell">
          <ul
            ref={railRef}
            className="rail -mx-gut px-gut pb-2"
            style={{ columnGap: 'clamp(1rem, 2vw, 1.75rem)' }}
            aria-label="Substack articles. Use the arrow buttons to move."
            onScroll={() => {
              const rail = railRef.current;
              if (!rail) return;
              const card = rail.children[0] as HTMLElement | undefined;
              const gap = Number.parseFloat(getComputedStyle(rail).columnGap || '0') || 0;
              const size = (card?.getBoundingClientRect().width ?? rail.clientWidth) + gap;
              setIndex(Math.max(0, Math.min(articles.length - 1, Math.round(rail.scrollLeft / size))));
              setAtEnd(rail.scrollLeft + rail.clientWidth >= rail.scrollWidth - 2);
            }}
          >
            {articles.map((article) => (
              <li key={article.href} className="art-card w-[clamp(16rem,72vw,21rem)]">
                <a href={article.href} target="_blank" rel="noopener" className="group block">
                  <div className="overflow-hidden border border-line">
                    <img src={article.img} alt="" width={640} height={400} loading="lazy" decoding="async" className="aspect-[16/10] w-full object-cover" />
                  </div>
                  <time dateTime={article.date} className="mt-4 block font-mono text-micro uppercase tracking-[0.16em] text-ink-3">
                    {article.dateLabel}
                  </time>
                  <h3 className="mt-2 font-serif text-[1.2rem] leading-snug text-ink group-hover:text-green">{article.title}</h3>
                  <p className="mt-2 text-sm text-ink-2">{article.summary}</p>
                  <span className="link-u mt-3 inline-block font-mono text-micro uppercase tracking-[0.16em] text-ink-3">
                    Read article <span aria-hidden="true">↗</span>
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </Reveal>
    </section>
  );
}
