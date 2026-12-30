# PageSpeed audit and fix plan

- **Page tested:** `https://mulearnhome-weld.vercel.app/` (home page)
- **Report date:** 30 December 2026, Lighthouse 13.9.0
- **Code version:** `dev` at `2dfce4c`, Next.js 16.4.6, framer-motion 12.43.0
- **Status:** plan only. None of the code changes below have been made in this repo.

## 1. Summary

The scores are already good. What holds them back is mostly one problem: **the site shows a full-page loader before showing a page that is already finished.** This affects nearly every page, not just the home page.

| Measure | Mobile | Desktop |
| --- | --- | --- |
| Performance | **96** | **99** |
| Accessibility, Best Practices, SEO | 100 each | 100 each |
| First Contentful Paint (FCP) | 1.1 s | 0.3 s |
| Largest Contentful Paint (LCP) | **2.5 s** | 0.5 s |
| Speed Index | **3.6 s** | 0.9 s |
| Total Blocking Time (TBT) | 40 ms | 90 ms |
| Cumulative Layout Shift (CLS) | 0 | 0 |

### All issues

| # | Issue | Severity | Phase | Needs a decision? |
| --- | --- | --- | --- | --- |
| 1 | Full-page loader hides finished pages | High | 1 | No |
| 2 | Zod is sent to every page | Medium | 2 | Approved |
| 3 | Home page downloads code for other pages | Medium | 3 | No |
| 4 | Feature cards use JavaScript for screen sizes | Low | 4 | No |
| 5 | Wrong hero image size on phones | Low | 4 | Skipped |
| 6 | Featured events load late, then the section can vanish | Medium | 5 | Skipped |
| 7 | Extra network request before API calls | Low | 5 | Skipped |
| 8 | framer-motion loads all its features | Low | 6 | **Yes**, touches every animation |
| 9 | No feedback on slow clicks once the loader is gone | Medium | 1B | Approved |

### How sure each finding is

- **Measured in the report:** scores, file sizes, request times, unused code.
- **Tested in a temporary copy:** the Phase 1 change builds, and it removes the loader from all pages.
- **Not tested:** the code in Phases 1B to 6, and how much any phase changes the score.

## 2. How loading works today

### 2.1 What the visitor sees

1. The server sends finished HTML, but the page body is inside `<div hidden id="S:0">`, placed **after** the footer.
2. `<main>` contains only the loader image.
3. The browser paints the navbar and loader.
4. A small inline script moves the hidden body into `<main>`.
5. Only then can the heading and hero image appear.

This is the HTML the live site sends, shortened:

```html
<main id="main">
  <!--$?--><template id="B:0"></template>
  <div class="flex justify-center items-center min-h-screen">
    <img alt="Loader" src="/_next/image?url=%2Fassets%2Floader%2Fmuloader.webp..." />
  </div>
</main>
<footer>...</footer>
<div hidden id="S:0"><!-- the whole home page --></div>
<script>$RC("B:0", "S:0")</script>
```

### 2.2 Why it happens on static pages

A Suspense fallback normally shows only while something is loading. These pages are prerendered, so nothing is loading.

React also has a size rule. When it writes HTML, a finished Suspense boundary is held back and its fallback is sent first if the content goes over `progressiveChunkSize`. The default is **12,800 bytes**. The code is in `react-dom-server.node.production.js`, bundled with Next:

```js
if (
  isEligibleForOutlining(request, boundary) &&
  (flushedByteSize + boundary.byteSize > request.progressiveChunkSize || ...)
)
```

A boundary around a whole page is almost always over that limit. The home page body is about 69 KB of HTML.

### 2.3 Where the boundaries are

There are two, one inside the other:

| Boundary | File | Wraps |
| --- | --- | --- |
| Explicit | `src/app/layout.tsx:89` | `LandingStats` and every page |
| Automatic | `src/app/loading.tsx` | Every page; Next adds this one |

Both must go. If only one is removed, the other still wraps the whole page and is over the limit.

### 2.4 Pages affected

- **Live site:** 38 of 39 fixed-URL pages show the loader first. The exception is `/donate/success`.
- **Local build, including gallery event pages:** 52 of 54 HTML files.

### 2.5 Other loading states

These are smaller and sit around content that really does load, so they should stay.

