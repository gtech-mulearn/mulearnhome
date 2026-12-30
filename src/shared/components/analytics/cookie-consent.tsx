"use client";

/**
 * Cookie Consent Banner
 *
 * GDPR/CCPA/LGPD compliant cookie consent banner.
 * Premium minimal design with subtle animations.
 */

import { AnimatePresence } from "framer-motion";
import { Cookie, Settings } from "lucide-react";
import { MotionDiv, MuLink } from "@/components/layouts";
import { Button } from "@/components/ui/button";
import { useConsentManager } from "@/hooks/use-consent-manager";
import { CookiePreferencesModal } from "./cookie-preferences-modal";

export function CookieConsent() {
  const {
    showBanner,
    acceptAll,
    rejectAll,
    openPreferences,
    closePreferences,
    isPreferencesOpen,
    pendingCategories,
    updatePendingCategory,
    savePreferences,
  } = useConsentManager();

  return (
    <>
      <AnimatePresence mode="wait">
        {showBanner && !isPreferencesOpen && (
          <MotionDiv
            initial={{ y: 100, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: 100, opacity: 0 }}
            transition={{ type: "spring", damping: 30, stiffness: 400 }}
            className="pointer-events-none fixed bottom-0 left-0 right-0 z-9999 p-4 sm:p-6"
            role="region"
            aria-label="Cookie consent"
            aria-describedby="cookie-consent-description"
          >
            <div className="pointer-events-auto mx-auto max-w-2xl">
              {/* Clean card design */}
              <div className="relative overflow-hidden rounded-2xl border border-border bg-card/95 p-5 shadow-xl backdrop-blur-lg">
                <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:gap-5">
                  {/* Icon */}
                  <div className="hidden sm:block">
                    <div className="flex h-10 w-10 items-center justify-center rounded-full bg-muted">
                      <Cookie className="h-5 w-5 text-muted-foreground" aria-hidden="true" />
                    </div>
                  </div>

                  {/* Content */}
                  <div className="flex-1 space-y-3">
                    <div>
                      <h2 className="text-base font-semibold text-foreground">
                        Cookie Preferences
                      </h2>
                      <p
                        id="cookie-consent-description"
                        className="mt-1 text-sm leading-relaxed text-muted-foreground"
                      >
                        We use cookies to analyze traffic and improve your experience.{" "}
                        <MuLink
                          href="/privacy-policy"
                          className="text-foreground underline underline-offset-2 hover:no-underline"
                        >
                          Privacy Policy
                        </MuLink>
                      </p>
                    </div>

                    {/* Actions */}
                    <div className="flex flex-wrap items-center gap-2">
                      <Button size="sm" onClick={acceptAll}>
                        Accept All
                      </Button>

                      <Button variant="outline" size="sm" onClick={rejectAll}>
                        Reject All
                      </Button>

                      <button
                        type="button"
                        onClick={openPreferences}
                        className="inline-flex items-center gap-1.5 px-2 py-1 text-sm text-muted-foreground transition-colors hover:text-foreground"
                      >
                        <Settings className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Customize</span>
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </MotionDiv>
        )}
      </AnimatePresence>

      {/* Preferences Modal */}
      <CookiePreferencesModal
        isOpen={isPreferencesOpen}
        onClose={closePreferences}
        pendingCategories={pendingCategories}
        onUpdateCategory={updatePendingCategory}
        onSave={savePreferences}
        onRejectAll={rejectAll}
        onAcceptAll={acceptAll}
      />
    </>
  );
}
