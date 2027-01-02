"use client";

import { AnimatePresence } from "framer-motion";
import { Calendar, Clock, Mic } from "lucide-react";
import { useState } from "react";
import { MotionDiv } from "@/components/layouts";
import { PageHero, Section } from "@/components/sections";
import { Button } from "@/components/ui/button";
import { StateDisplay } from "@/components/ui/state-display";
import { Tabs, TabsContent, TabsList } from "@/components/ui/tabs";
import { useDebounce } from "@/hooks/use-debounce";
import { useOpenPreviousWhenEmpty } from "@/hooks/use-open-previous-when-empty";
import { cn } from "@/lib/utils";
import { PaginationControls } from "@/shared/components/pagination-controls";
import { useOfficeHours } from "../../hooks/events.hooks";
import type { OfficeHoursSession, WeeklyTwitchPagination } from "../../types/events.types";
import { formatDate, formatTime } from "../../utils/events.utils";
import {
  BackToEvents,
  GenericEventCard,
  GenericEventCardSkeletonGrid,
  getIgLabel,
  RetryButton,
  SearchAndFilter,
  TabButton,
} from "../common";

type ViewType = "upcoming" | "previous";

const PER_PAGE = 6;
const LIST_ID = "office-hour-sessions";

const EMPTY_PAGINATION: WeeklyTwitchPagination = {
  count: 0,
  totalPages: 0,
  isNext: false,
  isPrev: false,
  nextPage: null,
};

export function OfficeHoursView() {
  const [view, setView] = useState<ViewType>("upcoming");
  const [searchInput, setSearchInput] = useState("");
  const [page, setPage] = useState(1);
  const [selectedTags, setSelectedTags] = useState<string[]>([]);

  const debouncedSearch = useDebounce(searchInput, 400);

  const {
    data: sessions,
    pagination: fetchedPagination,
    error,
    isLoading,
    retry,
  } = useOfficeHours({
    status: view === "previous" ? "completed" : ["ongoing", "upcoming"],
    sortBy: view === "previous" ? "-date" : "date",
    search: debouncedSearch || undefined,
    pageIndex: page,
    perPage: PER_PAGE,
  });

  const pagination = fetchedPagination ?? EMPTY_PAGINATION;

  const handleViewChange = (v: ViewType) => {
    setView(v);
    setPage(1);
    setSelectedTags([]);
  };

  const handleSearchChange = (s: string) => {
    setSearchInput(s);
    setPage(1);
  };

  const toggleTag = (tag: string) =>
    setSelectedTags((prev) =>
      prev.includes(tag) ? prev.filter((t) => t !== tag) : [...prev, tag],
    );

  const allTags = Array.from(
    new Set(sessions.flatMap((s) => (s.interest_groups ?? []).map(getIgLabel))),
  ).sort();

  const filteredSessions =
    selectedTags.length === 0
      ? sessions
      : sessions.filter((s) =>
          (s.interest_groups ?? []).some((ig) => selectedTags.includes(getIgLabel(ig))),
        );

  const toEvent = (session: OfficeHoursSession) => ({
    id: session.id,
    title: session.title,
    performer: session.performer || "",
    designation: session.designation || "",
    description: session.description || "",
    date: formatDate(session.date),
    time: formatTime(session.time),
    interestGroups: session.interest_groups ?? [],
    isUpcoming: session.status === "upcoming",
    isLive: session.status === "ongoing",
    link: session.link || undefined,
    thumbnail: session.poster_thumbnail || undefined,
  });

  const events = filteredSessions.map(toEvent);
  const hasActiveFilters = Boolean(debouncedSearch) || selectedTags.length > 0;

  useOpenPreviousWhenEmpty({
    isReady: !isLoading && !error,
    isEmpty: sessions.length === 0 && !hasActiveFilters,
    openPrevious: () => handleViewChange("previous"),
  });

  const emptyStateAction = error ? (
    <RetryButton onRetry={retry} />
  ) : view === "upcoming" && !hasActiveFilters ? (
    <Button variant="outline" onClick={() => handleViewChange("previous")}>
      See previous sessions
    </Button>
  ) : undefined;

  const emptyStateCopy = error
    ? {
        title: "Something Went Wrong",
        description:
          "We couldn't load Office Hour sessions right now. This might be a temporary connection issue — please refresh the page or try again in a few minutes.",
      }
    : hasActiveFilters
      ? {
          title: "No Matching Sessions",
          description:
            "No sessions matched your search or the selected tags. Try a different keyword, or clear the filters to browse all sessions.",
        }
      : view === "upcoming"
        ? {
            title: "No Upcoming Sessions",
            description:
              "There are no upcoming Office Hour sessions scheduled right now. New sessions are added regularly, so check back soon.",
          }
        : {
            title: "No Previous Sessions",
            description:
              "No past Office Hour sessions to show yet. Once sessions wrap up, they'll appear here.",
          };

  const motionVariants = {
    initial: { opacity: 0, y: 30 },
    animate: { opacity: 1, y: 0 },
    exit: { opacity: 0, y: -20 },
  };

  return (
    <div className="min-h-screen">
      <BackToEvents />
      <PageHero
        title={
          <>
            µLearn <span className="text-brand-blue">Office Hour</span>
          </>
        }
        description="A space where µLearn members connect, learn, and grow together. Office Hour is our community-driven learning zone."
      />

      <Section className="pt-0 md:pt-0">
        <h2 className="sr-only">Office Hour sessions</h2>
        <SearchAndFilter
          search={searchInput}
          onSearchChange={handleSearchChange}
          selectedTags={selectedTags}
          onTagToggle={toggleTag}
          allTags={allTags}
          view={view}
          filterNote={
            (pagination.count ?? 0) > PER_PAGE
              ? "Filtering this page only. Use the page buttons to check the others."
              : undefined
          }
        />

        <Tabs
          id={LIST_ID}
          value={view}
          onValueChange={(value) => handleViewChange(value as ViewType)}
          className="scroll-mt-24"
        >
          <div className="flex justify-center py-4">
            <TabsList>
              <TabButton icon={Clock} label="Upcoming" value="upcoming" />
              <TabButton icon={Calendar} label="Previous" value="previous" />
            </TabsList>
          </div>

          <TabsContent value={view} className="mt-0">
            <AnimatePresence mode="wait">
              <MotionDiv
                key={view}
                variants={motionVariants}
                initial="initial"
                animate="animate"
                exit="exit"
                transition={{ duration: 0.35 }}
                className="pt-8"
              >
                {isLoading && events.length === 0 ? (
                  <GenericEventCardSkeletonGrid />
                ) : events.length > 0 ? (
                  <div
                    aria-busy={isLoading}
                    className={cn(
                      "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 transition-opacity",
                      isLoading && "opacity-50",
                    )}
                  >
                    {events.map((event) => (
                      <GenericEventCard
                        key={event.id}
                        event={event}
                        variant="office-hour"
                        icon={Mic}
                      />
                    ))}
                  </div>
                ) : (
                  <StateDisplay
                    variant="no-results"
                    title={emptyStateCopy.title}
                    description={emptyStateCopy.description}
                    size="md"
                    action={emptyStateAction}
                  />
                )}

                <PaginationControls
                  page={page}
                  setPage={setPage}
                  total={pagination.count ?? 0}
                  perPage={PER_PAGE}
                  scrollToId={LIST_ID}
                  itemLabel="sessions"
                />
              </MotionDiv>
            </AnimatePresence>
          </TabsContent>
        </Tabs>
      </Section>
    </div>
  );
}
