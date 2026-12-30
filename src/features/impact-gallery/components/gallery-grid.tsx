import { ImageCardGrid } from "@/components/sections";
import { galleryData } from "../data/impact-gallery.data";

interface GalleryGridProps {
  activeFilter: string;
}

export function GalleryGrid({ activeFilter }: GalleryGridProps) {
  const cards = galleryData
    .filter((item) => activeFilter === "all" || item.category === activeFilter)
    .map(({ title, image, description, members }) => ({
      name: title,
      image,
      description,
      members,
    }));

  return <ImageCardGrid cards={cards} imageClassName="aspect-square" />;
}
