"use client";

import type { Variants } from "framer-motion";
import { AnimatePresence, useReducedMotion } from "framer-motion";
import { useEffect, useState } from "react";
import { MotionDiv, MuImage, MuLink } from "@/components/layouts";
import { Section, SectionHeading } from "@/components/sections";
import { Button } from "@/components/ui/button";
import { galleryEvents } from "@/features/gallery/data/gallery.data";

const fadeInUp: Variants = {
  hidden: { opacity: 0, y: 50 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: [0.42, 0, 0.58, 1] },
  },
};

const bentoLayouts = [
  "md:col-span-2 md:row-span-2",
  "md:col-span-2 md:row-span-1",
  "md:col-span-1 md:row-span-1",
  "md:col-span-1 md:row-span-1",
  "md:col-span-2 md:row-span-1",
  "md:col-span-2 md:row-span-1",
];

const allImages = galleryEvents.flatMap((event) =>
  event.media
    .filter((m) => m.type === "image")
    .map((m) => ({
      src: m.src,
      alt: m.alt || event.name,
    })),
);

const shuffledImages = [...allImages];
let seed = 12345;
function random() {
  const x = Math.sin(seed++) * 10000;
  return x - Math.floor(x);
}
for (let i = shuffledImages.length - 1; i > 0; i--) {
  const j = Math.floor(random() * (i + 1));
  [shuffledImages[i], shuffledImages[j]] = [shuffledImages[j], shuffledImages[i]];
}

const boxImages = Array.from({ length: 6 }, () => [] as typeof allImages);
shuffledImages.forEach((img, i) => {
  boxImages[i % 6].push(img);
});

const RotatingImage = ({
  images,
  className,
  paused,
}: {
  images: { src: string; alt: string }[];
  className: string;
  paused: boolean;
}) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    if (images.length <= 1 || reduceMotion || paused) return;

    const initialDelay = Math.random() * 3000;

    let interval: NodeJS.Timeout;
    const timeout = setTimeout(() => {
      interval = setInterval(() => {
        setCurrentIndex((prev) => (prev + 1) % images.length);
      }, 4000);
    }, initialDelay);

    return () => {
      clearTimeout(timeout);
      clearInterval(interval);
    };
  }, [images.length, reduceMotion, paused]);

  if (!images?.length) return null;

  return (
    <MotionDiv
      variants={fadeInUp}
      className={`relative overflow-hidden group rounded-3xl ${className}`}
    >
      <AnimatePresence>
        <MotionDiv
          key={currentIndex}
          initial={{ opacity: 0, scale: 1.05 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 1.2, ease: "easeInOut" }}
          className="absolute inset-0"
        >
          {images[currentIndex] && (
            <MuImage
              src={images[currentIndex].src}
              alt={images[currentIndex].alt}
              fill
              className="object-cover"
              sizes={
                className.includes("col-span-1")
                  ? "(min-width: 1024px) 450px, (min-width: 768px) 60vw, 100vw"
                  : "(min-width: 1280px) 608px, (min-width: 768px) 50vw, 100vw"
              }
            />
          )}
        </MotionDiv>
      </AnimatePresence>
    </MotionDiv>
  );
};

export function Gallery() {
  const [hovered, setHovered] = useState(false);
  const [focused, setFocused] = useState(false);

  return (
    <Section>
      <SectionHeading
        title={
          <>
            Our <span className="text-brand-blue">Moments</span>
          </>
        }
        description="Glimpses from our most impactful events, hackathons, and community meetups."
      />
      <MotionDiv
        className="mt-12"
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
        onFocus={() => setFocused(true)}
        onBlur={() => setFocused(false)}
        variants={fadeInUp}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-100px" }}
      >
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 auto-rows-[250px] md:auto-rows-[300px]">
          {bentoLayouts.map((layout, index) => (
            <RotatingImage
              key={index}
              images={boxImages[index] || []}
              className={layout}
              paused={hovered || focused}
            />
          ))}
        </div>

        <div className="mt-12 text-center">
          <Button asChild className="font-semibold">
            <MuLink href="/gallery">View All Moments</MuLink>
          </Button>
        </div>
      </MotionDiv>
    </Section>
  );
}
