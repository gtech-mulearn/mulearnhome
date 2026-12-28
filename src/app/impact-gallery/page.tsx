import { MuLink } from "@/components/layouts";
import { PageHero, Section, SectionHeading } from "@/components/sections";
import { Button } from "@/components/ui/button";
import { clientEnv } from "@/config/env.client";
import { ImpactGalleryView, ImpactStats } from "@/features/impact-gallery";
import { constructMetadata } from "@/lib/metadata";

export const metadata = constructMetadata({
  title: "Impact Gallery",
  description:
    "See µLearn's impact through numbers, stories, and moments captured across the community.",
  keywords: ["impact gallery", "mulearn impact", "community stories", "milestones"],
  canonical: "https://mulearn.org/impact-gallery",
});

export default async function ImpactGallery() {
  return (
    <div className="min-h-screen">
      <PageHero
        title={
          <>
            μLearn <span className="text-brand-blue">Impact Gallery</span>
          </>
        }
        description={
          <>
            <p>A journey of milestones, growth, and the impact we&apos;ve created together.</p>
            <p className="mt-4 text-base font-semibold text-brand-blue">
              Stay Curious | Stay Active | Grow Every Day
            </p>
          </>
        }
        actions={
          <Button asChild size="lg">
            <MuLink href={clientEnv.NEXT_PUBLIC_APP_URL}>Join µLearn</MuLink>
          </Button>
        }
        image={{
          src: "/assets/impact-gallery/hero-pic.webp",
          alt: "μLearn Impact Gallery",
          width: 430,
          height: 486,
        }}
        imageClassName="max-w-xs lg:max-w-md"
      />

      <ImpactStats />

      <Section>
        <SectionHeading
          title={
            <>
              Our <span className="text-brand-blue">Impact</span> in Action
            </>
          }
          className="mb-12"
        />
        <ImpactGalleryView />
      </Section>
    </div>
  );
}
