"use client";

import { useLandingStats } from "@/shared";

/** Positive count formatted with commas, or null while loading, on error, or if missing. */
function format(value: number | undefined, hasError: boolean) {
  return !hasError && typeof value === "number" && value > 0 ? value.toLocaleString("en-US") : null;
}

/** Live member count like "64,123+ ", or nothing until a valid count arrives. */
export function MemberCount() {
  const { counts, hasError } = useLandingStats();
  const members = format(counts?.members, hasError);
  return members && `${members}+ `;
}

/** "Join a 64,123+ community with 36 partner organizations", counts dropped until valid. */
export function JoinCommunity() {
  const { counts, hasError } = useLandingStats();
  const members = format(counts?.members, hasError);
  const communities = format(
    counts?.org_type_counts?.find((o) => o.org_type === "Community")?.org_count,
    hasError,
  );
  return (
    <>
      Join a {members && `${members}+ `}community with {communities && `${communities} `}partner
      organizations
    </>
  );
}
