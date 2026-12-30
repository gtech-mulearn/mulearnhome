import type { IconType } from "react-icons";

export interface SocialChannel {
  icon: IconType;
  name: string;
  handle: string;
  href: string;
  color: string;
}

export interface InterestChannel {
  topic: string;
  handle: string;
}
