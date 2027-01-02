"use client";

import { useLandingStats } from "@/shared/hooks/stats.hooks";
import { getCommunityCount, getMemberCount } from "@/shared/utils/stats.utils";

/** Positive count formatted with commas, or null while loading, on error, or if missing. */
function format(value: number, hasError: boolean) {
  return !hasError && value > 0 ? value.toLocaleString("en-US") : null;
}

/** Live member count like "64,123 ", or nothing until a valid count arrives. */
export function MemberCount() {
  const { counts, hasError } = useLandingStats();
  const members = format(getMemberCount(counts), hasError);
  return members && `${members} `;
}

/** "Join a 64,123 member community with 36 communities on the platform", counts dropped until valid. */
export function JoinCommunity() {
  const { counts, hasError } = useLandingStats();
  const members = format(getMemberCount(counts), hasError);
  const communities = format(getCommunityCount(counts), hasError);
  return (
    <>
      Join a {members && `${members} member `}community with {communities && `${communities} `}
      communities on the platform
    </>
  );
}
