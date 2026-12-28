import { Compass, Handshake, Info, type LucideIcon, Zap } from "lucide-react";
import type { ReactNode } from "react";
import { CtaBanner, FeatureCard, PageHero, Section, SectionHeading } from "@/components/sections";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { badgeVariants } from "@/components/ui/badge";
import { clientEnv } from "@/config/env.client";
import { cn } from "@/lib/utils";

type NeedKey = "Autonomy" | "Competence" | "Relatedness";

const blueStyle = {
  text: "text-brand-blue",
  item: "bg-brand-blue/5 data-[state=open]:bg-brand-blue/12",
  badge: "bg-brand-blue/15",
};

const needStyles: Record<NeedKey, typeof blueStyle> = {
  Autonomy: blueStyle,
  Competence: {
    text: "text-brand-purple",
    item: "bg-brand-purple/5 data-[state=open]:bg-brand-purple/12",
    badge: "bg-brand-purple/15",
  },
  Relatedness: blueStyle,
};

const needs: { key: NeedKey; icon: LucideIcon; description: string }[] = [
  {
    key: "Autonomy",
    icon: Compass,
    description:
      "The experience of volition — acting from one's own values and interests, not external pressure. People perform better and stay intrinsically motivated when they feel in control of their own journey.",
  },
  {
    key: "Competence",
    icon: Zap,
    description:
      "The need to feel effective and capable in one's activities. When people receive meaningful, progressive feedback, they internalise growth rather than chase external validation.",
  },
  {
    key: "Relatedness",
    icon: Handshake,
    description:
      "The need to feel connected, valued, and to matter to others. Belonging to a community transforms isolated learning into a shared identity and sustains long-term engagement.",
  },
];

const pillars: { key: NeedKey; title: string; description: ReactNode }[] = [
  {
    key: "Autonomy",
    title: "Interest Groups & Self-Directed Tracks",
    description:
      "Learners choose their own domains, set their own pace, and build a portfolio around what genuinely interests them — not a prescribed syllabus. The platform never forces a path.",
  },
  {
    key: "Autonomy",
    title: "Open Task System",
    description:
      "Members pick up tasks from the karma system based on what they want to build, reinforcing that every action taken is a voluntary, self-chosen proof of work.",
  },
  {
    key: "Competence",
    title: "Karma Points & Proof of Work",
    description: (
      <>
        Every verified contribution earns karma — a transparent, earned signal of real capability.
        Unlike grades, karma reflects what someone has <em>done</em>, not just what they know,
        making growth visible and concrete.
      </>
    ),
  },
  {
    key: "Competence",
    title: "Skill Ranks & Progressive Challenges",
    description:
      "The tiered level system ensures learners are consistently in the zone of proximal development — challenged enough to grow, supported enough to succeed.",
  },
  {
    key: "Relatedness",
    title: "Circles & Campus Communities",
    description:
      "µLearn's circle structure turns individual learners into co-creators with local peers. Real belonging happens at the campus level before scaling to the national network.",
  },
  {
    key: "Relatedness",
    title: "Peer-Led Mentorship",
    description:
      "The platform is explicitly peer-led: seniors guide juniors, and every cohort generates its own next layer of mentors — embedding relatedness into the very structure of growth.",
  },
];

const organization = {
  "@type": "Organization",
  name: "µLearn",
  url: "https://mulearn.org/",
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Article",
  headline: "Self-Determination Theory (SDT)",
  about: {
    "@type": "DefinedTerm",
    name: "Self-Determination Theory",
    description:
      "A macro theory of human motivation and personality proposing that people thrive when the needs for autonomy, competence, and relatedness are met.",
  },
  author: organization,
  publisher: organization,
  mainEntityOfPage: "https://mulearn.org/self-determination-theory",
};

