import { About } from "./about";
import { CompanyBenefits } from "./benefits";
import { Contact } from "./contact";
import { CompanyCta } from "./cta";
import { CompanyHero } from "./hero";
import { Mission } from "./mission";
import { CompanyPartnersSection } from "./partners";
import { Success } from "./success";

export function CompanyView() {
  return (
    <div className="bg-background min-h-screen ">
      <CompanyHero />
      <About />
      <CompanyBenefits />
      <CompanyPartnersSection />
      <Success />
      <Mission />
      <CompanyCta />
      <Contact />
    </div>
  );
}
