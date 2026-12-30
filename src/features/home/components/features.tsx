"use client";

import type { Variants } from "framer-motion";
import { useEffect, useState } from "react";
import { MotionDiv, MuImage, MuLink } from "@/components/layouts";
import { Section, SectionHeading } from "@/components/sections";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { getMemberCount, useLandingStats } from "@/shared";
import { features } from "../data/home.data";

export function Features() {
  const { counts } = useLandingStats();
  const memberCount = getMemberCount(counts);
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);
  const [windowWidth, setWindowWidth] = useState<number>(0);

  useEffect(() => {
    const handleResize = () => setWindowWidth(window.innerWidth);
    window.addEventListener("resize", handleResize);
    handleResize();
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const fadeInUp: Variants = {
    hidden: { opacity: 0, y: 20 },
    visible: (custom: number) => ({
      opacity: 1,
      y: 0,
      transition: { delay: custom * 0.1, duration: 0.5 },
    }),
  };

  const isMobile = windowWidth < 768;
  const isTablet = windowWidth >= 768 && windowWidth < 1024;

  const isCardActive = (index: number) => !isMobile && !isTablet && hoveredIndex === index;

  return (
    <Section>
      <SectionHeading
        title={
          <>
            What <span className="text-brand-blue">µLearn</span> offers
          </>
        }
        description="µLearn offers a wide range of features and opportunities that help you learn, grow, and upskill yourself in a fun and engaging way. Here are some of the key features that µLearn offers."
      />
      <div>
        <MotionDiv
          className={`flex w-full mt-12 overflow-hidden relative justify-center gap-2 flex-wrap`}
          variants={fadeInUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.1 }}
          onMouseLeave={() => setHoveredIndex(null)}
        >
          {features.map((feature, i) => (
            <MotionDiv
              key={feature.title}
              variants={fadeInUp}
              custom={i}
              onHoverStart={() => setHoveredIndex(i)}
              className={`grow transition-all duration-300
                min-w-[200px]
                sm:min-w-[240px]
                md:min-w-[250px]
                lg:min-w-[360px]
                `}
              style={{ flex: isCardActive(i) ? 2 : 1 }}
            >
              <Card
                className="h-full border-muted-foreground/20 transition-all duration-300"
                style={{
                  backgroundColor: isCardActive(i)
                    ? `color-mix(in srgb, ${feature.bgColor} 45%, var(--card))`
                    : "var(--card)",
                  height: isMobile ? "auto" : "350px",
                }}
              >
                <CardHeader className="flex-none">
                  <CardTitle
                    className="font-semibold text-center transition-all duration-300"
                    style={{
                      fontSize: isMobile ? "1rem" : "1.1rem",
                    }}
                  >
                    {feature.title}
                  </CardTitle>
                  <p
                    className="transition-all duration-300 text-foreground leading-tight text-center"
                    style={{ fontSize: "0.9rem" }}
                  >
                    {feature.title === "Community" && memberCount > 0
                      ? `Join ${memberCount.toLocaleString("en-US")} learners & innovators.`
                      : feature.description}
                  </p>
                </CardHeader>

                <CardContent className="flex-1 flex items-center justify-center py-4">
                  <div
                    className="relative w-full flex items-center justify-center"
                    style={{ height: "140px", minHeight: "140px" }}
                  >
                    {(() => {
                      const imageWidth =
                        feature.title === "Community"
                          ? 150
                          : feature.title === "Mentors"
                            ? 120
                            : feature.title === "Interest Groups"
                              ? 120
                              : feature.title === "Roadmaps"
                                ? 130
                                : feature.title === "Challenges"
                                  ? 170
                                  : 100;
                      return (
                        <MuImage
                          src={feature.image}
                          alt={feature.title}
                          width={imageWidth}
                          height={120}
                          className="h-30 object-contain"
                        />
                      );
                    })()}
                  </div>
                </CardContent>

                <CardFooter className="flex-none justify-center">
                  <Button asChild className="px-4 py-2 font-semibold w-full sm:w-auto">
                    <MuLink href={feature.url} newTab>
                      {feature.cta}
                    </MuLink>
                  </Button>
                </CardFooter>
              </Card>
            </MotionDiv>
          ))}
        </MotionDiv>
      </div>
    </Section>
  );
}
