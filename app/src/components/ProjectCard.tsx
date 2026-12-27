import { useEffect, useMemo, useRef, useState } from 'react';
import type { Project } from '../data/projects';

/* One deck for the whole rail: starting a walkthrough stops the last one. */
let current: HTMLAudioElement | null = null;

function barHeights(seed: string, count: number): number[] {
  let h = 0;
  for (let i = 0; i < seed.length; i += 1) h = (h * 31 + seed.charCodeAt(i)) % 100000;
  const out: number[] = [];
  for (let i = 0; i < count; i += 1) {
    h = (h * 1103515245 + 12345) % 2147483648;
    out.push(18 + ((h >>> 8) % 82));
  }
  return out;
}

const fmt = (seconds: number) =>
  `${Math.floor(seconds / 60)}:${String(Math.floor(seconds % 60)).padStart(2, '0')}`;

type Props = {
  project: Project;
  active: boolean;
  onOpenCase: (id: string) => void;
  onOpenCover: (id: string, trigger: HTMLElement) => void;
};

export function ProjectCard({ project, active, onOpenCase, onOpenCover }: Props) {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const [playing, setPlaying] = useState(false);
  const [progress, setProgress] = useState(0);
  const [elapsed, setElapsed] = useState(0);
  const [notice, setNotice] = useState<string | null>(null);
  const bars = useMemo(() => barHeights(project.id, 52), [project.id]);

  useEffect(() => {
    return () => {
      audioRef.current?.pause();
    };
  }, []);

  const ensure = () => {
    if (!audioRef.current) {
      const audio = new Audio(project.audio);
      audio.preload = 'none';
      audio.addEventListener('timeupdate', () => {
        const total = audio.duration && Number.isFinite(audio.duration) ? audio.duration : project.duration;
        setProgress(Math.min(1, audio.currentTime / total));
        setElapsed(audio.currentTime);
      });
      audio.addEventListener('play', () => {
        if (current && current !== audio) current.pause();
        current = audio;
        setPlaying(true);
        setNotice(null);
      });
      audio.addEventListener('pause', () => setPlaying(false));
      audio.addEventListener('ended', () => {
        audio.currentTime = 0;
        setProgress(0);
        setElapsed(0);
        setPlaying(false);
      });
      audio.addEventListener('error', () => {
        setPlaying(false);
        setNotice('Audio could not load. Try again.');
      });
      audioRef.current = audio;
    }
    return audioRef.current;
  };

  const toggle = () => {
    const audio = ensure();
    if (audio.paused) {
      audio.play().catch(() => {
        setNotice('Audio did not start. Try again.');
      });
    } else {
      audio.pause();
    }
  };

  const lit = Math.round(progress * bars.length);
  const stepIndex = playing ? Math.min(project.steps.length - 1, Math.floor(progress * project.steps.length)) : -1;
  const shown = playing || elapsed > 0 ? fmt(elapsed) : fmt(project.duration);

  return (
    <article className="card h-full w-[var(--rail-card)]" data-active={active} aria-labelledby={`${project.id}-title`}>
      <div className="grid h-full grid-cols-1 gap-x-10 lg:grid-cols-[1fr_0.82fr]">
        <div className="flex h-full flex-col p-[clamp(1.25rem,2.6vw,2.5rem)]">
          {project.cover ? (
            <button
              type="button"
              onClick={(event) => onOpenCover(project.id, event.currentTarget)}
              className="group mb-5 block w-full border border-line lg:hidden"
              aria-label={`Open the ${project.title} cover`}
            >
              <img
                src={project.cover}
                alt={project.coverAlt}
                width={800}
                height={400}
                loading="lazy"
                decoding="async"
                className="aspect-[2/1] w-full object-cover"
              />
            </button>
          ) : null}

          <div className="flex flex-wrap items-baseline gap-x-4 gap-y-1 border-b border-line pb-3">
            <span className="font-mono text-micro tracking-[0.18em] text-ink-3">{project.num}</span>
            <span className="font-mono text-micro uppercase tracking-[0.14em] text-green-dim">{project.kind}</span>
            {project.tag ? (
              <span className="font-mono text-micro uppercase tracking-[0.14em] text-ink-3">· {project.tag}</span>
            ) : null}
          </div>

          <h3 id={`${project.id}-title`} className="mt-5 font-serif text-t4 text-ink">
            {project.title}
          </h3>
          <p className="mt-3 max-w-[46ch] text-base text-ink-2">{project.line}</p>

          {project.audio ? (
            <div className="mt-6 flex items-center gap-4">
              <button
                type="button"
                className="play"
                onClick={toggle}
                aria-pressed={playing}
                aria-label={playing ? `Pause ${project.title} walkthrough` : project.audioLabel}
              >
                {playing ? (
                  <svg viewBox="0 0 12 14" width="11" height="13" fill="currentColor" aria-hidden="true">
                    <rect x="1" y="1" width="3.4" height="12" rx=".6" />
                    <rect x="7.6" y="1" width="3.4" height="12" rx=".6" />
                  </svg>
                ) : (
                  <svg viewBox="0 0 12 14" width="11" height="13" fill="currentColor" aria-hidden="true">
                    <path d="M1 1.2v11.6L11 7z" />
                  </svg>
                )}
              </button>

              <div className="min-w-0 flex-1">
                <div className="wave" aria-hidden="true">
                  {bars.map((height, index) => (
                    <i key={index} className={index < lit ? 'on' : ''} style={{ height: `${height}%` }} />
                  ))}
                </div>
                <div className="mt-2 flex items-baseline justify-between gap-3 font-mono text-micro tracking-[0.1em] text-ink-3">
                  <span className="truncate">{notice ?? (playing ? 'Playing · tap to pause' : 'Play walkthrough')}</span>
                  <span className="tabular-nums">{shown}</span>
                </div>
              </div>
            </div>
          ) : null}

          <dl className="mt-auto flex flex-wrap gap-x-8 gap-y-3 border-t border-line pt-4">
            {project.proof.map((stat) => (
              <div key={stat.lead}>
                <dd className="font-serif text-[1.15rem] leading-tight text-ink">{stat.lead}</dd>
                <dt className="mt-0.5 font-mono text-micro uppercase tracking-[0.12em] text-ink-3">{stat.detail}</dt>
              </div>
            ))}
          </dl>

          <div className="mt-4 flex flex-wrap items-center gap-x-6 gap-y-3">
            {project.links.map((link) => (
              <a
                key={link.href}
                href={link.href}
                target="_blank"
                rel="noopener"
                className="link-u font-mono text-micro uppercase tracking-[0.16em] text-ink-2"
              >
                {link.label}
              </a>
            ))}
            {project.caseId ? (
              <button
                type="button"
                onClick={() => onOpenCase(project.caseId as string)}
                className="link-u font-mono text-micro uppercase tracking-[0.16em] text-green"
              >
                Case file <span aria-hidden="true">↗</span>
              </button>
            ) : null}
          </div>
        </div>

        <div className="hidden h-full flex-col gap-5 border-l border-line p-[clamp(1.25rem,2.6vw,2.5rem)] lg:flex">
          {project.cover ? (
            <button
              type="button"
              onClick={(event) => onOpenCover(project.id, event.currentTarget)}
              className="block w-full border border-line"
              aria-label={`Open the ${project.title} cover`}
            >
              <img
                src={project.cover}
                alt={project.coverAlt}
                width={800}
                height={400}
                loading="lazy"
                decoding="async"
                className="aspect-[2/1] w-full object-cover"
              />
            </button>
          ) : null}

          {project.stack.length ? (
            <p className="font-mono text-micro uppercase leading-relaxed tracking-[0.1em] text-ink-3">
              {project.stack.join(' · ')}
            </p>
          ) : null}

          <ol className="mt-1" aria-label="What the recording covers">
            {project.steps.map((step, index) => {
              const state = stepIndex < 0 ? 'idle' : index < stepIndex ? 'done' : index === stepIndex ? 'on' : 'idle';
              return (
                <li key={step.n} className="step flex items-baseline gap-3 py-2" data-state={state}>
                  <span className="font-mono text-micro tracking-[0.14em] text-ink-3">{step.n}</span>
                  <span className="step-t flex-1 text-sm leading-snug text-ink-2">{step.t}</span>
                  <span className="font-mono text-micro tracking-[0.1em] text-ink-3">{step.tc}</span>
                </li>
              );
            })}
          </ol>

          {project.marginNote ? (
            <p className="mt-auto border-t border-line pt-3 font-serif text-sm italic text-sand">{project.marginNote}</p>
          ) : null}
        </div>
      </div>
    </article>
  );
}
