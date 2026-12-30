import { KkemView } from "@/features/kkem/components/kkem-view";
import { constructMetadata } from "@/lib/metadata";

export const metadata = constructMetadata({
  title: "Kerala Knowledge Economy Mission (KKEM)",
  description:
    "What the Kerala Knowledge Economy Mission (KKEM) does, and the hackathons and learning events µLearn has run with it.",
  keywords: ["kkem", "kerala knowledge economy mission", "kkem mulearn", "kkem hackathon"],
  canonical: "https://mulearn.org/kkem",
});

export default async function KkemPage() {
  return <KkemView />;
}
