"use client";

import { Section, SectionHeading, StatPanel, StatsNote, StatTile } from "@/components/sections";
import { StatsLoader } from "@/shared/components/stats-loader";
import { manualStats } from "@/shared/data/manual-stats.data";
import { useLandingStats } from "@/shared/hooks/stats.hooks";
import { getMemberCount, getProofOfWorkCount } from "@/shared/utils/stats.utils";

export const LearnersStatus = ({ interestGroupCount }: { interestGroupCount: number }) => {
  const { counts, hasError } = useLandingStats();

  if (hasError) return null;

  return (
    <Section>
      <SectionHeading
        title={
          <>
            µLearn in <span className="text-brand-blue">numbers</span>
          </>
        }
      />
      <StatsNote
        metrics={["members", "interestGroups", "proofsOfWork"]}
        dated={[{ label: "Verified Projects", updatedOn: manualStats.verifiedProjects.updatedOn }]}
        className="mt-4"
      />
      <StatPanel className="mt-12">
        {counts ? (
          <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
            <StatTile value={getMemberCount(counts)} label="Members" />
            <StatTile value={interestGroupCount} label="Interest Groups" />
            <StatTile value={getProofOfWorkCount(counts)} label="Proofs of Work" />
            <StatTile value={manualStats.verifiedProjects.value} label="Verified Projects" />
          </div>
        ) : (
          <StatsLoader count={4} className="grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4" />
        )}
      </StatPanel>
    </Section>
  );
};
