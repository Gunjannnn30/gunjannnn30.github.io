import { useEffect, useState } from 'react';

/** Marks the section the reader is inside, so the nav can follow. */
export function useActiveSection(ids: readonly string[]): string {
  const [active, setActive] = useState('');

  useEffect(() => {
    const marks = ids
      .map((id) => ({ id, el: document.getElementById(id) }))
      .filter((m): m is { id: string; el: HTMLElement } => Boolean(m.el));
    if (!marks.length) return;

    const pick = () => {
      const y = window.scrollY + window.innerHeight * 0.32;
      let current = '';
      for (const m of marks) {
        if (m.el.offsetTop <= y) current = m.id;
      }
      if (window.scrollY + window.innerHeight >= document.body.scrollHeight - 4) {
        current = marks[marks.length - 1].id;
      }
      setActive(current);
    };

    pick();
    window.addEventListener('scroll', pick, { passive: true });
    window.addEventListener('resize', pick, { passive: true });
    return () => {
      window.removeEventListener('scroll', pick);
      window.removeEventListener('resize', pick);
    };
  }, [ids]);

  return active;
}
