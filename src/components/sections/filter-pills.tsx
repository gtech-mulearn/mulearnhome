import type { LucideIcon } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export interface FilterOption<T extends string = string> {
  value: T;
  label: string;
  icon?: LucideIcon;
  count?: number;
}

interface FilterPillsProps<T extends string> {
  options: FilterOption<T>[];
  value: T;
  onChange: (value: T) => void;
  label: string;
  className?: string;
}

export function FilterPills<T extends string>({
  options,
  value,
  onChange,
  label,
  className,
}: FilterPillsProps<T>) {
  return (
    <fieldset className={cn("flex flex-wrap justify-center gap-3", className)}>
      <legend className="sr-only">{label}</legend>
      {options.map(({ value: optionValue, label: optionLabel, icon: Icon, count }) => (
        <Button
          key={optionValue}
          aria-pressed={value === optionValue}
          variant={value === optionValue ? "default" : "outline"}
          onClick={() => onChange(optionValue)}
        >
          {Icon && <Icon aria-hidden="true" />}
          {optionLabel}
          {count !== undefined && <span className="text-xs">{count}</span>}
        </Button>
      ))}
    </fieldset>
  );
}