export function SelfDeterminationTheoryView() {
  return (
    <div className="bg-background">
      <script
        type="application/ld+json"
        // biome-ignore lint/security/noDangerouslySetInnerHtml: static, build-time JSON-LD
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <Section className="py-6 sm:py-10 md:py-14">
        <div className="relative overflow-hidden rounded-4xl bg-linear-to-br from-brand-blue/15 via-background to-brand-purple/15">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-6 -top-6 h-80 w-80 sm:right-0"
          >
            <div className="absolute right-4 top-6 h-52 w-52 rotate-12 rounded-[2.5rem] bg-linear-to-br from-brand-blue/40 to-brand-blue/10 blur-[2px]" />
            <div className="absolute right-24 top-20 h-40 w-40 -rotate-6 rounded-4xl bg-linear-to-br from-brand-purple/35 to-transparent" />
            <div className="absolute right-10 top-2 h-28 w-28 rotate-45 rounded-3xl border border-background/50 bg-background/30 backdrop-blur-sm" />
          </div>

          <PageHero
            badge={
              <>
                <Info aria-hidden="true" /> The Science Behind µLearn
              </>
            }
            title={
              <>
                Self-Determination Theory <span className="text-brand-blue">(SDT)</span>
              </>
            }
            description={
              <>
                Developed by <strong>Edward L. Deci &amp; Richard M. Ryan</strong>
                <br />
                University of Rochester, 1985
              </>
            }
          />
        </div>
      </Section>

      <Section className="text-center">
        <p className="text-balance text-2xl font-medium leading-snug tracking-tight text-foreground sm:text-4xl sm:leading-snug">
          <span aria-hidden="true" className="text-brand-blue">
            →{" "}
          </span>
          Self-Determination Theory is a macro theory of human motivation and personality, proposing
          that people are most{" "}
          <span className="text-brand-blue">creative, engaged, and psychologically healthy</span>{" "}
          when three fundamental psychological needs are met. µLearn is intentionally architected
          around these <span className="text-brand-purple">three pillars</span> — not as a metaphor,
          but as a structural design principle.
        </p>
      </Section>

      <Section>
        <SectionHeading
          title={
            <>
              The Three Basic <span className="text-brand-blue">Psychological Needs</span>
            </>
          }
          description="The foundation of SDT"
        />
        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {needs.map(({ key, icon, description }, index) => (
            <FeatureCard
              key={key}
              icon={icon}
              title={key}
              description={description}
              index={index}
            />
          ))}
        </div>
      </Section>

      <Section>
        <SectionHeading
          title={
            <>
              How µLearn is built <span className="text-brand-blue">around SDT</span>
            </>
          }
          description="Theory, structurally applied"
        />
        <Accordion
          type="multiple"
          defaultValue={[pillars[0].title]}
          className="mt-12 flex flex-col gap-3"
        >
          {pillars.map(({ key, title, description }, index) => {
            const style = needStyles[key];
            return (
              <AccordionItem
                key={title}
                value={title}
                className={`rounded-3xl border-b-0 transition-colors [&>[role=region][data-state=closed]]:hidden ${style.item}`}
              >
                <AccordionTrigger className="gap-4 rounded-3xl p-5 hover:no-underline sm:gap-6 sm:p-7">
                  <span
                    className={`font-(family-name:--font-display) text-lg font-black tabular-nums sm:text-2xl ${style.text}`}
                  >
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <span className="flex flex-1 flex-col items-start gap-2 sm:flex-row sm:items-center sm:gap-6">
                    <span
                      className={cn(
                        badgeVariants({ variant: "outline" }),
                        "shrink-0 rounded-full border-transparent px-3 py-1",
                        style.badge,
                      )}
                    >
                      {key}
                    </span>
                    <span className="text-base font-bold tracking-tight text-foreground sm:text-xl">
                      {title}
                    </span>
                  </span>
                </AccordionTrigger>
                <AccordionContent forceMount className="px-5 pb-6 sm:px-7 sm:pb-7 sm:pl-14">
                  <p className="max-w-3xl text-sm leading-relaxed text-muted-foreground sm:text-base sm:leading-relaxed">
                    {description}
                  </p>
                </AccordionContent>
              </AccordionItem>
            );
          })}
        </Accordion>
      </Section>

      <CtaBanner
        title="Start your own learning journey"
        description="Choose your own path, build real skills and grow with your peers at µLearn."
        action={{ label: "Join µLearn", href: clientEnv.NEXT_PUBLIC_APP_URL }}
      />
    </div>
  );
}
