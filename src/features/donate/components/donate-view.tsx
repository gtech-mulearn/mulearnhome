import { Suspense } from "react";
import { getInterestGroupDisplayItems } from "@/shared";
import { DonateHero } from "./donate-hero";
import { DonationForm } from "./donation-form";
import { DonationFormSkeleton } from "./donation-form-skeleton";
import { GallerySneakPeek } from "./gallery-sneak-peek";
import { TrustBar } from "./trust-bar";
import { WhereItGoes } from "./where-it-goes";

export async function DonateView() {
  const interestGroups = await getInterestGroupDisplayItems();

  return (
    <div className="min-h-screen">
      <DonateHero />
      <Suspense fallback={<DonationFormSkeleton />}>
        <DonationForm />
      </Suspense>
      <WhereItGoes />
      <GallerySneakPeek />
      <TrustBar interestGroupCount={interestGroups.length} />
    </div>
  );
}
