import { MuImage } from "@/components/layouts/mu-image";
import { MuLink } from "@/components/layouts/mu-link";
import { cn } from "@/lib/utils";
import { appStores } from "../data/common.data";

export function StoreBadges({
  className,
  badgeClassName = "h-10",
}: {
  className?: string;
  badgeClassName?: string;
}) {
  return (
    <div className={cn("flex items-center gap-4", className)}>
      {appStores.map((store) => (
        <MuLink
          key={store.url}
          href={store.url}
          aria-label={`Get the µLearn app on ${store.name}`}
          className="rounded-lg transition-transform hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
        >
          <MuImage
            src={store.badge}
            alt=""
            width={135}
            height={40}
            className={cn("w-auto", badgeClassName)}
          />
        </MuLink>
      ))}
    </div>
  );
}
