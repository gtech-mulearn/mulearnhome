import { Section } from "@/components/sections";
import { Skeleton } from "@/components/ui/skeleton";

const TIERS = ["brick", "beam", "pillar", "cornerstone"];
const FIELDS = ["name", "donation-name", "email", "phone", "pan"];

export function DonationFormSkeleton() {
  return (
    <Section id="donate-form" className="scroll-mt-20">
      <div aria-hidden="true">
        <div className="flex flex-col items-center gap-3">
          <Skeleton className="h-14 w-full max-w-md rounded-full sm:h-11" />
          <Skeleton className="h-11 w-56 rounded-full" />
        </div>
        <Skeleton className="mx-auto mt-10 h-28 w-full max-w-2xl" />
        <div className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-4">
          {TIERS.map((tier) => (
            <Skeleton key={tier} className="h-72 rounded-xl" />
          ))}
        </div>
        <Skeleton className="mt-6 h-36 rounded-xl sm:h-24" />
        <div className="mt-10 grid grid-cols-1 gap-5 pt-16 sm:grid-cols-2">
          {FIELDS.map((field) => (
            <Skeleton key={field} className="h-16" />
          ))}
        </div>
        <Skeleton className="mt-6 h-36 sm:h-28" />
      </div>
    </Section>
  );
}
