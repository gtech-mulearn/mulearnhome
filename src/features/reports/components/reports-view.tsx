import { Building2, FileBadge, Handshake, Mail, MapPin, ReceiptIndianRupee } from "lucide-react";
import { IconList, PageHero, Section, SectionHeading } from "@/components/sections";
import { organization } from "@/config/organization";
import { ReportsTable } from "./reports-table";

export function ReportsView() {
  return (
    <div className="min-h-screen">
      <PageHero
        title={
          <>
            Reports and <span className="text-brand-blue">accounts</span>
          </>
        }
        description="Each year runs from 1 April to 31 March."
      />

      <Section className="pt-0 md:-mt-8 md:pt-0">
        <ReportsTable />
      </Section>

      <Section className="pt-0 md:pt-0">
        <SectionHeading
          size="sm"
          title={
            <>
              Legal <span className="text-brand-blue">details</span>
            </>
          }
        />
        <div className="mt-8 grid gap-6 lg:grid-cols-2">
          <IconList
            items={[
              {
                icon: Building2,
                title: organization.legalName,
                description: `${organization.structure}, incorporated on ${organization.incorporatedOn}.`,
              },
              {
                icon: FileBadge,
                title: "Corporate Identification Number (CIN)",
                description: organization.cin,
              },
              { icon: MapPin, title: "Registered address", description: organization.address },
            ]}
          />
          <IconList
            items={[
              { icon: Handshake, title: "Ownership", description: organization.ownership },
              {
                icon: ReceiptIndianRupee,
                title: "Tax status",
                description: organization.taxStatus,
              },
              {
                icon: Mail,
                title: "Email",
                description: organization.email,
                href: `mailto:${organization.email}`,
              },
            ]}
          />
        </div>
      </Section>
    </div>
  );
}
