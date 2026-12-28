import type { Variants } from "framer-motion";
import { MotionDiv, MuImage } from "@/components/layouts";
import { Section, SectionHeading } from "@/components/sections";
import { Card, CardContent } from "@/components/ui/card";
import { opportunities } from "../data/home.data";

const fadeInUp: Variants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5 },
  },
};

export function Opportunities() {
  return (
    <Section>
      <SectionHeading
        title={
          <>
            At the <span className="text-brand-blue">end</span> of a μLearner&apos;s{" "}
            <span className="text-brand-blue">journey</span>
          </>
        }
        description="At the end of a μLearner's journey, they are equipped with a plethora of opportunities to choose from. They can choose to work in a job, freelance, research, start their own venture, or work for a social cause."
      />
      <MotionDiv
        variants={fadeInUp}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
      >
        <MotionDiv
          className="grid grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 mt-12 gap-4 sm:gap-8 justify-center"
          variants={fadeInUp}
        >
          {opportunities.map((opportunity) => (
            <MotionDiv
              key={opportunity.id}
              variants={fadeInUp}
              className="max-sm:last:col-span-2 max-sm:last:mx-auto max-sm:last:w-[calc(50%-0.5rem)]"
            >
              <Card
                variant="hoverable"
                className="flex flex-col items-center justify-start h-full sm:min-h-[250px]"
              >
                <CardContent className="flex flex-col items-center justify-between w-full h-full py-6 px-3 sm:py-12 sm:px-8">
                  <span className="relative w-full h-36 sm:h-[200px] max-w-[200px] mx-auto mb-4">
                    <MuImage
                      src={opportunity.icon}
                      alt={opportunity.name}
                      fill
                      className="object-contain"
                      sizes="200px"
                    />
                  </span>
                  <p className="text-sm sm:text-xl font-semibold text-center mt-auto">
                    {opportunity.name}
                  </p>
                </CardContent>
              </Card>
            </MotionDiv>
          ))}
        </MotionDiv>
      </MotionDiv>
    </Section>
  );
}
