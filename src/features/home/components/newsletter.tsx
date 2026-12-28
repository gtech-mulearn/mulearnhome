import { Section, SectionHeading } from "@/components/sections";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Checkbox } from "@/components/ui/checkbox";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

export function Newsletter() {
  return (
    <Section id="newsletter">
      <Card variant="muted" className="border-0 px-4 py-10 sm:px-8">
        <SectionHeading
          size="sm"
          title={<span className="text-brand-blue">Subscribe to our Newsletter</span>}
          className="mb-8"
        />

        <form
          method="post"
          action="https://newsletter.mulearn.org/subscription/form"
          className="flex flex-col items-center gap-6"
          target="_blank"
          rel="noopener noreferrer"
        >
          <div className="flex w-full flex-col items-center gap-4">
            <Input
              type="email"
              name="email"
              required
              autoComplete="email"
              aria-label="Email"
              placeholder="Email"
              className="w-full sm:w-100"
            />
            <Input
              type="text"
              name="name"
              autoComplete="name"
              aria-label="Name (optional)"
              placeholder="Name (optional)"
              className="w-full sm:w-100"
            />
          </div>

          <div className="flex items-center gap-2 text-base">
            <Checkbox id="a1ef1" name="l" required value="a1ef1095-7430-4b91-973f-8826ac7c79d7" />
            <Label htmlFor="a1ef1" className="font-normal">
              I agree to subscribe to the μPulse Newsletter
            </Label>
          </div>

          <Button type="submit" className="px-8 font-bold">
            Subscribe
          </Button>
        </form>
      </Card>
    </Section>
  );
}
