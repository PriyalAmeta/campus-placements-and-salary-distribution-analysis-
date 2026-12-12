import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import { PixelCursor } from './components/PixelCursor';
import { useReportData } from './hooks/useReportData';
import { AcademicAnalysisPage } from './pages/AcademicAnalysisPage';
import { GroupsAnalysisPage } from './pages/GroupsAnalysisPage';
import { HomePage } from './pages/HomePage';
import { OverallAnalysisPage } from './pages/OverallAnalysisPage';
import { SalaryAnalysisPage } from './pages/SalaryAnalysisPage';

export default function App() {
  const { data, loading, error } = useReportData();

  if (loading) {
    return (
      <div className="min-h-screen bg-[#FFFFFF] flex items-center justify-center px-6">
        <p className="font-editorial-italic text-3xl text-[#0B0B0B]">
          Loading dataset...
        </p>
      </div>
    );
  }

  if (error || !data) {
    return (
      <div className="min-h-screen bg-[#FFFFFF] flex items-center justify-center px-6">
        <div className="max-w-md border-2 border-[#0B0B0B] p-6 space-y-2">
          <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#0B0B0B]">
            Dataset Error
          </p>
          <p className="text-sm font-medium text-[#111111]">
            {error ?? 'Could not load public/data/report_data.json.'}
          </p>
        </div>
      </div>
    );
  }

  return (
    <BrowserRouter>
      <PixelCursor />
      <Routes>
        <Route path="/" element={<HomePage data={data} />} />
        <Route path="/eda/overall" element={<OverallAnalysisPage data={data} />} />
        <Route path="/eda/groups" element={<GroupsAnalysisPage data={data} />} />
        <Route path="/eda/academics" element={<AcademicAnalysisPage data={data} />} />
        <Route path="/eda/salary" element={<SalaryAnalysisPage data={data} />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  );
}
