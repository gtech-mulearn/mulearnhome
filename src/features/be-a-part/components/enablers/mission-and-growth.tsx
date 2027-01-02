"use client";

import { Section, SectionHeading, StatPanel, StatsNote, StatTile } from "@/components/sections";
import { StatsLoader } from "@/shared/components/stats-loader";
import { useLandingStats } from "@/shared/hooks/stats.hooks";
import { getCollegeCount, getEnablerCount, getMentorCount } from "@/shared/utils/stats.utils";
import { EnablersList } from "./enablers-list";

export function MissionAndGrowth() {
  const { counts, hasError } = useLandingStats();

  return (
    <Section>
      <SectionHeading
        title={
          <>
            Our <span className="text-brand-blue">mission</span> &amp;{" "}
            <span className="text-brand-blue">growth</span>
          </>
        }
        description="The institutions and people behind µLearn's campus network."
      />
      <StatsNote metrics={["colleges", "enablers", "mentors"]} className="mt-4" />

      <StatPanel className="mt-12 empty:hidden">
        {!hasError &&
          (counts ? (
            <div className="grid gap-4 sm:grid-cols-3">
              <StatTile value={getCollegeCount(counts)} label="Colleges" />
              <StatTile value={getEnablerCount(counts)} label="Enablers" />
              <StatTile value={getMentorCount(counts)} label="Mentors" />
            </div>
          ) : (
            <StatsLoader count={3} className="grid-cols-1 sm:grid-cols-3 gap-4" />
          ))}

        <EnablersList />
      </StatPanel>
    </Section>
  );
}
