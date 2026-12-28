import { MotionH1, MuImage } from "@/components/layouts";
import { CtaBanner, Section } from "@/components/sections";
import { clientEnv } from "@/config/env.client";
import { cdnUrl } from "@/shared";

const bglogo = cdnUrl("/src/modules/Public/Manifesto/assets/µ.png");
const handimg = cdnUrl("src/modules/Public/Manifesto/assets/hand.png");

export function ManifestoView() {
  return (
    <div className="overflow-x-hidden min-h-screen">
      <div className="relative min-h-[130px] flex flex-col md:flex-row bg-brand-blue mt-[6vw] md:h-[20vw] h-[50vw] pl-0 rounded-t-[1.2rem] md:rounded-none">
        <MuImage
          src={bglogo}
          alt=""
          width={480}
          height={269}
          preload
          className="absolute w-2/3 md:w-120"
        />
        <div className="relative z-10 flex flex-col justify-center w-full md:w-4/5 pl-[1.2rem] md:pl-20 pt-[1.2rem] md:pt-12 h-full">
          <div className="bg-background/30 rounded-full pr-[6vw] md:pr-16 pl-[5vw] md:pl-8 py-[1vw] md:py-2 w-fit md:mb-4 uppercase text-primary-foreground text-xs md:text-[1.3vw] font-medium">
            Our Manifesto
          </div>
          <MotionH1
            initial={{ y: 30 }}
            animate={{ y: 0 }}
            transition={{ duration: 0.8 }}
            style={{ fontFamily: "var(--font-blackopsone)" }}
            className="text-primary-foreground text-[9vw] drop-shadow-lg md:drop-shadow-none md:text-[6.5vw] leading-[1.5] md:leading-none"
          >
            We, The Unbound, The Unbowed
          </MotionH1>
        </div>

        <MuImage
          src={handimg}
          alt=""
          width={400}
          height={400}
          className="absolute -right-[5vw] bottom-0 h-auto max-h-[40vh] w-auto max-w-[30vw] md:right-[4vw]"
        />
      </div>

      <Section className="pb-8 md:pb-10 text-center">
        <p className="text-[1.1rem] sm:text-[1.8rem] md:text-[2rem] tracking-wide">
          <span className="font-semibold">We, the Unbound, the Unbowed</span>, a tribe of relentless
          learners, rise from the ashes of a broken education system.{" "}
          <span className="font-semibold">
            We are the mavericks who dared to question the status quo
          </span>
          , the misfits who refused to be cogs in the machine of rote memorization. Too long have we
          wandered in the stale corridors of conformity —{" "}
          <span className="font-semibold">not anymore!</span>
        </p>
      </Section>

      <Section className="py-0 md:py-0 text-center">
        <p className="text-[1.1rem] sm:text-[1.8rem] md:text-[2rem] tracking-wide">
          <span className="text-brand-blue font-medium">µLearn is our revolution.</span> Here,
          curiosity <span className="text-brand-blue">reigns</span>, and collaboration is our
          strongest weapon. We <span className="text-brand-blue">transform</span> failures into
          stepping stones, and together we <span className="text-brand-blue">redefine</span>{" "}
          learning.
        </p>
      </Section>

      <CtaBanner
        title={
          <>
            Welcome to the µLearn.
            <br />
            Welcome to the Revolution.
          </>
        }
        action={{ label: "Join µLearn", href: clientEnv.NEXT_PUBLIC_APP_URL }}
      />
    </div>
  );
}
