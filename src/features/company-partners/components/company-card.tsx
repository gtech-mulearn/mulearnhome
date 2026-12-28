import { MotionA, MuImage } from "@/components/layouts";
import { Card, CardContent } from "@/components/ui/card";
import type { CompanyPartnerCard } from "../types";

interface CompanyCardProps {
  company: CompanyPartnerCard;
  index: number;
}

export function CompanyCard({ company, index }: CompanyCardProps) {
  return (
    <MotionA
      href={company.website}
      target="_blank"
      rel="noopener noreferrer"
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.05, delay: index * 0.05 }}
      whileHover={{ scale: 1.05 }}
      className="group rounded-lg transition-shadow duration-300 hover:shadow-xl hover:shadow-brand-blue/20"
    >
      <Card className="h-full hover:border-brand-blue rounded-lg p-3 sm:p-4 bg-background">
        <CardContent className="p-0">
          <div className="flex items-center gap-3 sm:gap-4 flex-1 min-w-0">
            <div className="relative w-12 h-12 sm:w-16 sm:h-16 flex-shrink-0 rounded-md overflow-hidden">
              <MuImage
                src={company.logo}
                alt={`${company.name} logo`}
                fill
                className="object-contain p-2"
                sizes="(max-width: 640px) 48px, 64px"
              />
            </div>
            <p className="font-medium text-sm sm:text-base text-foreground group-hover:text-brand-blue transition-colors">
              {company.name}
            </p>
          </div>
          {company.description && (
            <p className="mt-3 text-sm text-muted-foreground">{company.description}</p>
          )}
        </CardContent>
      </Card>
    </MotionA>
  );
}
