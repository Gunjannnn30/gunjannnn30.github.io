import { useCallback, useEffect, useRef, useState, type PointerEvent as ReactPointerEvent } from 'react';
import type { Project } from '../data/projects';
import { ProjectCard } from './ProjectCard';

type Props = {
  projects: Project[];
  onOpenCase: (id: string) => void;
  onOpenCover: (id: string, trigger: HTMLElement) => void;
  hint: string;
};

export function ProjectRail({ projects, onOpenCase, onOpenCover, hint }: Props) {
  const railRef = useRef<HTMLUListElement>(null);
  const [index, setIndex] = useState(0);
  const [atStart, setAtStart] = useState(true);
  const [atEnd, setAtEnd] = useState(false);
  const drag = useRef<{ x: number; left: number; moved: boolean } | null>(null);

  const step = useCallback(() => {
    const rail = railRef.current;
    if (!rail) return 1;
    const card = rail.firstElementChild as HTMLElement | null;
    const gap = Number.parseFloat(getComputedStyle(rail).columnGap || '0') || 0;
    return (card?.getBoundingClientRect().width ?? rail.clientWidth) + gap;
  }, []);

  const read = useCallback(() => {
    const rail = railRef.current;
    if (!rail) return;
    const size = Math.max(1, step());
    const next = Math.max(0, Math.min(projects.length - 1, Math.round(rail.scrollLeft / size)));
    setIndex(next);
    setAtStart(rail.scrollLeft <= 2);
    setAtEnd(rail.scrollLeft + rail.clientWidth >= rail.scrollWidth - 2);
  }, [projects.length, step]);

  useEffect(() => {
    const rail = railRef.current;
    if (!rail) return;
    let frame = 0;
    const onScroll = () => {
      if (frame) return;
      frame = window.requestAnimationFrame(() => {
        frame = 0;
        read();
      });
    };
    read();
    rail.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', read);
    return () => {
      rail.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', read);
      if (frame) window.cancelAnimationFrame(frame);
    };
  }, [read]);

  const go = (target: number) => {
    const rail = railRef.current;
    if (!rail) return;
    const clamped = Math.max(0, Math.min(projects.length - 1, target));
    const card = rail.children[clamped] as HTMLElement | undefined;
    if (!card) return;
    const offset = card.getBoundingClientRect().left - rail.getBoundingClientRect().left;
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    rail.scrollTo({ left: rail.scrollLeft + offset, behavior: reduce ? 'auto' : 'smooth' });
  };

  const onPointerDown = (event: ReactPointerEvent<HTMLUListElement>) => {
    if (event.pointerType !== 'mouse') return;
    if ((event.target as HTMLElement).closest('a, button, input')) return;
    const rail = railRef.current;
    if (!rail) return;
    drag.current = { x: event.clientX, left: rail.scrollLeft, moved: false };
    rail.setPointerCapture(event.pointerId);
  };

  const onPointerMove = (event: ReactPointerEvent<HTMLUListElement>) => {
    const state = drag.current;
    const rail = railRef.current;
    if (!state || !rail) return;
    const dx = event.clientX - state.x;
    if (Math.abs(dx) > 4) state.moved = true;
    rail.scrollLeft = state.left - dx;
  };

  const onPointerUp = (event: ReactPointerEvent<HTMLUListElement>) => {
    const rail = railRef.current;
    if (rail?.hasPointerCapture(event.pointerId)) rail.releasePointerCapture(event.pointerId);
    drag.current = null;
  };

  return (
    <div>
      <div className="flex items-center gap-5 pb-5">
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => go(index - 1)}
            disabled={atStart}
            aria-label="Previous project"
            className="play h-10 w-10 disabled:opacity-30"
          >
            <svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true">
              <path d="M10.5 3.5 5 8l5.5 4.5" stroke="currentColor" strokeWidth="1.3" fill="none" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </button>
          <button
            type="button"
            onClick={() => go(index + 1)}
            disabled={atEnd}
            aria-label="Next project"
            className="play h-10 w-10 disabled:opacity-30"
          >
            <svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true">
              <path d="m5.5 3.5 5.5 4.5-5.5 4.5" stroke="currentColor" strokeWidth="1.3" fill="none" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </button>
        </div>

        <p className="font-mono text-micro tracking-[0.18em] text-ink-3" role="status" aria-live="polite">
          <span className="text-ink">{String(index + 1).padStart(2, '0')}</span> / {String(projects.length).padStart(2, '0')}
        </p>

        <div className="relative hidden h-px flex-1 bg-line sm:block" aria-hidden="true">
          <span
            className="absolute inset-y-0 left-0 block bg-green transition-transform duration-2 ease-ease"
            style={{ width: `${100 / projects.length}%`, transform: `translateX(${index * 100}%)` }}
          />
        </div>

        <p className="hidden font-mono text-micro tracking-[0.14em] text-ink-3 sm:block">{hint}</p>
      </div>

      <ul
        ref={railRef}
        className="rail -mx-gut cursor-grab px-gut pb-2 active:cursor-grabbing"
        style={{ columnGap: 'clamp(1rem, 2vw, 1.75rem)' }}
        tabIndex={0}
        role="list"
        aria-label="Project cards. Use the arrow keys, the buttons above, or drag sideways."
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={onPointerUp}
        onPointerCancel={onPointerUp}
        onKeyDown={(event) => {
          if (event.key === 'ArrowRight') {
            event.preventDefault();
            go(index + 1);
          }
          if (event.key === 'ArrowLeft') {
            event.preventDefault();
            go(index - 1);
          }
          if (event.key === 'Home') {
            event.preventDefault();
            go(0);
          }
          if (event.key === 'End') {
            event.preventDefault();
            go(projects.length - 1);
          }
        }}
      >
        {projects.map((project, i) => (
          <li key={project.id} id={project.id} className="h-auto">
            <ProjectCard project={project} active={i === index} onOpenCase={onOpenCase} onOpenCover={onOpenCover} />
          </li>
        ))}
      </ul>
    </div>
  );
}
