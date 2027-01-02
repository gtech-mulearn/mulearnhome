import type { Variants } from "framer-motion";
import { MotionDiv, MuImage, MuLink } from "@/components/layouts";
import { Section, SectionHeading } from "@/components/sections";
import { Button } from "@/components/ui/button";
import { cdnUrl } from "@/shared/api/cdn";

const fadeInUp: Variants = {
  hidden: { opacity: 0, y: 50 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: [0.42, 0, 0.58, 1] },
  },
};

const community = cdnUrl("/public/assets/home/join.webp");

export function Community() {
  return (
    <Section>
      <MotionDiv
        className="grid gap-12 lg:grid-cols-2 lg:items-center lg:gap-20"
        variants={fadeInUp}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
      >
        <MotionDiv className="flex flex-col items-center gap-8 lg:items-start" variants={fadeInUp}>
          <SectionHeading
            align="left"
            title={
              <>
                Learn and Grow <span className="text-brand-blue">Together</span> as a{" "}
                <span className="text-brand-blue">Community</span>
              </>
            }
            description="Are you ready to learn, grow, and upskill yourself to the next level? Come, be a part of the community, and let's start learning in a new, better way. Call your friends as well because things are going to change once you experience it, and it is more effective when done in a group."
            className="text-center lg:text-left"
          />

          <Button asChild className="font-semibold px-6 py-3">
            <MuLink href="https://discord.com/invite/gtech-mulearn-771670169691881483">
              Join our Discord
            </MuLink>
          </Button>
        </MotionDiv>

        <MotionDiv variants={fadeInUp} className="flex justify-center">
          <MuImage
            src={community}
            alt="Join community"
            width={1513}
            height={2869}
            sizes="(min-width: 1024px) 384px, 288px"
            className="h-auto w-full max-w-72 lg:max-w-sm"
          />
        </MotionDiv>
      </MotionDiv>
    </Section>
  );
}
