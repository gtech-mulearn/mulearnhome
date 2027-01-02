/**
 * Client-Side Environment Variables
 *
 * ✅ Safe to use in React components, hooks, and client-side code
 * ✅ All variables here are prefixed with NEXT_PUBLIC_*
 * ✅ These are embedded in the client bundle (NOT secret!)
 */
export const clientEnv = {
  // Always exactly one trailing slash: callers append paths like `dashboard/...` directly.
  NEXT_PUBLIC_APP_URL: `${(process.env.NEXT_PUBLIC_APP_URL ?? "").replace(/\/+$/, "")}/`,
  NEXT_PUBLIC_API_BASE_URL: process.env.NEXT_PUBLIC_API_BASE_URL ?? "",
  NEXT_PUBLIC_CDN_URL: (process.env.NEXT_PUBLIC_CDN_URL ?? "").replace(/\/$/, ""),
  NEXT_PUBLIC_RAZORPAY_KEY_ID: process.env.NEXT_PUBLIC_RAZORPAY_KEY_ID ?? "",
  NEXT_PUBLIC_RECAPTCHA_SITE_KEY: process.env.NEXT_PUBLIC_RECAPTCHA_SITE_KEY,
  NEXT_PUBLIC_GA_MEASUREMENT_ID: process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID,
};
