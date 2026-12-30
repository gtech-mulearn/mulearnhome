import { YouTubeEmbed } from "@next/third-parties/google";
import { Card } from "@/components/ui/card";
import { cn } from "@/lib/utils";

interface VideoCardProps {
  id: string;
  title: string;
  className?: string;
  /** YouTube player parameters. */
  params?: string;
}

export const VideoCard = ({
  id,
  title,
  className,
  params = "disablekb=1&enablejsapi=1&playsinline=1",
}: VideoCardProps) => {
  return (
    <Card
      variant="hoverable"
      className={cn("aspect-video w-full border-brand-blue/10 shadow-lg", className)}
    >
      <YouTubeEmbed
        videoid={id}
        style="width:100%;height:100%;max-width:none;"
        playlabel={`Play video: ${title}`}
        params={params}
      />
    </Card>
  );
};
