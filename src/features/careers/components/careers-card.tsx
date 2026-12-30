import { Clock, File, MapPin } from "lucide-react";
import { MuLink } from "@/components/layouts";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import type { CareersCardProps } from "../types/careers.types";

const formatDate = (dateString?: string) => {
  if (!dateString) return null;
  const date = new Date(dateString);
  if (isNaN(date.getTime())) return dateString;
  const day = String(date.getDate()).padStart(2, "0");
  const month = date.toLocaleDateString("en-US", { month: "short" });
  return `${day} ${month} ${date.getFullYear()}`;
};

export const CareersCard = ({
  role,
  remuneration,
  vacancies,
  location,
  lastdate,
  duration,
  applylink,
  jdlink,
  title,
  organization,
  posted_date,
}: CareersCardProps) => {
  const formattedPostedDate = formatDate(posted_date);
  const formattedLastDate = formatDate(lastdate);

  return (
    <Card className="w-80 rounded-2xl border border-brand-blue bg-background p-6 shadow-sm hover:shadow-lg transition-all duration-300 flex flex-col items-start gap-4">
      {organization && (
        <p className="text-left text-lg font-semibold font-(family-name:--font-display)">
          {organization}
        </p>
      )}
      {role && <h2 className="text-left text-2xl font-bold text-brand-blue">{role}</h2>}
      {title && <p className="text-left text-base text-foreground">{title}</p>}

      <div className="flex flex-col items-start gap-2 text-sm text-foreground">
        {formattedPostedDate && (
          <div className="flex items-center gap-2">
            <Clock className="w-4 h-4 flex-shrink-0" />
            <span className="text-left">Posted: {formattedPostedDate}</span>
          </div>
        )}
        {duration && (
          <div className="flex items-center gap-2">
            <Clock className="w-4 h-4 flex-shrink-0" />
            <span className="text-left">{duration}</span>
          </div>
        )}
        {location && (
          <div className="flex items-center gap-2">
            <MapPin className="w-4 h-4 flex-shrink-0" />
            <span className="text-left">{location}</span>
          </div>
        )}
        {remuneration && (
          <p className="text-left text-base text-foreground">
            <span className="font-semibold">Remuneration:</span> {remuneration}
          </p>
        )}
        {Boolean(vacancies) && (
          <p className="text-left text-base text-foreground">
            <span className="font-semibold">Vacancies:</span> {vacancies}
          </p>
        )}
        {formattedLastDate && (
          <p className="text-left text-base text-foreground">
            <span className="font-semibold">Last Date:</span> {formattedLastDate}
          </p>
        )}
      </div>

      <CardContent className="mt-auto flex flex-col gap-2 w-full">
        {jdlink && (
          <Button
            asChild
            variant="default"
            className="w-full flex items-center justify-center gap-1 px-4 py-2"
          >
            <MuLink href={jdlink} newTab>
              <File className="w-4 h-4" /> View JD
            </MuLink>
          </Button>
        )}
        {applylink && (
          <Button
            asChild
            variant="default"
            className="w-full flex items-center justify-center gap-1 px-4 py-2"
          >
            <MuLink href={applylink} newTab>
              Apply Now
            </MuLink>
          </Button>
        )}
      </CardContent>
    </Card>
  );
};
