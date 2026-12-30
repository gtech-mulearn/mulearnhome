"use client";

import { Building2, Handshake, Mail, MapPin, ReceiptIndianRupee } from "lucide-react";
import { Suspense } from "react";
import { GoogleReCaptchaProvider } from "react-google-recaptcha-v3";
import { MuImage } from "@/components/layouts";
import { IconList, Section, SectionHeading } from "@/components/sections";
import { clientEnv } from "@/config/env.client";
import { organization } from "@/config/organization";
import { contactInfo } from "@/shared/data/common.data";
import { contactPage } from "../data/contact.data";
import { ContactForm } from "./contact-form";

export function ContactView() {
  const recaptchaKey: string | undefined = clientEnv.NEXT_PUBLIC_RECAPTCHA_SITE_KEY;
  return (
    <div className="min-h-screen">
      <Section className="pb-0 md:pb-0">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-2 lg:gap-16">
          <SectionHeading
            as="h1"
            align="left"
            title={
              <>
                {contactPage.hero.title.line1}{" "}
                <span className="text-brand-blue">{contactPage.hero.title.line2}</span>
              </>
            }
            description={contactPage.hero.description}
          />
          <MuImage
            src="/assets/contact/contact-us.svg"
            alt="Contact Us"
            width={500}
            height={500}
            preload
            className="mx-auto h-auto w-full max-w-md lg:mr-0"
          />
        </div>
      </Section>

      <Section id="get-in-touch">
        <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-2 lg:grid-rows-[auto_1fr]">
          <SectionHeading
            align="left"
            title={contactPage.getInTouch.title}
            description={contactPage.getInTouch.description}
          />

          <div className="w-full lg:col-start-2 lg:row-span-2 lg:row-start-1">
            <GoogleReCaptchaProvider
              reCaptchaKey={recaptchaKey ?? "NOT DEFINED"}
              scriptProps={{
                async: false,
                defer: false,
                appendTo: "head",
                nonce: undefined,
              }}
            >
              <Suspense fallback={<div>Loading form...</div>}>
                <ContactForm />
              </Suspense>
            </GoogleReCaptchaProvider>
          </div>

          <div>
            <SectionHeading
              as="h3"
              align="left"
              size="sm"
              title="Other Ways to Connect"
              className="mb-6"
            />
            <IconList
              items={[
                {
                  icon: Mail,
                  title: "Email",
                  description: contactInfo.email,
                  href: `mailto:${contactInfo.email}`,
                },
                { icon: MapPin, title: "Registered address", description: contactInfo.address },
                {
                  icon: Building2,
                  title: organization.legalName,
                  description: `${organization.structure}. CIN: ${organization.cin}`,
                },
                { icon: Handshake, title: "Ownership", description: organization.ownership },
                {
                  icon: ReceiptIndianRupee,
                  title: "Tax status",
                  description: organization.taxStatus,
                },
              ]}
            />
          </div>
        </div>
      </Section>
    </div>
  );
}