| Where | Loading state | Action |
| --- | --- | --- |
| `be-a-part/components/learners/ranking.tsx` | Skeleton inside `Suspense` | Keep |
| `contact/components/contact-view.tsx` | "Loading form..." inside `Suspense` | Keep; form uses `useSearchParams` |
| `donate/components/donate-view.tsx` | `DonationFormSkeleton` inside `Suspense` | Keep; form uses `useSearchParams` |
| Events, careers, colleges, enablers | Skeletons during client requests | Keep |
| `StatsLoader` | Shows only if server stats are missing | Keep |
| `home/components/special-events.tsx` | Three skeleton cards | Keep; Phase 5 is skipped |

## 3. Phase 1: remove the full-page loader

**Priority: highest. Risk: low. Tested in a temporary copy.**

### Files affected

| File | Change |
| --- | --- |
| `src/app/layout.tsx` | Remove `Suspense` and the `Loader` import |
| `src/app/loading.tsx` | Delete |
| `src/components/layouts/mu-loader.tsx` | Delete; used only by `loading.tsx` |
| `src/components/layouts/index.ts` | Remove the `MuLoader` export |
| `public/assets/loader/muloader.webp` | Delete; used only by `MuLoader` (53 KB) |

### Code

`src/app/layout.tsx`

```diff
 import type React from "react";
-import { Suspense } from "react";
 import { BackToTop, Footer, JsonLd, MotionProvider, Navbar } from "@/components/layouts";
 ...
 import { LandingStats } from "@/shared/components/landing-stats";
-import Loader from "./loading";
```

```diff
 <main id="main" tabIndex={-1} className="outline-none">
-  <Suspense fallback={<Loader />}>
-    <LandingStats>{children}</LandingStats>
-  </Suspense>
+  <LandingStats>{children}</LandingStats>
 </main>
```

`src/components/layouts/index.ts`

```diff
 export { MuLink } from "./mu-link";
-export { MuLoader } from "./mu-loader";
 export { Navbar } from "./navbar";
```

### Test result

| Check | Before | After |
| --- | --- | --- |
| HTML files containing the loader | 52 of 54 | **0 of 54** |
| HTML files with a hidden block | 52 of 54 | 1 of 54 |
| Build | Passed | Passed |

- The one remaining hidden block is the learners page's own ranking section.
- After the change, two files have no `<h1>` inside `<main>`: `donate/success.html` and Next's `_global-error.html`. Neither used the loader before.
- The trial kept `mu-loader.tsx` and its image. Deleting them is safe by code search, but was not part of the trial build.

### Trade-offs

- There is no full-page loader during a slow navigation. All pages are static and Next prefetches links in view, so this should be rare. The old page stays visible until the new one is ready. Phase 1B adds a progress bar for this.
- `LandingStats` can wait up to 5 seconds for the stats server when its cache is empty. On static pages, that happens during the build or a background refresh, not while a visitor waits. A gallery URL that was not prebuilt could wait.

### Done when

- [ ] No built HTML file contains `alt="Loader"`.
- [ ] The home page `<h1>` is inside `<main>`.
- [ ] Contact, donate and learners still load properly.
- [ ] `muloader.webp` is not in the network requests.

## 3B. Phase 1B: progress bar for slow clicks

**Priority: medium. Risk: low. Not tested. Do it after Phase 1 is measured.**

### Problem

The browser shows its own loading bar only for full page loads. Clicks between pages on this site are handled by Next in the background, so the browser shows nothing. Once the full-page loader is gone, a click on a slow connection can seem to do nothing.

### Expected UI

```
┌──────────────────────────────────────┐
│━━━━━━━━━━━━━━━━━━━━━━░░░░░░░░░░░░░░░░│  3px, brand blue
│  µLearn                           ☰  │
├──────────────────────────────────────┤
│   current page stays visible         │
└──────────────────────────────────────┘
```

| Moment | What the visitor sees |
| --- | --- |
| 0 to 150 ms after the click | Nothing, so fast clicks do not flicker |
| After 150 ms | The line grows quickly, then slows near 90% |
| New page ready | The page changes and the line disappears |

- It is fixed to the top of the screen, so nothing moves.
- The movement is an estimate. Next does not report real progress.
- With reduced motion on, the line appears without moving.
- Links to other sites and links that open a new tab do not show it.
- The browser's back and forward buttons do not show it.

### Files affected

| File | Change |
| --- | --- |
| `src/components/layouts/navigation-progress.tsx` | New; the bar, its state and a small client link |
| `src/components/layouts/mu-link.tsx` | Use the client link for internal pages; stays a server component |
| `src/components/layouts/index.ts` | Export `NavigationProgress` |
| `src/app/layout.tsx` | Show the bar once, above the navbar |
| `src/app/globals.css` | Add the animation |

