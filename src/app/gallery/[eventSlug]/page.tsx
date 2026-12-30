import { notFound } from "next/navigation";
import { BreadcrumbJsonLd, JsonLd } from "@/components/layouts";
import { siteConfig } from "@/config/site";
import { EventMediaClient } from "@/features/gallery/components/event-detail/event-media-client";
import { galleryEvents, getGalleryEventBySlug } from "@/features/gallery/data/gallery.data";
import { constructMetadata } from "@/lib/metadata";

const GALLERY_EVENT_KEYWORDS = [
  "mulearn gallery",
  "event photos",
  "campus event",
  "mulearn community event",
];

const MONTHS = [
  "January",
  "February",
  "March",
  "April",
  "May",
  "June",
  "July",
  "August",
  "September",
  "October",
  "November",
  "December",
];

function parseEventDates(date = "") {
  const [, month, firstDay, lastDay, year] =
    date.match(/^([A-Z][a-z]+) (\d{1,2})(?:-(\d{1,2}))?, (\d{4})$/) ?? [];
  const monthNumber = MONTHS.indexOf(month) + 1;
  if (monthNumber === 0) return {};

  const toIsoDate = (day: string) =>
    `${year}-${String(monthNumber).padStart(2, "0")}-${day.padStart(2, "0")}`;
  return { startDate: toIsoDate(firstDay), endDate: toIsoDate(lastDay ?? firstDay) };
}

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

  return (
    <>
      <JsonLd
        data={{
          "@type": "Event",
          name: event.name,
          description: event.description,
          image: new URL(event.coverImage, siteConfig.url).href,
          url: `https://mulearn.org/gallery/${event.slug}`,
          location: { "@type": "Place", name: event.location, address: event.location },
          ...parseEventDates(event.date),
        }}
      />
      <BreadcrumbJsonLd
        items={[
          { name: "Gallery", path: "/gallery" },
          { name: event.name, path: `/gallery/${event.slug}` },
        ]}
      />
      <EventMediaClient event={event} />
    </>
  );
}
