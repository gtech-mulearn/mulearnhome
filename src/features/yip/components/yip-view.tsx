import { MuImage, MuLink } from "@/components/layouts";
import { CtaBanner, PageHero, SplitSection, StepsSection } from "@/components/sections";
import { Button } from "@/components/ui/button";
import { cdnUrl } from "@/shared/api/cdn";
import { yip } from "../data/yip.data";

const YIP_URL = "https://yip.kerala.gov.in/";
const asset = (name: string) => cdnUrl(`src/modules/Public/yip/assets/${name}`);

export function YipView() {
  return (
    <div className="min-h-screen">
      <PageHero
        badge="Held every year since 2018"
        title={
          <>
            Young <span className="text-brand-blue">Innovators</span> Programme
          </>
        }
        description="YIP is a yearly Government of Kerala initiative by K-DISC, where students solve real-world problems together. µLearn was part of YIP 5.0 in 2022."
        actions={
          <Button asChild size="lg">
            <MuLink href={YIP_URL}>Visit the YIP Website</MuLink>
          </Button>
        }
        image={{
          src: asset("boxoneimg.png"),
          alt: "YIP celebration graphic",
          width: 309,
          height: 336,
        }}
        imageClassName="max-w-xs lg:max-w-md"
      />

      <SplitSection
        title="Brainstorm, Collaborate, And Create"
        description="School and college students showcase their innovation skills and create real-world impact."
      >
        <MuImage
          src={asset("Starting%20a%20business%20project-amico.png")}
          alt="Students collaborating illustration"
          width={500}
          height={500}
          sizes="448px"
          className="mx-auto w-full max-w-md"
        />
      </SplitSection>

      <StepsSection
        title={
          <>
            How <span className="text-brand-blue">YIP</span> Works
          </>
        }
        description="Every edition takes teams from a real-world problem to a state level win."
        steps={yip}
      />

      <CtaBanner
        title="YIP comes back every year"
        description="Find the latest edition, themes and dates on the official YIP website."
        action={{ label: "Visit the YIP Website", href: YIP_URL }}
        image={{
          src: asset("box_fourimg.png"),
          alt: "Team pitching illustration",
          width: 366,
          height: 316,
        }}
      />
    </div>
  );
}
