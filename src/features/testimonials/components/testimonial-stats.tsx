"use client";

import { StatsSection } from "@/components/sections";
import { useLandingStats } from "@/shared/hooks/stats.hooks";
import { getCompanyCount, getMemberCount, getMentorCount } from "@/shared/utils/stats.utils";

export function TestimonialStats() {
  const { counts, hasError } = useLandingStats();

  if (hasError) {
    return null;
  }

  const stats = counts && [
    { value: getMemberCount(counts), label: "Members" },
    { value: getMentorCount(counts), label: "Mentors" },
    { value: getCompanyCount(counts), label: "Companies" },
  ];

  return <StatsSection count={3} stats={stats} metrics={["members", "mentors", "companies"]} />;
}
