import { FaLinkedin } from "react-icons/fa";
import { MuImage, MuLink } from "@/components/layouts";
import { Avatar } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription } from "@/components/ui/card";
import { cdnUrl } from "@/shared/api/cdn";
import type { ArtOfTeachingMentor } from "../data/artofteaching.data";

const fallbackImage = cdnUrl("public/assets/team/default.webp");

export const MentorCard = ({ name, designation, image, linkedIn }: ArtOfTeachingMentor) => {
  return (
    <Card variant="hoverable" className="mx-auto h-full w-full max-w-sm border-brand-blue/10">
      <CardContent className="flex flex-col items-center text-center pt-6 pb-6">
        <Avatar className="mb-4 h-32 w-32 ring-2 ring-brand-blue/20 sm:h-36 sm:w-36">
          <MuImage
            src={image ? cdnUrl(image) : fallbackImage}
            alt={name}
            fill
            sizes="144px"
            className="object-cover"
          />
        </Avatar>

        <h3 className="text-xl font-semibold text-foreground mb-3">{name}</h3>

        {linkedIn && (
          <Button asChild variant="plain" size="icon" className="mb-3">
            <MuLink href={linkedIn} aria-label={`${name} on LinkedIn`}>
              <FaLinkedin className="size-7 text-brand-blue" aria-hidden="true" />
            </MuLink>
          </Button>
        )}

        <CardDescription className="px-4 leading-relaxed">{designation}</CardDescription>
      </CardContent>
    </Card>
  );
};
