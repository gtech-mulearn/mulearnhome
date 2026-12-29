import {
  Building2,
  FileBadge,
  FileText,
  Handshake,
  Mail,
  MapPin,
  ReceiptIndianRupee,
} from "lucide-react";
import { MuLink } from "@/components/layouts";
import { IconList, PageHero, Section, SectionHeading } from "@/components/sections";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader } from "@/components/ui/card";
import { organization } from "@/config/organization";
import { annualReports, financialYears } from "../data";

const formatRupees = (amount: number) => `₹${amount.toLocaleString("en-IN")}`;

export function ReportsView() {
  return (
    <div className="min-h-screen">
      <PageHero
        title={
          <>
            Reports and <span className="text-brand-blue">accounts</span>
          </>
        }
        description={`Published by ${organization.legalName}, the Section 8 not-for-profit company that runs µLearn.`}
      />

      {annualReports.length > 0 && (
        <Section className="pt-0 md:pt-0">
          <SectionHeading
            size="sm"
            title={
              <>
                Annual <span className="text-brand-blue">reports</span>
              </>
            }
          />
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            {annualReports.map(({ year, file }) => (
              <Button key={year} asChild variant="outline" size="lg">
                <MuLink href={file.href} newTab prefetch={false}>
                  <FileText aria-hidden="true" />
                  {file.label} {year} (PDF, {file.size})
                </MuLink>
              </Button>
            ))}
          </div>
        </Section>
      )}

      <Section className="pt-0 md:pt-0">
        <SectionHeading
          size="sm"
          title={
            <>
              Audited financial <span className="text-brand-blue">statements</span>
            </>
          }
          description="Each year runs from 1 April to 31 March. Figures are taken from the audited statements."
        />
        <div className="mt-8 grid gap-6 lg:grid-cols-3">
          {financialYears.map(({ year, income, expenses, surplus, files }) => (
            <Card key={year} className="flex flex-col rounded-2xl border-brand-blue/10 shadow-sm">
              <CardHeader>
                <CardDescription>Financial year</CardDescription>
                <h3 className="font-(family-name:--font-display) text-3xl font-bold text-brand-blue">
                  {year}
                </h3>
              </CardHeader>
              <CardContent>
                <dl className="divide-y divide-brand-blue/10 border-y border-brand-blue/10">
                  {[
                    { label: "Total income", amount: income },
                    { label: "Total expenses", amount: expenses },
                    { label: "Surplus after tax", amount: surplus },
                  ].map(({ label, amount }) => (
                    <div key={label} className="flex items-baseline justify-between gap-4 py-4">
                      <dt className="text-muted-foreground">{label}</dt>
                      <dd className="text-lg font-bold tabular-nums">{formatRupees(amount)}</dd>
                    </div>
                  ))}
                </dl>
              </CardContent>
              <CardFooter className="flex-col gap-3">
                {files.map(({ label, href, size }) => (
                  <Button
                    key={href}
                    asChild
                    variant="outline"
                    className="h-11 w-full justify-between px-5"
                  >
                    <MuLink
                      href={href}
                      newTab
                      prefetch={false}
                      aria-label={`${label} (PDF, ${size}), ${year}`}
                    >
                      <span className="flex items-center gap-2">
                        <FileText aria-hidden="true" />
                        {label}
                      </span>
                      <span className="text-xs font-medium">PDF, {size}</span>
                    </MuLink>
                  </Button>
                ))}
              </CardFooter>
            </Card>
          ))}
        </div>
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
