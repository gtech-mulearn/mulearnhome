"use client";

import { type ReactNode, useMemo } from "react";
import { LandingStatsContext } from "../hooks/stats.hooks";
import type { Counts } from "../types/stats.types";

export function LandingStatsProvider({
  counts,
  asOf,
  children,
}: {
  counts: Counts | null;
  asOf: string | null;
  children: ReactNode;
}) {
  const value = useMemo(() => ({ counts, asOf, hasError: false }), [counts, asOf]);
  return <LandingStatsContext value={value}>{children}</LandingStatsContext>;
}
