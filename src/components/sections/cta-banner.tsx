import type { ReactNode } from "react";
import { MotionDiv, MuImage, MuLink } from "@/components/layouts";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { Section } from "./section";
import { Sparkles } from "./sparkles";

interface CtaBannerProps {
  title: ReactNode;
  description?: ReactNode;
  action: { label: string; href: string; newTab?: boolean };
  secondaryAction?: { label: string; href: string; newTab?: boolean };
  /** Optional art anchored to the bottom-right; without it the banner centers its copy. */
  image?: { src: string; alt: string; width: number; height: number };
}

export function CtaBanner({ title, description, action, secondaryAction, image }: CtaBannerProps) {
  const actions = secondaryAction ? [action, secondaryAction] : [action];

  return (
    <Section>
      <MotionDiv
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        className="relative overflow-hidden rounded-3xl bg-brand-blue"
      >
        {image ? (
          <Sparkles className="top-8 right-10 text-primary-foreground" />
        ) : (
          <>
            <Sparkles className="top-10 left-10 text-primary-foreground" />
            <Sparkles className="bottom-12 right-14 text-primary-foreground" />
          </>
        )}

        <div className={cn("grid items-end", image && "lg:grid-cols-2")}>
          <div
            className={cn(
              "px-6 py-14 sm:px-12 sm:py-16 text-center",
              image ? "lg:pl-20 lg:pr-0 lg:py-20 lg:text-left" : "mx-auto max-w-3xl",
            )}
          >
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-black leading-tight text-balance text-primary-foreground">
              {title}
            </h2>
            {description && (
              <p className="mt-4 text-lg md:text-xl text-primary-foreground text-pretty">
                {description}
              </p>
            )}
            <div
              className={cn(
                "mt-8 flex flex-wrap justify-center gap-3",
                image && "lg:justify-start",
              )}
            >
              {actions.map(({ label, href, newTab }) => (
                <Button key={label} asChild variant="inverted" className="h-11 px-7 text-base">
                  <MuLink href={href} newTab={newTab}>
                    {label}
                  </MuLink>
                </Button>
              ))}
            </div>
          </div>

          {image && (
            <div className="hidden lg:flex justify-end pr-10">
              <MuImage
                src={image.src}
                alt={image.alt}
                width={image.width}
                height={image.height}
                sizes="448px"
                style={{ maxWidth: Math.min(image.width, 448) }}
                className="h-auto w-full object-contain mask-l-from-75%"
              />
            </div>
          )}
        </div>
      </MotionDiv>
    </Section>
  );
}
