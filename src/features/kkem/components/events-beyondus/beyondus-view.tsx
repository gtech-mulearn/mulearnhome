import { MuLink } from "@/components/layouts";
import {
  CtaBanner,
  IconList,
  ImageCardGrid,
  PageHero,
  Section,
  SectionHeading,
  SplitSection,
  StatPanel,
  StatTile,
} from "@/components/sections";
import { Button } from "@/components/ui/button";
import { cdnUrl } from "@/shared";
import { kkem } from "../../data/kkem.data";

export function BeyondusView() {
  return (
    <div className="min-h-screen">
      <PageHero
        title={
          <>
            Beyond <span className="text-brand-blue">Us</span>
          </>
        }
        description="A hackathon that put technical knowledge and problem solving to the test, held in association with the Kerala Knowledge Economy Mission as part of Kerala Skill Express."
        actions={
          <>
            <Button asChild className="font-semibold">
              <MuLink href="#winners">See the winners</MuLink>
            </Button>
            <Button asChild variant="outline">
              <MuLink href="/kkem">Back to KKEM</MuLink>
            </Button>
          </>
        }
        image={{
          src: cdnUrl("src/modules/Public/KKEM/assets/past_events/beyondus/beyondus.png"),
          alt: "Beyond Us Hackathon poster",
          width: 1080,
          height: 1080,
        }}
        imageClassName="aspect-square max-w-xs sm:max-w-sm lg:max-w-md"
        maskClassName="mask-b-from-100% rounded-2xl"
      />

      <SplitSection
        title={
          <>
            About the <span className="text-brand-blue">event</span>
          </>
        }
        description="Teams built working ideas in two domains, design and software, with three prizes in each."
      >
        <IconList items={kkem.beyondUsDetails} />
      </SplitSection>

      <Section className="pt-0 md:pt-0">
        <StatPanel>
          <div className="grid gap-4 sm:grid-cols-3">
            {kkem.beyondUsStats.map((stat) => (
              <StatTile key={stat.label} {...stat} />
            ))}
          </div>
        </StatPanel>
      </Section>

      <Section id="winners" className="scroll-mt-20">
        <SectionHeading
          className="max-w-7xl"
          title={
            <>
              Winners: <span className="text-brand-blue">Design Domain</span>
            </>
          }
        />
        <ImageCardGrid cards={kkem.winnersDesign} imageClassName="aspect-square" />
      </Section>

      <Section>
        <SectionHeading
          className="max-w-7xl"
          title={
            <>
              Winners: <span className="text-brand-blue">Software Domain</span>
            </>
          }
        />
        <ImageCardGrid cards={kkem.winnersSoftware} imageClassName="aspect-square" />
      </Section>

      <CtaBanner
        title="More events with KKEM"
        description="See the other hackathons and learning events µLearn has run with the mission."
        action={{ label: "View all KKEM events", href: "/kkem#events" }}
      />
    </div>
  );
}
