import { RichText } from "@/components/ui/rich-text";
import { cn } from "@/lib/utils";
import { Section } from "./section";

type LegalPageProps = {
  title: string;
  lastUpdated: string;
  introduction: string;
  sections: { heading: string; content?: string | string[]; subsections?: string[] }[];
  justify?: boolean;
};

const Paragraphs = ({ content = [] }: { content?: string | string[] }) =>
  (Array.isArray(content) ? content : content.split("\n\n").filter(Boolean)).map((paragraph) => (
    <RichText key={paragraph} as="p" className="leading-7" text={paragraph} />
  ));

export function LegalPage({
  title,
  lastUpdated,
  introduction,
  sections,
  justify = false,
}: LegalPageProps) {
  return (
    <Section
      className={cn(
        "text-[15px] text-foreground sm:px-8 sm:text-base md:py-16 lg:px-10 xl:px-12",
        justify && "md:text-justify",
      )}
    >
      <header className="mb-10 text-center">
        <h1 className="mb-3 uppercase tracking-tight">{title}</h1>
        <p className="text-sm text-muted-foreground">Last Updated: {lastUpdated}</p>
      </header>

      <div className="mb-12 space-y-6">
        <Paragraphs content={introduction} />
      </div>

      <div className="space-y-12">
        {sections.map(({ heading, content, subsections = [] }, index) => (
          <section key={heading}>
            <h2 className="mb-3 text-lg font-semibold">
              {index + 1}. {heading}
            </h2>
            <div className="space-y-4">
              <Paragraphs content={content} />
              {subsections.length > 0 && (
                <ol className="ml-6 list-[lower-roman] space-y-3">
                  {subsections.map((clause) => (
                    <RichText key={clause} as="li" className="pl-2 leading-relaxed" text={clause} />
                  ))}
                </ol>
              )}
            </div>
          </section>
        ))}
      </div>
    </Section>
  );
}
