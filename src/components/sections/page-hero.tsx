import type { ReactNode } from "react";
import { MotionDiv, MuImage } from "@/components/layouts";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";
import { Sparkles } from "./sparkles";

interface PageHeroProps {
  title: ReactNode;
  description?: ReactNode;
  badge?: ReactNode;
  actions?: ReactNode;
  /** Extra content under the actions, e.g. stats or partner logos. */
  children?: ReactNode;
  /** Without an image the copy is centered in a single column. */
  image?: {
    src: string;
    alt: string;
    width: number;
    height: number;
    sizes?: string;
  };
  /** Width constraints for the illustration column — portrait art needs a narrower cap. */
  imageClassName?: string;
  /** Edge fades for art cropped flat at its borders (it always fades out at the bottom). */
  maskClassName?: string;
}

/** Page hero: illustration left, copy right (stacked on mobile), or centered copy without an image. */
export function PageHero({
  title,
  description,
  badge,
  actions,
  children,
  image,
  imageClassName,
  maskClassName,
}: PageHeroProps) {
  return (
    <section className="relative overflow-hidden">
      <div className="mx-auto max-w-7xl px-6 py-12 md:py-20">
        <div
          className={cn(
            "grid grid-cols-1 gap-10 items-center",
            image && "lg:grid-cols-2 lg:gap-16",
          )}
        >
          <MotionDiv
            initial={{ y: 30 }}
            animate={{ y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className={cn(
              "relative mx-auto text-center",
              image
                ? "max-w-2xl lg:max-w-none lg:mx-0 lg:text-left lg:order-2"
                : "w-full max-w-4xl",
            )}
          >
            <Sparkles className="-top-14 right-4" />
            {badge && (
              <Badge
                variant="outline"
                className="mb-6 gap-2 rounded-full border-2 border-brand-blue px-4 py-2 text-sm font-bold text-brand-blue [&_svg]:size-4"
              >
                {badge}
              </Badge>
            )}
            <h1 className="lg:text-5xl xl:text-6xl text-balance">{title}</h1>
            {description && (
              <div className="mt-5 text-lg md:text-xl font-medium text-foreground">
                {description}
              </div>
            )}
            {actions && (
              <div
                className={cn(
                  "mt-8 flex flex-wrap gap-3 justify-center",
                  image && "lg:justify-start",
                )}
              >
                {actions}
              </div>
            )}
            {children && <div className="mt-8">{children}</div>}
          </MotionDiv>

          {image && (
            <MotionDiv
              initial={{ x: -30 }}
              animate={{ x: 0 }}
              transition={{ duration: 0.8, ease: "easeOut" }}
              className={cn(
                "relative w-full mx-auto lg:order-1",
                imageClassName ?? "max-w-md sm:max-w-xl lg:max-w-none",
              )}
            >
              {/* Radial gradient rather than a blurred blob, so the glow fades out inside the
                section instead of being clipped into a visible edge by overflow-hidden. */}
              <div className="absolute -inset-8 bg-radial from-brand-blue/35 to-transparent to-70% hidden sm:block" />
              <Sparkles className="-top-6 -left-2" />
              <MuImage
                src={image.src}
                alt={image.alt}
                className={cn(
                  "relative mx-auto h-auto w-full object-contain mask-b-from-80%",
                  maskClassName,
                )}
                style={{ maxWidth: image.width }}
                width={image.width}
                height={image.height}
                preload
                sizes={
                  image.sizes ??
                  "(min-width: 1280px) 584px, (min-width: 1024px) 50vw, (min-width: 640px) 576px, 70vw"
                }
              />
            </MotionDiv>
          )}
        </div>
      </div>
    </section>
  );
}
