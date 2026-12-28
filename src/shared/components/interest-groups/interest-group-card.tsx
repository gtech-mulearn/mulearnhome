import { ArrowRight, Users } from "lucide-react";
import { MotionDiv } from "@/components/layouts";
import type { InterestGroupDisplayItem } from "../../types";
import { CATEGORY_META, groupIcon } from "./group-icon";

interface InterestGroupCardProps {
  group: InterestGroupDisplayItem;
  index: number;
  onShowDetails: (group: InterestGroupDisplayItem) => void;
}

export function InterestGroupCard({ group, index, onShowDetails }: InterestGroupCardProps) {
  const Icon = groupIcon(group.name, group.category);
  const category = group.category ? CATEGORY_META[group.category] : undefined;

  return (
    <MotionDiv
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      // cap the stagger so cards far down the grid don't wait seconds to appear
      transition={{ duration: 0.45, delay: Math.min(index, 7) * 0.04, ease: "easeOut" }}
      className="h-full"
    >
      <article className="group relative flex h-full flex-col rounded-2xl border border-brand-blue/10 bg-card p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-brand-blue/25 hover:shadow-md has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-brand-blue">
        <div className="flex items-start justify-between gap-3">
          <span className="flex size-12 items-center justify-center rounded-2xl bg-brand-blue/10 text-brand-blue transition-colors duration-300 group-hover:bg-brand-blue group-hover:text-primary-foreground">
            <Icon className="size-6" strokeWidth={1.75} aria-hidden="true" />
          </span>
          {category && (
            <span className="pt-1 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
              {category.label}
            </span>
          )}
        </div>

        <div className="mt-5 flex-1">
          <h3 className="text-xl font-bold leading-snug text-foreground">
            {/* Stretched button: its ::after covers the card, so the whole card opens the details. */}
            <button
              type="button"
              onClick={() => onShowDetails(group)}
              className="cursor-pointer text-left outline-none after:absolute after:inset-0 after:rounded-2xl after:content-['']"
            >
              {group.name}
            </button>
          </h3>
          {group.tagline && (
            <p className="mt-1.5 line-clamp-2 text-sm text-muted-foreground">{group.tagline}</p>
          )}
        </div>

        <div className="mt-5 flex items-center justify-between gap-3 border-t border-brand-blue/10 pt-4 text-sm">
          {group.members !== undefined ? (
            <span
              title={`${group.members.toLocaleString("en-US")} members`}
              className="inline-flex items-center gap-1.5 whitespace-nowrap font-medium text-foreground"
            >
              <Users className="size-4 text-brand-blue" aria-hidden="true" />
              {group.members.toLocaleString("en-US")}
              <span className="sr-only"> members</span>
            </span>
          ) : (
            <span />
          )}
          <span
            aria-hidden="true"
            className="inline-flex items-center gap-1 whitespace-nowrap font-semibold text-brand-blue"
          >
            View details
            <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" />
          </span>
        </div>
      </article>
    </MotionDiv>
  );
}
