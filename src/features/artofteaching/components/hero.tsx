import { MuLink } from "@/components/layouts";
import { PageHero } from "@/components/sections";
import { Button } from "@/components/ui/button";

export const Hero = () => {
  return (
    <PageHero
      title={
        <>
          <span className="text-brand-blue">µLearn Art</span> of Teaching
        </>
      }
      description="Art of Teaching pays tribute to educators who shape the next generation."
      actions={
        <>
          <Button asChild className="font-semibold">
            <MuLink href="#what-is-art-of-teaching">Explore More</MuLink>
          </Button>
          <Button asChild variant="outline">
            <MuLink href="/be-a-part/enablers">Enablers</MuLink>
          </Button>
        </>
      }
      image={{
        src: "/assets/artofteaching/teaching.webp",
        alt: "Art of Teaching Illustration",
        width: 500,
        height: 500,
      }}
      imageClassName="aspect-square max-w-xs lg:max-w-md"
      maskClassName="mask-b-from-100% mix-blend-multiply"
    />
  );
};
