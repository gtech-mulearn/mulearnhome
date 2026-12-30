import { MuImage, MuLink } from "@/components/layouts";
import { Section, SectionHeading } from "@/components/sections";
import { Button } from "@/components/ui/button";
import { galleryEvents } from "@/features/gallery/data/gallery.data";

const sneakPeekImages = galleryEvents.slice(0, 6).map((event) => ({
  src: event.coverImage,
  alt: event.name,
}));

export function GallerySneakPeek() {
  return (
    <Section>
      <SectionHeading
        title={
          <>
            A glimpse into our <span className="text-brand-blue">community</span>
          </>
        }
        description="See the moments your support makes possible."
      />

      <div className="mt-12 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
        {sneakPeekImages.map((image) => (
          <MuLink
            key={image.src}
            href="/gallery"
            className="group relative aspect-square overflow-hidden rounded-2xl"
          >
            <MuImage
              src={image.src}
              alt={image.alt}
              fill
              sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 16vw"
              className="object-cover transition-transform duration-300 group-hover:scale-105"
            />
          </MuLink>
        ))}
      </div>

      <div className="mt-10 text-center">
        <Button asChild variant="outline">
          <MuLink href="/gallery">View full gallery</MuLink>
        </Button>
      </div>
    </Section>
  );
}
