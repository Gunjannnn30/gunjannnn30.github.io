import { useEffect, useState } from 'react';
import { mailto, resumeHref } from '../data/site';

export function MobileBar() {
  const [show, setShow] = useState(false);

  useEffect(() => {
    const onScroll = () => setShow(window.scrollY > 620);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <div
      className="mobile-bar fixed inset-x-0 bottom-0 z-30 flex gap-3 border-t border-line bg-[rgba(7,8,11,0.92)] px-4 py-3 backdrop-blur-xl md:hidden"
      data-show={show}
    >
      <a href={mailto} className="btn btn--solid flex-1 justify-center">
        Email me
      </a>
      <a href={resumeHref} className="btn flex-1 justify-center">
        Résumé
      </a>
    </div>
  );
}
