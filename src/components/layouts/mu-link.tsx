import Link from "next/link";
import type { ComponentProps } from "react";
import { isExternalUrl } from "@/lib/utils";

type MuLinkProps = Omit<ComponentProps<"a">, "href" | "target" | "rel"> & {
  href: string;
  newTab?: boolean;
  prefetch?: boolean;
};

export function MuLink({ href, newTab = isExternalUrl(href), prefetch, ...props }: MuLinkProps) {
  const tabProps = newTab ? { target: "_blank", rel: "noopener noreferrer" } : {};

  if (/^(\/(?!\/)|#)/.test(href)) {
    return <Link href={href} prefetch={prefetch} {...tabProps} {...props} />;
  }

  return <a href={href} {...tabProps} {...props} />;
}
