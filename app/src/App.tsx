import { useCallback, useMemo, useState } from 'react';
import { caseStudies, historySheet, quickSheet } from './data/caseStudies';
import { contributionFallback } from './data/contributions';
import { Contact } from './components/Contact';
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
  const [contribution, setContribution] = useState({
    total: contributionFallback.total,
    year: contributionFallback.year,
  });
  const [openSheet, setOpenSheet] = useState<string | null>(null);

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

  return (
    <>
      <Starfield />
      <div className="relative z-10">
        <Nav />
        <main>
          <Hero contribution={contribution} onOpenQuick={() => setOpenSheet('quick')} />
          <WorkSection onOpenCase={setOpenSheet} />
          <Contributions onTotal={onTotal} />
          <Experience onOpenHistory={() => setOpenSheet('history')} />
          <Writing />
          <Contact />
        </main>
      </div>
      <MobileBar />
      <Sheet html={sheetHtml} label={label} onClose={() => setOpenSheet(null)} />
    </>
  );
}
