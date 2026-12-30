"use client";

import { useMemo, useState } from "react";
import { Section } from "@/components/sections";
import { StateDisplay } from "@/components/ui/state-display";
import { PaginationControls } from "@/shared/components/pagination-controls";
import type { GalleryEvent } from "../types/gallery.types";
import { GalleryGrid } from "./gallery-grid";
import { GallerySearch } from "./gallery-search";

interface GalleryClientProps {
  events: GalleryEvent[];
}

export function GalleryClient({ events }: GalleryClientProps) {
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);

  const perPage = 15;

  const filteredEvents = useMemo(() => {
    const words = search.toLowerCase().split(/\s+/).filter(Boolean);

    return events.filter(({ name, location, date, month }) => {
      const text = [name, location, date, month].join(" ").toLowerCase();
      return words.every((word) => text.includes(word));
    });
  }, [events, search]);

  const paginatedEvents = useMemo(() => {
    const start = (page - 1) * perPage;
    return filteredEvents.slice(start, start + perPage);
  }, [filteredEvents, page]);

  const handleSearchChange = (value: string) => {
    setSearch(value);
    setPage(1);
  };

  const emptyStateCopy = search.trim()
    ? {
        title: "No Matching Events",
        description: `No gallery events matched "${search.trim()}". Try a different keyword, or clear the search to browse all events.`,
      }
    : {
        title: "No Events Yet",
        description:
          "There are no gallery events to show right now. Check back soon as new events are added.",
      };

  return (
    <Section className="pt-0 md:pt-0">
      <GallerySearch search={search} onSearchChange={handleSearchChange} />

      <p className="mt-2 mb-3 min-h-5 text-sm text-muted-foreground" aria-live="polite">
        {search.trim() && `Found ${filteredEvents.length} of ${events.length} events`}
      </p>

      {filteredEvents.length === 0 ? (
        <StateDisplay
          variant="no-results"
          title={emptyStateCopy.title}
          description={emptyStateCopy.description}
          size="md"
        />
      ) : (
        <GalleryGrid events={paginatedEvents} />
      )}

      {filteredEvents.length > 0 && (
        <PaginationControls
          page={page}
          setPage={setPage}
          total={filteredEvents.length}
          perPage={perPage}
          scrollToId="gallery-grid"
        />
      )}
    </Section>
  );
}
