import { useEffect, useState } from 'react';
import { mailto, nav } from '../data/site';
import { useActiveSection } from '../hooks/useActiveSection';

const ids = nav.map((item) => item.id);

export function Nav() {
  const active = useActiveSection(ids);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [open]);

  return (
    <header className="sticky top-0 z-40 border-b border-line bg-[rgba(7,8,11,0.72)] backdrop-blur-xl">
      <div className="shell flex h-16 items-center gap-6">
        <a href="#top" className="flex items-baseline gap-2" aria-label="Gunjan Jain, back to top">
          <span className="font-serif text-[1.0625rem] tracking-tight">Gunjan Jain</span>
          <span className="hidden font-mono text-micro uppercase tracking-[0.18em] text-ink-3 sm:inline">
            / portfolio
          </span>
        </a>

        <nav aria-label="Main navigation" className="ml-auto hidden items-center gap-7 md:flex">
          {nav.map((item) => (
            <a key={item.id} href={`#${item.id}`} className="nav-link" data-on={active === item.id}>
              {item.label}
            </a>
          ))}
        </nav>

        <a
          href={mailto}
          className="ml-auto hidden h-9 items-center gap-2 rounded-full border border-line-2 px-4 text-sm text-ink transition-colors duration-2 ease-ease hover:border-green hover:text-green md:ml-0 md:flex"
        >
          Email me
          <span aria-hidden="true">↗</span>
        </a>

        <button
          type="button"
          className="ml-auto flex h-10 w-10 items-center justify-center md:hidden"
          aria-expanded={open}
          aria-controls="mobile-nav"
          aria-label={open ? 'Close navigation' : 'Open navigation'}
          onClick={() => setOpen((value) => !value)}
        >
          <span className="relative block h-3 w-5" aria-hidden="true">
            <span
              className="absolute left-0 block h-px w-full bg-ink transition-transform duration-2 ease-ease"
              style={{ top: open ? '50%' : 0, transform: open ? 'rotate(45deg)' : 'none' }}
            />
            <span
              className="absolute left-0 block h-px w-full bg-ink transition-opacity duration-1 ease-ease"
              style={{ top: '50%', opacity: open ? 0 : 1 }}
            />
            <span
              className="absolute left-0 block h-px w-full bg-ink transition-transform duration-2 ease-ease"
              style={{ bottom: open ? '50%' : 0, transform: open ? 'rotate(-45deg)' : 'none' }}
            />
          </span>
        </button>
      </div>

      <div
        id="mobile-nav"
        className={`fixed inset-x-0 top-16 z-40 origin-top border-b border-line bg-[rgba(6,7,11,0.97)] backdrop-blur-xl transition-all duration-2 ease-ease md:hidden ${
          open ? 'pointer-events-auto opacity-100' : 'pointer-events-none -translate-y-2 opacity-0'
        }`}
        hidden={!open}
      >
        <nav aria-label="Sections" className="shell flex flex-col py-6">
          {nav.map((item, index) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              onClick={() => setOpen(false)}
              className="flex items-baseline gap-4 border-b border-line py-4 font-serif text-t3 text-ink last:border-0"
            >
              <span className="font-mono text-micro tracking-[0.18em] text-ink-3">
                {String(index + 1).padStart(2, '0')}
              </span>
              {item.label}
            </a>
          ))}
          <a href={mailto} onClick={() => setOpen(false)} className="mt-6 btn btn--solid w-full justify-center">
            Email me
          </a>
        </nav>
      </div>
    </header>
  );
}
