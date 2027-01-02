"use client";

import { MessageCircle, Users } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { FaInstagram, FaLinkedin, FaTwitter } from "react-icons/fa";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { cn } from "@/lib/utils";
import { fetchPublicProfileImage } from "@/shared/api/profile.api";
import type { TextTestimonial } from "../types";

interface TextTestimonialCardProps {
  testimonial: TextTestimonial;
}

export function TextTestimonialCard({ testimonial }: TextTestimonialCardProps) {
  const [isExpanded, setIsExpanded] = useState<boolean>(false);
  const [profileImage, setProfileImage] = useState<string | null>(null);
  const [isTruncated, setIsTruncated] = useState(false);
  const quoteRef = useRef<HTMLParagraphElement>(null);

  useEffect(() => {
    const quote = quoteRef.current;
    if (!quote || isExpanded) return;

    const observer = new ResizeObserver(() =>
      setIsTruncated(quote.scrollHeight > quote.clientHeight + 1),
    );
    observer.observe(quote);
    return () => observer.disconnect();
  }, [isExpanded]);

  useEffect(() => {
    if (testimonial.muid) {
      fetchPublicProfileImage(testimonial.muid)
        .then(setProfileImage)
        .catch(() => setProfileImage(null));
    }
  }, [testimonial.muid]);

  const getCategoryStyles = (type: TextTestimonial["type"]) => {
    switch (type) {
      case "learner":
      case "academia":
        return {
          bg: "bg-brand-blue/10",
          dot: "bg-brand-blue",
        };
      case "industry":
        return {
          bg: "bg-chart-5/10",
          dot: "bg-chart-5",
        };
      case "government":
      case "civic-society":
        return {
          bg: "bg-brand-purple/10",
          dot: "bg-brand-purple",
        };
      default:
        return {
          bg: "bg-muted-foreground/5",
          dot: "bg-muted-foreground",
        };
    }
  };

  const styles = getCategoryStyles(testimonial.type);

  const getSocialIcon = (socialProof?: string) => {
    if (!socialProof) return <MessageCircle className="w-4 h-4" />;
    if (socialProof.includes("LinkedIn")) return <FaLinkedin className="w-4 h-4" />;
    if (socialProof.includes("Instagram")) return <FaInstagram className="w-4 h-4" />;
    if (socialProof.includes("Twitter")) return <FaTwitter className="w-4 h-4" />;
    if (socialProof.includes("Community")) return <Users className="w-4 h-4" />;
    return <MessageCircle className="w-4 h-4" />;
  };

  const getTypeLabel = (type: TextTestimonial["type"]) => {
    switch (type) {
      case "learner":
        return "Learner";
      case "academia":
        return "Academia";
      case "industry":
        return "Industry";
      case "government":
        return "Government";
      case "civic-society":
        return "Civic Society";
      default:
        return type;
    }
  };

  const getTypeColor = (type: TextTestimonial["type"]) => {
    switch (type) {
      case "learner":
      case "academia":
        return "bg-brand-blue text-primary-foreground";
      case "industry":
        return "bg-chart-2 text-background";
      case "government":
      case "civic-society":
        return "bg-brand-purple text-primary-foreground";
      default:
        return "bg-muted text-foreground";
    }
  };

  return (
    <Card className={cn("flex h-full flex-col rounded-[2rem] border-0 p-8 shadow-none", styles.bg)}>
      <div className="flex-none mb-6">
        <div className="flex items-center justify-between">
          <Badge
            variant="secondary"
            className={cn("rounded-full px-3 py-1 font-bold", getTypeColor(testimonial.type))}
          >
            {getTypeLabel(testimonial.type)}
          </Badge>
          <div className="text-muted-foreground">{getSocialIcon(testimonial.socialProof)}</div>
        </div>
      </div>

      <div className="flex-grow">
        <p
          ref={quoteRef}
          className={cn(
            "text-foreground/80 leading-relaxed font-medium italic transition-all duration-300",
            !isExpanded && "line-clamp-3",
          )}
        >
          &quot;{testimonial.quote}&quot;
        </p>
        {(isTruncated || isExpanded) && (
          <Button
            variant={"link"}
            aria-expanded={isExpanded}
            onClick={() => setIsExpanded(!isExpanded)}
            className="text-brand-blue font-bold text-xs mt-2 p-0 h-auto"
          >
            {isExpanded ? "View less" : "View more"}
          </Button>
        )}
      </div>

      <div className="flex-none mt-8 flex items-center gap-4">
        <Avatar className="size-12">
          <AvatarImage
            src={profileImage || testimonial.profileImage || undefined}
            alt=""
            className="object-cover"
          />
          <AvatarFallback
            aria-hidden="true"
            className="bg-brand-blue/10 text-lg font-bold text-brand-blue"
          >
            {testimonial.name
              .split(" ")
              .map((n) => n[0])
              .join("")}
          </AvatarFallback>
        </Avatar>
        <div>
          <h4 className="font-bold text-foreground text-sm">{testimonial.name}</h4>
          <p className="text-xs text-muted-foreground font-medium">
            {testimonial.role}
            {testimonial.company && ` • ${testimonial.company}`}
          </p>
          {testimonial.note && (
            <p className="mt-1 text-xs text-muted-foreground">{testimonial.note}</p>
          )}
        </div>
      </div>
    </Card>
  );
}
