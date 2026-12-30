import { Building2, Handshake, MapPin, ReceiptIndianRupee } from "lucide-react";
import { Suspense } from "react";
import { IconList, Section, SectionHeading } from "@/components/sections";
import { organization } from "@/config/organization";
import { getInterestGroupDisplayItems } from "@/shared/api/interest-groups.api";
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
      <Section className="pt-0 md:pt-0">
        <SectionHeading
          size="sm"
          title={
            <>
              Who receives your <span className="text-brand-blue">donation</span>
            </>
          }
          className="mb-8"
        />
        <IconList
          items={[
            {
              icon: Building2,
              title: organization.legalName,
              description: `${organization.structure}. CIN: ${organization.cin}`,
            },
            { icon: MapPin, title: "Registered address", description: organization.address },
            { icon: Handshake, title: "Ownership", description: organization.ownership },
            { icon: ReceiptIndianRupee, title: "Tax status", description: organization.taxStatus },
          ]}
        />
      </Section>
    </div>
  );
}
