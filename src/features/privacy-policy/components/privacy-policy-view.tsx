import { LegalPage } from "@/components/sections";
import { privacyPolicy } from "../data/privacy-policy.data";

export function PrivacyPolicyView() {
  return <LegalPage {...privacyPolicy} justify />;
}
