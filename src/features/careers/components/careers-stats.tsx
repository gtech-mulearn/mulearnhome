"use client";

import { StatsNote, StatTile } from "@/components/sections";
import { StatsLoader } from "@/shared/components/stats-loader";
import { manualStats } from "@/shared/data/manual-stats.data";
import { useLandingStats } from "@/shared/hooks/stats.hooks";
import { getCompanyCount } from "@/shared/utils/stats.utils";

/** `hiringCalls`: open + closed Career Lab postings; null while loading, "error" if either request failed. */
export function CareersStats({ hiringCalls }: { hiringCalls: number | "error" | null }) {
  const { counts, hasError } = useLandingStats();

  if (hasError) {
    return null;
  }

  if (!counts) {
    return <StatsLoader count={3} className="grid-cols-3 md:grid-cols-3" />;
  }

  return (
    <div>
      <StatsNote
        metrics={["companies", "hiringCalls"]}
        dated={[{ label: "Hired Candidates", updatedOn: manualStats.hiredCandidates.updatedOn }]}
        className="mb-4 lg:text-left"
      />
      <div className="grid grid-cols-3 gap-4 sm:gap-6">
        <StatTile
          variant="plain"
          value={manualStats.hiredCandidates.value}
          suffix="+"
          label="Hired Candidates"
        />
        <StatTile variant="plain" value={getCompanyCount(counts)} label="Companies" />
        <StatTile
          variant="plain"
          value={typeof hiringCalls === "number" ? hiringCalls : "—"}
          label="Hiring Calls"
        />
      </div>
    </div>
  );
}
