import { ArrowLeft, ArrowRight } from 'lucide-react';
import { useEffect, type ReactNode } from 'react';
import { useNavigate } from 'react-router-dom';
import { Navbar } from '../Navbar';
import { LeftSubtopicNav, type SubtopicNavItem } from './LeftSubtopicNav';

interface EdaReportLayoutProps {
  moduleIndex: number;
  pageTitle: string;
  subtitle?: string;
  leftNavItems?: SubtopicNavItem[];
  children: ReactNode;
}

const SIMPLE_EDA_MODULES = [
  { label: 'A – Placement Distribution', route: '/eda/overall' },
  { label: 'B – Placement Across Student Groups', route: '/eda/groups' },
  { label: 'C – Academic Performance', route: '/eda/academics' },
  { label: 'D – Salary Analysis', route: '/eda/salary' },
];

export function EdaReportLayout({
  moduleIndex,
  pageTitle,
  subtitle,
  leftNavItems,
  children,
}: EdaReportLayoutProps) {
  const navigate = useNavigate();
  const prev = moduleIndex > 0 ? SIMPLE_EDA_MODULES[moduleIndex - 1] : null;
  const next = moduleIndex < SIMPLE_EDA_MODULES.length - 1 ? SIMPLE_EDA_MODULES[moduleIndex + 1] : null;

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
  }, [moduleIndex]);

  const handleBackToEda = () => {
    navigate('/', { state: { restoreScroll: true, scrollTo: 'eda-overview' } });
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#FFFFFF]">
      <Navbar />

      <main className="flex-1 max-w-[1440px] w-full mx-auto px-5 sm:px-8 lg:px-12 py-8 sm:py-12">
        {/* Top Back & Module Switcher Strip */}
        <div className="flex flex-wrap items-center justify-between gap-4 pb-6 border-b border-neutral-300">
          <button
            type="button"
            onClick={handleBackToEda}
            className="inline-flex items-center gap-2 px-4 py-2 border-2 border-[#0B0B0B] bg-white text-xs font-bold uppercase tracking-[0.1em] text-[#0B0B0B] hover:bg-[#E2FF00] transition-colors cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to EDA Overview</span>
          </button>

          <div className="flex flex-wrap items-center gap-2">
            {SIMPLE_EDA_MODULES.map((mod, idx) => (
              <button
                key={mod.route}
                type="button"
                onClick={() => navigate(mod.route)}
                className={`px-3 py-1.5 text-xs font-bold border transition-colors cursor-pointer ${
                  idx === moduleIndex
                    ? 'bg-[#0B0B0B] text-[#E2FF00] border-[#0B0B0B]'
                    : 'bg-[#FAF9F6] text-[#111111] border-neutral-300 hover:border-[#0B0B0B]'
                }`}
              >
                {mod.label}
              </button>
            ))}
          </div>
        </div>

        {/* Clean Module Title Header (immediately above graphs) */}
        <header className="py-8 border-b-2 border-[#0B0B0B] mb-10 space-y-2">
          <h1 className="font-report-heading text-4xl sm:text-5xl leading-[1.05]">
            {pageTitle}
          </h1>
          {subtitle && (
            <p className="text-[16px] font-medium text-[#1A1A1A]">{subtitle}</p>
          )}
        </header>

        {/* Report Body (with optional unobtrusive left-side navigation menu) */}
        {leftNavItems && leftNavItems.length > 0 ? (
          <div className="flex flex-col lg:flex-row gap-8 lg:gap-10 items-start">
            <LeftSubtopicNav items={leftNavItems} />
            <div className="flex-1 min-w-0 w-full space-y-14">{children}</div>
          </div>
        ) : (
          <div className="space-y-14">{children}</div>
        )}

        {/* Bottom Prev / Back to EDA / Next Pagination */}
        <nav
          aria-label="EDA module navigation"
          className="mt-16 pt-8 border-t-2 border-[#0B0B0B] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4"
        >
          {prev ? (
            <button
              type="button"
              onClick={() => navigate(prev.route)}
              className="inline-flex items-center gap-2 px-4 py-2.5 border border-[#0B0B0B] bg-[#FAF9F6] text-xs font-bold text-[#0B0B0B] hover:bg-[#E2FF00] transition-colors cursor-pointer"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Previous: {prev.label}</span>
            </button>
          ) : (
            <button
              type="button"
              onClick={handleBackToEda}
              className="inline-flex items-center gap-2 px-4 py-2.5 border border-[#0B0B0B] bg-[#FAF9F6] text-xs font-bold text-[#0B0B0B] hover:bg-[#E2FF00] transition-colors cursor-pointer"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Back to EDA Overview</span>
            </button>
          )}

          {next && (
            <button
              type="button"
              onClick={() => navigate(next.route)}
              className="inline-flex items-center gap-2 px-4 py-2.5 bg-[#0B0B0B] text-[#E2FF00] text-xs font-bold hover:bg-[#222222] transition-colors cursor-pointer"
            >
              <span>Next: {next.label}</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          )}
        </nav>
      </main>
    </div>
  );
}
