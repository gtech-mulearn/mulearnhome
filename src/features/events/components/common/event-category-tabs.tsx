"use client";

import { type ReactNode, useState } from "react";
import { SectionHeading } from "@/components/sections";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { StateDisplay } from "@/components/ui/state-display";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import type { Event } from "@/features/events";
import { cn } from "@/lib/utils";
import { EventsSkeleton } from "./events-skeleton";
import { Grid } from "./grid";
import { RetryButton } from "./show-actions";

export interface EventCategory {
  id: string;
  navLabel: string;
  title: string;
  icon: ReactNode;
  events: Event[] | null;
  emptyTitle: string;
  emptyDescription: string;
  footer?: ReactNode;
  isLoading?: boolean;
  onRetry?: () => void;
}

interface EventCategoryTabsProps {
  id: string;
  categories: EventCategory[];
  fallbackId: string;
}

export function EventCategoryTabs({ id, categories, fallbackId }: EventCategoryTabsProps) {
  const [selectedTab, setActiveTab] = useState<string | null>(null);

  const firstTab = categories.find((c) => c.isLoading || !c.events || c.events.length > 0);
  const activeTab = selectedTab ?? firstTab?.id ?? fallbackId;
  const fallback = categories.find((c) => c.id === fallbackId);

  return (
    <Tabs id={id} value={activeTab} onValueChange={setActiveTab} className="scroll-mt-24">
      <div className="mb-8 flex justify-center md:hidden">
        <Select value={activeTab} onValueChange={setActiveTab}>
          <SelectTrigger className="w-[220px]" aria-label="Event category">
            <SelectValue placeholder="Select category" />
          </SelectTrigger>
          <SelectContent>
            {categories.map((category) => (
              <SelectItem key={category.id} value={category.id}>
                {category.navLabel}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      <div className="mb-10 hidden justify-center md:flex">
        <TabsList className="flex-wrap">
          {categories.map((category) => (
            <TabsTrigger key={category.id} value={category.id}>
              {category.icon}
              {category.navLabel}
            </TabsTrigger>
          ))}
        </TabsList>
      </div>

      {categories.map((category) => {
        const evs = category.events;
        const hasEvents = !!evs && evs.length > 0;

        return (
          <TabsContent key={category.id} value={category.id} className="mt-0">
            <SectionHeading
              align="left"
              size="sm"
              title={category.title}
              className="mx-auto mb-6 text-center md:mx-0 md:text-left"
            />

            {hasEvents ? (
              <div
                aria-busy={category.isLoading}
                className={cn("transition-opacity", category.isLoading && "opacity-50")}
              >
                <Grid events={evs} />
              </div>
            ) : category.isLoading ? (
              <EventsSkeleton />
            ) : !evs ? (
              <StateDisplay
                variant="no-results"
                title="We couldn't load events"
                description="This might be a temporary connection issue. Please try again."
                action={category.onRetry && <RetryButton onRetry={category.onRetry} />}
              />
            ) : (
              <StateDisplay
                variant="no-results"
                title={category.emptyTitle}
                description={category.emptyDescription}
                size="md"
                action={
                  fallback &&
                  category.id !== fallbackId && (
                    <Button variant="outline" onClick={() => setActiveTab(fallbackId)}>
                      See {fallback.navLabel}
                    </Button>
                  )
                }
              />
            )}
            {category.footer}
          </TabsContent>
        );
      })}
    </Tabs>
  );
}
