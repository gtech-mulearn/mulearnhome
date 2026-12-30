import { MuLink } from "@/components/layouts";
import {
  CtaBanner,
  FeatureCard,
  IconList,
  PageHero,
  Section,
  SectionHeading,
  StepsSection,
} from "@/components/sections";
import { Button } from "@/components/ui/button";
import { clientEnv } from "@/config/env.client";
import {
  circleBenefits,
  circleDomains,
  circleFeatures,
  circleSteps,
} from "../data/learning-circle.data";

const CIRCLES_URL = `${clientEnv.NEXT_PUBLIC_APP_URL}dashboard/learning-circle`;

export function LearningCircleView() {
  return (
    <div className="min-h-screen bg-background">
      <PageHero
        title={
          <>
            Join a <span className="text-brand-blue">Learning Circle</span>
          </>
        }
        description={
          <>
            <p className="text-xl md:text-2xl font-bold">Learn, Collaborate & Grow Together</p>
            <p className="mt-3 text-lg">
              Learning Circles are µLearn’s peer-learning communities where people grow through
              shared interests, discussions, and projects. It’s a space to explore, collaborate, and
              improve together.
            </p>
            <p className="mt-3 text-base text-muted-foreground">
              Sign in, pick a circle and ask to join. The circle&apos;s lead approves your request.
            </p>
          </>
        }
        actions={
          <Button asChild className="font-semibold">
            <MuLink href={CIRCLES_URL}>Join a Learning Circle</MuLink>
          </Button>
        }
        image={{
          src: "/assets/learning-circle/learning-circle-illustration.svg",
          alt: "Learning Circle illustration",
          width: 750,
          height: 500,
        }}
      />

      <Section>
        <SectionHeading
          title={
            <>
              What are <span className="text-brand-blue">Learning Circles</span>?
            </>
          }
          description={
            <>
              Learning Circles are community-driven, peer-learning groups within µLearn. They are
              designed to help you learn in a collaborative and supportive environment. It&apos;s
              all about growing together!
              <br />
              <br />
              Join collaborative learning groups focused on specific topics. Learn together, share
              knowledge, and track your progress in a supportive community.
            </>
          }
        />
        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {circleFeatures.map((feature, index) => (
            <FeatureCard key={feature.title} {...feature} index={index} />
          ))}
        </div>
      </Section>

      <Section>
        <SectionHeading
          title={
            <>
              Explore Learning <span className="text-brand-blue">Domains</span>
            </>
          }
          description="Choose from a wide range of specialized learning areas and find your perfect circle"
        />
        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {circleDomains.map((domain, index) => (
            <MuLink key={domain.title} href="/interest-groups#groups" className="block rounded-2xl">
              <FeatureCard {...domain} index={index} />
            </MuLink>
          ))}
        </div>
      </Section>

      <StepsSection
        title={
          <>
            How to Create a <span className="text-brand-blue">Learning Circle</span>
          </>
        }
        description="A quick 6-step flow to launch your circle"
        steps={circleSteps}
      />

      <Section>
        <div className="grid gap-12 lg:grid-cols-2 lg:items-center lg:gap-20">
          <SectionHeading
            align="left"
            title={
              <>
                The <span className="text-brand-blue">Benefits</span>
              </>
            }
            description="Discover the unique advantages of collaborative learning at µLearn"
            className="mx-auto text-center lg:mx-0 lg:text-left"
          />
          <IconList items={circleBenefits} />
        </div>
      </Section>

      <CtaBanner
        title="Ready to Start Your Learning Journey?"
        description="Join a Learning Circle today and experience the power of peer learning at µLearn. Dive into a supportive community where you can collaborate on exciting projects, share your knowledge, and accelerate your growth."
        action={{ label: "Join a Learning Circle", href: CIRCLES_URL }}
      />
    </div>
  );
}
