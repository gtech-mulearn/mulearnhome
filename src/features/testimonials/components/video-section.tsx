"use client";

import { ChevronLeft, ChevronRight, Play } from "lucide-react";
import { useRef, useState } from "react";
import { MuImage } from "@/components/layouts";
import { Button } from "@/components/ui/button";
import { Carousel, type CarouselHandle, CarouselSlide } from "@/components/ui/carousel";
import { Dialog, DialogContent, DialogDescription, DialogTitle } from "@/components/ui/dialog";
import type { VideoTestimonial } from "../types";

interface VideoSectionProps {
  testimonials: VideoTestimonial[];
}

const getSubtitle = ({ role, company }: VideoTestimonial) =>
  [role, company].filter(Boolean).join(" • ");

export function VideoSection({ testimonials }: VideoSectionProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const carouselRef = useRef<CarouselHandle>(null);
  const openerRef = useRef<HTMLButtonElement | null>(null);
  const openVideo = openIndex === null ? null : testimonials[openIndex];

  const step = (offset: number) =>
    setOpenIndex((prev) =>
      prev === null ? prev : (prev + offset + testimonials.length) % testimonials.length,
    );

  if (!testimonials.length) return null;

  return (
    <div>
      <Carousel ref={carouselRef} options={{ align: "start", loop: true }} trackClassName="-ml-6">
        {testimonials.map((video, index) => (
          <CarouselSlide
            key={video.id}
            className="pl-6 flex-[0_0_70%] sm:flex-[0_0_40%] md:flex-[0_0_33.333%] lg:flex-[0_0_20%]"
          >
            <Button
              variant="plain"
              onClick={(event) => {
                openerRef.current = event.currentTarget;
                setOpenIndex(index);
              }}
              aria-label={`Play video from ${video.name}`}
              className="group relative block aspect-9/16 h-auto w-full overflow-hidden rounded-3xl bg-foreground p-0 hover:bg-foreground focus-visible:ring-4 focus-visible:ring-inset focus-visible:ring-brand-blue"
            >
              <MuImage
                src={`https://i.ytimg.com/vi/${video.videoUrl}/maxresdefault.jpg`}
                alt=""
                fill
                sizes="(max-width: 640px) 125vw, 730px"
                className="object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <span className="absolute top-3 right-3 flex size-9 items-center justify-center rounded-full bg-background text-brand-blue shadow-lg transition-colors group-hover:bg-brand-blue group-hover:text-primary-foreground">
                <Play className="ml-0.5 size-4 fill-current" aria-hidden="true" />
              </span>
            </Button>
            <div className="mt-4 px-1">
              <p className="font-bold text-foreground">{video.name}</p>
              <p className="mt-1 text-sm text-muted-foreground">{getSubtitle(video)}</p>
            </div>
          </CarouselSlide>
        ))}
      </Carousel>

      <div className="mt-8 flex justify-center gap-3">
        <Button
          variant="outline"
          size="icon-lg"
          aria-label="Previous videos"
          onClick={() => carouselRef.current?.scrollPrev()}
        >
          <ChevronLeft />
        </Button>
        <Button
          variant="outline"
          size="icon-lg"
          aria-label="Next videos"
          onClick={() => carouselRef.current?.scrollNext()}
        >
          <ChevronRight />
        </Button>
      </div>

      <Dialog open={openVideo !== null} onOpenChange={(open) => !open && setOpenIndex(null)}>
        {openVideo && (
          <DialogContent
            className="sm:max-w-md"
            onCloseAutoFocus={(event) => {
              event.preventDefault();
              openerRef.current?.focus({ preventScroll: true });
            }}
          >
            <div className="pr-6">
              <DialogTitle className="leading-snug">{openVideo.name}</DialogTitle>
              <DialogDescription>
                {getSubtitle(openVideo) || "µLearn video story"}
              </DialogDescription>
            </div>
            <div className="mx-auto aspect-9/16 w-[min(100%,calc(65svh*9/16))] overflow-hidden rounded-2xl bg-foreground">
              <iframe
                key={openVideo.videoUrl}
                src={`https://www.youtube.com/embed/${openVideo.videoUrl}?autoplay=1&rel=0&playsinline=1`}
                title={`Video from ${openVideo.name}`}
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
                className="h-full w-full"
              />
            </div>
            <div className="flex justify-between gap-3">
              <Button variant="outline" onClick={() => step(-1)}>
                <ChevronLeft /> Previous
              </Button>
              <Button variant="outline" onClick={() => step(1)}>
                Next <ChevronRight />
              </Button>
            </div>
          </DialogContent>
        )}
      </Dialog>
    </div>
  );
}
