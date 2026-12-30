"use client";

import { useState } from "react";
import { FaGithub, FaLinkedin, FaTwitter } from "react-icons/fa";
import { MuImage, MuLink } from "@/components/layouts";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { cdnUrl } from "@/shared/api/cdn";
import type { TeamCardProps } from "../types";

const fallbackImage = cdnUrl("public/assets/team/default.webp");

export function TeamCard({
  name,
  designation,
  image,
  linkedin,
  github,
  x,
  muid,
  lead,
  team,
}: TeamCardProps) {
  const [showAllRoles, setShowAllRoles] = useState(false);

  const teamRoles: string[] = team
    ? team
        .split(",")
        .map((role) => role.trim())
        .filter((role) => role !== "")
    : [];

  const displayedRoles = showAllRoles ? teamRoles : teamRoles.slice(0, 1);
  const hiddenCount = teamRoles.length - 1;

  return (
    <Card className="mx-auto flex max-w-md w-full min-h-42 md:min-h-47 overflow-hidden p-0">
      <CardContent className="flex flex-1 min-w-0 flex-row items-stretch gap-2 p-0">
        <div className="relative w-28 sm:w-36 shrink-0 overflow-hidden">
          <MuImage
            src={image ? cdnUrl(image) : fallbackImage}
            fallbackSrc={fallbackImage}
            alt={name}
            fill
            sizes="(min-width: 640px) 144px, 112px"
            className="object-cover object-center"
          />
        </div>

        <div className="flex flex-col justify-center gap-1.5 w-full min-w-0 py-3 pr-4 text-left">
          {name && <h3 className="text-2xl font-semibold wrap-break-word">{name}</h3>}
          {(lead || designation) && (
            <p className="text-sm text-muted-foreground">{lead ? `${lead} Lead` : designation}</p>
          )}
          {muid && <p className="text-xs text-muted-foreground wrap-break-word">{muid}</p>}
          {teamRoles.length > 0 && (
            <ul className="flex flex-wrap justify-start gap-1.5 mt-2 p-0 list-none">
              {displayedRoles.map((role) => (
                <li key={role}>
                  <Badge variant="secondary" className="font-medium whitespace-normal">
                    {role}
                  </Badge>
                </li>
              ))}
              {hiddenCount > 0 && (
                <li>
                  <Button
                    type="button"
                    variant="plain"
                    size="sm"
                    className="h-6 bg-muted px-2.5 text-xs"
                    aria-expanded={showAllRoles}
                    onClick={() => setShowAllRoles((shown) => !shown)}
                  >
                    {showAllRoles ? "Show less" : `+${hiddenCount} more`}
                  </Button>
                </li>
              )}
            </ul>
          )}

          {(linkedin || github || x) && (
            <div className="flex flex-wrap justify-start gap-2.5 mt-2">
              {linkedin && (
                <MuLink
                  href={linkedin}
                  aria-label={`${name} on LinkedIn`}
                  className="text-foreground hover:text-brand-blue transition-colors"
                >
                  <FaLinkedin size={24} />
                </MuLink>
              )}
              {github && (
                <MuLink
                  href={github}
                  aria-label={`${name} on GitHub`}
                  className="text-foreground hover:text-brand-blue transition-colors"
                >
                  <FaGithub size={24} />
                </MuLink>
              )}
              {x && (
                <MuLink
                  href={x}
                  aria-label={`${name} on X`}
                  className="text-foreground hover:text-brand-blue transition-colors"
                >
                  <FaTwitter size={24} />
                </MuLink>
              )}
            </div>
          )}
        </div>
      </CardContent>
    </Card>
  );
}
