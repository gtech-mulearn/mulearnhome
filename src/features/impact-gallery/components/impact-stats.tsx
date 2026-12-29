"use client";

import { StatsSection } from "@/components/sections";
import {
  getCollegeCount,
  getCompanyCount,
  getMemberCount,
  getMentorCount,
  useLandingStats,
} from "@/shared";

export function ImpactStats() {
  const { counts, hasError } = useLandingStats();

  if (hasError) {
    return null;
  }

  const stats = counts && [
    { value: getMemberCount(counts), label: "Members" },
    { value: getCompanyCount(counts), label: "Companies" },
    { value: getMentorCount(counts), label: "Mentors" },
    { value: getCollegeCount(counts), label: "Colleges" },
  ];

  return (
    <StatsSection
      count={4}
      stats={stats}
      metrics={["members", "companies", "mentors", "colleges"]}
    />
  );
}
