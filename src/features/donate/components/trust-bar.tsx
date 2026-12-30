"use client";

import { MuLink } from "@/components/layouts";
import { Section, SectionHeading, StatsNote, StatsSection } from "@/components/sections";
import { useLandingStats } from "@/shared/hooks/stats.hooks";
import {
  getCollegeCount,
  getCompanyCount,
  getLearningCircleCount,
  getMemberCount,
} from "@/shared/utils/stats.utils";

export function TrustBar({ interestGroupCount }: { interestGroupCount: number }) {
  const { counts, hasError } = useLandingStats();

  const stats = [
    { value: getMemberCount(counts), label: "Members" },
    { value: getCollegeCount(counts), label: "Colleges" },
    { value: getLearningCircleCount(counts), label: "Learning circles" },
    { value: interestGroupCount, label: "Interest groups" },
    { value: getCompanyCount(counts), label: "Companies" },
  ];

  return (
    <>
      <Section className="pb-12 md:pb-12">
        <SectionHeading
          title="Transparent. Accountable. Community first."
          description={
            <>
              We share our updates,{" "}
              <MuLink href="/reports" className="text-brand-blue underline underline-offset-4">
                finances
              </MuLink>
              , and impact openly with our community. Because trust builds everything we do.
            </>
          }
        />
        <StatsNote
          metrics={["members", "colleges", "learningCircles", "interestGroups", "companies"]}
          className="mt-4"
        />
      </Section>
      {!hasError && <StatsSection count={5} stats={counts && stats} className="pb-16 md:pb-20" />}
    </>
  );
}
