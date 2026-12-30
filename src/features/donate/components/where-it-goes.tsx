import { FeatureCard, Section, SectionHeading } from "@/components/sections";
import { whereItGoesCategories } from "../data/donate.data";

export function WhereItGoes() {
  return (
    <Section>
      <p className="mb-3 text-center text-sm font-bold uppercase tracking-widest text-muted-foreground">
        Where your donation goes
      </p>
      <SectionHeading
        title={
          <>
            Small support. <span className="text-brand-blue">Big community energy.</span>
          </>
        }
        description="Every contribution you make powers real impact across campus and beyond. Here's how your support helps µLearn grow."
      />
      <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {whereItGoesCategories.map(({ icon, label, description }, index) => (
          <FeatureCard
            key={label}
            icon={icon}
            title={label}
            description={description}
            index={index}
          />
        ))}
      </div>
    </Section>
  );
}
