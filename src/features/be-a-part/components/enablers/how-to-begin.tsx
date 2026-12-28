import { MuLink } from "@/components/layouts";
import { StepsSection } from "@/components/sections";
import { Button } from "@/components/ui/button";
import { clientEnv } from "@/config/env.client";
import { enablerOnboardingSteps } from "../../data/enablers.data";

export function Onboarding() {
  return (
    <StepsSection
      id="get-started"
      title={
        <>
          How to begin as an <span className="text-brand-blue">Enabler</span>
        </>
      }
      description="Five steps to start guiding a chapter on your campus."
      steps={enablerOnboardingSteps}
      action={
        <Button asChild className="font-semibold">
          <MuLink href={clientEnv.NEXT_PUBLIC_APP_URL}>Create your account</MuLink>
        </Button>
      }
    />
  );
}
