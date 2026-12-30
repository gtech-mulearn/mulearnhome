import { MuLink } from "@/components/layouts";
import { PageHero } from "@/components/sections";
import { Button } from "@/components/ui/button";
import { clientEnv } from "@/config/env.client";

export const LearnersHero = () => {
  return (
    <PageHero
      title={
        <>
          Unlock your potential with <span className="text-brand-blue">µLearn</span>
        </>
      }
      description={
        <>
          <p className="text-lg md:text-xl">
            Try new skills, learn at your own pace and build confidence through real, hands-on work.
            µLearn connects your curiosity with the right resources, action and proof-of-work.
          </p>
          <p className="mt-3 text-lg font-semibold text-brand-blue">
            Stay curious. Stay active. Grow every day.
          </p>
        </>
      }
      actions={
        <>
          <Button asChild className="font-semibold">
            <MuLink href={clientEnv.NEXT_PUBLIC_APP_URL}>Join µLearn</MuLink>
          </Button>
          <Button asChild variant="outline" className="rounded-full">
            <MuLink href="#top-learners">Meet top learners</MuLink>
          </Button>
        </>
      }
      image={{
        src: "/assets/learners/learner-cta.webp",
        alt: "A µLearn learner celebrating on a beanbag with a laptop",
        width: 954,
        height: 954,
      }}
      imageClassName="max-w-xs sm:max-w-sm lg:max-w-md"
    />
  );
};
