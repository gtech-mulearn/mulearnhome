"use client";

import { AnimatePresence, domMax, LazyMotion } from "framer-motion";
import { useState } from "react";

import { MotionDiv } from "@/components/layouts";
import { type FilterOption, FilterPills } from "@/components/sections";
import { Button } from "@/components/ui/button";
import { StateDisplay } from "@/components/ui/state-display";
import type { TextTestimonial } from "../types";
import { TextTestimonialCard } from "./text-testimonial-card";

export type TextFilterType = "all" | TextTestimonial["type"];

interface TextTestimonialsGridProps {
  testimonials: TextTestimonial[];
  activeFilter?: TextFilterType;
  onFilterChange?: (filter: TextFilterType) => void;
}

export function TextTestimonialsGrid({
  testimonials,
  activeFilter,
  onFilterChange,
}: TextTestimonialsGridProps) {
  const [internalFilter, setInternalFilter] = useState<TextFilterType>("all");
  const [visibleCount, setVisibleCount] = useState(6);

  const filter = activeFilter ?? internalFilter;
  const setFilter = onFilterChange ?? setInternalFilter;

  const filteredTestimonials =
    filter === "all" ? testimonials : testimonials.filter((t) => t.type === filter);

  const visibleTestimonials = filteredTestimonials.slice(0, visibleCount);
  const hasMore = filteredTestimonials.length > visibleCount;

  const filterOptions: FilterOption<TextFilterType>[] = [
    { value: "all", label: "All" },
    { value: "learner", label: "Learner" },
    { value: "academia", label: "Academia" },
    { value: "industry", label: "Industry" },
    { value: "government", label: "Government" },
    { value: "civic-society", label: "Civic Society" },
  ];
  const availableFilters = filterOptions.filter(
    ({ value }) => value === "all" || testimonials.some((t) => t.type === value),
  );

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 },
    exit: { opacity: 0, scale: 0.95 },
  };

  return (
    <div className="w-full">
      <FilterPills
        label="Filter testimonials"
        options={availableFilters}
        value={filter}
        onChange={(value) => {
          setFilter(value);
          setVisibleCount(6);
        }}
        className="mb-12"
      />

      <MotionDiv
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 min-h-[400px]"
      >
        <LazyMotion features={domMax}>
          <AnimatePresence mode="popLayout">
            {visibleTestimonials.map((testimonial) => (
              <MotionDiv
                key={testimonial.id}
                layout
                variants={itemVariants}
                initial="hidden"
                animate="visible"
                exit="hidden"
                transition={{ duration: 0.5, ease: "easeOut" }}
              >
                <TextTestimonialCard testimonial={testimonial} />
              </MotionDiv>
            ))}
          </AnimatePresence>
        </LazyMotion>

        {filteredTestimonials.length === 0 && (
          <MotionDiv initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="col-span-full">
            <StateDisplay
              variant="no-results"
              title="No testimonials found"
              description="There are no testimonials in this category yet."
            />
          </MotionDiv>
        )}
      </MotionDiv>

      {(hasMore || visibleCount > 6) && (
        <div className="flex justify-center items-center gap-4 mt-16">
          {hasMore && (
            <Button
              variant="default"
              onClick={() => setVisibleCount((prev) => prev + 6)}
              className="font-semibold"
            >
              View More Stories
            </Button>
          )}
          {visibleCount > 6 && (
            <Button
              variant="default"
              onClick={() => {
                setVisibleCount(6);
                document
                  .getElementById("community-feedback")
                  ?.scrollIntoView({ behavior: "smooth" });
              }}
              className="font-semibold"
            >
              View Less
            </Button>
          )}
        </div>
      )}
    </div>
  );
}
