import { Globe, Mail } from "lucide-react";
import { Logo, MotionFooter, MuLink } from "@/components/layouts";
import { organization } from "@/config/organization";
import { CookieSettingsLink } from "@/shared/components/analytics/cookie-settings-link";
import { StoreBadges } from "@/shared/components/store-badges";
import { contactInfo, footer, socials } from "@/shared/data/common.data";

export function Footer() {
  return (
    <MotionFooter
      className="bg-background text-foreground px-4 sm:px-6 py-8 sm:py-6 border-t border-border"
      variants={{
        hidden: { opacity: 0, y: 20 },
        visible: {
          opacity: 1,
          y: 0,
          transition: { duration: 0.5, ease: "easeOut" },
        },
      }}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true }}
    >
      <div className="max-w-full mx-auto">
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-6 md:gap-4 lg:gap-6 mb-6 md:mb-4">
          <div className="col-span-2 md:col-span-4 lg:col-span-2">
            <div className="flex flex-col md:items-start items-center justify-center space-y-4 md:space-y-3">
              <div className="flex items-center space-x-3">
                <div className="flex items-center justify-center">
                  <div className=" rounded-xl overflow-hidden flex items-center justify-center">
                    <Logo width={180} height={48} className="object-contain" />
                  </div>
                </div>
              </div>
              <p className="text-muted-foreground text-sm leading-relaxed max-w-md">
                Empowering learners through community-driven education and innovative learning
                pathways. Join us in shaping the future of education.
              </p>
              <div className="flex flex-col items-center space-y-3 pt-2 md:items-start">
                <h3 className="text-sm font-semibold text-foreground uppercase tracking-wide">
                  Download the App
                </h3>
                <StoreBadges className="gap-3" />
              </div>
            </div>
          </div>

          {footer.map((section) => (
            <div
              key={section.title}
              className="mt-2 space-y-4 text-center md:mt-8 md:text-left lg:mt-12"
            >
              <h3 className="text-sm font-semibold text-foreground uppercase">{section.title}</h3>
              <ul className="space-y-3 md:space-y-2">
                {section.links.map((link) => (
                  <li key={link.title}>
                    {link.url === "#cookie-settings" ? (
                      <CookieSettingsLink className="text-muted-foreground hover:text-brand-blue transition-all duration-300 hover:translate-x-1 inline-block text-sm cursor-pointer">
                        {link.title}
                      </CookieSettingsLink>
                    ) : (
                      <MuLink
                        href={link.url}
                        className="text-muted-foreground hover:text-brand-blue transition-all duration-300 hover:translate-x-1 inline-block text-sm"
                      >
                        {link.title}
                      </MuLink>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          ))}

          <div className="mt-2 space-y-4 text-center md:mt-8 md:text-left lg:mt-12">
            <h3 className="text-sm font-semibold text-foreground uppercase">Connect With Us</h3>
            <ul className="space-y-3 md:space-y-2">
              {socials.map(({ icon: Icon, label, url }) => (
                <li key={label}>
                  <MuLink
                    href={url}
                    className="inline-flex items-center gap-2 text-sm text-muted-foreground transition-all duration-300 hover:translate-x-1 hover:text-brand-blue"
                  >
                    <Icon size={16} aria-hidden="true" />
                    {label}
                  </MuLink>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="border-t border-border my-6 md:my-4"></div>
        <div className="flex flex-col lg:flex-row justify-between items-center space-y-6 md:space-y-4 lg:space-y-0">
          <div className="text-center lg:text-left">
            <div className="text-sm text-muted-foreground font-medium">{contactInfo.copyright}</div>
            <div className="text-xs text-muted-foreground mt-1">
              {organization.structure}. CIN: {organization.cin}
            </div>
            <div className="text-xs text-muted-foreground mt-1">{contactInfo.address}</div>
          </div>

          <div className="flex flex-wrap justify-center lg:justify-end items-center gap-4 text-sm">
            <MuLink
              href={`mailto:${contactInfo.email}`}
              className="flex items-center space-x-2 text-muted-foreground hover:text-brand-blue transition-colors duration-300 group"
            >
              <Mail className="w-4 h-4 text-brand-blue group-hover:scale-110 transition-transform duration-300" />
              <span>{contactInfo.email}</span>
            </MuLink>

            <MuLink
              href={`https://${contactInfo.website}`}
              className="flex items-center space-x-2 text-muted-foreground hover:text-brand-blue transition-colors duration-300 group"
            >
              <Globe className="w-4 h-4 text-brand-blue group-hover:scale-110 transition-transform duration-300" />
              <span>{contactInfo.website}</span>
            </MuLink>
          </div>
        </div>
      </div>
    </MotionFooter>
  );
}
