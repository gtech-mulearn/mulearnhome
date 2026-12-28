import { MuLink } from "@/components/layouts";
import { Section } from "@/components/sections";

export const Contact = () => {
  return (
    <Section className="pt-0 text-center md:pt-0">
      <p className="text-lg text-muted-foreground md:text-xl">
        Questions about partnering? Email{" "}
        <MuLink
          href="mailto:info@mulearn.org"
          className="font-semibold text-brand-blue hover:underline"
        >
          info@mulearn.org
        </MuLink>
      </p>
    </Section>
  );
};
