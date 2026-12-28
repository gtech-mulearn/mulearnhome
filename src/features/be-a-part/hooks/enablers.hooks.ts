"use client";

import { useCallback, useEffect, useState } from "react";
import { fetchEnablersPage } from "../api/enablers.api";
import type { Enabler } from "../types/enablers.types";

export function useEnablers(perPage: number) {
  const [loaded, setLoaded] = useState<Enabler[]>([]);
  const [visibleCount, setVisibleCount] = useState(perPage);
  const [nextPage, setNextPage] = useState<number | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [hasError, setHasError] = useState(false);

  const loadPage = useCallback(
    async (page: number) => {
      setIsLoading(true);
      setHasError(false);
      try {
        const { data, pagination } = await fetchEnablersPage(page, perPage);
        const sorted = [...data].sort(
          (a, b) => Number(Boolean(b.profile_pic)) - Number(Boolean(a.profile_pic)),
        );
        setLoaded((prev) => {
          const known = new Set(prev.map(({ muid }) => muid));
          return [...prev, ...sorted.filter(({ muid }) => !known.has(muid))];
        });
        setNextPage(pagination.isNext ? page + 1 : null);
        setVisibleCount(page * perPage);
      } catch (error) {
        console.error("Failed to load enablers:", error);
        setHasError(true);
      } finally {
        setIsLoading(false);
      }
    },
    [perPage],
  );

  useEffect(() => {
    loadPage(1);
  }, [loadPage]);

  const showMore = () => {
    if (visibleCount < loaded.length) setVisibleCount((count) => count + perPage);
    else if (nextPage) loadPage(nextPage);
  };

  return {
    enablers: loaded.slice(0, visibleCount),
    isLoading,
    hasError,
    hasMore: visibleCount < loaded.length || nextPage !== null,
    isExpanded: visibleCount > perPage,
    showMore,
    retry: () => loadPage(nextPage ?? 1),
    showLess: () => setVisibleCount(perPage),
  };
}
