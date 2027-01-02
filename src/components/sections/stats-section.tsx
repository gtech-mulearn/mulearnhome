import { cn } from "@/lib/utils";
import { StatsLoader } from "@/shared/components/stats-loader";
import type { MetricKey } from "@/shared/data/metric-definitions.data";
import { Section } from "./section";
import { StatPanel, StatTile } from "./stat-panel";
import { StatsNote } from "./stats-note";

export interface Stat {
  value: number | string;
  label: string;
  suffix?: string;
}

interface StatsSectionProps {
  /** null while the numbers are loading. */
  stats: Stat[] | null;
  /** How many tiles to reserve; also sets the number of columns on desktop. */
  count: 3 | 4 | 5;
  /** Shows the date line above the tiles; leave out when the section heading already has it. */
  metrics?: readonly MetricKey[];
  className?: string;
}

const columns = {
  3: "grid-cols-1 sm:grid-cols-3 md:grid-cols-3",
  4: "grid-cols-2 md:grid-cols-2 lg:grid-cols-4",
  5: "grid-cols-2 md:grid-cols-3 lg:grid-cols-5 max-md:[&>*:last-child]:col-span-2",
};

export function StatsSection({ stats, count, metrics, className }: StatsSectionProps) {
  const grid = cn("grid gap-4", columns[count]);

  return (
    <Section className={cn("py-0 md:py-0", className)}>
      <StatPanel>
        {metrics && <StatsNote metrics={metrics} className="mb-6" />}
        {stats ? (
          <div className={grid}>
            {stats.map((stat) => (
              <StatTile key={stat.label} {...stat} />
            ))}
          </div>
        ) : (
          <StatsLoader count={count} className={grid} />
        )}
      </StatPanel>
    </Section>
  );
}
