"use client";

import { Section, SectionHeading, StatPanel, StatsNote, StatTile } from "@/components/sections";
import { StatsLoader } from "@/shared/components/stats-loader";
import { manualStats } from "@/shared/data/manual-stats.data";
import { useLandingStats } from "@/shared/hooks/stats.hooks";
import {
  getKarmaCount,
  getLearningCircleCount,
  getMemberCount,
  getProofOfWorkCount,
} from "@/shared/utils/stats.utils";

export function Mission() {
  const { counts, hasError } = useLandingStats();

  if (hasError) {
    return null;
  }

  return (
    <Section>
      <SectionHeading
        title={
          <>
            Our <span className="text-brand-blue">Mission</span> &{" "}
            <span className="text-brand-blue">Growth</span>
          </>
        }
      />
      <StatsNote
        metrics={["members", "learningCircles", "karma", "proofsOfWork"]}
        dated={[
          { label: "Events", updatedOn: manualStats.events.updatedOn },
          { label: "Internships", updatedOn: manualStats.internships.updatedOn },
          { label: "Jobs", updatedOn: manualStats.jobs.updatedOn },
          { label: "Products", updatedOn: manualStats.products.updatedOn },
        ]}
        className="mt-4"
      />
      <StatPanel className="mt-12">
        {counts ? (
          <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
            <StatTile value={getMemberCount(counts)} label="Members" />
            <StatTile value={getLearningCircleCount(counts)} label="Learning Circles" />
            <StatTile value={manualStats.events.value} label="Events" />
            <StatTile value={getKarmaCount(counts)} label="Total Karma Mined" />
            <StatTile value={getProofOfWorkCount(counts)} label="Proofs of Work" />
            <StatTile value={manualStats.internships.value} label="Internships" />
            <StatTile value={manualStats.jobs.value} label="Jobs" />
            <StatTile value={manualStats.products.value} label="Products" />
          </div>
        ) : (
          <StatsLoader count={8} className="grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4" />
        )}
      </StatPanel>
    </Section>
  );
}
