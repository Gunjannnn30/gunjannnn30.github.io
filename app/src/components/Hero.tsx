import { hero, mailto, resumeHref } from '../data/site';
import { projects } from '../data/projects';
import { Reveal } from './Reveal';

type HeroProps = {
  contribution: { total: number | null; year: number };
  onOpenQuick: () => void;
};

export function Hero({ contribution, onOpenQuick }: HeroProps) {
  const stats = hero.stats.map((stat) =>
    stat.label === 'projects'
      ? { ...stat, value: String(projects.length) }
      : stat.id === 'hero-contribution-total'
      ? {
          ...stat,
          value: contribution.total === null ? '—' : String(contribution.total),
          sub: `in ${contribution.year}, read live from GitHub`,
        }
      : stat,
  );

  return (
    <section id="top" className="relative">
      <div className="orbit-field" aria-hidden="true">
        <div className="orbit-glow" />
        {[22, 34, 47, 62, 79].map((size, i) => (
          <div
            key={size}
            className="orbit"
            data-dash={i === 3}
            style={{ width: `${size}rem`, height: `${size}rem`, opacity: 1 - i * 0.14 }}
          />
        ))}
      </div>
      <div className="shell pb-[clamp(2rem,4vw,3.5rem)] pt-[clamp(1.75rem,4vw,3.25rem)]">
        <div className="grid grid-cols-12 items-start gap-x-8 gap-y-12">
          <div className="col-span-12 lg:col-span-7">
            <Reveal>
              <p className="flex items-center gap-3">
                <span className="relative flex h-1.5 w-1.5" aria-hidden="true">
                  <span className="absolute inset-0 rounded-full bg-green" />
                  <span className="absolute inset-0 animate-ping rounded-full bg-green opacity-60" />
                </span>
                <span className="u-label">{hero.place}</span>
              </p>
            </Reveal>

            <Reveal delay={60}>
              <h1 className="mt-6 font-serif text-display text-ink">
                {hero.firstName}
                <br />
                <em>{hero.lastName}</em>
              </h1>
            </Reveal>

            <Reveal delay={120}>
              <p className="mt-7 max-w-[34ch] text-lead text-ink-2">
                <b className="font-medium text-ink">{hero.roleLead}</b> {hero.role}
              </p>
            </Reveal>

            <Reveal delay={180}>
              <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-2">
                <p className="text-sm text-ink-2">{hero.availability}</p>
                <button
                  type="button"
                  onClick={onOpenQuick}
                  className="inline-flex h-8 items-center gap-2 rounded-full border border-line-2 px-3 font-mono text-micro uppercase tracking-[0.16em] text-ink-2 transition-colors duration-2 ease-ease hover:border-green hover:text-green"
                >
                  <svg viewBox="0 0 12 14" width="7" height="9" fill="currentColor" aria-hidden="true">
                    <path d="M1 1.2v11.6L11 7z" />
                  </svg>
                  30-second version
                </button>
              </div>
            </Reveal>

            <Reveal delay={240}>
              <dl className="mt-9 grid grid-cols-2 gap-x-6 gap-y-7 border-t border-line pt-6 sm:grid-cols-3">
                {stats.map((stat, statIndex) => (
                  <div key={stat.label} className={statIndex === 2 ? 'col-span-2 sm:col-span-1' : ''}>
                    <dd className="font-serif text-t4 leading-none text-ink">{stat.value}</dd>
                    <dt className="mt-3 font-mono text-micro uppercase leading-relaxed tracking-[0.16em] text-ink-3">
                      <span className="block">{stat.label}</span>
                      <span className="block text-balance">{stat.sub}</span>
                    </dt>
                  </div>
                ))}
              </dl>
            </Reveal>

            <Reveal delay={300}>
              <div className="mt-8 flex flex-wrap items-center gap-3">
                <a href={mailto} className="btn btn--solid">
                  Email me
                </a>
                <a href={resumeHref} className="btn">
                  Résumé (PDF) <span aria-hidden="true">↗</span>
                </a>
                <a href="#work" className="btn btn--ghost">
                  Hear a project <span aria-hidden="true">↓</span>
                </a>
              </div>
            </Reveal>
          </div>

          <div className="col-span-12 lg:col-span-5">
            <Reveal delay={140}>
              <figure className="lg:mt-2">
                <div className="relative">
                  <img
                    src={hero.photo}
                    alt="Gunjan Jain"
                    width={1080}
                    height={1080}
                    fetchPriority="high"
                    className="aspect-square w-full object-cover ring-1 ring-line-2"
                  />
                </div>
                <figcaption className="mt-4 max-w-[34ch] border-t border-line pt-3 text-sm text-ink-3">
                  {hero.photoCaption}
                </figcaption>
              </figure>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
