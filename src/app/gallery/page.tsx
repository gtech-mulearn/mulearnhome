import { PageHero } from "@/components/sections";
import { GalleryClient } from "@/features/gallery/components/gallery-client";
import { galleryEvents } from "@/features/gallery/data/gallery.data";
import { constructMetadata } from "@/lib/metadata";

export const metadata = constructMetadata({
  title: "Gallery",
  description: "Explore moments from µLearn events across campuses and communities.",
  keywords: ["mulearn gallery", "event photos", "campus events gallery"],
  canonical: "https://mulearn.org/gallery",
});

export default async function GalleryPage() {
  return (
    <div className="min-h-screen">
      <PageHero
        title={
          <>
            <span className="text-brand-blue">µLearn</span> Gallery
          </>
        }
        description="Explore moments from µLearn events across campuses and communities, from hackathons to showcases and learning circles."
      />
      <GalleryClient events={galleryEvents} />
    </div>
  );
}
