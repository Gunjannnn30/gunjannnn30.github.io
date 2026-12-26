import { useCallback, useMemo, useRef, useState } from 'react';
import { caseStudies, historySheet, quickSheet } from './data/caseStudies';
import { projects } from './data/projects';
import { contributionYear } from './data/contributions';
import { Contact } from './components/Contact';
import { CoverLightbox } from './components/CoverLightbox';
import { Contributions } from './components/Contributions';
import { Experience } from './components/Experience';
import { Hero } from './components/Hero';
import { MobileBar } from './components/MobileBar';
import { Nav } from './components/Nav';
import { Sheet } from './components/Sheet';
import { Starfield } from './components/Starfield';
import { WorkSection } from './components/WorkSection';
import { Writing } from './components/Writing';

const TITLES: Record<string, string> = { history: 'Full work history', quick: '30-second version' };

export default function App() {
  const [contribution, setContribution] = useState<{ total: number | null; year: number }>({
    total: null,
    year: contributionYear,
  });
  const [openSheet, setOpenSheet] = useState<string | null>(null);
  const [coverIndex, setCoverIndex] = useState<number | null>(null);
  const coverTrigger = useRef<HTMLElement | null>(null);

  const openCover = useCallback((id: string, trigger: HTMLElement) => {
    const index = projects.filter((project) => project.cover).findIndex((project) => project.id === id);
    if (index < 0) return;
    coverTrigger.current = trigger;
    setCoverIndex(index * 2);
  }, []);

  const closeCover = useCallback(() => {
    const trigger = coverTrigger.current;
    setCoverIndex(null);
    window.requestAnimationFrame(() => trigger?.focus({ preventScroll: true }));
  }, []);

  const onTotal = useCallback((total: number, year: number) => {
    setContribution((prev) => (prev.total === total && prev.year === year ? prev : { total, year }));
  }, []);

  const sheetHtml = useMemo(() => {
    if (!openSheet) return null;
    if (openSheet === 'history') return historySheet;
    if (openSheet === 'quick') return quickSheet;
    return caseStudies[openSheet] ?? null;
  }, [openSheet]);

  const label = openSheet ? TITLES[openSheet] ?? 'Case file' : 'Sheet';
  const archForSheet = useMemo(() => {
    if (!openSheet || !openSheet.startsWith('case-')) return null;
    const project = projects.find((item) => item.caseId === openSheet);
    return project ? `/arch-${project.id}.svg` : null;
  }, [openSheet]);

  return (
    <>
      <Starfield />
      <div className="relative z-10">
        <Nav />
        <main>
          <Hero contribution={contribution} onOpenQuick={() => setOpenSheet('quick')} />
          <WorkSection onOpenCase={setOpenSheet} onOpenCover={openCover} />
          <Contributions onTotal={onTotal} />
          <Experience onOpenHistory={() => setOpenSheet('history')} />
          <Writing />
          <Contact />
        </main>
      </div>
      <MobileBar />
      <Sheet html={sheetHtml} label={label} arch={archForSheet} onClose={() => setOpenSheet(null)} />
      <CoverLightbox index={coverIndex} onClose={closeCover} onIndex={setCoverIndex} />
    </>
  );
}
