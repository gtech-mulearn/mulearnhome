import type { Counts } from "../types/stats.types";

type MaybeCounts = Counts | null | undefined;

const statsMonthFormat = new Intl.DateTimeFormat("en-GB", {
  month: "long",
  year: "numeric",
  timeZone: "Asia/Kolkata",
});

export function formatStatsMonth(date: string): string {
  return statsMonthFormat.format(new Date(date));
}

function getOrgCount(counts: MaybeCounts, type: string): number {
  return counts?.org_type_counts?.find((org) => org.org_type === type)?.org_count ?? 0;
}

export function getMemberCount(counts: MaybeCounts): number {
  return counts?.members ?? 0;
}

export function getLearningCircleCount(counts: MaybeCounts): number {
  return counts?.learning_circle_count ?? 0;
}

export function getInterestGroupCount(counts: MaybeCounts): number {
  return counts?.ig_count ?? 0;
}

export function getKarmaCount(counts: MaybeCounts): number {
  return counts?.karma_pow_count?.karma_count ?? 0;
}

export function getProofOfWorkCount(counts: MaybeCounts): number {
  return counts?.karma_pow_count?.pow_count ?? 0;
}

export function getHiringCallCount(counts: MaybeCounts): number {
  return counts?.hiring_count?.total ?? 0;
}

export function getOrgStats(counts: MaybeCounts): { value: number; label: string }[] {
  return (counts?.org_type_counts ?? []).map(({ org_type, org_count }) => ({
    value: org_count,
    label: org_type.endsWith("y") ? `${org_type.slice(0, -1)}ies` : `${org_type}s`,
  }));
}

export function getCompanyCount(counts: MaybeCounts): number {
  return getOrgCount(counts, "Company");
}

export function getCollegeCount(counts: MaybeCounts): number {
  return getOrgCount(counts, "College");
}

export function getCommunityCount(counts: MaybeCounts): number {
  return getOrgCount(counts, "Community");
}

function getRoleCount(counts: MaybeCounts, title: string): number {
  return (
    counts?.enablers_mentors_count?.find((role) => role.role__title === title)?.role_count ?? 0
  );
}

export function getMentorCount(counts: MaybeCounts): number {
  return getRoleCount(counts, "Mentor");
}

export function getEnablerCount(counts: MaybeCounts): number {
  return getRoleCount(counts, "Enabler");
}
