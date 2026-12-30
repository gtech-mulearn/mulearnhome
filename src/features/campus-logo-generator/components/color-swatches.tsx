import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { GRADIENT_END, GRADIENT_START } from "../data/campus-logo.data";
import type { LogoColor } from "../types/campus-logo.types";

interface ColorSwatchesProps {
  label: string;
  colors: LogoColor[];
  value: string;
  onChange: (value: string) => void;
  disabled?: boolean;
}

export function ColorSwatches({ label, colors, value, onChange, disabled }: ColorSwatchesProps) {
  return (
    <fieldset disabled={disabled} className="disabled:opacity-50">
      <legend className="mb-3 text-sm font-medium">{label}</legend>
      <div className="flex flex-wrap gap-3">
        {colors.map((color) => (
          <Button
            key={color.value}
            type="button"
            variant="plain"
            size="icon"
            aria-label={color.name}
            aria-pressed={value === color.value}
            className={cn(
              "size-12 rounded-lg border border-border",
              value === color.value
                ? "ring-2 ring-brand-blue ring-offset-2"
                : "enabled:hover:scale-105",
            )}
            style={{
              background:
                color.value === "gradient"
                  ? `linear-gradient(135deg, ${GRADIENT_START}, ${GRADIENT_END})`
                  : color.value,
            }}
            onClick={() => onChange(color.value)}
          />
        ))}
      </div>
    </fieldset>
  );
}
