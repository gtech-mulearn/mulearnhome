"use client";

import { AnimatedCounter, StatsLoader, useLandingStats } from "@/shared";

/** `hiringCalls`: open + closed Career Lab postings; null while loading, "error" if either request failed. */
export function CareersStats({ hiringCalls }: { hiringCalls: number | "error" | null }) {
  const { counts, hasError } = useLandingStats();

  if (hasError) {
    return null;
  }

  // Wait for both sources so every counter animates once with its final value.
  if (!counts || hiringCalls === null) {
    return <StatsLoader count={3} className="grid-cols-3 justify-start" />;
  }

  const companyCount =
    counts.org_type_counts?.find((o) => o.org_type === "Company")?.org_count ?? 0;
  const hiredCandidates = 1222; // Static: no API provides a hired-candidates count yet.

  return (
    <div className="mt-4 sm:mt-6 flex flex-wrap justify-center lg:justify-start gap-6">
      <div className="flex flex-col items-center lg:items-start">
        <span className="text-[1.6rem] md:text-[2rem] font-semibold text-mulearn">
          <AnimatedCounter end={hiredCandidates} duration={2.5} separator="," />+
        </span>
        <span className="text-base">Hired Candidates</span>
      </div>
      <div className="flex flex-col items-center lg:items-start">
        <span className="text-[1.6rem] md:text-[2rem] font-semibold text-mulearn">
          <AnimatedCounter end={companyCount} duration={2.5} separator="," />+
        </span>
        <span className="text-base">Companies</span>
      </div>
      <div className="flex flex-col items-center lg:items-start">
        <span className="text-[1.6rem] md:text-[2rem] font-semibold text-mulearn">
          {hiringCalls === "error" ? (
            "—"
          ) : (
            <>
              <AnimatedCounter end={hiringCalls} duration={2.5} separator="," />+
            </>
          )}
        </span>
        <span className="text-base">Hiring Calls</span>
      </div>
    </div>
  );
}
