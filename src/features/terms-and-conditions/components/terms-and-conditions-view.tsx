import { LegalPage } from "@/components/sections";
import { termsAndConditions } from "../data/terms-and-conditions.data";

export function TermsAndConditionsView() {
  return <LegalPage {...termsAndConditions} justify />;
}
