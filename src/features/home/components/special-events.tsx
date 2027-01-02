"use client";

import type { Variants } from "framer-motion";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { useRef } from "react";
import { MotionDiv, MuLink } from "@/components/layouts";
import { Section, SectionHeading } from "@/components/sections";
import { Button } from "@/components/ui/button";
import { Carousel, type CarouselHandle, CarouselSlide } from "@/components/ui/carousel";
import { Skeleton } from "@/components/ui/skeleton";
import { EventCard } from "@/features/events/components/common/event-card";
import { useFeaturedEvents } from "@/features/events/hooks/events.hooks";
import { safeMapEvents } from "@/features/events/utils/events.utils";
import { cn } from "@/lib/utils";

const fadeInUp: Variants = {
  hidden: { opacity: 0, y: 50 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: [0.42, 0, 0.58, 1] },
  },
};

export function SpecialEvents() {
  const carouselRef = useRef<CarouselHandle>(null);
  const { data, error, isLoading } = useFeaturedEvents({ pageIndex: 1, perPage: 6 });
  const events = error ? null : safeMapEvents(data, "featured");
  const eventCount = events?.length ?? 0;

  if (!isLoading && !error && eventCount === 0) return null;

  // Slides show 1/2/3 per view (base/sm/lg). When they all fit, Embla can't scroll and pins
  // them to the left, so center the track at the breakpoints where that happens.
  const centerTrack =
    eventCount === 1 ? "justify-center" : eventCount === 2 ? "sm:justify-center" : "";

  return (
    <Section>
      <SectionHeading
        title={
          <>
            Special <span className="text-brand-blue">Events</span>
          </>
        }
        description="Discover exclusive events designed to inspire innovation, enhance skills, and foster meaningful connections across technology, management, and creativity."
      />
      <MotionDiv
        variants={fadeInUp}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
      >
        <MotionDiv variants={fadeInUp} className="text-center">
          <div className="relative mt-12 px-0 sm:px-14">
            {!isLoading && eventCount > 1 && (
              <>
                <Button
                  variant="default"
                  aria-label="Previous event"
                  onClick={() => carouselRef.current?.scrollPrev()}
                  className="flex absolute left-0 top-1/2 -translate-y-1/2 z-20 rounded-full w-12 h-12"
                >
                  <ChevronLeft className="w-6 h-6 text-primary-foreground" />
                </Button>
                <Button
                  variant="default"
                  aria-label="Next event"
                  onClick={() => carouselRef.current?.scrollNext()}
                  className="flex absolute right-0 top-1/2 -translate-y-1/2 z-20 rounded-full w-12 h-12"
                >
                  <ChevronRight className="w-6 h-6 text-primary-foreground" />
                </Button>
              </>
            )}

            {isLoading ? (
              <div className="flex flex-wrap justify-center gap-8">
                {Array.from({ length: 3 }).map((_, index) => (
                  // biome-ignore lint/suspicious/noArrayIndexKey: static placeholder list, never reordered
                  <Skeleton key={index} className="w-full sm:w-[380px] h-[460px] rounded-2xl" />
                ))}
              </div>
            ) : error ? (
              <p role="status" className="text-lg text-muted-foreground">
                We couldn&apos;t load these events right now. You can still browse the events page.
              </p>
            ) : (
              <Carousel
                ref={carouselRef}
                options={{ loop: eventCount > 1, align: "center" }}
                autoplay={eventCount > 1 ? { delay: 4000, pauseOnMouseEnter: true } : undefined}
                trackClassName={cn("-ml-6", centerTrack)}
                className="pb-4"
              >
                {events?.map((event) => (
                  <CarouselSlide
                    key={event.link ?? event.title}
                    className="pl-6 flex-[0_0_100%] sm:flex-[0_0_50%] lg:flex-[0_0_33.333%] flex justify-center"
                  >
                    <EventCard event={event} />
                  </CarouselSlide>
                ))}
              </Carousel>
            )}
          </div>
          <div className="mt-12">
            <Button asChild className="px-8 py-3 font-semibold">
              <MuLink href="/events">View All Events</MuLink>
            </Button>
          </div>
        </MotionDiv>
      </MotionDiv>
    </Section>
  );
}
