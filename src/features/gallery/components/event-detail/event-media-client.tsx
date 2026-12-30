"use client";

import { ArrowLeft, Calendar, MapPin } from "lucide-react";
import { useMemo, useState } from "react";
import { MuImage, MuLink } from "@/components/layouts";
import { Section, SectionHeading } from "@/components/sections";
import { Button } from "@/components/ui/button";
import type { GalleryEvent, GalleryMediaItem } from "../../types/gallery.types";
import { MediaLightbox } from "./media-lightbox";
import { VideoPlayer } from "./video-player";

interface EventMediaClientProps {
  event: GalleryEvent;
}

export function EventMediaClient({ event }: EventMediaClientProps) {
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [lightboxIndex, setLightboxIndex] = useState(0);

  const images = useMemo(
    () =>
      event.media
        .filter((item): item is GalleryMediaItem => item.type === "image")
        .map((item) => ({ ...item, alt: item.alt || event.name })),
    [event.media, event.name],
  );

  const videos = useMemo(
    () => event.media.filter((item): item is GalleryMediaItem => item.type === "video"),
    [event.media],
  );

  const openLightbox = (index: number) => {
    setLightboxIndex(index);
    setLightboxOpen(true);
  };

  return (
    <Section className="min-h-screen py-8 md:py-8">
      <Button variant="outline" asChild className="mb-6">
        <MuLink href="/gallery">
          <ArrowLeft /> Back to gallery
        </MuLink>
      </Button>

      <SectionHeading
        as="h1"
        align="left"
        title={event.name}
        description={event.description}
        className="max-w-none"
      />

      <div className="mt-4 mb-10 flex flex-wrap items-center gap-4 text-sm text-muted-foreground">
        <div className="flex items-center gap-2">
          <Calendar className="size-4 shrink-0" aria-hidden="true" />
          {event.date || event.month}
        </div>
        <div className="flex items-center gap-2">
          <MapPin className="size-4 shrink-0" aria-hidden="true" />
          {event.location}
        </div>
      </div>

      {images.length > 0 && (
        <div className="mb-10">
          <SectionHeading align="left" size="sm" title="Photos" className="mb-4" />
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3">
            {images.map((item, i) => (
              <Button
                key={item.src}
                type="button"
                variant="plain"
                className="relative block h-auto w-full aspect-square overflow-hidden rounded-xl p-0"
                onClick={() => openLightbox(i)}
                aria-label={`Open photo: ${item.alt}`}
              >
                <MuImage
                  src={item.src}
                  alt=""
                  fill
                  sizes="(max-width: 768px) 50vw, (max-width: 1024px) 33vw, 25vw"
                  className="object-cover"
                />
              </Button>
            ))}
          </div>
        </div>
      )}

      {videos.length > 0 && (
        <div>
          <SectionHeading align="left" size="sm" title="Videos" className="mb-4" />
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {videos.map((item) => (
              <VideoPlayer key={item.src} item={item} />
            ))}
          </div>
        </div>
      )}

      <MediaLightbox
        title={event.name}
        images={images}
        open={lightboxOpen}
        index={lightboxIndex}
        onClose={() => setLightboxOpen(false)}
        onNavigate={setLightboxIndex}
      />
    </Section>
  );
}