No new package is needed, and pages that use `MuLink` stay the same.

### Code

`src/components/layouts/navigation-progress.tsx` (new)

```tsx
"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { type ComponentProps, useEffect, useState, useSyncExternalStore } from "react";

const SHOW_AFTER_MS = 150;
const GIVE_UP_MS = 15000;

let target: string | null = null;
const listeners = new Set<() => void>();

function setTarget(next: string | null) {
  target = next;
  for (const listener of listeners) listener();
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

type ProgressLinkProps = Omit<ComponentProps<typeof Link>, "href" | "onNavigate"> & {
  href: string;
};

export function ProgressLink({ href, ...props }: ProgressLinkProps) {
  return (
    <Link
      href={href}
      onNavigate={() => setTarget(new URL(href, window.location.href).pathname)}
      {...props}
    />
  );
}

export function NavigationProgress() {
  const pathname = usePathname();
  const destination = useSyncExternalStore(
    subscribe,
    () => target,
    () => null,
  );
  const isPending = destination !== null && destination !== pathname;
  const [isSlow, setIsSlow] = useState(false);

  useEffect(() => {
    if (pathname) setTarget(null);
  }, [pathname]);

  useEffect(() => {
    if (!isPending) return;
    const show = setTimeout(() => setIsSlow(true), SHOW_AFTER_MS);
    const giveUp = setTimeout(() => setTarget(null), GIVE_UP_MS);
    return () => {
      clearTimeout(show);
      clearTimeout(giveUp);
      setIsSlow(false);
    };
  }, [isPending]);

  if (!isPending || !isSlow) return null;

  return (
    <div
      key={destination}
      role="progressbar"
      aria-label="Loading page"
      className="pointer-events-none fixed inset-x-0 top-0 z-9999 h-[3px] origin-left animate-[navProgress_8s_cubic-bezier(0.1,0.7,0.1,1)_both] bg-brand-blue"
    />
  );
}
```

`src/components/layouts/mu-link.tsx`

```diff
-import Link from "next/link";
 import type { ComponentProps } from "react";
 import { isExternalUrl } from "@/lib/utils";
+import { ProgressLink } from "./navigation-progress";
 ...
-    return <Link href={href} prefetch={prefetch} {...tabProps} {...props} />;
+    return <ProgressLink href={href} prefetch={prefetch} {...tabProps} {...props} />;
```

`MuLink` has no `"use client"`, so it can still render on the server. A server component cannot pass a function such as `onNavigate` to `Link`, so `ProgressLink` adds it on the client side. Next's `Link` is already a client component, so this adds very little JavaScript.

`src/components/layouts/index.ts`

```diff
 export { Navbar } from "./navbar";
+export { NavigationProgress } from "./navigation-progress";
 export { NotFoundPage } from "./not-found";
```

`src/app/layout.tsx`

```diff
 <MotionProvider>
+  <NavigationProgress />
   <a href="#main" ...>
```

Add `NavigationProgress` to the existing `@/components/layouts` import.

`src/app/globals.css`

```css
@keyframes navProgress {
  from {
    transform: scaleX(0);
  }
  to {
    transform: scaleX(0.9);
  }
}
```

The 150 ms wait is in JavaScript on purpose. `globals.css` sets every animation delay to `0ms` for visitors with reduced motion, so a CSS delay would make the bar flash on every click for them. The same rule already stops the movement.

### Why not `useLinkStatus`

Next's `useLinkStatus` hook has to sit inside each link. The mobile menu closes when a link is tapped, which removes that link and could remove its bar too. `onNavigate` runs once at the start of the page change, so one bar in the layout keeps working after the menu closes.

### Trade-offs

- Every internal link goes through one extra small client component, `ProgressLink`.
- `router.push()` calls do not start the bar. Only links do.
- If a page never loads, the bar disappears after 15 seconds.

### Done when

- [ ] With the network set to "Slow 4G", clicking a page that has not been loaded in advance shows the bar.
- [ ] It works from the navbar, the mobile menu, the footer and page buttons.
- [ ] It disappears when the page changes, and does not come back on browser back.
- [ ] Fast clicks, same-page links such as `#top`, and new-tab links do not show it.
- [ ] With reduced motion on, the line is still and fast clicks do not make it flash.

## 4. Phase 2: stop sending Zod to every page

**Priority: medium. Risk: medium. Not tested. Approved: checks move to build time.**

### Problem

