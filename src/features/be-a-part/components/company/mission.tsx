"use client";

import { Section, SectionHeading, StatPanel, StatTile } from "@/components/sections";
import {
  getKarmaCount,
  getLearningCircleCount,
  getMemberCount,
  getProofOfWorkCount,
  manualStats,
  StatsLoader,
  useLandingStats,
} from "@/shared";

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
