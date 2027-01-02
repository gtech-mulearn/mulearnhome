"use client";

import { AnimatePresence } from "framer-motion";
import { Calendar, Clock, Radio } from "lucide-react";
import { useState } from "react";
import { MotionDiv } from "@/components/layouts";
import { PageHero, Section, SectionHeading } from "@/components/sections";
import { Button } from "@/components/ui/button";
import { StateDisplay } from "@/components/ui/state-display";
import { Tabs, TabsContent, TabsList } from "@/components/ui/tabs";
import { useDebounce } from "@/hooks/use-debounce";
import { useOpenPreviousWhenEmpty } from "@/hooks/use-open-previous-when-empty";
import { cn } from "@/lib/utils";
import { PaginationControls } from "@/shared/components/pagination-controls";
import { useSaltMangoTree } from "../../hooks/events.hooks";
import type { WeeklyTwitchEpisode, WeeklyTwitchPagination } from "../../types/events.types";
import {
  formatDate,
  formatTime,
  ZONE_LABELS,
  ZONE_OPTIONS,
  zoneFromLabel,
} from "../../utils/events.utils";
import {
  BackToEvents,
  GenericEventCard,
  GenericEventCardSkeletonGrid,
  RetryButton,
  SearchAndFilter,
  TabButton,
} from "../common";

type ViewType = "upcoming" | "previous";

const EMPTY_PAGINATION: WeeklyTwitchPagination = {
  count: 0,
  totalPages: 0,
  isNext: false,
  isPrev: false,
  nextPage: null,
};

const PER_PAGE = 6;
const LIST_ID = "salt-mango-tree-sessions";

export function SaltMangoTreeView() {
  const [view, setView] = useState<ViewType>("upcoming");
  const [searchInput, setSearchInput] = useState("");
  const [page, setPage] = useState(1);
  const [selectedTags, setSelectedTags] = useState<string[]>([]);

  const debouncedSearch = useDebounce(searchInput, 400);

  const {
    data: episodes,
    pagination: fetchedPagination,
    error,
    isLoading,
    retry,
  } = useSaltMangoTree({
    status: view === "previous" ? "completed" : ["ongoing", "upcoming"],
    sortBy: view === "previous" ? "-date" : "date",
    search: debouncedSearch || undefined,
    zone: zoneFromLabel(selectedTags[0]),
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

  const toggleTag = (tag: string) => {
    setSelectedTags((prev) => (prev.includes(tag) ? [] : [tag]));
    setPage(1);
  };

  const toEvent = (episode: WeeklyTwitchEpisode, index: number) => ({
    id: index + 1,
    topic: episode.topic,
    campus: episode.campus,
    zone: episode.zone ? ZONE_LABELS[episode.zone] : undefined,
    date: formatDate(episode.date),
    time: formatTime(episode.time),
    description: episode.description || "",
    isUpcoming: episode.status === "upcoming",
    isLive: episode.status === "ongoing",
    link: episode.link || undefined,
  });

  const events = episodes.map((e, i) => toEvent(e, i));
  const hasActiveFilters = Boolean(debouncedSearch) || selectedTags.length > 0;

  useOpenPreviousWhenEmpty({
    isReady: !isLoading && !error,
    isEmpty: episodes.length === 0 && !hasActiveFilters,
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
          "We couldn't load Salt Mango Tree sessions right now. This might be a temporary connection issue — please refresh the page or try again in a few minutes.",
      }
    : hasActiveFilters
      ? {
          title: "No Matching Sessions",
          description:
            "No sessions matched your search or the selected zone. Try a different keyword, or clear the filters to browse all sessions.",
        }
      : view === "upcoming"
        ? {
            title: "No Upcoming Sessions",
            description:
              "Sessions are hosted by µLearn campuses. When one is scheduled, its card here shows the campus, date and time, with a Join button if there's a link.",
          }
        : {
            title: "No Previous Sessions",
            description:
              "No past Salt Mango Tree sessions to show yet. Once sessions wrap up, they'll appear here.",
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
            µLearn <span className="block text-brand-blue">Salt Mango Tree</span>
          </>
        }
        description="English! English! English! I don't like it, I avoid it. But English likes me, I can't avoid it! Since avoiding English isn't an option, let's work together to improve our skills by practicing."
        image={{
          src: "/assets/learning-circle/learning-circle-illustration.svg",
          alt: "Salt Mango Tree Illustration",
          width: 750,
          height: 500,
        }}
      />

      <Section>
        <SectionHeading
          title="Salt Mango Tree Sessions"
          description="Improve your English skills with our community"
        />

        <SearchAndFilter
          search={searchInput}
          onSearchChange={handleSearchChange}
          selectedTags={selectedTags}
          onTagToggle={toggleTag}
          allTags={ZONE_OPTIONS}
          view={view}
        />

        <Tabs
          id={LIST_ID}
          value={view}
          onValueChange={(value) => handleViewChange(value as ViewType)}
          className="scroll-mt-24"
        >
          <div className="mt-6 mb-8 flex justify-center">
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
              >
                {view === "previous" && (
                  <p className="mb-6 text-center text-muted-foreground md:mb-8">
                    Past sessions where campuses got together to practise speaking English.
                  </p>
                )}

                {isLoading && events.length === 0 ? (
                  <GenericEventCardSkeletonGrid />
                ) : events.length > 0 ? (
                  <div
                    aria-busy={isLoading}
                    className={cn(
                      "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8 transition-opacity",
                      isLoading && "opacity-50",
                    )}
                  >
                    {events.map((event) => (
                      <GenericEventCard
                        key={event.id}
                        event={event}
                        variant="episode"
                        icon={Radio}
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
