"use client";

import type { HTMLMotionProps } from "framer-motion";
import { m } from "framer-motion";
import React from "react";

const MotionDiv = React.forwardRef<HTMLDivElement, HTMLMotionProps<"div">>(function MotionDiv(
  { children, ...props },
  ref,
) {
  return (
    <m.div ref={ref} {...props}>
      {children}
    </m.div>
  );
});

const MotionSection = React.forwardRef<HTMLElement, HTMLMotionProps<"section">>(
  function MotionSection({ children, ...props }, ref) {
    return (
      <m.section ref={ref} {...props}>
        {children}
      </m.section>
    );
  },
);

const MotionButton = React.forwardRef<HTMLButtonElement, HTMLMotionProps<"button">>(
  function MotionButton({ children, ...props }, ref) {
    return (
      <m.button ref={ref} {...props}>
        {children}
      </m.button>
    );
  },
);

const MotionHeader = React.forwardRef<HTMLElement, HTMLMotionProps<"header">>(function MotionHeader(
  { children, ...props },
  ref,
) {
  return (
    <m.header ref={ref} {...props}>
      {children}
    </m.header>
  );
});

const MotionH1 = React.forwardRef<HTMLHeadingElement, HTMLMotionProps<"h1">>(function MotionH1(
  { children, ...props },
  ref,
) {
  return (
    <m.h1 ref={ref} {...props}>
      {children}
    </m.h1>
  );
});

const MotionH2 = React.forwardRef<HTMLHeadingElement, HTMLMotionProps<"h2">>(function MotionH2(
  { children, ...props },
  ref,
) {
  return (
    <m.h2 ref={ref} {...props}>
      {children}
    </m.h2>
  );
});

const MotionP = React.forwardRef<HTMLParagraphElement, HTMLMotionProps<"p">>(function MotionP(
  { children, ...props },
  ref,
) {
  return (
    <m.p ref={ref} {...props}>
      {children}
    </m.p>
  );
});

const MotionNav = React.forwardRef<HTMLElement, HTMLMotionProps<"nav">>(function MotionNav(
  { children, ...props },
  ref,
) {
  return (
    <m.nav ref={ref} {...props}>
      {children}
    </m.nav>
  );
});

const MotionBQ = React.forwardRef<HTMLQuoteElement, HTMLMotionProps<"blockquote">>(
  function MotionBlockquote({ children, ...props }, ref) {
    return (
      <m.blockquote ref={ref} {...props}>
        {children}
      </m.blockquote>
    );
  },
);

const MotionFooter = React.forwardRef<HTMLElement, HTMLMotionProps<"footer">>(function MotionFooter(
  { children, ...props },
  ref,
) {
  return (
    <m.footer ref={ref} {...props}>
      {children}
    </m.footer>
  );
});

const MotionA = React.forwardRef<HTMLAnchorElement, HTMLMotionProps<"a">>(function MotionA(
  { children, ...props },
  ref,
) {
  return (
    <m.a ref={ref} {...props}>
      {children}
    </m.a>
  );
});

const MotionLi = React.forwardRef<HTMLLIElement, HTMLMotionProps<"li">>(function MotionLI(
  { children, ...props },
  ref,
) {
  return (
    <m.li ref={ref} {...props}>
      {children}
    </m.li>
  );
});

const MotionTBody = React.forwardRef<HTMLTableSectionElement, HTMLMotionProps<"tbody">>(
  function MotionTBody({ children, ...props }, ref) {
    return (
      <m.tbody ref={ref} {...props}>
        {children}
      </m.tbody>
    );
  },
);

const MotionTR = React.forwardRef<HTMLTableRowElement, HTMLMotionProps<"tr">>(function MotionTR(
  { children, ...props },
  ref,
) {
  return (
    <m.tr ref={ref} {...props}>
      {children}
    </m.tr>
  );
});

export {
  MotionA,
  MotionBQ,
  MotionButton,
  MotionDiv,
  MotionFooter,
  MotionH1,
  MotionH2,
  MotionHeader,
  MotionLi,
  MotionNav,
  MotionP,
  MotionSection,
  MotionTBody,
  MotionTR,
};
