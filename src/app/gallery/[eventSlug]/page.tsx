import { notFound } from "next/navigation";
import { EventMediaClient, galleryEvents, getGalleryEventBySlug } from "@/features/gallery";
import { constructMetadata } from "@/lib/metadata";

const GALLERY_EVENT_KEYWORDS = [
  "mulearn gallery",
  "event photos",
  "campus event",
  "mulearn community event",
];

export const dynamicParams = false;

export function generateStaticParams() {
  return galleryEvents.map(({ slug }) => ({ eventSlug: slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ eventSlug: string }> }) {
  const { eventSlug } = await params;
  const event = getGalleryEventBySlug(eventSlug);
  if (!event) return constructMetadata({ noIndex: true });
  return constructMetadata({
    title: event.name,
    description: event.description,
    image: event.coverImage,
    keywords: GALLERY_EVENT_KEYWORDS,
    canonical: `https://mulearn.org/gallery/${event.slug}`,
  });
}

export default async function EventGalleryPage({
  params,
}: {
  params: Promise<{ eventSlug: string }>;
}) {
  const resolvedParams = await params;
  const event = getGalleryEventBySlug(resolvedParams.eventSlug);

  if (!event) notFound();

  return <EventMediaClient event={event} />;
}
