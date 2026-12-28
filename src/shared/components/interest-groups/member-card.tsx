"use client";

import { Github, Instagram, Linkedin, type LucideIcon, Twitter } from "lucide-react";
import { useState } from "react";
import { MuImage, MuLink } from "@/components/layouts";
import { cn } from "@/lib/utils";
import type { ApiMember } from "../../types";

/** The API stores bare handles (e.g. "octocat"); a few entries are already full URLs. */
const SOCIALS: {
  key: "linkedin" | "github" | "twitter" | "instagram";
  label: string;
  icon: LucideIcon;
  profileUrl: (handle: string) => string;
}[] = [
  {
    key: "linkedin",
    label: "LinkedIn",
    icon: Linkedin,
    profileUrl: (h) => `https://linkedin.com/in/${h}`,
  },
  { key: "github", label: "GitHub", icon: Github, profileUrl: (h) => `https://github.com/${h}` },
  { key: "twitter", label: "X", icon: Twitter, profileUrl: (h) => `https://x.com/${h}` },
  {
    key: "instagram",
    label: "Instagram",
    icon: Instagram,
    profileUrl: (h) => `https://instagram.com/${h}`,
  },
];

function toSocialUrl(value: string, profileUrl: (handle: string) => string) {
  if (/^https?:\/\//i.test(value)) return value;
  if (/^[\w.-]+\.[a-z]{2,}\//i.test(value)) return `https://${value}`; // "linkedin.com/in/x"
  return profileUrl(encodeURIComponent(value.replace(/^@/, "")));
}

export function MemberCard({ member, isLead = false }: { member: ApiMember; isLead?: boolean }) {
  const [imgError, setImgError] = useState(false);

  const initial = member.full_name?.trim()?.charAt(0)?.toUpperCase() || "?";
  const profilePicUrl = member.profile_pic || "";
  const hasValidPic = Boolean(profilePicUrl && profilePicUrl.trim() !== "" && !imgError);

  const roleOrContext =
    member.role || member.company || member.org || (member.muid ? `@${member.muid}` : "");

  const socials = SOCIALS.filter(({ key }) => member.socials?.[key]?.trim());

  return (
    <div
      className={cn(
        "group relative flex items-center gap-3 rounded-2xl border p-3.5 shadow-xs transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md",
        isLead
          ? "border-brand-blue/30 bg-brand-blue/5"
          : "border-brand-blue/10 bg-card hover:border-brand-blue/25",
      )}
    >
      <div
        className={cn(
          "relative flex shrink-0 select-none items-center justify-center overflow-hidden rounded-full bg-brand-blue/10 font-bold text-brand-blue",
          isLead ? "size-11 ring-2 ring-brand-blue/40" : "size-10",
        )}
      >
        {hasValidPic ? (
          <MuImage
            src={profilePicUrl}
            alt={member.full_name}
            fill
            sizes="44px"
            className="object-cover"
            onError={() => setImgError(true)}
          />
        ) : (
          <span className={isLead ? "text-base" : "text-sm"}>{initial}</span>
        )}
      </div>

      <div className="min-w-0 flex-1">
        <div className="flex flex-wrap items-center gap-1.5">
          <h4 className="truncate text-sm font-bold text-foreground transition-colors group-hover:text-brand-blue">
            {member.full_name}
          </h4>
          {isLead && (
            <span className="shrink-0 rounded-full bg-brand-blue px-1.5 py-px text-[10px] font-bold text-primary-foreground">
              Lead
            </span>
          )}
        </div>
        {roleOrContext && (
          <p className="mt-0.5 truncate text-xs font-medium text-muted-foreground">
            {roleOrContext}
          </p>
        )}
      </div>

      {socials.length > 0 && (
        <div className="flex shrink-0 items-center gap-0.5">
          {socials.map(({ key, label, icon: Icon, profileUrl }) => (
            <MuLink
              key={key}
              href={toSocialUrl(member.socials?.[key]?.trim() ?? "", profileUrl)}
              newTab
              className="rounded-lg p-1.5 text-muted-foreground transition-colors hover:bg-brand-blue/10 hover:text-brand-blue"
              aria-label={`${member.full_name}'s ${label}`}
            >
              <Icon className="size-3.5" />
            </MuLink>
          ))}
        </div>
      )}
    </div>
  );
}
