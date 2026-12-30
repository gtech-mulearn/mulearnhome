import { getInterestGroupDisplayItems } from "@/shared/api/interest-groups.api";
import { CTA } from "./cta";
import { LearnersHero } from "./hero";
import { LearnerIntro } from "./intro";
import { LearnersOnboarding } from "./onboarding";
import { RankingSection } from "./ranking";
import { LearnersStatus } from "./status";
import { WhatYouGet } from "./what-you-get";
import { WhyKarmaPoints } from "./why-karma-points";

export async function LearnersView() {
  const interestGroups = await getInterestGroupDisplayItems();

  return (
    <div className="min-h-screen bg-background">
      <LearnersHero />
      <LearnerIntro />
      <WhatYouGet />
      <RankingSection />
      <WhyKarmaPoints />
      <LearnersOnboarding />
      <LearnersStatus interestGroupCount={interestGroups.length} />
      <CTA />
    </div>
  );
}
