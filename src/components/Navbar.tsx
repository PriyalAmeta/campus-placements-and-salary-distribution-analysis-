import { useEffect, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';

export type ActiveSectionId = 'top' | 'data-intro' | 'data-cleaning' | 'eda-overview';

interface NavItem {
  id: ActiveSectionId;
  label: string;
}

const NAV_ITEMS: NavItem[] = [
  { id: 'top', label: 'Back to Top' },
  { id: 'data-intro', label: 'Data Introduction' },
  { id: 'data-cleaning', label: 'Data Cleaning' },
  { id: 'eda-overview', label: 'EDA' },
];

export function Navbar() {
  const location = useLocation();
  const navigate = useNavigate();
  const isHome = location.pathname === '/';
  const [activeId, setActiveId] = useState<ActiveSectionId>('data-intro');

  useEffect(() => {
    if (!isHome) return;

    const handleScroll = () => {
      const scrollY = window.scrollY;
      if (scrollY < window.innerHeight * 0.65) {
        setActiveId('top');
        return;
      }
      const sections: ActiveSectionId[] = ['data-intro', 'data-cleaning', 'eda-overview'];
      let current: ActiveSectionId = 'data-intro';
      for (const secId of sections) {
        const el = document.getElementById(secId);
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= 160) {
            current = secId;
          }
        }
      }
      setActiveId(current);
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [isHome]);

  const handleNavClick = (id: ActiveSectionId) => {
    if (!isHome) {
      navigate('/', { state: { scrollTo: id } });
      return;
    }

    if (id === 'top') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }

    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <header className="sticky top-0 z-50 w-full bg-[#E2FF00] border-y border-[#0B0B0B]">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 h-14 flex items-center justify-between gap-4">
        <button
          type="button"
          onClick={() => handleNavClick('top')}
          className="bg-[#0B0B0B] text-white px-4 py-2 rounded-[4px] flex items-center gap-2 text-xs font-bold tracking-[0.1em] uppercase whitespace-nowrap shrink-0 hover:bg-[#1E1E1E] transition-colors cursor-pointer"
        >
          <span className="inline-block w-2 h-2 bg-[#E2FF00] rotate-45 shrink-0" aria-hidden="true" />
          <span>PLACEMENT REPORT</span>
        </button>

        <nav aria-label="Primary navigation" className="hidden md:flex items-center gap-7 lg:gap-10">
          {NAV_ITEMS.map((item) => {
            const isActive = isHome ? activeId === item.id : item.id === 'eda-overview';
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleNavClick(item.id)}
                className={`text-[13.5px] font-bold whitespace-nowrap shrink-0 transition-all cursor-pointer py-1 border-b-2 ${
                  isActive
                    ? 'text-[#0B0B0B] border-[#0B0B0B]'
                    : 'text-[#0B0B0B]/85 border-transparent hover:text-[#0B0B0B] hover:border-[#0B0B0B]/50'
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </nav>

        <button
          type="button"
          onClick={() => handleNavClick('eda-overview')}
          className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-[4px] bg-[#0B0B0B] text-[#E2FF00] text-[12px] font-bold hover:bg-[#222222] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
        >
          <span>View EDA</span>
          <span aria-hidden="true">→</span>
        </button>
      </div>

      {/* Compact mobile navigation row */}
      <nav
        aria-label="Mobile navigation"
        className="md:hidden border-t border-[#0B0B0B]/25 px-4 py-2 flex items-center justify-between gap-4 overflow-x-auto"
      >
        {NAV_ITEMS.map((item) => {
          const isActive = isHome ? activeId === item.id : item.id === 'eda-overview';
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => handleNavClick(item.id)}
              className={`text-[12px] font-bold whitespace-nowrap shrink-0 px-1 py-0.5 border-b-2 cursor-pointer ${
                isActive ? 'text-[#0B0B0B] border-[#0B0B0B]' : 'text-[#0B0B0B]/80 border-transparent'
              }`}
            >
              {item.label}
            </button>
          );
        })}
      </nav>
    </header>
  );
}
