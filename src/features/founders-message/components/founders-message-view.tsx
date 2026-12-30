import type { Variants } from "framer-motion";
import { MotionDiv, MuImage, MuLink } from "@/components/layouts";
import { Section, SectionHeading } from "@/components/sections";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { clientEnv } from "@/config/env.client";

const containerVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.15, when: "beforeChildren" },
  },
};

const fadeInUp: Variants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] },
  },
};

export function FoundersMessageView() {
  return (
    <MotionDiv
      initial="hidden"
      animate="visible"
      variants={containerVariants}
      className="min-h-screen bg-muted/70"
    >
      <Section>
        <Card className="flex flex-col rounded-2xl border-border p-6 font-sans shadow-sm sm:p-10 md:p-16">
          {/* Hello Greeting */}
          <MotionDiv variants={fadeInUp}>
            <p className="text-foreground text-lg md:text-xl font-medium mb-6">Hello 👋</p>
          </MotionDiv>

          {/* Header / Title */}
          <MotionDiv variants={fadeInUp} className="mb-12">
            <p className="text-muted-foreground font-bold uppercase tracking-widest text-xs md:text-sm mb-2">
              Founder&apos;s Message
            </p>
            <SectionHeading
              as="h1"
              align="left"
              title={<span className="text-brand-blue">A Message to the World</span>}
              className="max-w-none"
            />
          </MotionDiv>

          {/* Main Content */}
          <MotionDiv
            variants={fadeInUp}
            className="text-muted-foreground leading-relaxed text-base md:text-lg flex flex-col"
          >
            {/* Main bold opening statement */}
            <p className="text-lg md:text-xl font-bold text-foreground leading-relaxed mb-8">
              µLearn was not born out of policy, funding, or disruption theatre. It was born out of
              a simple discomfort: the quiet but persistent feeling that we are wasting human
              potential at scale.
            </p>

            <p className="mb-8">
              Across classrooms, offices, institutions, and communities, we prepare people for a
              world that no longer exists. We reward compliance over curiosity, credentials over
              competence, obedience over ownership. We ask young people to memorize answers while
              the world is screaming for problem solvers. We ask organizations to hire talent, then
              slowly drain the life out of it. We ask governments to future-proof nations using
              systems designed for the past.
            </p>

            {/* Standalone brand message */}
            <p className="text-lg md:text-xl font-bold text-brand-blue leading-relaxed mb-8">
              µLearn exists to interrupt this pattern.
            </p>

            <p className="mb-8">
              At its core, µLearn is not a platform. It is a belief system made operational. A
              belief that learning is not something delivered; it is something activated. A belief
              that talent is universal, but opportunity, context, and confidence are not. A belief
              that motivation cannot be commanded; it must be designed for. And a belief that the
              future will not be built by institutions alone, but by empowered individuals connected
              through purpose.
            </p>

            {/* Stakeholder Messages List */}
            <ul className="space-y-6 mb-12 text-base md:text-lg text-muted-foreground leading-relaxed">
              <li className="relative pl-6">
                <span aria-hidden="true" className="absolute left-0 text-brand-blue font-black">
                  •
                </span>
                <span className="font-bold text-brand-blue">To students, </span>
                µLearn exists to return something that was taken away early: agency. You are not
                here to fit into predefined roles. You are here to explore, to build, to fail
                safely, to find your edge, and to contribute before you are &quot;ready&quot;. Your
                curiosity is not a distraction. It is your signal.
              </li>
              <li className="relative pl-6">
                <span aria-hidden="true" className="absolute left-0 text-brand-blue font-black">
                  •
                </span>
                <span className="font-bold text-brand-blue">To industry, </span>
                µLearn exists as a mirror and an invitation. The skills you seek cannot be
                manufactured through hiring alone. They must be cultivated through ecosystems that
                reward learning, collaboration, and real-world contribution. µLearn connects you not
                to resumes, but to capability in motion.
              </li>
              <li className="relative pl-6">
                <span aria-hidden="true" className="absolute left-0 text-brand-blue font-black">
                  •
                </span>
                <span className="font-bold text-brand-blue">To governments, </span>
                µLearn exists as a public good. A living infrastructure for skills, motivation, and
                civic capability. Not another program layered onto an overloaded system, but a
                protocol that allows learning to happen anywhere, anytime, driven by communities and
                aligned with national priorities.
              </li>
              <li className="relative pl-6">
                <span aria-hidden="true" className="absolute left-0 text-brand-blue font-black">
                  •
                </span>
                <span className="font-bold text-brand-blue">To NGOs and civil society, </span>
                µLearn exists as leverage. A way to scale impact by empowering people not just to
                receive help, but to develop agency, skills, and dignity through contribution.
              </li>
            </ul>

            <p className="mb-6">
              I serve µLearn not as its owner, but as its chief volunteer. Because movements like
              this do not belong to founders. They belong to the people who show up, learn out loud,
              build in public, and pull others forward with them.
            </p>

            <p className="mb-6">
              The future will not be shaped by those who wait for permission. It will be shaped by
              those who learn continuously, act responsibly, and collaborate generously.
            </p>

            <p className="text-lg md:text-xl font-bold text-brand-blue leading-relaxed mb-12">
              µLearn exists to make that future inevitable.
            </p>

            {/* Muted Quote Block */}
            <blockquote className="text-muted-foreground italic text-base md:text-lg mb-6 leading-relaxed">
              &quot;This is not an invitation to join a platform. It is a call to participate in a
              learning civilization.&quot;
            </blockquote>

            {/* Welcome to µLearn */}
            <p className="text-foreground text-lg md:text-xl mb-12">
              Welcome to <span className="font-bold text-foreground">µLearn</span>
            </p>
          </MotionDiv>

          {/* Signature / Founder Profile */}
          <MotionDiv
            variants={fadeInUp}
            className="flex items-center gap-4 pt-8 border-t border-border"
          >
            <div className="relative w-16 h-16 rounded-full overflow-hidden shrink-0 border border-border shadow-sm">
              <MuImage
                src="/assets/founders-message/deepu-s-nath.webp"
                alt="Deepu S Nath"
                width={64}
                height={64}
                className="w-full h-full object-cover"
              />
            </div>
            <div>
              <h3 className="font-sans text-foreground font-bold text-lg leading-tight">
                Deepu S Nath
              </h3>
              <p className="text-brand-blue font-semibold text-sm leading-tight mt-0.5">
                Founder and Chief Volunteer, µLearn
              </p>
              <p className="text-muted-foreground text-sm leading-tight mt-1">
                Managing Director, FAYA
              </p>
              <MuLink
                href="https://deepusnath.com"
                className="text-muted-foreground hover:text-brand-blue transition-colors text-sm leading-tight mt-1 block"
              >
                deepusnath.com
              </MuLink>
              <p className="text-muted-foreground text-sm leading-tight mt-0.5">
                MuLearn Foundation
              </p>
            </div>
          </MotionDiv>

          {/* CTA - Join the Movement */}
          <MotionDiv variants={fadeInUp} className="mt-16 text-center">
            <Button asChild className="px-7 py-7 font-semibold">
              <MuLink href={clientEnv.NEXT_PUBLIC_APP_URL}>Join the Movement</MuLink>
            </Button>
          </MotionDiv>
        </Card>
      </Section>
    </MotionDiv>
  );
}
