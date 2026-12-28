import { Calendar, MapPin } from "lucide-react";
import { MuImage, MuLink } from "@/components/layouts";
import { Card } from "@/components/ui/card";
import type { GalleryEvent } from "../types/gallery.types";

interface GalleryEventCardProps {
  event: GalleryEvent;
  preload?: boolean;
}

export function GalleryEventCard({ event, preload }: GalleryEventCardProps) {
  return (
    <MuLink href={`/gallery/${event.slug}`}>
      <Card className="flex flex-col overflow-hidden rounded-2xl border-border/50 shadow-sm transition-all duration-300 hover:border-brand-blue hover:shadow-xl">
        {event.coverImage ? (
          <MuImage
            src={event.coverImage}
            alt={event.name}
            width={600}
            height={400}
            preload={preload}
            sizes="(min-width: 1024px) 395px, (min-width: 640px) 50vw, 100vw"
            className="w-full aspect-video object-cover"
          />
        ) : (
          <div className="w-full aspect-video bg-brand-blue" />
        )}

        <div className="p-4 flex flex-col gap-2">
          <h3 className="line-clamp-2">{event.name}</h3>

          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <Calendar className="size-4 shrink-0" aria-hidden="true" />
            {event.date || event.month}
          </div>

          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <MapPin className="size-4 shrink-0" aria-hidden="true" />
            {event.location}
          </div>
        </div>
      </Card>
    </MuLink>
  );
}
