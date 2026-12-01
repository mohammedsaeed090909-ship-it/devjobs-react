import { useCallback, useEffect, useState } from "react";
import type { Job, JobsResponse } from "../types/job";

interface Result {
  key: string;
  jobs: Job[];
  page: number;
  totalCount: number;
  error: string | null;
}

export function useJobs(q: string, seniority: string) {
  const key = `${q}|${seniority}`;
  const [result, setResult] = useState<Result | null>(null);
  const [loadingMore, setLoadingMore] = useState(false);

  const fetchPage = useCallback(
    async (page: number, signal?: AbortSignal) => {
    const params = new URLSearchParams({ sort: "recent", page: String(page) });
    if (q) params.set("q", q);
    if (seniority) params.set("seniority", seniority);const response = await fetch(`/api/jobs/search?${params}`, { signal });
    if (!response.ok) throw new Error("Failed to fetch jobs");
    return (await response.json()) as JobsResponse;
    },
    [q, seniority]
  );

  // أول تحميل، وكل ما البحث أو الفلتر يتغير
  useEffect(() => {
    const controller = new AbortController();

    fetchPage(1, controller.signal)
      .then((data) =>
        setResult({
          key,
          jobs: data.jobs,
          page: 1,
          totalCount: data.totalCount,
          error: null,
        })
      )
      .catch((e: Error) => {
        if (e.name === "AbortError") return;
        setResult({ key, jobs: [], page: 1, totalCount: 0, error: e.message });
      });

    return () => controller.abort();
  }, [fetchPage, key]);

  const isCurrent = result?.key === key;
  const loading = !isCurrent;
  const jobs = isCurrent ? result.jobs : [];
  const error = isCurrent ? result.error : null;
  const totalCount = isCurrent ? result.totalCount : 0;

  const loadMore = useCallback(async () => {
    if (!result || result.key !== key || loadingMore) return;
    setLoadingMore(true);
    try {
      const data = await fetchPage(result.page + 1);
      setResult((prev) => {
        if (!prev || prev.key !== key) return prev;
        const seen = new Set(prev.jobs.map((j) => j.guid));
        return {
          ...prev,
          page: prev.page + 1,
          jobs: [...prev.jobs, ...data.jobs.filter((j) => !seen.has(j.guid))],
        };
      });
    } catch (e) {
      setResult((prev) => (prev ? { ...prev, error: (e as Error).message } : prev));
    } finally {
      setLoadingMore(false);
    }
  }, [fetchPage, key, result, loadingMore]);

  return {
    jobs,
    loading,
    loadingMore,
    error,
    hasMore: jobs.length > 0 && jobs.length < totalCount,
    loadMore,
  };
}