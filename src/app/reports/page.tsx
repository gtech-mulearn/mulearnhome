import { ReportsView } from "@/features/reports";
import { constructMetadata } from "@/lib/metadata";

export const metadata = constructMetadata({
  title: "Reports and Accounts",
  description:
    "Audited financial statements of MuLearn Foundation, the Section 8 not-for-profit company that runs µLearn.",
  keywords: ["mulearn foundation accounts", "audited financial statements", "mulearn reports"],
  canonical: "https://mulearn.org/reports",
});

export default function ReportsPage() {
  return <ReportsView />;
}