- One 42 KB chunk holds Zod and tailwind-merge. Lighthouse says 58% of it (24 KB) is unused on the home page.
- `src/config/env.client.ts` uses Zod in the browser to check values that were fixed at build time.
- `src/lib/utils.ts` imports that file, and nearly every component imports `cn()` from `utils.ts`.
- The `@/shared` index file also exports Zod schemas. **Phase 3 is needed too** before Zod can fully leave the home page.

### Files affected

| File | Change |
| --- | --- |
| `src/config/env.validate.ts` | New; holds the current Zod checks |
| `src/config/env.client.ts` | Plain values, no Zod |
| `next.config.ts` | Import the checks, so they run whenever Next loads its config |

The 27 files that import `clientEnv` stay the same.

### Code

`src/config/env.validate.ts` (new)

```ts
import { createEnv } from "@t3-oss/env-nextjs";
import { z } from "zod";

createEnv({
  client: {
    NEXT_PUBLIC_APP_URL: z.string().url("NEXT_PUBLIC_APP_URL must be a valid URL"),
    NEXT_PUBLIC_API_BASE_URL: z.string().url("NEXT_PUBLIC_API_BASE_URL must be a valid URL"),
    NEXT_PUBLIC_CDN_URL: z.string().url("NEXT_PUBLIC_CDN_URL must be a valid URL"),
    NEXT_PUBLIC_RAZORPAY_KEY_ID: z.string().min(1, "NEXT_PUBLIC_RAZORPAY_KEY_ID is required"),
    NEXT_PUBLIC_RECAPTCHA_SITE_KEY: z.string().optional(),
    NEXT_PUBLIC_GA_MEASUREMENT_ID: z.string().optional(),
  },
  runtimeEnv: {
    NEXT_PUBLIC_APP_URL: process.env.NEXT_PUBLIC_APP_URL,
    NEXT_PUBLIC_API_BASE_URL: process.env.NEXT_PUBLIC_API_BASE_URL,
    NEXT_PUBLIC_CDN_URL: process.env.NEXT_PUBLIC_CDN_URL,
    NEXT_PUBLIC_RAZORPAY_KEY_ID: process.env.NEXT_PUBLIC_RAZORPAY_KEY_ID,
    NEXT_PUBLIC_RECAPTCHA_SITE_KEY: process.env.NEXT_PUBLIC_RECAPTCHA_SITE_KEY,
    NEXT_PUBLIC_GA_MEASUREMENT_ID: process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID,
  },
});
```

`src/config/env.client.ts`

```ts
export const clientEnv = {
  NEXT_PUBLIC_APP_URL: `${(process.env.NEXT_PUBLIC_APP_URL ?? "").replace(/\/+$/, "")}/`,
  NEXT_PUBLIC_API_BASE_URL: process.env.NEXT_PUBLIC_API_BASE_URL ?? "",
  NEXT_PUBLIC_CDN_URL: (process.env.NEXT_PUBLIC_CDN_URL ?? "").replace(/\/$/, ""),
  NEXT_PUBLIC_RAZORPAY_KEY_ID: process.env.NEXT_PUBLIC_RAZORPAY_KEY_ID ?? "",
  NEXT_PUBLIC_RECAPTCHA_SITE_KEY: process.env.NEXT_PUBLIC_RECAPTCHA_SITE_KEY,
  NEXT_PUBLIC_GA_MEASUREMENT_ID: process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID,
};
```

The slash rules match today's: the app URL always ends in one slash, and one trailing slash is removed from the CDN URL.

`next.config.ts`

```diff
 import type { NextConfig } from "next";
+import "./src/config/env.validate";
```

### Trade-off

The checks run whenever Next loads its config: `next dev`, `next build`, `next start` and `next typegen`. They no longer run in the browser. The public values are already fixed into the browser code at build time, so a bad one is still caught by the build.

`bun run typecheck` uses `next typegen`, so type checks and the pre-push hook will also need the environment variables. The PR workflow file does not set any, so check that they are available there. That workflow runs only for pull requests into `main` and `develop`, so it does not run for ones into `dev`.

Loading the checks this way also needs Node 20.19 or newer, because `@t3-oss/env-nextjs` is an ES module. `package.json` currently allows any Node 20.

### Done when

- [ ] A missing or invalid required variable still fails `bun run build` with a clear message.
- [ ] App links, CDN images, the donation form, contact form and analytics work.
- [ ] After Phase 3, no home page script contains `ZodError`.

## 5. Phase 3: stop loading other pages' code on the home page

**Priority: medium. Risk: low. Not tested.**

### Problem

The home page downloads about 380 KB of compressed JavaScript. Some belongs to other pages:

