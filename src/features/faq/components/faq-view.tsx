import { IconList, PageHero, Section, SectionHeading } from "@/components/sections";
import { learningQuestions, organizationQuestions } from "../data/faq.data";

export function FaqView() {
  return (
    <div className="min-h-screen">
      <PageHero
        title={
          <>
            Frequently asked <span className="text-brand-blue">questions</span>
          </>
        }
        description="Short answers about learning with µLearn, the Foundation behind it and donations."
      />

      <Section className="pt-0 md:pt-0">
        <div className="grid gap-12 lg:grid-cols-2 lg:gap-6">
          <div>
            <SectionHeading
              size="sm"
              title={
                <>
                  Learning with <span className="text-brand-blue">µLearn</span>
                </>
              }
              className="mb-8"
            />
            <IconList items={learningQuestions} />
          </div>
          <div>
            <SectionHeading
              size="sm"
              title={
                <>
                  The Foundation and <span className="text-brand-blue">donations</span>
                </>
              }
              className="mb-8"
            />
            <IconList items={organizationQuestions} />
          </div>
        </div>
      </Section>
    </div>
  );
}
