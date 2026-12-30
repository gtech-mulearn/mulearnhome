import { SplitSection, StepsSection, VideoCard } from "@/components/sections";
import { artOfTeachingLevels, artOfTeachingVideos } from "../data/artofteaching.data";

export const Guidelines = () => {
  return (
    <>
      <SplitSection
        id="what-is-art-of-teaching"
        title={
          <>
            What is <span className="text-brand-blue">Art of Teaching?</span>
          </>
        }
        description={
          <>
            The &apos;Art of Teaching&apos; is a contest that celebrates educators who creatively
            simplify complex topics for better student understanding and retention.
            <br />
            <br />
            To participate in the &quot;Art of Teaching&quot; contest, submit a 5-minute video for
            Level 1 showcasing your innovative approach to a selected topic. After which for Level
            2, provide a detailed course design document based on your video presentation to further
            develop your ideas.
          </>
        }
      >
        <VideoCard {...artOfTeachingVideos.main} />
      </SplitSection>

      <StepsSection
        title={<span className="text-brand-blue">Guidelines</span>}
        description="Theme: Lessons of The Future."
        steps={artOfTeachingLevels}
      />
    </>
  );
};
