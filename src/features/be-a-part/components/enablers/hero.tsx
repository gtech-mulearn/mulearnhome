import { MuLink } from "@/components/layouts";
import { PageHero } from "@/components/sections";
import { Button } from "@/components/ui/button";
import { clientEnv } from "@/config/env.client";

export function EnablersHero() {
  return (
    <PageHero
      title={
        <>
          Empower your campus with <span className="text-brand-blue">µLearn</span>
        </>
      }
      description="Become a µLearn Campus Enabler. Guide student chapters, champion learning by doing, and help your institution grow with the community."
      actions={
        <>
          <Button asChild className="font-semibold">
            <MuLink href={clientEnv.NEXT_PUBLIC_APP_URL}>Join as Enabler</MuLink>
          </Button>
          <Button asChild variant="outline">
            <MuLink href="#get-started">How to begin</MuLink>
          </Button>
        </>
      }
      image={{
        src: "/assets/be-a-part/enabler.webp",
        alt: "µLearn Campus Enabler",
        width: 830,
        height: 1100,
        sizes: "(min-width: 1024px) 384px, (min-width: 640px) 320px, 240px",
      }}
      imageClassName="max-w-[15rem] sm:max-w-xs lg:max-w-sm"
    />
  );
}
