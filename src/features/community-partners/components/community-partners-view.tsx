import { MuLink } from "@/components/layouts";
import { CtaBanner, PageHero, Section, SectionHeading } from "@/components/sections";
import { Button } from "@/components/ui/button";
import { communityPartners } from "../data/community-partners.data";
import type { Partner } from "../types";
import { CommunityCard } from "./community-card";

export function CommunityPartnersView() {
  return (
    <div className="min-h-screen">
      <PageHero
        title={
          <>
            <span className="text-brand-blue">µLearn Community</span> Partners
          </>
        }
        description="When a group of like-minded people comes together, interesting things take place. When multiple communities join hands for a common aim, things get even more interesting!"
        actions={
          <Button asChild size="lg">
            <MuLink href="/contact">Become a Partner</MuLink>
          </Button>
        }
        image={{
          src: "/assets/partners/coding-workshop.webp",
          alt: "Coding Workshop Animation",
          width: 500,
          height: 500,
        }}
        imageClassName="aspect-square max-w-xs lg:max-w-lg"
        maskClassName="mask-b-from-100% mix-blend-multiply"
      />

      <Section>
        <SectionHeading
          title={
            <>
              Featured <span className="text-brand-blue">Community</span> Partners
            </>
          }
          description="µLearn has partnered with multiple communities to give peers the best resources and events to learn and upskill."
        />

        <div className="mt-12 grid grid-cols-1 place-items-center sm:grid-cols-2 lg:grid-cols-3">
          {(communityPartners as Partner[]).map((partner) => (
            <CommunityCard
              key={partner.name}
              name={partner.name}
              image={partner.image}
              link={partner.link}
              customlink={partner.customlink}
            />
          ))}
        </div>
      </Section>

      <CtaBanner
        title="Become a community partner"
        description="Bring your community together with µLearn and help more people learn."
        action={{ label: "Become a Partner", href: "/contact" }}
      />
    </div>
  );
}
