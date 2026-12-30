import { LegalPage } from "@/components/sections";
import { refundPolicy } from "../data/refund-policy.data";

export function RefundPolicyView() {
  return <LegalPage {...refundPolicy} />;
}
