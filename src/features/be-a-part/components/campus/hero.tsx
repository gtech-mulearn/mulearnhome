import { MuLink } from "@/components/layouts";
import { PageHero } from "@/components/sections";
import { Button } from "@/components/ui/button";
import { MemberCount } from "./member-count";

export const CAMPUS_APPLY_URL = "https://mulearn.org/r/campus-call-27";

export function CampusHero() {
  return (
    <PageHero
      title={
        <>
          Start a <span className="text-brand-blue">µLearn</span> Campus Chapter
        </>
      }
      description={
        <>
          Ignite your community. Build the future through peer-to-peer learning, proof-of-work and a{" "}
          <MemberCount />
          strong network of learners.
        </>
      }
      actions={
        <>
          <Button asChild className="font-semibold">
            <MuLink href={CAMPUS_APPLY_URL} newTab>
              Apply to Start a Chapter
            </MuLink>
          </Button>
          <Button asChild variant="outline" className="rounded-full">
            <MuLink href="#journey">See how it works</MuLink>
          </Button>
        </>
      }
      image={{
        src: "/assets/campus/community.webp",
        alt: "µLearn learners together on campus",
        width: 1200,
        height: 625,
      }}
      maskClassName="mask-r-from-85%"
    />
  );
}