| Chunk | Size | What was found in it |
| --- | --- | --- |
| `1z0t5tkmwim7x.js` | 102 KB, 49% unused | framer-motion, navigation menu, analytics, interest group cards |
| `3o_f_a84bkfyx.js` | 43 KB, 58% unused | Zod, tailwind-merge |
| `2ztxjffebzvlf.js` | 11 KB | Event category tabs |
| `0u5kodf-oepw5.js` | 9 KB | Grab Your Superpowers and Inspiration Station pages |

The likely cause is importing through index files. `@/shared`, `@/features/events` and `@/features/gallery` each re-export everything in their folder, so asking for one item can bring in the rest.

The project's own imports were traced from the root layout and home page, before and after the changes in Phases 2 and 3. This reads the source only; it is not a build.

| Reached from the home page | Now | After Phases 2 and 3 |
| --- | --- | --- |
| Project files | 166 | 98 |
| Zod | Yes | **No** |
| `GrabYourSuperpowersView`, `EventCategoryTabs` | Yes | **No** |

A shorter fix was considered: a setting that trims unused imports. Next's Turbopack build already has this on by default, and these files are still being sent, so direct imports are the reliable option.

### Files affected

| File | Imports to change |
| --- | --- |
| `src/app/layout.tsx` | Analytics components, `socials`, `DebugPanel` |
| `src/components/layouts/footer.tsx` | `@/shared` |
| `src/components/layouts/navbar.tsx` | `@/shared` |
| `src/components/layouts/not-found.tsx` | `@/shared` |
| `src/components/sections/stat-panel.tsx` | `@/shared` |
| `src/components/sections/stats-note.tsx` | `@/shared` |
| `src/components/sections/stats-section.tsx` | `@/shared` |
| `src/app/page.tsx` | `@/features/home` |
| `src/features/home/components/hero.tsx` | `@/shared` |
| `src/features/home/components/features.tsx` | `@/shared` |
| `src/features/home/components/stats.tsx` | `@/shared` |
| `src/features/home/components/community.tsx` | `@/shared` |
| `src/features/home/components/home-view.tsx` | `@/shared` |
| `src/features/home/data/home.data.ts` | `@/shared` |
| `src/features/home/components/special-events.tsx` | `@/features/events` |
| `src/features/home/components/gallery.tsx` | `@/features/gallery` |
| `src/features/events/hooks/events.hooks.ts` | `@/shared` |
| `src/features/events/api/events.api.ts` | `@/shared` |

### Code

`src/components/layouts/footer.tsx`

```diff
-import { CookieSettingsLink, contactInfo, footer, StoreBadges, socials } from "@/shared";
+import { CookieSettingsLink } from "@/shared/components/analytics/cookie-settings-link";
+import { StoreBadges } from "@/shared/components/store-badges";
+import { contactInfo, footer, socials } from "@/shared/data/common.data";
```

`src/components/layouts/navbar.tsx`

```diff
-import type { SubItem } from "@/shared";
-import { navItems } from "@/shared";
+import { navItems } from "@/shared/data/common.data";
+import type { SubItem } from "@/shared/types/nav.types";
```

`src/app/page.tsx`

```diff
-import { HomeView } from "@/features/home";
+import { HomeView } from "@/features/home/components/home-view";
```

The index file also exports `SpecialEventCard`, which nothing uses.

`src/features/home/components/features.tsx`

```diff
-import { getMemberCount, useLandingStats } from "@/shared";
+import { useLandingStats } from "@/shared/hooks/stats.hooks";
+import { getMemberCount } from "@/shared/utils/stats.utils";
```

`src/features/home/components/special-events.tsx`

```diff
-import { EventCard, safeMapEvents, useFeaturedEvents } from "@/features/events";
+import { EventCard } from "@/features/events/components/common/event-card";
+import { useFeaturedEvents } from "@/features/events/hooks/events.hooks";
+import { safeMapEvents } from "@/features/events/utils/events.utils";
```

`src/features/home/components/gallery.tsx`

```diff
-import { galleryEvents } from "@/features/gallery";
+import { galleryEvents } from "@/features/gallery/data/gallery.data";
```

`src/features/events/hooks/events.hooks.ts`

```diff
-import { getApiResponseError } from "@/shared";
+import { getApiResponseError } from "@/shared/hooks/use-get-error";
```

`src/features/events/api/events.api.ts`

```diff
-import type { ApiResponse } from "@/shared";
-import { endpoints } from "@/shared";
+import { endpoints } from "@/shared/api/endpoints";
+import type { ApiResponse } from "@/shared/types/api.types";
```

