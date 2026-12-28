import { FeatureCard, Section, SectionHeading } from "@/components/sections";
import { CompanyFeatures } from "../../data/company.data";

export const CompanyBenefits = () => {
  return (
    <Section>
      <SectionHeading
        title={
          <>
            Benefits for <span className="text-brand-blue">company partners</span>
          </>
        }
      />
      <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {CompanyFeatures.map((feature, index) => (
          <FeatureCard
            key={feature.title}
            icon={feature.icon}
            title={feature.title}
            description={feature.description}
            index={index}
          />
        ))}
      </div>
    </Section>
  );
};
