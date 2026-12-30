import { MuLink } from "@/components/layouts";
import { StepsSection } from "@/components/sections";
import { Button } from "@/components/ui/button";
import { campusChapter } from "../../data/campus.data";
import { CAMPUS_APPLY_URL } from "./hero";

export function Journey() {
  return (
    <StepsSection
      id="journey"
      title={
        <>
          Your chapter <span className="text-brand-blue">journey</span>
        </>
      }
      description="Seven steps from interest to impact. The Foundation supports you at every one of them."
      steps={campusChapter.journey}
      action={
        <Button asChild className="font-semibold">
          <MuLink href={CAMPUS_APPLY_URL} newTab>
            Apply to Start a Chapter
          </MuLink>
        </Button>
      }
    />
  );
}
