import { SplitSection, VideoCard } from "@/components/sections";
import { artOfTeachingVideos } from "../data/artofteaching.data";

export const FirstEdition = () => {
  return (
    <SplitSection
      reverse
      title={
        <>
          Art of Teaching <span className="text-brand-blue">First Edition</span>
        </>
      }
      description="The First Edition of Art of Teaching was a huge success with more than 100 distinct entries, all of which used creative teaching methods to simplify a topic for better understanding by a student."
    >
      <VideoCard {...artOfTeachingVideos.firstEdition} />
    </SplitSection>
  );
};
