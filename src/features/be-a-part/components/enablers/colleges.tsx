"use client";

import { useMemo } from "react";
import { Section, SectionHeading } from "@/components/sections";
import LogoLoop from "@/components/ui/logo-loop";
import { Skeleton } from "@/components/ui/skeleton";
import { cn } from "@/lib/utils";
import { useLandingStats } from "@/shared/hooks/stats.hooks";
import { getCollegeCount } from "@/shared/utils/stats.utils";
import { useColleges } from "../../hooks/colleges.hooks";
import type { College } from "../../types/colleges.types";
import { formatCollegeName } from "../../utils/colleges.utils";

const PER_ROW = 15;
const ROWS = [
  { id: "row-1", direction: "left", speed: 30 },
  { id: "row-2", direction: "right", speed: 24 },
  { id: "row-3", direction: "left", speed: 36 },
] as const;

const PILL_COLORS = [
  "border-chart-1/30 bg-chart-1/10",
  "border-chart-2/30 bg-chart-2/10",
  "border-chart-3/30 bg-chart-3/10",
  "border-chart-4/30 bg-chart-4/10",
  "border-chart-5/30 bg-chart-5/10",
];

const toPill = (college: College, colorIndex: number) => {
  const title = formatCollegeName(college.title);
  return {
    title,
    node: (
      <span
        className={cn(
          "whitespace-nowrap rounded-full border px-5 py-2.5 text-sm font-semibold text-foreground",
          PILL_COLORS[colorIndex % PILL_COLORS.length],
        )}
      >
        {title}
      </span>
    ),
  };
};

export function FiftyPlusColleges() {
  const { counts } = useLandingStats();
  const { colleges, isLoading } = useColleges(PER_ROW * ROWS.length);
  const collegeCount = getCollegeCount(counts);

  const rows = useMemo(
    () =>
      ROWS.map((row, index) => ({
        ...row,
        pills: colleges
          .slice(index * PER_ROW, (index + 1) * PER_ROW)
          .map((college, position) => toPill(college, position + index * 2)),
      })).filter(({ pills }) => pills.length > 0),
    [colleges],
  );

  return (
    <Section className="overflow-hidden">
      <SectionHeading
        title={
          collegeCount > 0 ? (
            <>
              <span className="text-brand-blue">{collegeCount.toLocaleString("en-US")}</span>{" "}
              colleges listed on µLearn
            </>
          ) : (
            <>
              Colleges listed on <span className="text-brand-blue">µLearn</span>
            </>
          )
        }
        description="Colleges across the µLearn network."
      />
      {isLoading && (
        <div className="mt-12 space-y-4" aria-hidden="true">
          {ROWS.map(({ id }) => (
            <Skeleton key={id} className="h-10 w-full rounded-full" />
          ))}
        </div>
      )}
      {rows.length > 0 && (
        <div className="mt-12 space-y-4">
          {rows.map(({ id, pills, direction, speed }, index) => (
            <LogoLoop
              key={id}
              logos={pills}
              speed={speed}
              direction={direction}
              gap={16}
              pauseOnHover
              fadeOut
              fadeOutColor="var(--background)"
              ariaLabel={`Colleges listed on µLearn, row ${index + 1}`}
            />
          ))}
        </div>
      )}
    </Section>
  );
}
