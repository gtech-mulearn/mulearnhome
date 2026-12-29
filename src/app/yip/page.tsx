import { YipView } from "@/features/yip";
import { constructMetadata } from "@/lib/metadata";

export const metadata = constructMetadata({
  title: "Young Innovators Programme (YIP)",
  description:
    "Young Innovators Programme (YIP), a yearly Government of Kerala initiative by K-DISC",
  keywords: ["yip", "young innovators programme", "kerala government yip", "k-disc"],
  canonical: "https://mulearn.org/yip",
});

export default async function YipPage() {
  return <YipView />;
}
