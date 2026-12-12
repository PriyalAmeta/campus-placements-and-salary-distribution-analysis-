import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { DataCleaning } from '../components/DataCleaning';
import { DataIntroduction } from '../components/DataIntroduction';
import { EdaOverview } from '../components/EdaOverview';
import { Hero } from '../components/Hero';
import { Navbar, type ActiveSectionId } from '../components/Navbar';
import { SectionReveal } from '../components/SectionReveal';
import type { ReportData } from '../types/report';

interface HomePageProps {
  data: ReportData;
}

export function HomePage({ data }: HomePageProps) {
  const location = useLocation();

  useEffect(() => {
    const state = location.state as { scrollTo?: ActiveSectionId; restoreScroll?: boolean } | null;

    if (state?.restoreScroll) {
      const saved = sessionStorage.getItem('edaReturnScrollY');
      if (saved) {
        const y = Number(saved);
        if (!Number.isNaN(y)) {
          requestAnimationFrame(() =>
            window.scrollTo({ top: y, behavior: 'instant' as ScrollBehavior }),
          );
        }
        sessionStorage.removeItem('edaReturnScrollY');
        return;
      }
      const edaEl = document.getElementById('eda-overview');
      if (edaEl) {
        requestAnimationFrame(() => edaEl.scrollIntoView({ behavior: 'auto', block: 'start' }));
        return;
      }
    }

    if (state?.scrollTo) {
      if (state.scrollTo === 'top') {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      } else {
        const el = document.getElementById(state.scrollTo);
        if (el) {
          requestAnimationFrame(() => el.scrollIntoView({ behavior: 'smooth', block: 'start' }));
        }
      }
    }
  }, [location.state]);

  return (
    <div className="min-h-screen flex flex-col bg-[#FFFFFF]">
      <Hero />
      <Navbar />
      <main className="flex-1 overflow-x-hidden">
        <SectionReveal>
          <DataIntroduction data={data} />
        </SectionReveal>
        <SectionReveal>
          <DataCleaning />
        </SectionReveal>
        <SectionReveal>
          <EdaOverview data={data} />
        </SectionReveal>
      </main>
      <footer className="border-t border-[#0B0B0B] bg-[#FAF9F6] py-7">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 flex items-center justify-between">
          <p className="font-bold text-sm text-[#0B0B0B]">
            Campus Placements and Salary Distribution Analysis
          </p>
        </div>
      </footer>
    </div>
  );
}
