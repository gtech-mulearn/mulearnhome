"use client";

import { Search } from "lucide-react";
import { useState } from "react";
import { MuLink } from "@/components/layouts";
import { PageHero, Section } from "@/components/sections";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import LogoLoop from "@/components/ui/logo-loop";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { StateDisplay } from "@/components/ui/state-display";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useDebounce } from "@/hooks/use-debounce";
import { useOpenPreviousWhenEmpty } from "@/hooks/use-open-previous-when-empty";
import { cdnUrl } from "@/shared/api/cdn";
import { PaginationControls } from "@/shared/components/pagination-controls";
import { companies } from "../data/careers.data";
import { useOngoingHiring, usePreviousHiring } from "../hooks/careers.hooks";
import type { Company } from "../types/careers.types";
import { CareersCard } from "./careers-card";
import { CareersCardSkeletonGrid } from "./careers-card-skeleton";
import { CareersStats } from "./careers-stats";
import { ClosedCareersCard } from "./closed-careers-card";

type TabValue = "ongoing" | "previous";

const ITEMS_PER_PAGE = 12;

export function CareersView() {
  const [activeTab, setActiveTab] = useState<TabValue>("ongoing");
  const [searchTerm, setSearchTerm] = useState("");
  const search = useDebounce(searchTerm.trim(), 400);
  const companyData: Company[] = companies;

  const {
    data: ongoingData,
    count: ongoingCount,
    total: ongoingTotal,
    page: ongoingPage,
    isLoading: ongoingLoading,
    error: ongoingError,
    failedPage: ongoingFailedPage,
    goToPage: goToOngoingPage,
  } = useOngoingHiring(ITEMS_PER_PAGE);

  const {
    data: previousData,
    count: previousCount,
    total: previousTotal,
    page: previousPage,
    isLoading: previousLoading,
    error: previousError,
    failedPage: previousFailedPage,
    goToPage: goToPreviousPage,
  } = usePreviousHiring(ITEMS_PER_PAGE, search);

  useOpenPreviousWhenEmpty({
    isReady: ongoingTotal !== null,
    isEmpty: ongoingTotal === 0,
    openPrevious: () => setActiveTab("previous"),
  });

  const hiringCalls =
    ongoingTotal !== null && previousTotal !== null
      ? ongoingTotal + previousTotal
      : ongoingError || previousError
        ? "error"
        : null;

  return (
    <div className="min-h-screen">
      <PageHero
        title={
          <>
            µLearn <span className="text-brand-blue">Career Labs</span>
          </>
        }
        description="In search of a job opportunity / internship? µLearn Career Labs helps you connect with opportunities from the industry."
        actions={
          <Button asChild size="lg" className="text-base font-semibold">
            <MuLink href="/contact?intent=hiring#get-in-touch">Post your job openings</MuLink>
          </Button>
        }
        image={{
          src: "/assets/career/career-hero.svg",
          alt: "µLearn Career Illustration",
          width: 500,
          height: 500,
        }}
        imageClassName="max-w-sm lg:max-w-lg"
      >
        <CareersStats hiringCalls={hiringCalls} />
      </PageHero>

      <div className="mb-4 mt-12 flex flex-nowrap overflow-x-auto">
        <LogoLoop
          logos={companyData.map((company) => ({
            ...company,
            src: company.src.startsWith("/public/") ? cdnUrl(company.src) : company.src,
          }))}
          speed={30}
          direction="left"
          logoHeight={30}
          gap={40}
          pauseOnHover
          scaleOnHover
          fadeOut
          fadeOutColor="var(--background)"
          ariaLabel="Career partners"
        />
      </div>

      <Section id="careers-listing" className="pt-12 md:pt-12">
        <Tabs value={activeTab} onValueChange={(value) => setActiveTab(value as TabValue)}>
          <div className="md:hidden flex justify-center mb-6">
            <Select value={activeTab} onValueChange={(value) => setActiveTab(value as TabValue)}>
              <SelectTrigger className="w-[220px]">
                <SelectValue placeholder="Select tab" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="ongoing">
                  Open Positions{ongoingTotal !== null && ` (${ongoingTotal})`}
                </SelectItem>
                <SelectItem value="previous">
                  Closed Positions{previousTotal !== null && ` (${previousTotal})`}
                </SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="hidden md:flex justify-center">
            <TabsList className="mb-8">
              <TabsTrigger value="ongoing">
                Open Positions
                {ongoingTotal !== null && <span className="text-xs">({ongoingTotal})</span>}
              </TabsTrigger>
              <TabsTrigger value="previous">
                Closed Positions
                {previousTotal !== null && <span className="text-xs">({previousTotal})</span>}
              </TabsTrigger>
            </TabsList>
          </div>

          <TabsContent value="ongoing">
            {ongoingLoading && ongoingData.length === 0 ? (
              <CareersCardSkeletonGrid />
            ) : ongoingData.length === 0 ? (
              ongoingError ? (
                <StateDisplay
                  variant="no-results"
                  title="Couldn't load open positions"
                  description="Something went wrong while fetching career listings. Please try again."
                  size="md"
                  action={
                    <Button onClick={() => goToOngoingPage(ongoingFailedPage ?? 1)}>
                      Try again
                    </Button>
                  }
                />
              ) : (
                <StateDisplay
                  variant="no-results"
                  title="No open positions right now."
                  description="Check back soon — new opportunities are posted regularly."
                  size="md"
                  action={
                    <>
                      <Button asChild>
                        <MuLink href="/interest-groups">Explore interest groups</MuLink>
                      </Button>
                      <Button variant="outline" onClick={() => setActiveTab("previous")}>
                        View closed positions
                      </Button>
                    </>
                  }
                />
              )
            ) : (
              <>
                {ongoingFailedPage !== null && (
                  <div className="mb-6 flex flex-wrap items-center justify-center gap-3 rounded-lg bg-muted px-4 py-3 text-sm text-muted-foreground">
                    <span>
                      Couldn&apos;t load page {ongoingFailedPage}. Still showing page {ongoingPage}.
                    </span>
                    <Button
                      size="sm"
                      variant="outline"
                      onClick={() => goToOngoingPage(ongoingFailedPage)}
                    >
                      Retry
                    </Button>
                  </div>
                )}
                <div className="flex flex-wrap items-stretch justify-center gap-4">
                  {ongoingData.map((role) => (
                    <CareersCard
                      key={role.id}
                      id={role.id}
                      role={role.role}
                      organization={role.organization}
                      title={role.title}
                      location={role.location}
                      lastdate={role.lastdate}
                      remuneration={role.remuneration}
                      vacancies={role.vacancies}
                      duration={role.duration}
                      applylink={role.applylink}
                      jdlink={role.jdlink}
                      posted_date={role.posted_date}
                    />
                  ))}
                </div>
                <PaginationControls
                  itemLabel="positions"
                  page={ongoingPage}
                  setPage={goToOngoingPage}
                  total={ongoingCount}
                  perPage={ITEMS_PER_PAGE}
                  scrollToId="careers-listing"
                />
              </>
            )}
          </TabsContent>

          <TabsContent value="previous">
            <div className="mx-auto mb-8 max-w-2xl">
              <div className="relative">
                <Search
                  className="pointer-events-none absolute left-5 top-1/2 size-5 -translate-y-1/2 text-muted-foreground"
                  aria-hidden="true"
                />
                <Input
                  type="search"
                  placeholder="Search closed positions"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="h-12 rounded-full border-brand-blue/15 bg-card pl-13 pr-5 text-base shadow-sm focus-visible:border-ring focus-visible:ring-ring/20"
                  aria-label="Search closed positions"
                />
              </div>
              <p
                className="mt-4 min-h-5 text-center text-sm text-muted-foreground"
                aria-live="polite"
              >
                {search &&
                  !previousLoading &&
                  !previousError &&
                  previousFailedPage === null &&
                  `${previousCount} ${previousCount === 1 ? "result" : "results"} for “${search}”`}
              </p>
            </div>
            {previousLoading && previousData.length === 0 ? (
              <CareersCardSkeletonGrid />
            ) : previousData.length === 0 ? (
              previousError ? (
                <StateDisplay
                  variant="no-results"
                  title="Couldn't load closed positions"
                  description="Something went wrong while fetching career listings. Please try again."
                  size="md"
                  action={
                    <Button onClick={() => goToPreviousPage(previousFailedPage ?? 1)}>
                      Try again
                    </Button>
                  }
                />
              ) : search ? (
                <StateDisplay
                  variant="no-results"
                  title="No matching positions"
                  description="Try a shorter or different search."
                  size="md"
                  action={
                    <Button variant="outline" onClick={() => setSearchTerm("")}>
                      Clear search
                    </Button>
                  }
                />
              ) : (
                <StateDisplay
                  variant="no-results"
                  title="No closed positions yet."
                  description="Past hiring rounds will show up here once they're closed."
                  size="md"
                />
              )
            ) : (
              <>
                {previousFailedPage !== null && (
                  <div className="mb-6 flex flex-wrap items-center justify-center gap-3 rounded-lg bg-muted px-4 py-3 text-sm text-muted-foreground">
                    <span>
                      Couldn&apos;t load page {previousFailedPage}. Still showing page{" "}
                      {previousPage}.
                    </span>
                    <Button
                      size="sm"
                      variant="outline"
                      onClick={() => goToPreviousPage(previousFailedPage)}
                    >
                      Retry
                    </Button>
                  </div>
                )}
                <div className="flex flex-wrap items-stretch justify-center gap-4">
                  {previousData.map((role) => (
                    <ClosedCareersCard
                      key={role.id}
                      id={role.id}
                      title={role.title}
                      role={role.role}
                      organization={role.organization}
                      location={role.location}
                      lastdate={role.lastdate}
                      remuneration={role.remuneration}
                      vacancies={role.vacancies}
                      duration={role.duration}
                      extracontent={role.extracontent}
                    />
                  ))}
                </div>
                <PaginationControls
                  itemLabel="positions"
                  page={previousPage}
                  setPage={goToPreviousPage}
                  total={previousCount}
                  perPage={ITEMS_PER_PAGE}
                  scrollToId="careers-listing"
                />
              </>
            )}
          </TabsContent>
        </Tabs>
      </Section>
    </div>
  );
}
