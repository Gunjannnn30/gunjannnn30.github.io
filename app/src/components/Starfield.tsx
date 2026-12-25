import { lazy, Suspense, useEffect, useState } from 'react';
import { useReducedMotion } from '../hooks/useReducedMotion';

/* The 3D field loads after the page paints, so a phone gets the poster first. */
const StarScene = lazy(() => import('./StarScene'));

function readLowPower(): boolean {
  const cores = navigator.hardwareConcurrency ?? 8;
  const memory = (navigator as Navigator & { deviceMemory?: number }).deviceMemory ?? 8;
  return cores <= 4 || memory <= 4 || window.innerWidth < 640;
}

export function Starfield() {
  const reduced = useReducedMotion();
  const [still, setStill] = useState(() => typeof window === 'undefined' || readLowPower());
  const [supported] = useState(() => {
    if (typeof window === 'undefined') return false;
    try {
      const canvas = document.createElement('canvas');
      return Boolean(canvas.getContext('webgl2') ?? canvas.getContext('webgl'));
    } catch {
      return false;
    }
  });
  const [paused, setPaused] = useState(false);
  const [ratio] = useState(() => Math.min(window.devicePixelRatio || 1, 1.75));

  useEffect(() => {
    if (reduced) setStill(true);
  }, [reduced]);

  useEffect(() => {
    const onVisibility = () => setPaused(document.hidden);
    document.addEventListener('visibilitychange', onVisibility);
    return () => document.removeEventListener('visibilitychange', onVisibility);
  }, []);

  const live = supported && !still && !reduced;

  return (
    <div className="space" aria-hidden="true">
      <picture>
        <source media="(max-width: 640px)" srcSet="/space-poster-mobile.webp" />
        <img src="/space-poster.webp" alt="" decoding="async" fetchPriority="high" />
      </picture>
      {live ? (
        <Suspense fallback={null}>
          <StarScene ratio={ratio} paused={paused} onSlow={() => setStill(true)} />
        </Suspense>
      ) : null}
      <div className="space-scrim" />
      <div className="space-grain" />
    </div>
  );
}
