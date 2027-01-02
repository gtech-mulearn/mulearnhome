"use client";

import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { footer, navItems } from "@/shared/data/common.data";
import type { SubItem } from "@/shared/types";

const MAX_SUGGESTIONS = 3;
const MIN_SIMILARITY = 0.5;

const defaultPages: SubItem[] = [
  { label: "Events", href: "/events" },
  { label: "Interest Groups", href: "/interest-groups" },
  { label: "Contact", href: "/contact" },
];

const sitePages = uniquePages([
  ...defaultPages,
  ...navItems.flatMap((item) =>
    item.submenu
      ? (Object.values(item.submenu).flat() as SubItem[])
      : [{ label: item.label, href: item.href }],
  ),
  ...footer.flatMap(({ links }) => links.map(({ title, url }) => ({ label: title, href: url }))),
]).filter(({ href }) => href.startsWith("/"));

export function useSuggestedPages() {
  const pathname = usePathname();
  const [pages, setPages] = useState(defaultPages);

  useEffect(() => {
    const [closest, ...otherMatches] = getRelatedPages(pathname);
    const previous = getPreviousPage();
    setPages(
      uniquePages([
        ...(closest ? [closest] : []),
        ...(previous ? [previous] : []),
        ...otherMatches,
        ...defaultPages,
      ]).slice(0, MAX_SUGGESTIONS),
    );
  }, [pathname]);

  return pages;
}

function getPreviousPage() {
  if (!document.referrer) return undefined;
  const { origin, pathname } = new URL(document.referrer);
  if (origin !== window.location.origin) return undefined;
  return sitePages.find(({ href }) => href === pathname);
}

function getRelatedPages(pathname: string) {
  const path = pathname.toLowerCase();
  const segments = path.split("/").filter(Boolean);

  return sitePages
    .map((page) => {
      const pageName = page.href.split("/").at(-1) ?? "";
      const score = Math.max(
        similarity(path, page.href),
        ...segments.map((segment) => similarity(segment, pageName)),
      );
      return { page, score };
    })
    .filter(({ score }) => score >= MIN_SIMILARITY)
    .sort((a, b) => b.score - a.score)
    .map(({ page }) => page);
}

function similarity(a: string, b: string) {
  const pairsA = letterPairs(a);
  const pairsB = letterPairs(b);
  if (!pairsA.size || !pairsB.size) return 0;
  const shared = [...pairsA].filter((pair) => pairsB.has(pair)).length;
  return (2 * shared) / (pairsA.size + pairsB.size);
}

function letterPairs(text: string) {
  const letters = text.replace(/[^a-z0-9]/g, "");
  return new Set([...letters].slice(1).map((letter, index) => letters[index] + letter));
}

function uniquePages(pages: SubItem[]) {
  return pages.filter((page, index) => pages.findIndex(({ href }) => href === page.href) === index);
}
