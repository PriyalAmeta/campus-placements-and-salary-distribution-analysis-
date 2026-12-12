import { useEffect, useState } from 'react';

export interface SubtopicNavItem {
  id: string;
  label: string;
}

interface LeftSubtopicNavProps {
  items: SubtopicNavItem[];
  title?: string;
}

export function LeftSubtopicNav({ items, title = 'Jump to Topic' }: LeftSubtopicNavProps) {
  const [activeId, setActiveId] = useState<string>(items[0]?.id ?? '');
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      let current = items[0]?.id ?? '';
      for (const item of items) {
        const el = document.getElementById(item.id);
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= 160) {
            current = item.id;
          }
        }
      }
      setActiveId(current);
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [items]);

  const scrollToTopic = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
    setMobileOpen(false);
  };

  return (
    <>
      {/* Desktop compact left-side vertical navigation menu (positioned middle-left via sticky rail) */}
      <aside
        aria-label={title}
        className="hidden lg:block w-52 shrink-0 self-start sticky top-28 border border-neutral-300 bg-[#FAF9F6] p-4"
      >
        <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#262626] pb-2.5 mb-2.5 border-b border-neutral-300">
          {title}
        </p>
        <nav className="flex flex-col space-y-1">
          {items.map((item, idx) => {
            const isActive = activeId === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => scrollToTopic(item.id)}
                className={`text-left px-2.5 py-2 text-[13px] font-bold transition-colors cursor-pointer border-l-2 ${
                  isActive
                    ? 'bg-[#E2FF00] text-[#0B0B0B] border-[#0B0B0B]'
                    : 'text-[#1A1A1A] border-transparent hover:bg-white hover:border-neutral-400'
                }`}
              >
                <span className="font-mono text-[11px] mr-1.5">{idx + 1}.</span>
                {item.label}
              </button>
            );
          })}
        </nav>
      </aside>

      {/* Mobile / Tablet compact collapsible horizontal navigation bar */}
      <div className="lg:hidden sticky top-14 z-30 bg-[#FAF9F6] border border-neutral-300 mb-8 p-2.5">
        <div className="flex items-center justify-between gap-2">
          <span className="text-xs font-bold uppercase tracking-[0.1em] text-[#0B0B0B]">
            {title}
          </span>
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="text-xs font-bold px-2.5 py-1 border border-[#0B0B0B] bg-white text-[#0B0B0B] cursor-pointer"
          >
            {mobileOpen ? 'Hide Menu' : 'Topics ▾'}
          </button>
        </div>

        <nav
          className={`${mobileOpen ? 'flex' : 'hidden sm:flex'} flex-wrap gap-1.5 pt-2.5 mt-2 border-t border-neutral-300`}
        >
          {items.map((item, idx) => {
            const isActive = activeId === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => scrollToTopic(item.id)}
                className={`px-2.5 py-1 text-xs font-bold border cursor-pointer ${
                  isActive
                    ? 'bg-[#E2FF00] text-[#0B0B0B] border-[#0B0B0B]'
                    : 'bg-white text-[#1A1A1A] border-neutral-300'
                }`}
              >
                {idx + 1}. {item.label}
              </button>
            );
          })}
        </nav>
      </div>
    </>
  );
}
