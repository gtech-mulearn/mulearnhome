import type { ReactNode } from "react";
import { fetchLandingStats } from "../api/landing-stats.api";
import { LandingStatsProvider } from "./landing-stats-provider";

export async function LandingStats({ children }: { children: ReactNode }) {
  const stats = await fetchLandingStats();
  return (
    <LandingStatsProvider counts={stats?.counts ?? null} asOf={stats?.asOf ?? null}>
      {children}
    </LandingStatsProvider>
  );
}
