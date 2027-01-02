"use client";

import { CalendarClock, Radio, Repeat, Star } from "lucide-react";
import { useEffect, useState } from "react";
import { PageHero, Section } from "@/components/sections";
import { PaginationControls } from "@/shared/components/pagination-controls";
import { events } from "../../data/events.data";
import { useFeaturedEvents, usePublicEvents } from "../../hooks/events.hooks";
import type { Event } from "../../types/events.types";
import { safeMapEvents, withNextSessionDate } from "../../utils/events.utils";
import { type EventCategory, EventCategoryTabs } from "./event-category-tabs";

const PER_PAGE = 9;
const LIST_ID = "events-list";

export function EventsView() {
  return (
    <div className="min-h-screen">
      <PageHero
        title={
          <>
            <span className="text-brand-blue">µLearn</span> Events
          </>
        }
        description="Several recurring activities are conducted at µLearn each week. There will be events filled with stories, learning experiences, inspirations, and much more. Join in and let's learn something new."
      />
      <Section className="pt-0 md:pt-0">
        <EventsList />
      </Section>
    </div>
  );
}

function EventsList() {
  const { recurringEvents } = events;

  const [featuredPage, setFeaturedPage] = useState(1);
  const [ongoingPage, setOngoingPage] = useState(1);
  const [upcomingPage, setUpcomingPage] = useState(1);

  const {
    data: featuredRaw,
    pagination: featuredPagination,
    error: featuredError,
    isLoading: featuredLoading,
    retry: retryFeatured,
  } = useFeaturedEvents({ pageIndex: featuredPage, perPage: PER_PAGE });

  const {
    data: ongoingRaw,
    pagination: ongoingPagination,
    error: ongoingError,
    isLoading: ongoingLoading,
    retry: retryOngoing,
  } = usePublicEvents({ status: "ongoing", pageIndex: ongoingPage, perPage: PER_PAGE });

  const {
    data: upcomingRaw,
    pagination: upcomingPagination,
    error: upcomingError,
    isLoading: upcomingLoading,
    retry: retryUpcoming,
  } = usePublicEvents({ status: "upcoming", pageIndex: upcomingPage, perPage: PER_PAGE });

  const [weeklyWithDates, setWeeklyWithDates] = useState<Event[]>(recurringEvents.weekly);

  useEffect(() => {
    let isCurrent = true;
    withNextSessionDate(recurringEvents.weekly).then((weekly) => {
      if (isCurrent) setWeeklyWithDates(weekly);
    });
    return () => {
      isCurrent = false;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const featuredEvents = featuredError ? null : safeMapEvents(featuredRaw, "featured");
  const ongoingEvents = ongoingError ? null : safeMapEvents(ongoingRaw, "ongoing");
  const upcomingEvents = upcomingError ? null : safeMapEvents(upcomingRaw, "upcoming");

  const categories: EventCategory[] = [
    {
      id: "featured",
      navLabel: "Featured",
      title: "Featured Events",
      icon: <Star className="h-4 w-4" />,
      events: featuredEvents,
      isLoading: featuredLoading,
      onRetry: retryFeatured,
      emptyTitle: "No featured events right now",
      emptyDescription: "Check back soon — standout events get featured here.",
      footer: (
        <PaginationControls
          page={featuredPage}
          setPage={setFeaturedPage}
          total={featuredPagination?.count ?? 0}
          perPage={PER_PAGE}
          scrollToId={LIST_ID}
        />
      ),
    },
    {
      id: "ongoing",
      navLabel: "Ongoing",
      title: "Ongoing Events",
      icon: <Radio className="h-4 w-4" />,
      events: ongoingEvents,
      isLoading: ongoingLoading,
      onRetry: retryOngoing,
      emptyTitle: "Nothing's live right now",
      emptyDescription:
        "µLearn's stage is quiet at the moment. Check back soon to catch something happening live.",
      footer: (
        <PaginationControls
          page={ongoingPage}
          setPage={setOngoingPage}
          total={ongoingPagination?.count ?? 0}
          perPage={PER_PAGE}
          scrollToId={LIST_ID}
        />
      ),
    },
    {
      id: "upcoming",
      navLabel: "Upcoming",
      title: "Upcoming Events",
      icon: <CalendarClock className="h-4 w-4" />,
      events: upcomingEvents,
      isLoading: upcomingLoading,
      onRetry: retryUpcoming,
      emptyTitle: "No upcoming events yet",
      emptyDescription:
        "Nothing's on the calendar just yet. New events get added often, so check back soon.",
      footer: (
        <PaginationControls
          page={upcomingPage}
          setPage={setUpcomingPage}
          total={upcomingPagination?.count ?? 0}
          perPage={PER_PAGE}
          scrollToId={LIST_ID}
        />
      ),
    },
    {
      id: "weekly",
      navLabel: "Weekly Twitches",
      title: "Weekly Twitch Events",
      icon: <Repeat className="h-4 w-4" />,
      events: weeklyWithDates,
      emptyTitle: "No sessions scheduled",
      emptyDescription:
        "Our weekly shows are between sessions right now. The next one will land here soon.",
    },
  ];

  return <EventCategoryTabs id={LIST_ID} categories={categories} fallbackId="weekly" />;
}
