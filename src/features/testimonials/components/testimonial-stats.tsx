"use client";

import { StatsSection } from "@/components/sections";
import { getCompanyCount, getMemberCount, getMentorCount, useLandingStats } from "@/shared";

export function TestimonialStats() {
  const { counts, hasError } = useLandingStats();

  if (hasError) {
    return null;
  }

  const stats = counts && [
    { value: getMemberCount(counts), label: "Members" },
    { value: getMentorCount(counts), label: "Expert Mentors" },
    { value: getCompanyCount(counts), label: "Partner Companies" },
  ];

  return <StatsSection count={3} stats={stats} />;
}
