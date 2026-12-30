export type LogoVariant = "profile" | "transparent";
export type FileType = "png" | "svg";

export interface LogoColor {
  name: string;
  value: string;
}

export interface CampusLogoOptions {
  code: string;
  codeColor: string;
  logoColor: string;
  backgroundColor: string;
  variant: LogoVariant;
}