Direct paths for the remaining files:

| Item | Import from |
| --- | --- |
| `cdnUrl` | `@/shared/api/cdn` |
| `getInterestGroupDisplayItems` | `@/shared/api/interest-groups.api` |
| `AnimatedCounter` | `@/shared/components/animated-counter` |
| `StatsLoader` | `@/shared/components/stats-loader` |
| `StoreBadges` | `@/shared/components/store-badges` |
| `manualStats` | `@/shared/data/manual-stats.data` |
| `metricDefinitions`, `MetricKey` | `@/shared/data/metric-definitions.data` |
| `useLandingStats` | `@/shared/hooks/stats.hooks` |
| `formatStatsMonth` and the `get...Count` helpers | `@/shared/utils/stats.utils` |

`src/app/layout.tsx`

```diff
-import { AnalyticsProvider, CookieConsent, DebugPanel, socials } from "@/shared";
+import { AnalyticsProvider } from "@/shared/components/analytics/analytics-provider";
+import { CookieConsent } from "@/shared/components/analytics/cookie-consent";
+import { DebugPanel } from "@/shared/components/analytics/debug-panel";
+import { socials } from "@/shared/data/common.data";
```

`DebugPanel` needs no other change. It already returns nothing outside development, and the live site's code contains none of its panel UI.

### Trade-off

Some imports get longer and stop using the feature index files. If that breaks a team convention, limit it to the layout, shared sections and home page, as listed here.

### Done when

- [ ] No home page script contains `GrabYourSuperpowersView` or `EventCategoryTabs`.
- [ ] Total home page JavaScript is lower than the 380 KB baseline.
- [ ] The debug panel still appears in `bun run dev`.

## 6. Phase 4: small rendering fixes

**Priority: low. Risk: low. Not tested.**

### 6.1 Feature cards

**File:** `src/features/home/components/features.tsx`

**Problem**

- The component reads `window.innerWidth` into state, starting at `0`, so desktop renders the mobile layout first and then changes.
- The heading font size then animates from `1rem` to `1.1rem`. Lighthouse flags this on all six cards.
- Lighthouse also reports a forced layout from this chunk (17 ms on mobile). This width read is the likely source.

**Code**

```diff
-import { useEffect, useState } from "react";
+import { type CSSProperties, useState } from "react";
+import { cn } from "@/lib/utils";
```

```diff
 const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);
-const [windowWidth, setWindowWidth] = useState<number>(0);
-
-useEffect(() => {
-  const handleResize = () => setWindowWidth(window.innerWidth);
-  window.addEventListener("resize", handleResize);
-  handleResize();
-  return () => window.removeEventListener("resize", handleResize);
-}, []);
```

```diff
-const isMobile = windowWidth < 768;
-const isTablet = windowWidth >= 768 && windowWidth < 1024;
-
-const isCardActive = (index: number) => !isMobile && !isTablet && hoveredIndex === index;
+const isCardActive = (index: number) => hoveredIndex === index;
```

```diff
 <MotionDiv
   ...
-  className={`grow transition-all duration-300
-    min-w-[200px]
-    sm:min-w-[240px]
-    md:min-w-[250px]
-    lg:min-w-[360px]
-    `}
-  style={{ flex: isCardActive(i) ? 2 : 1 }}
+  className={cn(
+    "min-w-[200px] flex-1 transition-all duration-300 sm:min-w-[240px] md:min-w-[250px] lg:min-w-[360px]",
+    isCardActive(i) && "lg:flex-2",
+  )}
 >
   <Card
-    className="h-full border-muted-foreground/20 transition-all duration-300"
-    style={{
-      backgroundColor: isCardActive(i)
-        ? `color-mix(in srgb, ${feature.bgColor} 45%, var(--card))`
-        : "var(--card)",
-      height: isMobile ? "auto" : "350px",
-    }}
+    className={cn(
+      "h-auto border-muted-foreground/20 transition-all duration-300 md:h-[350px]",
+      isCardActive(i) && "lg:bg-(--card-tint)",
+    )}
+    style={
+      {
+        "--card-tint": `color-mix(in srgb, ${feature.bgColor} 45%, var(--card))`,
+      } as CSSProperties
+    }
   >
```

```diff
-<CardTitle
-  className="font-semibold text-center transition-all duration-300"
-  style={{
-    fontSize: isMobile ? "1rem" : "1.1rem",
-  }}
->
+<CardTitle className="text-center text-base leading-none md:text-[1.1rem] md:leading-none">
```

