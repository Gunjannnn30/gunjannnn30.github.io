import { useEffect, useRef } from 'react';
import { projects } from '../data/projects';

const covers = projects.filter((project) => project.cover);

type Props = {
  index: number | null;
  onClose: () => void;
  onIndex: (index: number) => void;
};

export function CoverLightbox({ index, onClose, onIndex }: Props) {
  const panelRef = useRef<HTMLDivElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const open = index !== null;

  useEffect(() => {
    if (!open) return;
    closeRef.current?.focus({ preventScroll: true });
    const previous = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = previous;
    };
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        onClose();
        return;
      }
      if (event.key === 'ArrowRight') {
        event.preventDefault();
        onIndex(((index as number) + 1) % covers.length);
        return;
      }
      if (event.key === 'ArrowLeft') {
        event.preventDefault();
        onIndex(((index as number) - 1 + covers.length) % covers.length);
        return;
      }
      if (event.key !== 'Tab') return;
      const panel = panelRef.current;
      if (!panel) return;
      const focusable = Array.from(
        panel.querySelectorAll<HTMLElement>('button, [href], [tabindex]:not([tabindex="-1"])'),
      ).filter((node) => !node.hasAttribute('disabled'));
      if (!focusable.length) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      } else if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      }
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [index, onClose, onIndex, open]);

  if (!open) return null;
  const project = covers[index as number];

  return (
    <div
      className="fixed inset-0 z-50 flex flex-col bg-[rgba(3,4,8,0.9)] backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-label={`${project.title} cover`}
      onClick={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <div className="flex items-center justify-between gap-4 px-[var(--gut)] py-4">
        <p className="font-mono text-micro uppercase tracking-[0.16em] text-ink-3">
          <span className="text-ink">{project.num}</span> / {String(covers.length).padStart(2, '0')} · {project.title}
        </p>
        <button
          ref={closeRef}
          type="button"
          onClick={onClose}
          aria-label="Close cover"
          className="sheet-close"
        >
          <svg width="14" height="14" viewBox="0 0 14 14" aria-hidden="true">
            <path d="M2 2l10 10M12 2L2 12" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
          </svg>
        </button>
      </div>

      <div ref={panelRef} className="relative flex min-h-0 flex-1 items-center justify-center gap-0 px-2 pb-6 sm:gap-4 sm:px-[var(--gut)]">
        <button
          type="button"
          onClick={() => onIndex(((index as number) - 1 + covers.length) % covers.length)}
          aria-label="Previous cover"
          className="play absolute left-1 top-1/2 z-10 h-11 w-11 -translate-y-1/2 bg-[rgba(6,8,12,0.72)] backdrop-blur-sm sm:static sm:translate-y-0 sm:bg-transparent sm:backdrop-blur-none"
        >
          <svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true">
            <path d="M10.5 3.5 5 8l5.5 4.5" stroke="currentColor" strokeWidth="1.3" fill="none" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </button>

        <figure className="flex min-h-0 w-full max-w-[min(68rem,100%)] flex-1 items-center justify-center sm:w-auto">
          <img
            key={project.id}
            src={project.cover as string}
            alt={project.coverAlt}
            className="max-h-[calc(100vh-11rem)] w-full max-w-full object-contain sm:w-auto"
          />
        </figure>

        <button
          type="button"
          onClick={() => onIndex(((index as number) + 1) % covers.length)}
          aria-label="Next cover"
          className="play absolute right-1 top-1/2 z-10 h-11 w-11 -translate-y-1/2 bg-[rgba(6,8,12,0.72)] backdrop-blur-sm sm:static sm:translate-y-0 sm:bg-transparent sm:backdrop-blur-none"
        >
          <svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true">
            <path d="m5.5 3.5 5.5 4.5-5.5 4.5" stroke="currentColor" strokeWidth="1.3" fill="none" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </button>
      </div>
    </div>
  );
}
