import { useEffect, useState } from 'react';
import type { ReportData } from '../types/report';

export function useReportData() {
  const [data, setData] = useState<ReportData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let active = true;
    fetch('/data/report_data.json')
      .then((res) => {
        if (!res.ok) {
          throw new Error(`Failed to load report data (${res.status})`);
        }
        return res.json() as Promise<ReportData>;
      })
      .then((json) => {
        if (active) {
          setData(json);
          setLoading(false);
        }
      })
      .catch((err: unknown) => {
        if (active) {
          setError(err instanceof Error ? err.message : 'Unable to load dataset');
          setLoading(false);
        }
      });

    return () => {
      active = false;
    };
  }, []);

  return { data, loading, error };
}
