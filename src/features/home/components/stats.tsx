"use client";

import { useInView, type Variants } from "framer-motion";
import { useRef } from "react";
import { MotionDiv } from "@/components/layouts";
import { Section, SectionHeading, StatsNote } from "@/components/sections";
import { AnimatedCounter } from "@/shared/components/animated-counter";
import { StatsLoader } from "@/shared/components/stats-loader";
import { manualStats } from "@/shared/data/manual-stats.data";
import { useLandingStats } from "@/shared/hooks/stats.hooks";
import {
  getEnablerCount,
  getInterestGroupCount,
  getKarmaCount,
  getLearningCircleCount,
  getMemberCount,
  getMentorCount,
  getOrgStats,
  getProofOfWorkCount,
} from "@/shared/utils/stats.utils";

const fadeInUp: Variants = {
  hidden: { opacity: 0, y: 50 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: [0.42, 0, 0.58, 1] },
  },
};

export function Stats() {
  const { counts, hasError } = useLandingStats();
  // One trigger for the whole section (wrapper is rendered while loading too) so all counters start together.
  const sectionRef = useRef<HTMLDivElement>(null);
  const inView = useInView(sectionRef, { once: true });

  if (hasError) {
    return null;
  }

  if (!counts) {
    return (
      <div ref={sectionRef}>
        <Section>
          <StatsLoader
            count={10}
            className="grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4"
          />
        </Section>
      </div>
    );
  }

  return (
    <div ref={sectionRef}>
      <Section>
        <SectionHeading
          title={
            <>
              The Impact of <span className="text-brand-blue">µLearn</span>
            </>
          }
          description="So far, our community has made an impact on a significant number of students, mentors, and facilitators, enabling them to gain more knowledge about the ecosystem of learning and upskill themselves."
        />
        <StatsNote
          metrics={[
            "members",
            "learningCircles",
            "colleges",
            "communities",
            "companies",
            "interestGroups",
            "karma",
            "proofsOfWork",
            "enablers",
            "mentors",
          ]}
          dated={[
            { label: "Events", updatedOn: manualStats.events.updatedOn },
            { label: "Internships", updatedOn: manualStats.internships.updatedOn },
            { label: "Jobs", updatedOn: manualStats.jobs.updatedOn },
            { label: "Products", updatedOn: manualStats.products.updatedOn },
            { label: "Worth of Gig Works", updatedOn: manualStats.gigWorkValue.updatedOn },
          ]}
          className="mt-4"
        />

        <MotionDiv
          variants={fadeInUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="mt-12"
        >
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4 max-md:[&>*:last-child:nth-child(odd)]:col-span-2">
            <StatCard start={inView} value={getMemberCount(counts)} label="Members" />
            <StatCard
              start={inView}
              value={getLearningCircleCount(counts)}
              label="Learning Circles"
            />
            {getOrgStats(counts).map(({ value, label }) => (
              <StatCard key={label} start={inView} value={value} label={label} />
            ))}
            <StatCard start={inView} value={manualStats.events.value} label="Events" />
            <StatCard
              start={inView}
              value={getInterestGroupCount(counts)}
              label="Interest Groups"
            />
            <StatCard start={inView} value={getKarmaCount(counts)} label="Total Karma Mined" />
            <StatCard start={inView} value={getProofOfWorkCount(counts)} label="Proofs of Work" />
            <StatCard start={inView} value={manualStats.internships.value} label="Internships" />
            <StatCard start={inView} value={manualStats.jobs.value} label="Jobs" />
            <StatCard start={inView} value={manualStats.products.value} label="Products" />
            <StatCard
              start={inView}
              value={manualStats.gigWorkValue.value}
              label="Worth of Gig Works"
              isString
            />
            <StatCard start={inView} value={getEnablerCount(counts)} label="Enablers" />
            <StatCard start={inView} value={getMentorCount(counts)} label="Mentors" />
          </div>
        </MotionDiv>
      </Section>
    </div>
  );
}

function StatCard({
  value,
  label,
  isString = false,
  start,
}: {
  value: number | string;
  label: string;
  isString?: boolean;
  start: boolean;
}) {
  return (
    <div className="flex flex-col items-center p-4">
      <p className="font-semibold text-brand-blue text-2xl sm:text-3xl lg:text-[2rem]">
        {isString ? (
          value
        ) : (
          <AnimatedCounter end={value as number} duration={1.5} separator="," start={start} />
        )}
      </p>
      <p className="text-center text-sm sm:text-base font-medium mt-1 text-foreground">
        {label}
      </p>{" "}
    </div>
  );
}
