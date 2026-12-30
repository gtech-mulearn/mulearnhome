import type { Viewport } from "next";
import { Black_Ops_One, Bricolage_Grotesque, Plus_Jakarta_Sans } from "next/font/google";
import type React from "react";
import { Suspense } from "react";
import { BackToTop, Footer, JsonLd, MotionProvider, Navbar } from "@/components/layouts";
import "./globals.css";
import { Toaster } from "sonner";
import { organization } from "@/config/organization";
import { siteConfig } from "@/config/site";
import { constructMetadata } from "@/lib/metadata";
import { AnalyticsProvider, CookieConsent, DebugPanel, socials } from "@/shared";
import { LandingStats } from "@/shared/components/landing-stats";
import Loader from "./loading";

export const metadata = constructMetadata();

const organizationJsonLd = {
  "@type": "Organization",
  "@id": `${siteConfig.url}#organization`,
  name: siteConfig.name,
  alternateName: "MuLearn",
  legalName: organization.legalName,
  description: siteConfig.description,
  url: siteConfig.url,
  logo: new URL(siteConfig.ogImage, siteConfig.url).href,
  email: organization.email,
  address: organization.address,
  identifier: {
    "@type": "PropertyValue",
    propertyID: "CIN",
    value: organization.cin,
  },
  sameAs: socials.map(({ url }) => url),
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#0961F5",
};

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-sans",
  display: "swap",
});

const bricolage = Bricolage_Grotesque({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-display",
  display: "swap",
});

const blackopsone = Black_Ops_One({
  subsets: ["latin"],
  weight: ["400"],
  variable: "--font-blackopsone",
  display: "swap",
  // Only the manifesto page uses this font, so do not preload it everywhere.
  preload: false,
});

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" data-scroll-behavior="smooth" suppressHydrationWarning>
      <head>
        <link rel="dns-prefetch" href="https://s3.ap-south-1.amazonaws.com" />
      </head>
      <body
        className={`${plusJakarta.variable} ${bricolage.variable} ${blackopsone.variable} font-sans antialiased`}
      >
        <JsonLd data={organizationJsonLd} />
        <AnalyticsProvider>
          <MotionProvider>
            <a
              href="#main"
              className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-9999 focus:rounded-full focus:bg-brand-blue focus:px-6 focus:py-3 focus:font-semibold focus:text-primary-foreground"
            >
              Skip to main content
            </a>
            <Navbar />
            <main id="main" tabIndex={-1} className="outline-none">
              <Suspense fallback={<Loader />}>
                <LandingStats>{children}</LandingStats>
              </Suspense>
            </main>
            <Footer />
            <Toaster richColors theme="light" position="bottom-right" />
            <div className="fixed bottom-4 right-4 z-50">
              <BackToTop />
            </div>
            <CookieConsent />
            <DebugPanel />
          </MotionProvider>
        </AnalyticsProvider>
      </body>
    </html>
  );
}
