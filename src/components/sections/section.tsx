import type { ReactNode } from "react";
import { MotionDiv } from "@/components/layouts";
import { cn } from "@/lib/utils";

/** Every section on these pages goes through this so gutters and the vertical rhythm stay identical. */
export function Section({
  id,
  className,
  children,
}: {
  id?: string;
  className?: string;
  children: ReactNode;
}) {
  return (
    <section id={id} className={cn("relative mx-auto max-w-7xl px-6 py-16 md:py-20", className)}>
      {children}
    </section>
  );
}

export function SectionHeading({
  title,
  description,
  align = "center",
  as: Heading = "h2",
  size = "default",
  className,
}: {
  title: ReactNode;
  description?: ReactNode;
  align?: "center" | "left";
  as?: "h1" | "h2" | "h3";
  /** "sm" is for headings inside a section that already has its own. */
  size?: "default" | "sm";
  className?: string;
}) {
  const centered = align === "center";
  return (
    <MotionDiv
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className={cn(centered ? "mx-auto max-w-4xl text-center" : "max-w-2xl", className)}
    >
      <Heading
        className={cn(
          "font-black leading-tight text-balance",
          size === "sm" ? "text-2xl md:text-3xl" : "text-3xl sm:text-4xl md:text-5xl lg:text-6xl",
        )}
      >
        {title}
      </Heading>
      {description && (
        <p
          className={cn(
            "text-muted-foreground text-pretty",
            size === "sm" ? "mt-2 text-base md:text-lg" : "mt-4 text-lg md:text-xl",
            centered && "mx-auto max-w-3xl",
          )}
        >
          {description}
        </p>
      )}
    </MotionDiv>
  );
}
