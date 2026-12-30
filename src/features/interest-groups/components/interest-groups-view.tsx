import { MuLink } from "@/components/layouts";
import {
  CtaBanner,
  FeatureCard,
  PageHero,
  Section,
  SectionHeading,
  StepsSection,
} from "@/components/sections";
import { Button } from "@/components/ui/button";
import { clientEnv } from "@/config/env.client";
import { getInterestGroupDisplayItems } from "@/shared/api/interest-groups.api";
import { InterestGroupDirectory } from "@/shared/components/interest-groups/interest-group-directory";
import { igCoreValues, igJourneySteps } from "../data/interest-groups.data";

const APP_BASE_URL = clientEnv.NEXT_PUBLIC_APP_URL.replace(/\/+$/, "");
const JOIN_URL = `${APP_BASE_URL}/dashboard/profile`;

export async function InterestGroupsView() {
  const groups = await getInterestGroupDisplayItems();

  return (
    <div className="min-h-screen bg-background">
      <PageHero
        title={
          <>
            Find your <span className="text-brand-blue">tribe</span>, grow together
          </>
        }
        description="Join communities where learners explore specific domains, collaborate on projects and grow together through shared curiosity and hands-on learning. To join, sign in and choose your groups on your profile page."
        actions={
          <>
            <Button asChild className="font-semibold">
              <MuLink href="#groups">Browse groups</MuLink>
            </Button>
            <Button asChild variant="outline" className="rounded-full">
              <MuLink href={JOIN_URL}>Join an Interest Group</MuLink>
            </Button>
          </>
        }
        image={{
          src: "/assets/interestgroups/hero.webp",
          alt: "A team of climbers roped together, ascending a snowy peak against a blue sun",
          width: 1200,
          height: 900,
        }}
        imageClassName="max-w-md sm:max-w-xl lg:max-w-none"
        // The art is opaque with an off-white sky, so fade every edge into the page.
        maskClassName="mask-x-from-85% mask-t-from-85%"
      />

      <Section>
        <SectionHeading
          title={
            <>
              Built on community <span className="text-brand-blue">values</span>
            </>
          }
          description="At µLearn, we believe in the power of learning together."
        />
        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {igCoreValues.map((value, index) => (
            <FeatureCard
              key={value.title}
              icon={value.icon}
              title={value.title}
              description={value.description}
              index={index}
            />
          ))}
        </div>
      </Section>

      <StepsSection
        title={
          <>
            Your learning <span className="text-brand-blue">journey</span>
          </>
        }
        description="From curiosity to career readiness in five steps."
        steps={igJourneySteps}
        action={
          <Button asChild className="font-semibold">
            <MuLink href={JOIN_URL}>Start your journey</MuLink>
          </Button>
        }
      />

      <InterestGroupDirectory groups={groups} />

      <CtaBanner
        title="Ready to find your tribe?"
        description="Join thousands of learners who are building skills, making connections and preparing for the careers of tomorrow. Sign in and choose your groups on your profile page."
        action={{ label: "Join an Interest Group", href: JOIN_URL }}
      />
    </div>
  );
}
