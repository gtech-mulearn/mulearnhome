import { ArrowUpRight } from "lucide-react";
import { MuLink } from "@/components/layouts";
import { CtaBanner, PageHero, Section, SectionHeading } from "@/components/sections";
import { Card } from "@/components/ui/card";
import { cn } from "@/lib/utils";
import { GITHUB_URL, interestChannels, mainChannels } from "../data/socials.data";
import type { InterestChannel, SocialChannel } from "../types/socials.types";

const arrowClassName =
  "ml-auto size-5 shrink-0 text-muted-foreground transition-all group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-brand-blue";

function ChannelTile({ channel }: { channel: SocialChannel }) {
  const Icon = channel.icon;
  return (
    <MuLink href={channel.href} className="group block">
      <Card className="flex h-full items-center gap-4 rounded-2xl border-brand-blue/10 p-4 shadow-sm transition-all duration-300 group-hover:-translate-y-0.5 group-hover:border-brand-blue/30 group-hover:shadow-md sm:p-6">
        <span
          className={cn(
            "flex size-12 shrink-0 items-center justify-center rounded-xl text-2xl text-primary-foreground sm:size-14",
            channel.color,
          )}
        >
          <Icon aria-hidden="true" />
        </span>
        <div className="min-w-0">
          <h3 className="text-lg font-bold text-foreground sm:text-xl">{channel.name}</h3>
          <p className="truncate text-sm text-muted-foreground">{channel.handle}</p>
        </div>
        <ArrowUpRight className={arrowClassName} aria-hidden="true" />
      </Card>
    </MuLink>
  );
}

function InterestRow({ channel }: { channel: InterestChannel }) {
  return (
    <MuLink
      href={`https://instagram.com/${channel.handle}`}
      className="group flex items-center gap-4 border-b border-border py-4"
    >
      <div className="min-w-0">
        <h3 className="font-bold text-foreground transition-colors group-hover:text-brand-blue">
          {channel.topic}
        </h3>
        <p className="truncate text-sm text-muted-foreground">@{channel.handle}</p>
      </div>
      <ArrowUpRight className={arrowClassName} aria-hidden="true" />
    </MuLink>
  );
}

export function SocialsView() {
  return (
    <div className="min-h-screen bg-background">
      <PageHero
        title={
          <>
            Follow <span className="text-brand-blue">µLearn</span>
          </>
        }
        description="News, events and opportunities, on the platform you already use."
      />

      <Section className="pt-0 md:pt-0">
        <h2 className="sr-only">Main channels</h2>
        <ul className="grid gap-3 sm:grid-cols-2 sm:gap-4 lg:grid-cols-3">
          {mainChannels.map((channel) => (
            <li key={channel.name}>
              <ChannelTile channel={channel} />
            </li>
          ))}
        </ul>
      </Section>

      <Section className="pt-0 md:pt-0">
        <SectionHeading
          align="left"
          size="sm"
          title={
            <>
              Follow what you&apos;re <span className="text-brand-blue">into</span>
            </>
          }
        />
        <ul className="mt-6 grid gap-x-10 sm:grid-cols-2 lg:grid-cols-3">
          {interestChannels.map((channel) => (
            <li key={channel.handle}>
              <InterestRow channel={channel} />
            </li>
          ))}
        </ul>
      </Section>

      <CtaBanner
        title="Build µLearn with us"
        description="Our projects are on GitHub. Explore the code and contribute."
        action={{ label: "View on GitHub", href: GITHUB_URL }}
      />
    </div>
  );
}
