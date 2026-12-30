"use client";

import { ExternalLink, Menu } from "lucide-react";
import { usePathname } from "next/navigation";
import { useRef, useState } from "react";
import { Button } from "@/components/ui/button";
import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
} from "@/components/ui/navigation-menu";
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetFooter,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { clientEnv } from "@/config/env.client";
import { cn, isExternalUrl } from "@/lib/utils";
import { navItems } from "@/shared/data/common.data";
import type { SubItem } from "@/shared/types/nav.types";
import { Logo } from "./logo";
import { MuLink } from "./mu-link";

type NavItem = (typeof navItems)[number];

export function Navbar() {
  const [open, setOpen] = useState(false);
  const [activeMobileSubmenu, setActiveMobileSubmenu] = useState<number | null>(null);
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const pathname = usePathname();

  return (
    // z-40 keeps the bar above page content but below dialogs and popovers (z-50).
    <div className="sticky top-0 z-40 w-full bg-background p-2 shadow-sm">
      {/* Desktop */}
      <nav className="hidden h-16 w-full items-center justify-between px-12 xl:flex">
        <MuLink href="/" className="flex shrink-0 items-center">
          <Logo width={180} height={49} />
        </MuLink>

        <NavigationMenu>
          <NavigationMenuList className="gap-6 space-x-0 min-[1360px]:gap-8">
            {navItems.map((item) => renderMenuItem(item, pathname))}
          </NavigationMenuList>
        </NavigationMenu>

        <div className="flex shrink-0 items-center gap-2">
          <Button asChild className="px-8 py-2 text-lg font-semibold">
            <MuLink href={clientEnv.NEXT_PUBLIC_APP_URL} newTab={false}>
              Join µLearn
            </MuLink>
          </Button>
        </div>
      </nav>

      {/* Mobile */}
      <div className="xl:hidden">
        <div className="flex items-center justify-between p-4">
          <MuLink href="/" className="flex shrink-0 items-center">
            <Logo width={120} height={32} />
          </MuLink>
          <Sheet
            open={open}
            onOpenChange={(next) => {
              setOpen(next);
              if (!next) setActiveMobileSubmenu(null);
            }}
          >
            <div className="flex items-center gap-3">
              <SheetTrigger asChild>
                <button
                  ref={menuButtonRef}
                  type="button"
                  aria-label="Open menu"
                  className="z-2001 flex h-8 w-8 cursor-pointer items-center justify-center border-0 bg-transparent p-0 text-foreground"
                >
                  <Menu size={30} />
                </button>
              </SheetTrigger>
            </div>
            <SheetContent
              className="flex h-full flex-col p-8"
              onCloseAutoFocus={(event) => {
                event.preventDefault();
                menuButtonRef.current?.focus({ preventScroll: true });
              }}
            >
              <SheetHeader className="sr-only">
                <SheetTitle>Menu</SheetTitle>
              </SheetHeader>

              <ul className="mb-8 mt-16 flex-1 list-none overflow-y-auto p-0">
                {activeMobileSubmenu === null ? (
                  navItems.map((item, index) => (
                    <li key={item.label} className="mb-4 border-b border-border">
                      {item.submenu ? (
                        <button
                          type="button"
                          className="w-full cursor-pointer py-4 text-left text-[1.1rem] font-medium text-muted-foreground transition-all duration-300 hover:rounded-lg hover:bg-background hover:pl-4 hover:text-brand-blue"
                          onClick={() => setActiveMobileSubmenu(index)}
                        >
                          <span
                            className={cn(
                              underlineClass,
                              hasCurrentPage(item, pathname) && currentClass,
                            )}
                          >
                            {item.label}
                          </span>{" "}
                          <span className="float-right">{">"}</span>
                        </button>
                      ) : (
                        <SheetClose asChild>
                          <MuLink
                            href={item.href ?? "#"}
                            newTab={false}
                            aria-current={item.href === pathname ? "page" : undefined}
                            className="block w-full py-4 text-left text-[1.1rem] font-medium text-muted-foreground transition-all duration-300 hover:rounded-lg hover:bg-background hover:pl-4 hover:text-brand-blue"
                          >
                            <span
                              className={cn(underlineClass, item.href === pathname && currentClass)}
                            >
                              <NavLabel label={item.label} href={item.href} />
                            </span>
                          </MuLink>
                        </SheetClose>
                      )}
                    </li>
                  ))
                ) : (
                  <>
                    <li>
                      <button
                        type="button"
                        className="mb-4 w-full cursor-pointer py-2 text-left font-semibold text-brand-blue"
                        onClick={() => setActiveMobileSubmenu(null)}
                      >
                        {"< Back"}
                      </button>
                    </li>
                    {Object.entries(navItems[activeMobileSubmenu].submenu ?? {}).map(
                      ([category, items]) => (
                        <li key={category} className="mb-4">
                          <div className="my-2 text-sm font-semibold text-muted-foreground">
                            {category}
                          </div>
                          <ul className="list-none pl-4">
                            {(items as SubItem[]).map((subItem) => (
                              <li key={subItem.label}>
                                <SheetClose asChild>
                                  <MuLink
                                    href={subItem.href}
                                    newTab={false}
                                    prefetch
                                    aria-current={subItem.href === pathname ? "page" : undefined}
                                    className="block w-full py-2 text-left text-muted-foreground transition-all duration-300 hover:pl-2 hover:text-brand-blue"
                                  >
                                    <span
                                      className={cn(
                                        underlineClass,
                                        subItem.href === pathname && currentClass,
                                      )}
                                    >
                                      <NavLabel label={subItem.label} href={subItem.href} />
                                    </span>
                                  </MuLink>
                                </SheetClose>
                              </li>
                            ))}
                          </ul>
                        </li>
                      ),
                    )}
                  </>
                )}
              </ul>

              <SheetFooter className="mt-4 shrink-0">
                <SheetClose asChild>
                  <Button asChild className="w-full p-4">
                    <MuLink href={clientEnv.NEXT_PUBLIC_APP_URL} newTab={false}>
                      Join µLearn
                    </MuLink>
                  </Button>
                </SheetClose>
              </SheetFooter>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </div>
  );
}

