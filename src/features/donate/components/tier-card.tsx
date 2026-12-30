"use client";

import { Check } from "lucide-react";
import { MuImage } from "@/components/layouts";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { cn } from "@/lib/utils";
import type { DonationTier } from "../types/donate.types";

interface TierCardProps {
  tier: DonationTier;
  isSelected: boolean;
  cadenceLabel: string;
  onSelect: () => void;
}

export function TierCard({ tier, isSelected, cadenceLabel, onSelect }: TierCardProps) {
  const isImageIcon = typeof tier.icon === "string";
  const Icon = isImageIcon ? null : tier.icon;
  const amount = `₹${tier.amount.toLocaleString("en-IN")}`;

  return (
    <Card
      className={cn(
        "relative flex h-full flex-col items-center p-5 text-center shadow-none transition-all duration-200",
        isSelected
          ? "border-brand-blue bg-brand-blue/5 ring-2 ring-brand-blue/30"
          : "border-muted-foreground/20 hover:border-brand-blue/40",
      )}
    >
      {isImageIcon ? (
        <MuImage
          src={tier.icon as string}
          alt=""
          width={72}
          height={72}
          className="size-18 shrink-0 object-contain"
        />
      ) : (
        Icon && (
          <div
            className={cn(
              "flex size-12 items-center justify-center rounded-full",
              isSelected
                ? "bg-brand-blue text-primary-foreground"
                : "bg-brand-blue/10 text-brand-blue",
            )}
          >
            <Icon className="size-6" />
          </div>
        )
      )}

      <h4 className="mt-3 text-lg font-bold text-brand-blue">{tier.label}</h4>
      <p className="mt-1 text-2xl font-bold tabular-nums text-foreground">{amount}</p>
      <p className="mt-0.5 text-xs font-medium uppercase tracking-wider text-muted-foreground/60">
        {cadenceLabel}
      </p>
      <p className="mt-2 flex-1 text-sm leading-snug text-muted-foreground">{tier.description}</p>

      <Button
        type="button"
        variant="outline"
        size="sm"
        aria-pressed={isSelected}
        aria-label={`${isSelected ? "Selected" : "Select"} ${tier.label}, ${amount}`}
        onClick={onSelect}
        className="mt-4 w-full after:absolute after:inset-0 after:rounded-xl"
      >
        {isSelected ? (
          <>
            <Check className="size-4" /> Selected
          </>
        ) : (
          "Select"
        )}
      </Button>
    </Card>
  );
}
