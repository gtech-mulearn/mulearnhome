import { ArrowLeft, RotateCcw } from "lucide-react";
import { MuLink } from "@/components/layouts";
import { Button } from "@/components/ui/button";

export function BackToEvents() {
  return (
    <div className="flex w-full justify-start px-6 pt-6 xl:px-14">
      <Button variant="outline" asChild>
        <MuLink href="/events">
          <ArrowLeft /> Back to events
        </MuLink>
      </Button>
    </div>
  );
}

export function RetryButton({ onRetry }: { onRetry: () => void }) {
  return (
    <Button onClick={onRetry}>
      <RotateCcw /> Try again
    </Button>
  );
}
