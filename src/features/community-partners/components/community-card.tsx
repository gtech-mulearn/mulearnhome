import { MuImage, MuLink } from "@/components/layouts";
import { cdnUrl } from "@/shared/api/cdn";
import type { CommunityCardProps } from "../types";

export const CommunityCard: React.FC<CommunityCardProps> = ({ name, image, link, customlink }) => {
  const content = (
    <div className="flex justify-between items-center">
      <MuImage
        src={image.startsWith("/") ? image : cdnUrl(image)}
        alt=""
        className="w-16 rounded-md object-contain mr-8"
        width={200}
        height={100}
        sizes="64px"
      />
      <span className="text-muted-foreground text-[0.9rem] text-right font-semibold w-[150px]">
        {name}
      </span>
    </div>
  );

  return (
    <div className="my-4 max-w-xs shadow-[1px_1px_45px_-5px_rgba(0,0,0,0.08)] p-4 rounded-xl h-24 flex items-center justify-evenly bg-background">
      {link ? (
        <MuLink href={link} newTab>
          {content}
        </MuLink>
      ) : customlink ? (
        <MuLink href={customlink}>{content}</MuLink>
      ) : (
        content
      )}
    </div>
  );
};
