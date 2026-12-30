import { CtaBanner } from "@/components/sections";
import { COMPANY_PARTNER_URL } from "./hero";

export const CompanyCta = () => {
  return (
    <CtaBanner
      title="Hire the right person for you"
      description="In µLearn, learners gain hands-on experience, learn how teams collaborate, and understand real expectations before entering the workplace. Industry-ready learners are waiting for you."
      action={{ label: "Join as a Company Partner", href: COMPANY_PARTNER_URL }}
      image={{
        src: "/assets/company/lap.webp",
        alt: "",
        width: 650,
        height: 450,
      }}
    />
  );
};
