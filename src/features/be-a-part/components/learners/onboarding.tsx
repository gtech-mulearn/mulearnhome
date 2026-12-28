import { MuLink } from "@/components/layouts";
import { StepsSection } from "@/components/sections";
import { Button } from "@/components/ui/button";
import { clientEnv } from "@/config/env.client";
import { onboardingSteps } from "../../data/learners.data";

export const LearnersOnboarding = () => {
  return (
    <StepsSection
      id="get-started"
      title={
        <>
          How to begin your <span className="text-brand-blue">journey</span>
        </>
      }
      description="Three steps from sign-up to your first karma points."
      steps={onboardingSteps}
      action={
        <Button asChild className="font-semibold">
          <MuLink href={clientEnv.NEXT_PUBLIC_APP_URL}>Create your account</MuLink>
        </Button>
      }
    />
  );
};
