import { Slot } from "@radix-ui/react-slot";
import type { ReactNode } from "react";
import { cn } from "@/lib/utils";
import { Label } from "./label";

export function FormField({
  id,
  label,
  required = false,
  error,
  hint,
  labelClassName,
  children,
}: {
  id: string;
  label: ReactNode;
  required?: boolean;
  error?: string;
  hint?: ReactNode;
  labelClassName?: string;
  children: ReactNode;
}) {
  const errorId = `${id}-error`;
  const hintId = `${id}-hint`;
  const describedBy = [error && errorId, hint && hintId].filter(Boolean).join(" ") || undefined;

  return (
    <div className="space-y-2">
      <Label htmlFor={id} className={cn("block", labelClassName)}>
        {label}
        {required && (
          <span aria-hidden="true" className="text-destructive">
            {" "}
            *
          </span>
        )}
      </Label>
      <Slot
        id={id}
        aria-required={required || undefined}
        aria-invalid={error ? true : undefined}
        aria-describedby={describedBy}
      >
        {children}
      </Slot>
      {(error || hint) && (
        <div className="flex justify-between gap-4">
          {error && (
            <p id={errorId} className="text-sm text-destructive">
              {error}
            </p>
          )}
          {hint && (
            <p id={hintId} className="ml-auto shrink-0 text-sm text-muted-foreground">
              {hint}
            </p>
          )}
        </div>
      )}
    </div>
  );
}
