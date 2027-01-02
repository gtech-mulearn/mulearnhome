"use client";

import { AnimatePresence } from "framer-motion";
import { Calendar, Clock, Sparkles } from "lucide-react";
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
import { useGrabYourSuperpowers } from "../../hooks/events.hooks";
import type { GrabYourSuperpowersSession, WeeklyTwitchPagination } from "../../types/events.types";
import { formatDate, formatTime } from "../../utils/events.utils";
import {
  BackToEvents,
  GenericEventCard,
  GenericEventCardSkeletonGrid,
  RetryButton,
  SearchAndFilter,
  TabButton,
} from "../common";

type ViewType = "upcoming" | "previous";

const PER_PAGE = 6;
const LIST_ID = "grab-your-superpowers-sessions";

const EMPTY_PAGINATION: WeeklyTwitchPagination = {
  count: 0,
  totalPages: 0,
  isNext: false,
  isPrev: false,
  nextPage: null,
};

export function GrabYourSuperpowersView() {
  const [view, setView] = useState<ViewType>("upcoming");
  const [searchInput, setSearchInput] = useState("");
  const [page, setPage] = useState(1);

  const debouncedSearch = useDebounce(searchInput, 400);

  const {
    data: sessions,
    pagination: fetchedPagination,
    error,
    isLoading,
    retry,
  } = useGrabYourSuperpowers({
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
  };

  const handleSearchChange = (s: string) => {
    setSearchInput(s);
    setPage(1);
  };

  const toEvent = (session: GrabYourSuperpowersSession, index: number) => ({
    id: index + 1,
    title: session.title,
    performer: session.performer || "",
    designation: session.designation || "",
    campus: session.campus,
    description: session.description || "",
    date: formatDate(session.date),
    time: formatTime(session.time),
    isUpcoming: session.status === "upcoming",
    isLive: session.status === "ongoing",
    link: session.link || undefined,
  });

  const events = sessions.map((s, i) => toEvent(s, i));
  const hasActiveFilters = Boolean(debouncedSearch);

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
          "We couldn't load Grab Your Superpowers sessions right now. This might be a temporary connection issue — please refresh the page or try again in a few minutes.",
      }
    : hasActiveFilters
      ? {
          title: "No Matching Sessions",
          description:
            "No sessions matched your search. Try a different keyword, or clear the search to browse all sessions.",
        }
      : view === "upcoming"
        ? {
            title: "No Upcoming Sessions",
            description:
              "There are no upcoming Grab Your Superpowers sessions scheduled right now. New sessions are added regularly, so check back soon.",
          }
        : {
            title: "No Previous Sessions",
            description:
              "No past Grab Your Superpowers sessions to show yet. Once sessions wrap up, they'll appear here.",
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
            µLearn <span className="text-brand-blue">Grab Your Superpowers</span>
          </>
        }
        description="Weekly sessions to help you unlock new skills and superpowers, guided by mentors and practitioners from across campuses."
      />

      <Section className="pt-0 md:pt-0">
        <h2 className="sr-only">Grab Your Superpowers sessions</h2>
        <SearchAndFilter
          search={searchInput}
          onSearchChange={handleSearchChange}
          selectedTags={[]}
          onTagToggle={() => {}}
          allTags={[]}
          view={view}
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
                        variant="superpower"
                        icon={Sparkles}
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
