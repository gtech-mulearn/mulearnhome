import { Suspense } from "react";
import { MuImage } from "@/components/layouts";
import { Section, SectionHeading } from "@/components/sections";
import { Skeleton } from "@/components/ui/skeleton";
import { cn } from "@/lib/utils";
import { fetchTopLearners } from "@/shared/api/profile.api";

export function RankingSection() {
  return (
    <Section id="top-learners">
      <SectionHeading
        title={
          <>
            Top <span className="text-brand-blue">Learners</span>
          </>
        }
        description="Recognising consistent learners strengthens motivation for everyone. KP stands for karma points, earned by completing tasks."
      />
      <Suspense fallback={<TopLearnersLoader />}>
        <TopLearnersList />
      </Suspense>
    </Section>
  );
}

const listClassName =
  "mt-12 grid grid-cols-1 gap-3 lg:grid-flow-col lg:grid-cols-2 lg:grid-rows-5 lg:gap-x-6";

function TopLearnersLoader() {
  return (
    <div className={listClassName} aria-busy="true">
      {Array.from({ length: 10 }).map((_, index) => (
        // biome-ignore lint/suspicious/noArrayIndexKey: static placeholder list, never reordered
        <Skeleton key={index} className="h-16 rounded-2xl sm:h-18" />
      ))}
    </div>
  );
}

async function TopLearnersList() {
  const topLearners = await fetchTopLearners(10);

  if (topLearners.length === 0) {
    return (
      <p className="mt-12 text-center text-lg text-muted-foreground">
        The leaderboard isn&apos;t available right now. Please check back soon.
      </p>
    );
  }

  return (
    <ol className={listClassName}>
      {topLearners.map((learner, index) => (
        <li
          key={learner.muid ?? learner.name}
          className="flex items-center gap-3 rounded-2xl border border-brand-blue/10 bg-card px-3 py-3 shadow-sm sm:gap-4 sm:px-5"
        >
          <span
            className={cn(
              "w-6 shrink-0 text-center font-(family-name:--font-display) text-lg font-bold sm:w-7",
              index < 3 ? "text-brand-blue" : "text-muted-foreground",
            )}
          >
            {index + 1}
          </span>
          <span className="relative size-10 shrink-0 overflow-hidden rounded-full bg-brand-blue/10 sm:size-12">
            {learner.avatar ? (
              <MuImage src={learner.avatar} alt="" fill sizes="48px" className="object-cover" />
            ) : (
              <span className="flex size-full items-center justify-center text-lg font-bold text-brand-blue">
                {learner.name.charAt(0).toUpperCase()}
              </span>
            )}
          </span>
          <div className="min-w-0 flex-1">
            <p className="line-clamp-2 font-semibold text-foreground sm:line-clamp-1">
              {learner.name}
            </p>
            {learner.muid && (
              <p className="hidden truncate text-sm text-muted-foreground sm:block">
                MuID: {learner.muid}
              </p>
            )}
          </div>
          <p className="shrink-0 text-right">
            <span className="font-(family-name:--font-display) text-lg font-bold text-brand-blue">
              {learner.kp.toLocaleString("en-US")}
            </span>{" "}
            <span className="text-sm font-medium text-muted-foreground">KP</span>
          </p>
        </li>
      ))}
    </ol>
  );
}
