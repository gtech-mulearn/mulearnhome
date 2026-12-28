import { Section, SectionHeading, Sparkles } from "@/components/sections";

export const About = () => {
  return (
    <Section>
      <Sparkles className="top-8 right-16" />
      <SectionHeading
        title={
          <>
            What is a <span className="text-brand-blue">µLearn company partner</span>?
          </>
        }
        description="Partners gain access to verified candidates, tailored hiring support, and a steady pipeline of learners trained in industry-relevant skills. Companies can easily connect with motivated individuals who are ready to contribute, grow, and make an impact."
      />
    </Section>
  );
};
