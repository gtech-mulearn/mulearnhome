import type { LucideIcon } from "lucide-react";
import { MotionDiv } from "@/components/layouts";

interface FeatureCardProps {
  icon: LucideIcon;
  title: string;
  description?: string;
  /** Small label above the title, e.g. a cadence like "Weekly". */
  meta?: string;
  /** Position in its grid, used to stagger the entrance animation. */
  index?: number;
  as?: "h2" | "h3";
}

export function FeatureCard({
  icon: Icon,
  title,
  description,
  meta,
  index = 0,
  as: Heading = "h3",
}: FeatureCardProps) {
  return (
    <MotionDiv
      initial={{ opacity: 0, y: 32 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.08, ease: "easeOut" }}
      className="h-full"
    >
      <article className="flex h-full flex-col gap-5 rounded-2xl border border-brand-blue/10 bg-card p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-md">
        <Icon className="size-10 text-brand-blue" strokeWidth={1.5} aria-hidden="true" />
        <div>
          {meta && (
            <p className="mb-1 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
              {meta}
            </p>
          )}
          <Heading className="text-xl md:text-2xl font-bold leading-tight text-brand-blue">
            {title}
          </Heading>
        </div>
        {description && <p className="text-muted-foreground">{description}</p>}
      </article>
    </MotionDiv>
  );
}
