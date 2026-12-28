import type { Variants } from "framer-motion";
import { MotionDiv } from "@/components/layouts";
import { Section, SectionHeading } from "@/components/sections";
import { comparisons } from "../data/home.data";

const fadeInUp: Variants = {
  hidden: { opacity: 0, y: 50 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: [0.42, 0, 0.58, 1] },
  },
};

export function Comparison() {
  return (
    <Section>
      <SectionHeading
        title={
          <>
            <span className="text-brand-blue">μLearn</span> is here to solve all your learning
            problems
          </>
        }
      />
      <MotionDiv
        className="mt-12"
        variants={fadeInUp}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
      >
        <MotionDiv className="flex flex-col justify-center items-center" variants={fadeInUp}>
          <table className="border-collapse w-full max-w-[800px] mx-auto">
            <thead>
              <tr>
                <th className="pb-4 border-b border-border text-foreground text-lg text-right pr-4">
                  Problems with Existing Systems
                </th>
                <th className="pb-4 border-b border-border text-foreground text-lg text-left pl-4 border-l">
                  How μLearn Works
                </th>
              </tr>
            </thead>
            <tbody>
              {comparisons.map(({ problem, solution, highlight }, _index) => {
                if (highlight) {
                  const [before, after] = solution.split(highlight);
                  return (
                    <tr key={problem}>
                      <td className="py-8 px-4 text-right pr-8">{problem}</td>
                      <td className="py-8 px-4 text-left pl-8 border-l border-border">
                        {before}
                        <span className="text-brand-blue font-bold">{highlight}</span>
                        {after}
                      </td>
                    </tr>
                  );
                }

                return (
                  <tr key={problem}>
                    <td className="py-8 px-4 text-right pr-8">{problem}</td>
                    <td className="py-8 px-4 text-left pl-8 border-l border-border">{solution}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </MotionDiv>
      </MotionDiv>
    </Section>
  );
}
