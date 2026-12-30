import { FaqView } from "@/features/faq";
import { constructMetadata } from "@/lib/metadata";

export const metadata = constructMetadata({
  title: "Frequently Asked Questions",
  description:
    "Answers on what µLearn costs, how to join, how levels work, who runs it and how donations are handled.",
  keywords: ["mulearn faq", "is mulearn free", "how to join mulearn", "mulearn foundation"],
  canonical: "https://mulearn.org/faq",
});

export default function FaqPage() {
  return <FaqView />;
}
