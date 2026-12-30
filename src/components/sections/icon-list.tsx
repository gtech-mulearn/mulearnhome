import type { LucideIcon } from "lucide-react";
import { MotionLi, MuLink } from "@/components/layouts";

export interface IconListItem {
  icon: LucideIcon;
  title: string;
  description?: string;
  href?: string;
}

/** A single card of icon rows separated by hairlines — for short lists that don't need a card each. */
export function IconList({ items }: { items: IconListItem[] }) {
  return (
    <ul className="divide-y divide-brand-blue/10 rounded-3xl border border-brand-blue/10 bg-card shadow-sm">
      {items.map(({ icon: Icon, title, description, href }, index) => (
        <MotionLi
          key={title}
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.4, delay: index * 0.06, ease: "easeOut" }}
          className="flex gap-4 p-5 sm:p-6"
        >
          <span className="flex size-11 shrink-0 items-center justify-center rounded-full bg-brand-blue/10 text-brand-blue">
            <Icon className="size-5" aria-hidden="true" />
          </span>
          <div className={description ? "" : "self-center"}>
            <p className="text-lg font-semibold leading-snug text-foreground">{title}</p>
            {description && (
              <p className="mt-1 text-muted-foreground">
                {href ? (
                  <MuLink href={href} className="text-brand-blue underline underline-offset-4">
                    {description}
                  </MuLink>
                ) : (
                  description
                )}
              </p>
            )}
          </div>
        </MotionLi>
      ))}
    </ul>
  );
}