`leading-none` is repeated on purpose. `tailwind-merge` drops an earlier line height when a font size class follows it.

### 6.2 Hero image size (skipped)

**Decision:** keep the smallest download. Do not make this change.

**File:** `src/features/home/components/hero.tsx:150`

**Problem:** below 768px the image fills the screen (`w-full`), but `sizes` says it fills 70%. Browsers can choose a file that is too small and stretch it.

```diff
-sizes="(min-width: 1280px) 70vw, (min-width: 1024px) 80vw, (min-width: 768px) 90vw, 70vw"
+sizes="(min-width: 1280px) 70vw, (min-width: 1024px) 80vw, (min-width: 768px) 90vw, 100vw"
```

**Trade-off:** this improves sharpness, not speed. Phones will download a slightly larger image, and this is the LCP image. Skip it if LCP matters more.

### Done when

- [ ] Cards look the same at 375px, 800px and 1440px wide, including on hover.
- [ ] Lighthouse no longer lists the six card headings as animated.

## 7. Phase 5: featured events and API requests

**Skipped by decision.** Featured events keep loading in the browser, and the API code stays as it is. The details below are kept for reference only.

### 7.1 Featured events load late

**Problem**

- The browser requests featured events only after the page scripts run. In the mobile test the answer arrived about 3 seconds after the visit started.
- The section shows three skeleton cards while it waits. If there are no events, the whole section is removed and everything below moves up.
- The API response in this test was only 169 bytes, which suggests there were no featured events. If so, visitors who scroll quickly see skeletons that then vanish.

**Files affected**

| File | Change |
| --- | --- |
| `src/features/events/api/events.api.ts` | Allow a cached server request |
| `src/features/home/components/home-view.tsx` | Fetch events on the server |
| `src/features/home/components/special-events.tsx` | Accept events as a prop; remove the request and skeletons |

**Code**

`events.api.ts`

```diff
 export async function fetchFeaturedEvents(
   params?: PublicEventsParams,
+  options?: { timeout?: number; revalidate?: number },
 ): Promise<PublicEventsListResponse> {
   const qs = params ? buildPublicEventsParams(params).toString() : "";
   const envelope = await publicGateway.get<ApiResponse<PublicEventsListResponse>>(
     qs
       ? `${endpoints.publicEvents.getFeaturedEvents}?${qs}`
       : endpoints.publicEvents.getFeaturedEvents,
+    undefined,
+    options,
   );
   return envelope.response;
 }
```

`home-view.tsx`

```tsx
const FEATURED_EVENTS_REVALIDATE_SECONDS = 300;

export async function HomeView() {
  const [interestGroups, featured] = await Promise.all([
    getInterestGroupDisplayItems(),
    fetchFeaturedEvents(
      { pageIndex: 1, perPage: 6 },
      { timeout: 8000, revalidate: FEATURED_EVENTS_REVALIDATE_SECONDS },
    ).catch(() => null),
  ]);
  const events = featured ? safeMapEvents(featured.data, "featured") : null;

  return (
    ...
    <SpecialEvents events={events} />
    ...
  );
}
```

`special-events.tsx`

```diff
-export function SpecialEvents() {
+export function SpecialEvents({ events }: { events: Event[] | null }) {
   const carouselRef = useRef<CarouselHandle>(null);
-  const { data, error, isLoading } = useFeaturedEvents({ pageIndex: 1, perPage: 6 });
-  const events = error ? null : safeMapEvents(data, "featured");
   const eventCount = events?.length ?? 0;

-  if (!isLoading && !error && eventCount === 0) return null;
+  if (events && eventCount === 0) return null;
```

Then remove the `isLoading` branches and change the `error` check to `!events`, which keeps the current error message.

**Trade-offs**

- A new event can take about 5 minutes to appear, and the first visit after that may still see the old version.
- If the API is down during a refresh, the error message can be cached until the next one.
- The home page refresh time drops from 1 hour to 5 minutes.

### 7.2 Extra request before API calls

**File:** `src/lib/fetcher.ts:75`

**Problem:** every GET sends `Content-Type: application/json` although it has no body. On a different domain, that makes the browser send a permission request first. It took about 0.9 s in the mobile test and 1.2 s on desktop.

This happens on the Vercel test address because the API is on `mulearn.org`. The live site and API are both on `mulearn.org`, so the browser skips this request there and real visitors gain nothing.

