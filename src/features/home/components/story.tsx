"use client";

import { useEffect, useRef, useState } from "react";
import { SplitSection, VideoCard } from "@/components/sections";

export function Story() {
  const embedContainerRef = useRef<HTMLDivElement>(null);
  const [shouldLoadEmbed, setShouldLoadEmbed] = useState(false);

  useEffect(() => {
    const node = embedContainerRef.current;
    if (!node) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setShouldLoadEmbed(true);
          observer.disconnect();
        }
      },
      { rootMargin: "200px" },
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return (
    <SplitSection
      title={
        <>
          Understand μLearn with a <span className="text-brand-blue">Story</span>
        </>
      }
      description="Meet Aami, an eager learner hungry for growth! Join her voyage through the captivating µVerse, where she seizes opportunities, builds learning circles, and immerses herself in events, emerging industry-ready with newfound skills and confidence."
    >
      <div ref={embedContainerRef} className="aspect-video w-full">
        {shouldLoadEmbed ? (
          <VideoCard id="M9serw-CLU0" title="the µLearn story" />
        ) : (
          <div className="h-full w-full rounded-xl bg-muted" />
        )}
      </div>
    </SplitSection>
  );
}
