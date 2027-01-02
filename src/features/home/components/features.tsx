"use client";

import type { Variants } from "framer-motion";
import { type CSSProperties, useState } from "react";
import { MotionDiv, MuImage, MuLink } from "@/components/layouts";
import { Section, SectionHeading } from "@/components/sections";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { cn } from "@/lib/utils";
import { useLandingStats } from "@/shared/hooks/stats.hooks";
import { getMemberCount } from "@/shared/utils/stats.utils";
import { features } from "../data/home.data";

export function Features() {
  const { counts } = useLandingStats();
  const memberCount = getMemberCount(counts);
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

  const fadeInUp: Variants = {
    hidden: { opacity: 0, y: 20 },
    visible: (custom: number) => ({
      opacity: 1,
      y: 0,
      transition: { delay: custom * 0.1, duration: 0.5 },
    }),
  };

  const isCardActive = (index: number) => hoveredIndex === index;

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
              className={cn(
                "min-w-[200px] flex-1 transition-all duration-300 sm:min-w-[240px] md:min-w-[250px] lg:min-w-[360px]",
                isCardActive(i) && "lg:flex-2",
              )}
            >
              <Card
                className={cn(
                  "h-auto border-muted-foreground/20 transition-all duration-300 md:h-[350px]",
                  isCardActive(i) && "lg:bg-(--card-tint)",
                )}
                style={
                  {
                    "--card-tint": `color-mix(in srgb, ${feature.bgColor} 45%, var(--card))`,
                  } as CSSProperties
                }
              >
                <CardHeader className="flex-none">
                  <CardTitle className="text-center text-base leading-none md:text-[1.1rem] md:leading-none">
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
