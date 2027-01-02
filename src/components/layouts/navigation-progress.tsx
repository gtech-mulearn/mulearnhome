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
