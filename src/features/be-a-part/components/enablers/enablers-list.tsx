"use client";

import { MuLink } from "@/components/layouts";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { clientEnv } from "@/config/env.client";
import { useEnablers } from "../../hooks/enablers.hooks";

const PER_PAGE = 16;
const skeletonKeys = Array.from({ length: PER_PAGE }, (_, index) => `skeleton-${index}`);

function getInitials(name: string) {
  return name
    .trim()
    .replace(/^(dr|prof|mr|mrs|ms)(\.\s*|\s+)/i, "")
    .split(/\s+/)
    .slice(0, 2)
    .map((word) => word.charAt(0).toUpperCase())
    .join("");
}

export function EnablersList() {
  const { enablers, isLoading, hasError, hasMore, isExpanded, showMore, showLess, retry } =
    useEnablers(PER_PAGE);
  const isEmpty = enablers.length === 0;

  if (!isLoading && !hasError && isEmpty) return null;

  return (
    <div className="mt-10 first:mt-0">
      <h3 className="text-center text-xl md:text-2xl font-bold">Meet our enablers</h3>
      <p className="mt-2 text-center text-sm text-muted-foreground">
        Only enablers with public profiles are listed here. Many more support learners across our
        campuses.
      </p>
      <ul
        aria-busy={isLoading}
        className="mt-8 grid grid-cols-3 gap-x-3 gap-y-6 sm:grid-cols-4 md:grid-cols-6 lg:grid-cols-8"
      >
        {enablers.map((enabler) => (
          <li key={enabler.muid}>
            <MuLink
              href={`${clientEnv.NEXT_PUBLIC_APP_URL}profile/${enabler.muid}`}
              className="group flex flex-col items-center gap-2"
            >
              <Avatar className="size-16 bg-card ring-4 ring-background shadow-sm transition-transform group-hover:-translate-y-0.5">
                <AvatarImage
                  src={enabler.profile_pic || undefined}
                  alt=""
                  className="object-cover"
                />
                <AvatarFallback
                  aria-hidden="true"
                  className="bg-brand-blue/10 text-lg font-bold text-brand-blue"
                >
                  {getInitials(enabler.full_name)}
                </AvatarFallback>
              </Avatar>
              <span className="line-clamp-2 w-full text-center text-sm font-medium text-foreground group-hover:text-brand-blue">
                {enabler.full_name}
              </span>
            </MuLink>
          </li>
        ))}
        {isLoading &&
          skeletonKeys.map((key) => (
            <li key={key} aria-hidden="true" className="flex flex-col items-center gap-2">
              <Skeleton className="size-16 rounded-full" />
              <Skeleton className="h-4 w-20" />
            </li>
          ))}
      </ul>
      {hasError && (
        <p role="alert" className="mt-6 text-center text-sm text-muted-foreground">
          Couldn&apos;t load {isEmpty ? "enablers" : "more enablers"}. Please try again.
        </p>
      )}
      {hasError && isEmpty && (
        <div className="mt-4 flex justify-center">
          <Button variant="outline" className="bg-card" onClick={retry}>
            Try again
          </Button>
        </div>
      )}
      {(hasMore || isExpanded) && (
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          {hasMore && (
            <Button variant="outline" className="bg-card" onClick={showMore} disabled={isLoading}>
              Show more enablers
            </Button>
          )}
          {isExpanded && !hasMore && (
            <Button variant="outline" className="bg-card" onClick={showLess}>
              Show less
            </Button>
          )}
        </div>
      )}
    </div>
  );
}
