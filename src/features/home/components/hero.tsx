"use client";

import type { Variants } from "framer-motion";
import { ArrowRight, Info } from "lucide-react";
import { MotionDiv, MotionH1, MotionHeader, MotionP, MuImage, MuLink } from "@/components/layouts";
import { Button } from "@/components/ui/button";
import { clientEnv } from "@/config/env.client";
import { useRedirectToApp } from "@/lib/utils";
import { StoreBadges } from "@/shared/components/store-badges";

const fadeInUp: Variants = {
  hidden: { opacity: 0, y: 50 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.4, ease: [0.42, 0, 0.58, 1] },
  },
};

const textVariant: Variants = {
  hidden: { y: 20 },
  visible: (custom: number) => ({
    y: 0,
    transition: { delay: custom * 0.05, duration: 0.3 },
  }),
};

export function Hero() {
  const redirect = useRedirectToApp();

  return (
    <MotionHeader
      id="home"
      className="relative flex flex-col items-center justify-between min-h-[70vh] lg:min-h-screen overflow-hidden"
      style={{
        background:
          "linear-gradient(180deg, var(--background) 0%, var(--muted) 30%, color-mix(in srgb, var(--brand-blue) 14%, var(--background)) 100%)",
      }}
      variants={fadeInUp}
      viewport={{ once: true, amount: 0.3 }}
    >
      <div className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-6 md:px-8 flex-1 flex flex-col justify-center">
        <div className="flex flex-col items-center justify-center text-center">
          <MotionH1
            custom={1}
            variants={textVariant}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-black text-foreground leading-snug sm:leading-tight lg:leading-tight max-w-3xl sm:max-w-4xl"
          >
            Your Ultimate Gateway
            <br />
            to <span className="text-brand-blue">Peer-Led Growth</span>
          </MotionH1>

          <MotionP
            custom={2}
            variants={textVariant}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="text-sm sm:text-lg md:text-xl text-muted-foreground mb-4 sm:mb-6 max-w-xs sm:max-w-xl md:max-w-2xl font-normal"
          >
            An open community for learners, makers, and innovators
          </MotionP>
          <MotionDiv
            custom={3}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={textVariant}
          >
            {/* badge linking to the self-determination theory page */}
            <MuLink
              href="/self-determination-theory"
              className="group inline-flex mb-4 items-center gap-2 rounded-full border border-brand-blue/20 bg-brand-blue/5 py-2 pl-2 pr-4 transition-colors hover:bg-brand-blue/10"
            >
              <span className="flex h-6 w-6 items-center justify-center rounded-full bg-brand-blue text-primary-foreground">
                <Info className="h-3.5 w-3.5" />
              </span>
              <span className="text-sm font-semibold text-brand-blue sm:text-base">
                Backed by Self-Determination Theory — Deci &amp; Ryan
              </span>
              <ArrowRight className="h-4 w-4 text-brand-blue transition-transform group-hover:translate-x-0.5" />
            </MuLink>
          </MotionDiv>
          <div className="flex flex-col md:flex-row gap-4">
            <MotionDiv
              custom={3}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={textVariant}
            >
              <Button
                variant={"default"}
                className="px-5 py-2.5 sm:px-6 sm:py-3 text-sm sm:text-lg md:text-lg"
                onClick={() => redirect("/")}
              >
                Join µLearn
              </Button>
            </MotionDiv>

            <MotionDiv
              custom={4}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={textVariant}
            >
              <Button
                asChild
                variant={"outline"}
                className="px-5 py-2.5 sm:px-6 sm:py-3 text-sm sm:text-lg md:text-lg rounded-full"
              >
                <MuLink href={`${clientEnv.NEXT_PUBLIC_APP_URL}dashboard/problem-statements`}>
                  Problem Statements
                </MuLink>
              </Button>
            </MotionDiv>
          </div>

          <MotionDiv
            custom={5}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={textVariant}
            className="mt-5 sm:mt-6 flex w-full max-w-md flex-col items-center gap-3"
          >
            <div className="flex w-full items-center gap-3">
              <span className="h-px flex-1 bg-linear-to-r from-transparent to-muted-foreground/40" />
              <span className="text-sm sm:text-base font-semibold text-muted-foreground">
                Download the App
              </span>
              <span className="h-px flex-1 bg-linear-to-l from-transparent to-muted-foreground/40" />
            </div>
            <StoreBadges className="sm:gap-7" badgeClassName="h-10 sm:h-11" />
          </MotionDiv>
        </div>
      </div>

      <div className="relative w-full mt-auto flex justify-center items-end">
        <MuImage
          src="/assets/illustration.webp"
          alt="Community illustration showcasing µLearn peer learning platform"
          className="object-cover object-bottom h-auto w-full max-w-screen md:max-w-[90vw] lg:max-w-[80vw] xl:max-w-[70vw]"
          preload
          width={3000}
          height={1000}
          sizes="(min-width: 1280px) 70vw, (min-width: 1024px) 80vw, (min-width: 768px) 90vw, 70vw"
        />
      </div>
    </MotionHeader>
  );
}
