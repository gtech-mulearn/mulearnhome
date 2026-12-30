import { MuImage, type MuImageProps } from "./mu-image";

export function Logo(props: Omit<MuImageProps, "src" | "alt">) {
  return <MuImage {...props} src="/assets/logo.webp" alt="µLearn" />;
}
