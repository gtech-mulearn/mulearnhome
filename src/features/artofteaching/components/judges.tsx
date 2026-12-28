import { Section, SectionHeading } from "@/components/sections";
import { artOfTeachingMentors } from "../data/artofteaching.data";
import { MentorCard } from "./mentor-card";

export const Judges = () => {
  return (
    <Section>
      <SectionHeading
        className="max-w-7xl"
        title={
          <>
            The Former <span className="text-brand-blue">Judging Panel</span>
          </>
        }
        description="We needed some really creative people with amazing mentoring skills to judge all your submissions. Listed below were our judges for the first edition of Art of Teaching."
      />
      <div className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
        {artOfTeachingMentors.map((mentor) => (
          <MentorCard key={mentor.name} {...mentor} />
        ))}
      </div>
    </Section>
  );
};
