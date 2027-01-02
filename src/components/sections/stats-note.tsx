"use client";

import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { cn } from "@/lib/utils";
import { type MetricKey, metricDefinitions } from "@/shared/data/metric-definitions.data";
import { useLandingStats } from "@/shared/hooks/stats.hooks";
import { formatStatsMonth } from "@/shared/utils/stats.utils";

export interface DatedStat {
  label: string;
  updatedOn: string;
}

export function StatsNote({
  metrics,
  dated = [],
  className,
}: {
  metrics: readonly MetricKey[];
  dated?: readonly DatedStat[];
  className?: string;
}) {
  const { asOf } = useLandingStats();
  if (!asOf) return null;

  const dates = [asOf, ...dated.map(({ updatedOn }) => updatedOn)].sort();
  const oldest = formatStatsMonth(dates[0]);
  const newest = formatStatsMonth(dates[dates.length - 1]);

  return (
    <p className={cn("text-center text-base text-pretty text-muted-foreground", className)}>
      {oldest === newest
        ? `Our numbers as of ${newest}.`
        : `Our numbers, updated between ${oldest} and ${newest}.`}{" "}
      <Dialog>
        <DialogTrigger className="cursor-pointer rounded-sm py-2 font-medium whitespace-nowrap text-foreground underline decoration-muted-foreground/50 underline-offset-4 transition-colors hover:text-brand-blue hover:decoration-brand-blue focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-blue">
          See what we count
        </DialogTrigger>
        <DialogContent className="max-h-[85dvh] overflow-y-auto rounded-2xl sm:max-w-xl">
          <DialogHeader className="pr-8 text-left">
            <DialogTitle className="leading-tight">What we count</DialogTitle>
            <DialogDescription>
              {dated.length > 0
                ? "Live from the µLearn platform, except figures that show their own date."
                : "Live from the µLearn platform."}
            </DialogDescription>
          </DialogHeader>
          <dl className="grid gap-x-8 gap-y-4 text-sm sm:grid-cols-2">
            {metrics.map((key) => (
              <div key={key}>
                <dt className="font-semibold text-foreground">{metricDefinitions[key].label}</dt>
                <dd className="mt-0.5 text-muted-foreground">{metricDefinitions[key].meaning}</dd>
              </div>
            ))}
            {dated.map(({ label, updatedOn }) => (
              <div key={label}>
                <dt className="font-semibold text-foreground">{label}</dt>
                <dd className="mt-0.5 text-muted-foreground">
                  Updated {formatStatsMonth(updatedOn)}.
                </dd>
              </div>
            ))}
          </dl>
        </DialogContent>
      </Dialog>
    </p>
  );
}
