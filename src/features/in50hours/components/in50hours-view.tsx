import { Banknote, Hammer, Lightbulb } from "lucide-react";
import { MuImage, MuLink } from "@/components/layouts";
import { FeatureCard, PageHero, Section, StepsSection } from "@/components/sections";
import { Button } from "@/components/ui/button";
import { cdnUrl } from "@/shared/api/cdn";
import { in50hrs } from "../data/in50hours.data";

const featureIcons = [Lightbulb, Hammer, Banknote];

function LinkedText({ text, label, href }: { text: string; label: string; href: string }) {
  const [before, after] = text.split(label);
  return (
    <>
      {before}
      <MuLink href={href} className="text-brand-blue underline underline-offset-4">
        {label}
      </MuLink>
      {after}
    </>
  );
}

export function In50HoursView() {
  return (
    <div className="min-h-screen">
      <PageHero
        title={
          <>
            IN<span className="text-brand-blue">50</span>HOURS
          </>
        }
        description="In50Hours was a 50-hour hackathon: a whirlwind of innovation, collaboration, and caffeine-fueled brilliance!"
        actions={
          <Button asChild size="lg">
            <MuLink href="/gallery/in50hr">See the Highlights</MuLink>
          </Button>
        }
        image={{
          src: cdnUrl("src/modules/Public/In50Hours/heroimg.png"),
          alt: "In50Hours Hero",
          width: 1169,
          height: 777,
        }}
      >
        <p className="mb-2 font-semibold">Organized By</p>
        <MuImage
          src={cdnUrl("src/modules/Public/In50Hours/supporters.png")}
          alt="Supporters"
          width={288}
          height={60}
          className="mx-auto w-64 sm:w-72 lg:mx-0"
        />
      </PageHero>

      <Section>
        <div className="grid gap-6 md:grid-cols-3">
          {in50hrs.features.map(({ title, description }, index) => (
            <FeatureCard
              key={title}
              as="h2"
              icon={featureIcons[index]}
              title={title}
              description={description}
              index={index}
            />
          ))}
        </div>
      </Section>

      <StepsSection
        title={
          <>
            HOW <span className="text-brand-blue">IT</span> WORKED
          </>
        }
        description="Learners in level 5 participated completely free of cost. Everyone else could participate by paying a nominal fee of INR 1000."
        steps={in50hrs.steps.map(({ step, description, link }) => ({
          title: step,
          description: link ? <LinkedText text={description} {...link} /> : description,
        }))}
        action={
          <div className="flex flex-col items-center lg:items-start">
            <p className="mb-2 font-semibold">Ticketing Partner</p>
            <MuImage
              src={cdnUrl("src/modules/Public/In50Hours/makemypass.png")}
              alt="MakeMyPass"
              width={128}
              height={32}
              className="w-32"
            />
          </div>
        }
      />
    </div>
  );
}
