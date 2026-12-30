import { ArrowUpRight, CalendarDays } from "lucide-react";
import { MotionDiv, MuImage, MuLink } from "@/components/layouts";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription } from "@/components/ui/card";
import { cn } from "@/lib/utils";

export interface ImageCard {
  name: string;
  image: string;
  description: string;
  link?: string;
  date?: string;
  members?: string[];
}

interface ImageCardGridProps {
  cards: ImageCard[];
  imageClassName?: string;
}

function ImageCardItem({
  name,
  image,
  link,
  description,
  date,
  members,
  imageClassName,
}: ImageCard & { imageClassName?: string }) {
  return (
    <Card
      variant="hoverable"
      className="group relative flex h-full flex-col rounded-2xl border-brand-blue/10 has-focus-visible:ring-2 has-focus-visible:ring-brand-blue"
    >
      <div className={cn("relative aspect-4/3 overflow-hidden bg-brand-blue/5", imageClassName)}>
        <MuImage
          src={image}
          alt=""
          fill
          sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
          className="object-cover object-top"
        />
      </div>

      <CardContent className="flex flex-1 flex-col pt-6">
        {date && (
          <Badge variant="secondary" className="mb-3 gap-1.5 self-start">
            <CalendarDays className="size-3.5 text-brand-blue" aria-hidden="true" />
            {date}
          </Badge>
        )}
        <h3 className="text-xl font-bold leading-snug">
          {link ? (
            <MuLink
              href={link}
              className="outline-none after:absolute after:inset-0 after:content-['']"
            >
              {name}
            </MuLink>
          ) : (
            name
          )}
        </h3>
        {members && (
          <ul aria-label="Team members" className="my-3 flex flex-wrap gap-2">
            {members.map((member) => (
              <li key={member}>
                <Badge variant="secondary">{member}</Badge>
              </li>
            ))}
          </ul>
        )}
        <CardDescription className="mt-1.5 flex-1">{description}</CardDescription>
        {link && (
          <Button asChild variant="link" className="mt-5 self-end px-0 text-brand-blue">
            <span aria-hidden="true">
              Explore more
              <ArrowUpRight />
            </span>
          </Button>
        )}
      </CardContent>
    </Card>
  );
}

export function ImageCardGrid({ cards, imageClassName }: ImageCardGridProps) {
  return (
    <div className="mt-12 flex flex-wrap justify-center gap-6">
      {cards.map((card, index) => (
        <MotionDiv
          key={card.name}
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.45, delay: index * 0.04, ease: "easeOut" }}
          className="w-full sm:w-[calc((100%-1.5rem)/2)] lg:w-[calc((100%-3rem)/3)]"
        >
          <ImageCardItem {...card} imageClassName={imageClassName} />
        </MotionDiv>
      ))}
    </div>
  );
}
