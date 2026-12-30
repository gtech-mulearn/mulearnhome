import { MuLink } from "@/components/layouts";
import { PageHero } from "@/components/sections";
import { Button } from "@/components/ui/button";

export function DonateHero() {
  return (
    <PageHero
      title={
        <>
          Your contribution doesn&apos;t end with a receipt.{" "}
          <span className="text-brand-blue">It begins with a learner.</span>
        </>
      }
      description="Powering communities, learning spaces, events, technology, and opportunities across the µLearn ecosystem."
      actions={
        <>
          <Button asChild size="lg">
            <MuLink href="#donate-form">Donate now</MuLink>
          </Button>
          <Button asChild size="lg" variant="outline">
            <MuLink href="https://youtu.be/6vewFUcWk_A">Watch Video</MuLink>
          </Button>
        </>
      }
      image={{
        src: "/assets/donate/donate-hero.webp",
        alt: "µLearn community members collaborating",
        width: 1200,
        height: 800,
      }}
      maskClassName="mask-b-from-100% rounded-3xl shadow-xl"
    />
  );
}
