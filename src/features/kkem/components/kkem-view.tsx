import { MuLink } from "@/components/layouts";
import {
  CtaBanner,
  FeatureCard,
  ImageCardGrid,
  PageHero,
  Section,
  SectionHeading,
  StatPanel,
  StatTile,
  StepsSection,
} from "@/components/sections";
import { Button } from "@/components/ui/button";
import { kkem } from "../data/kkem.data";

export function KkemView() {
  return (
    <div className="min-h-screen">
      <PageHero
        title={
          <>
            Kerala <span className="text-brand-blue">Knowledge Economy</span> Mission
          </>
        }
        description="KKEM is a Government of Kerala initiative under K-DISC that aims to create jobs for educated people by turning Kerala into a knowledge society. µLearn has worked with the mission on hackathons and learning events for students."
        actions={
          <>
            <Button asChild className="font-semibold">
              <MuLink href="#events">See our events</MuLink>
            </Button>
            <Button asChild variant="outline">
              <MuLink href={kkem.websiteUrl}>Visit KKEM</MuLink>
            </Button>
          </>
        }
        image={{
          src: "/assets/kkem/kkem-hero.svg",
          alt: "",
          width: 500,
          height: 500,
        }}
        imageClassName="aspect-square max-w-xs sm:max-w-sm lg:max-w-md"
      />

      <Section>
        <SectionHeading
          className="max-w-7xl"
          title={
            <>
              What <span className="text-brand-blue">KKEM</span> offers
            </>
          }
          description="Launched in February 2021, the mission set out to help 20 lakh people find work. It connects job seekers, employers and trainers through its Digital Workforce Management System (DWMS)."
        />
        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {kkem.support.map((item, index) => (
            <FeatureCard key={item.title} {...item} index={index} />
          ))}
        </div>
        <StatPanel className="mt-12">
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {kkem.stats.map((stat) => (
              <StatTile key={stat.label} {...stat} />
            ))}
          </div>
          <p className="mt-6 text-center text-sm text-muted-foreground">
            DWMS figures published by KKEM, as of December 2026.
          </p>
        </StatPanel>
      </Section>

      <StepsSection
        title={
          <>
            Get started with <span className="text-brand-blue">DWMS</span>
          </>
        }
        description="Four steps from signing up to applying for work."
        steps={kkem.steps}
        action={
          <Button asChild className="font-semibold">
            <MuLink href={kkem.websiteUrl}>Open DWMS</MuLink>
          </Button>
        }
      />

      <Section id="events" className="scroll-mt-20">
        <SectionHeading
          className="max-w-7xl"
          title={
            <>
              µLearn and KKEM <span className="text-brand-blue">events</span>
            </>
          }
          description="Hackathons, bootcamps and learning challenges from 2023."
        />
        <ImageCardGrid cards={kkem.events} />
      </Section>

      <CtaBanner
        title="Find your interest group"
        description="Pick a field, learn with others and build skills through µLearn's interest groups."
        action={{ label: "Browse interest groups", href: "/interest-groups" }}
      />
    </div>
  );
}
