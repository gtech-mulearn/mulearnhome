"use client";

import { MuImage, MuLink } from "@/components/layouts";
import { useSuggestedPages } from "@/hooks/use-suggested-pages";
import { cdnUrl } from "@/shared/api/cdn";
import { Button } from "../ui/button";

export function NotFoundPage() {
  const links = useSuggestedPages();
  const stone = cdnUrl("src/components/assests/NotFound/Stone.webp");
  const ufo = cdnUrl("src/components/assests/NotFound/UFO.webp");
  const fourNotFour = cdnUrl("src/components/assests/NotFound/FourNotFour.webp");
  const smallRocks = cdnUrl("src/components/assests/NotFound/SmallRocks.webp");
  const marsSurface = cdnUrl("src/components/assests/NotFound/NoBgFourNotFour.webp");
  return (
    <div className="relative w-full h-screen overflow-hidden bg-background">
      <div
        aria-hidden="true"
        className="absolute flex flex-col items-center left-6 top-12 sm:left-10 sm:top-16 md:left-20 md:top-20"
      >
        <div className="flex flex-row items-center gap-1 text-lg font-medium text-muted-foreground sm:text-2xl md:text-4xl">
          <div className="rotate-[6deg] mu-float-uh">uh,</div>
          <div className="relative top-1 rotate-[7deg] mu-float-oh">Oh!</div>
          <span className="flex flex-row relative top-1 -rotate-[12deg]">
            <div>you</div>
            <div className="rotate-[12deg]">&apos;ve</div>
          </span>
        </div>
        <div className="flex flex-row items-center gap-1 font-bold text-muted-foreground -mt-4 text-5xl sm:text-6xl md:text-8xl">
          <div className="mu-float-l">l</div>
          <div className="relative top-1 size-8 sm:size-10 md:size-16 mu-float-o">
            <MuImage src={stone} alt="" fill sizes="64px" className="object-contain" />
          </div>
          <div className="mu-float-s">s</div>
          <div className="mu-float-t">t</div>
        </div>
        <div className="flex flex-row items-center gap-1 font-semibold text-muted-foreground -mt-6 text-2xl sm:text-3xl md:text-5xl">
          <div className="rotate-[3deg] mu-float-in">in</div>
          <div className="-rotate-[2deg] mu-float-space">space</div>
        </div>
      </div>
      <MuImage
        src={ufo}
        alt=""
        width={400}
        height={200}
        className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 z-[2] mu-float-ufo
                   w-40 sm:w-60 md:w-80"
      />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 flex flex-col items-center z-[1]">
        <MuImage
          src={fourNotFour}
          alt="404"
          width={480}
          height={400}
          className="w-40 sm:w-60 md:w-[30rem]"
        />
        <h1 className="mt-2 whitespace-nowrap text-2xl font-black md:text-3xl">Page not found</h1>
        <Button asChild className="mt-4">
          <MuLink href="/">Back to Home</MuLink>
        </Button>
        <nav
          aria-label="Other pages"
          className="mt-3 flex w-max max-w-[calc(100vw-2rem)] flex-wrap justify-center gap-x-5 gap-y-1 whitespace-nowrap rounded-3xl bg-background/90 px-5 py-2 text-sm"
        >
          {links.map(({ label, href }) => (
            <MuLink
              key={href}
              href={href}
              className="font-semibold text-brand-blue hover:underline"
            >
              {label}
            </MuLink>
          ))}
        </nav>
      </div>
      <MuImage
        src={smallRocks}
        alt=""
        width={1920}
        height={600}
        sizes="100vw"
        className="absolute w-full bottom-20 z-0 mu-float-rocks"
      />
      <div className="absolute w-full h-48 sm:h-56 md:h-75 bottom-0 z-0">
        <MuImage src={marsSurface} alt="" fill sizes="100vw" className="object-cover" />
      </div>
    </div>
  );
}
