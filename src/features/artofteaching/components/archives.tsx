import { Section, SectionHeading, VideoCard } from "@/components/sections";
import { artOfTeachingVideos } from "../data/artofteaching.data";

export const Archives = () => {
  return (
    <Section>
      <SectionHeading
        className="max-w-7xl"
        title={
          <>
            Art of Teaching <span className="text-brand-blue">Archives</span>
          </>
        }
        description="Take a look at the top submissions by the teachers from the first edition of The Art of Teaching."
      />
      <div className="mt-12 grid grid-cols-1 gap-8 lg:grid-cols-3">
        {artOfTeachingVideos.archives.map((video) => (
          <VideoCard key={video.id} {...video} />
        ))}
      </div>
    </Section>
  );
};
