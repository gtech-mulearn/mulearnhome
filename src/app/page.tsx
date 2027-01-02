import { siteConfig } from "@/config/site";
import { HomeView } from "@/features/home/components/home-view";
import { constructMetadata } from "@/lib/metadata";

export const metadata = constructMetadata({
  title: "µLearn | Free peer-to-peer learning community from Kerala",
  canonical: siteConfig.url,
});

export default async function HomePage() {
  return <HomeView />;
}
