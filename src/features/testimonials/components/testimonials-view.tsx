import { CtaBanner, PageHero, Section, SectionHeading } from "@/components/sections";
import { clientEnv } from "@/config/env.client";
import { testimonials } from "../data/testimonials.data";
import { TestimonialStats } from "./testimonial-stats";
import { TextTestimonialsGrid } from "./text-testimonials-grid";
import { VideoSection } from "./video-section";

export function TestimonialsView() {
  return (
    <div className="min-h-screen">
      <PageHero
        title={
          <>
            Voices of <span className="text-brand-blue">Impact</span>
          </>
        }
        description="Discover how μLearn is empowering thousands to learn, build, and lead through a global peer-to-peer ecosystem."
      />

      <TestimonialStats />

      <Section id="video-testimonials">
        <SectionHeading
          title="Video Stories"
          description="Leaders from industry, government and academia on what µLearn means to them"
          className="mb-12"
        />
        <VideoSection testimonials={testimonials.video} />
      </Section>

      <Section id="community-feedback">
        <SectionHeading
          title="Community Echoes"
          description="Raw, authentic experiences from our diverse ecosystem"
          className="mb-12"
        />
        <TextTestimonialsGrid testimonials={testimonials.text} />
      </Section>

      <CtaBanner
        title="Ready to write your story?"
        description="Join the movement that's redefining education. Whether you're a student, mentor, or industry partner, your impact starts here."
        action={{ label: "Join the Community", href: clientEnv.NEXT_PUBLIC_APP_URL }}
        secondaryAction={{
          label: "Share Your Journey",
          href: "https://airtable.com/appzJZWzMWidJ0KHo/pagqcMn08HSvFjj7R/form",
        }}
      />
    </div>
  );
}