```diff
-const requestHeaders: Record<string, string> = isFormData
-  ? {}
-  : { "Content-Type": "application/json" };
+const requestHeaders: Record<string, string> =
+  isFormData || options.body === undefined ? {} : { "Content-Type": "application/json" };
```

### Done when

- [ ] Featured events are in the page HTML when events exist.
- [ ] With no events, there are no skeletons and nothing moves.
- [ ] With the API down, the page still builds and shows the existing message.
- [ ] Forms that send data still work.

## 8. Phase 6 (optional): smaller animation library

**Priority: low. Risk: medium. Not tested. Do this only if Phases 1 to 4 are not enough.**

### Problem

`motion.div` includes all of framer-motion's features. The `m` components with `LazyMotion` load only what is needed.

### Files affected

- `src/components/layouts/motion-provider.tsx`
- `src/components/layouts/mu-framer.tsx`
- `src/features/donate/components/donation-form.tsx`
- `src/features/testimonials/components/text-testimonials-grid.tsx`

### Code

```tsx
// motion-provider.tsx
import { domAnimation, LazyMotion, MotionConfig } from "framer-motion";

export function MotionProvider({ children }: { children: ReactNode }) {
  return (
    <LazyMotion features={domAnimation}>
      <MotionConfig reducedMotion="user">{children}</MotionConfig>
    </LazyMotion>
  );
}
```

```diff
 // mu-framer.tsx
-import { motion } from "framer-motion";
+import { m } from "framer-motion";
 ...
-<motion.div ref={ref} {...props}>
+<m.div ref={ref} {...props}>
```

Repeat the second change for all 14 components in the file.

### Trade-off

The donation tiers and testimonials use the `layout` prop, which `domAnimation` does not support. They would need the larger `domMax` set, or would lose that movement. Every animated page needs a visual check.

## 9. Leave alone

| Report item | Why |
| --- | --- |
| Server response, 650 ms on mobile | Desktop got 140 ms. Of six later requests, five took 140 to 170 ms and one took 420 ms, all served from cache. Test again before changing anything. |
| Old-browser code, 14 KB | These polyfills ship inside Next.js. The project's `browserslist` is already modern. |
| Render-blocking CSS, about 140 ms | It is 23 KB compressed. Inlining 145 KB of CSS into every page would make the HTML much larger. |
| Donate code loaded early on desktop, 27 KB | Next loads it in advance because the Donate link is visible. It is low priority and makes that page open faster. |
| Images, caching, fonts, page size | These checks already pass. |

## 10. Order of work

| Step | Phase | Ship separately? |
| --- | --- | --- |
| 1 | Phase 1: remove the loader | Yes. Measure before going on. |
| 2 | Phase 1B: progress bar | Yes |
| 3 | Phases 2 and 3 together: Zod and direct imports | Yes, as one change. Zod leaves the home page only when both are done. |
| 4 | Phase 4: feature cards only | Yes |
| 5 | Phase 6: animation library, only if still needed and approved | Yes |

Each phase can be undone by reverting its own commit.

## 11. How to check each phase

1. Run `bun run validate`.
2. Run `bun run build` once at the end of the phase.
3. After Phase 1, search the built pages for the loader. This should print nothing:

   ```bash
   grep -rl 'alt="Loader"' .next/server/app --include="*.html"
   ```

4. Open home, contact, donate, learners, events and one gallery event on a phone-sized and a desktop screen.
5. Deploy a preview and run PageSpeed **three times each** for mobile and desktop. Compare the middle results, because single runs vary.

| Measure | Mobile now | Desktop now | Mobile after | Desktop after |
| --- | --- | --- | --- | --- |
| Performance | 96 | 99 | | |
| LCP | 2.5 s | 0.5 s | | |
| Speed Index | 3.6 s | 0.9 s | | |
| TBT | 40 ms | 90 ms | | |
| CLS | 0 | 0 | | |
| Page weight | 654 KB | 776 KB | | |

Watch CLS and LCP most closely after Phase 1. The loader currently hides the page while it settles.

## 12. Decisions

| Question | Decision |
| --- | --- |
| Phase 1B: progress bar for slow clicks? | **Yes** |
| Phase 2: move environment checks to build time? | **Yes** |
| Phase 4.2: sharper hero image on phones? | **No**, keep the smallest file |
| Phase 5.1: fetch featured events on the server? | **No**, keep loading in the browser |
| Phase 5.2: stop sending `Content-Type` without a body? | **No**, the live site and API share a domain, so there is no gain |
| Phase 6: smaller animation library? | Open; decide after measuring Phases 1 to 4 |
