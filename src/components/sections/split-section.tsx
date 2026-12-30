import type { ReactNode } from "react";
import { cn } from "@/lib/utils";
import { Section, SectionHeading } from "./section";

interface SplitSectionProps {
  id?: string;
  title: ReactNode;
  description?: ReactNode;
  children: ReactNode;
  reverse?: boolean;
  className?: string;
}

export function SplitSection({
  id,
  title,
  description,
  children,
  reverse = false,
  className,
}: SplitSectionProps) {
  return (
    <Section id={id} className={cn("scroll-mt-20", className)}>
      <div className="grid gap-12 lg:grid-cols-2 lg:items-center lg:gap-20">
        <SectionHeading
          align="left"
          title={title}
          description={description}
          className={cn("mx-auto text-center lg:mx-0 lg:text-left", reverse && "lg:order-last")}
        />
        {children}
      </div>
    </Section>
  );
}
