"use client";

import { Search } from "lucide-react";
import { useState } from "react";
import { MotionDiv, MuLink } from "@/components/layouts";
import { Section, SectionHeading } from "@/components/sections";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { StateDisplay } from "@/components/ui/state-display";
import type { YearData } from "../types";
import { groupId, MemberGrid, TeamGrid } from "./team-grid";

function membersOf({ teams }: YearData) {
  return teams.flatMap((group) =>
    group.subteams ? group.subteams.flatMap((subTeam) => subTeam.members) : (group.members ?? []),
  );
}

export function TeamYearSwitcher({ years }: { years: YearData[] }) {
  const [activeYear, setActiveYear] = useState(years[0]?.year ?? "");
  const [searchTerm, setSearchTerm] = useState("");
  const active = years.find((item) => item.year === activeYear);

  const query = searchTerm.trim().toLowerCase();
  const results = query
    ? years
        .map((item) => ({
          year: item.year,
          members: membersOf(item).filter((member) => member.name.toLowerCase().includes(query)),
        }))
        .filter(({ members }) => members.length > 0)
    : [];
  const resultCount = results.reduce((sum, { members }) => sum + members.length, 0);

  return (
    <Section className="pt-0 md:pt-0">
      <div className="flex flex-col items-center justify-center gap-4 sm:flex-row">
        <div className="relative w-full sm:max-w-md">
          <Search
            className="pointer-events-none absolute left-5 top-1/2 size-5 -translate-y-1/2 text-muted-foreground"
            aria-hidden="true"
          />
          <Input
            type="search"
            placeholder="Search all years by name"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="h-12 rounded-full border-brand-blue/15 bg-card pl-13 pr-5 text-base shadow-sm focus-visible:border-ring focus-visible:ring-ring/20"
            aria-label="Search team members by name"
          />
        </div>
        {!query && (
          <Select value={activeYear} onValueChange={setActiveYear}>
            <SelectTrigger
              className="w-50 border-brand-blue text-brand-blue"
              aria-label="Team year"
            >
              <SelectValue placeholder="Select year" />
            </SelectTrigger>
            <SelectContent>
              {years.map(({ year }) => (
                <SelectItem key={year} value={year}>
                  {year}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        )}
      </div>

      <p className="mt-4 min-h-5 text-center text-sm text-muted-foreground" aria-live="polite">
        {query && `${resultCount} ${resultCount === 1 ? "result" : "results"} across all years`}
      </p>

      {!query && active && active.teams.length > 1 && (
        <nav aria-label="Team groups" className="mt-2 flex flex-wrap justify-center gap-2">
          {active.teams.map((group) => (
            <Button key={group.type} asChild variant="outline" size="sm">
              <MuLink href={`#${groupId(group.type)}`}>{group.type}</MuLink>
            </Button>
          ))}
        </nav>
      )}

      {query && resultCount === 0 && (
        <StateDisplay
          variant="no-results"
          title="No one found"
          description="Check the spelling or try a shorter name."
          action={
            <Button type="button" variant="outline" onClick={() => setSearchTerm("")}>
              Clear search
            </Button>
          }
        />
      )}

      {results.map(({ year, members }) => (
        <div key={year} className="mt-12">
          <SectionHeading size="sm" title={year} />
          <MemberGrid group={year} members={members} />
        </div>
      ))}

      <div className="mt-12">
        {!query && active && (
          <MotionDiv
            key={activeYear}
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, ease: [0.42, 0, 0.58, 1] }}
            className="w-full"
          >
            <TeamGrid teams={active.teams} />
          </MotionDiv>
        )}
      </div>
    </Section>
  );
}