/** Menu text, with a small icon only when the link goes to another site. */
function NavLabel({ label, href }: { label: string; href?: string }) {
  return (
    <>
      {label}
      {href && isExternalUrl(href) && (
        <ExternalLink aria-hidden="true" className="ml-1 inline size-3 align-baseline" />
      )}
    </>
  );
}

const renderMenuItem = (item: NavItem, pathname: string) => {
  if (item.submenu) {
    return (
      <NavigationMenuItem key={item.label}>
        <NavigationMenuTrigger
          className={cn(navTriggerClass, hasCurrentPage(item, pathname) && currentClass)}
        >
          {item.label}
        </NavigationMenuTrigger>
        <NavigationMenuContent className="z-1000 overflow-hidden rounded-xl border border-border bg-background shadow-[0_10px_40px_rgba(0,0,0,0.15)] lg:min-w-[240px]">
          <div className={`grid gap-8 p-6 ${getGridClass(item)}`}>
            {Object.entries(item.submenu).map(([category, items]) => (
              <div key={category} className="flex flex-col gap-3">
                <h4 className="m-0 border-b border-border pb-2 text-xs font-bold uppercase tracking-wider text-muted-foreground">
                  {category}
                </h4>
                <ul className="m-0 flex list-none flex-col gap-0.5 p-0 lg:gap-0">
                  {(items as SubItem[]).map((subItem) => (
                    <li key={subItem.label}>
                      <NavigationMenuLink asChild>
                        <MuLink
                          href={subItem.href}
                          newTab={false}
                          prefetch
                          aria-current={subItem.href === pathname ? "page" : undefined}
                          className="relative block cursor-pointer rounded-lg text-muted-foreground text-sm font-bold leading-snug transition-all duration-300 after:absolute after:bottom-0 after:left-0 after:h-0.5 after:w-0 after:bg-brand-blue after:transition-all after:duration-500 hover:bg-brand-blue/10 hover:text-brand-blue hover:after:w-full aria-[current=page]:text-brand-blue aria-[current=page]:after:w-full lg:px-2 lg:py-1"
                        >
                          <NavLabel label={subItem.label} href={subItem.href} />
                        </MuLink>
                      </NavigationMenuLink>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </NavigationMenuContent>
      </NavigationMenuItem>
    );
  }

  return (
    <NavigationMenuItem key={item.label}>
      <NavigationMenuLink asChild>
        <MuLink
          href={item.href ?? "#"}
          newTab={false}
          aria-current={item.href === pathname ? "page" : undefined}
          className={cn(navTriggerClass, item.href === pathname && currentClass)}
        >
          <NavLabel label={item.label} href={item.href} />
        </MuLink>
      </NavigationMenuLink>
    </NavigationMenuItem>
  );
};

const hasCurrentPage = (item: NavItem, pathname: string) =>
  (Object.values(item.submenu ?? {}).flat() as SubItem[]).some(({ href }) => href === pathname);

const underlineClass =
  "relative py-2 after:absolute after:bottom-0 after:left-0 after:h-0.5 after:w-0 after:bg-brand-blue after:transition-all after:duration-500";

const currentClass = "text-brand-blue after:w-full";

const navTriggerClass = cn(
  underlineClass,
  "cursor-pointer whitespace-nowrap text-left text-base font-bold text-muted-foreground transition-all duration-300 hover:-translate-y-px hover:text-brand-blue hover:after:w-full data-[state=open]:text-brand-blue",
);

const getGridClass = (item: NavItem) => {
  if (!item.submenu) return "grid-cols-1";
  if (item.label === "Be A Part of Us" || item.label === "Learning") {
    return "max-w-[600px] [grid-template-columns:repeat(auto-fit,minmax(250px,1fr))]";
  }
  const count = Object.keys(item.submenu).length;
  if (count === 1) return "grid-cols-1";
  if (count === 2) return "grid-cols-2 min-w-[400px]";
  return "grid-cols-3 min-w-[600px]";
};
