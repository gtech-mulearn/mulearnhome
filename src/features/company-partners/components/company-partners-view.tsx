import { MuLink } from "@/components/layouts";
import { CtaBanner, PageHero, Section, SectionHeading } from "@/components/sections";
import { Button } from "@/components/ui/button";
import { CompanyPartner } from "../data/company-partners.data";
import { CompanyCard } from "./company-card";

export function CompanyPartnersView() {
  return (
    <div className="min-h-screen">
      <PageHero
        title={
          <>
            <span className="text-brand-blue">µLearn Partnered</span> Companies
          </>
        }
        description="Meet the companies that work with µLearn to give learners mentorship, resources and real opportunities."
        actions={
          <Button asChild size="lg">
            <MuLink href="/be-a-part/company">Become a Partner</MuLink>
          </Button>
        }
        image={{
          src: "/assets/partners/connecting-teams.webp",
          alt: "Connecting teams",
          width: 500,
          height: 500,
        }}
        imageClassName="aspect-square max-w-xs lg:max-w-lg"
        maskClassName="mask-b-from-100% mix-blend-multiply"
      />

      <Section>
        <SectionHeading
          title={
            <>
              Featured Company <span className="text-brand-blue">Partners</span>
            </>
          }
          description="Some of the companies that have partnered with µLearn to support our learners."
        />

        <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 sm:gap-6">
          {CompanyPartner.map((company, index) => (
            <CompanyCard key={company.name} company={company} index={index} />
          ))}
        </div>
      </Section>

      <CtaBanner
        title="Become a company partner"
        description="Work with µLearn to meet, mentor and hire industry-ready learners."
        action={{ label: "Become a Partner", href: "/be-a-part/company" }}
      />
    </div>
  );
}
