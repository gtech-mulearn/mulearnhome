"use client";

import { useRef, useState } from "react";
import { HexColorPicker } from "react-colorful";
import { toast } from "sonner";
import { FilterPills, SectionHeading } from "@/components/sections";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { cn } from "@/lib/utils";
import {
  backgroundColors,
  CODE_MAX_LENGTH,
  CODE_MIN_LENGTH,
  fileTypes,
  logoColors,
  logoVariants,
} from "../data/campus-logo.data";
import type { CampusLogoOptions, FileType } from "../types/campus-logo.types";
import { downloadLogo } from "../utils/export-logo.utils";
import { CampusLogo } from "./campus-logo";
import { ColorSwatches } from "./color-swatches";

const FULL_HEX = /^#[0-9a-f]{6}$/i;
const PARTIAL_HEX = /^#[0-9a-f]{0,6}$/i;

export function CampusLogoGeneratorView() {
  const [options, setOptions] = useState<CampusLogoOptions>({
    code: "",
    codeColor: "#ffffff",
    logoColor: "#2e85fe",
    backgroundColor: "#0a0a0a",
    variant: "profile",
  });
  const [hexInput, setHexInput] = useState(options.codeColor);
  const [fileType, setFileType] = useState<FileType>("png");
  const [isDownloading, setIsDownloading] = useState(false);
  const logoRef = useRef<SVGSVGElement>(null);

  const code = options.code.trim();
  const isCodeReady = code.length >= CODE_MIN_LENGTH;
  const isTransparent = options.variant === "transparent";
  const logo = { ...options, code };

  const hiddenParts = isTransparent
    ? []
    : [
        options.logoColor === options.backgroundColor && "logo",
        options.codeColor.toLowerCase() === options.backgroundColor && "campus code",
      ].filter(Boolean);

  const update = (changes: Partial<CampusLogoOptions>) =>
    setOptions((prev) => ({ ...prev, ...changes }));

  const setCodeColor = (color: string) => {
    setHexInput(color);
    update({ codeColor: color });
  };

  const handleHexChange = (value: string) => {
    const hex = value.startsWith("#") ? value : `#${value}`;
    if (!PARTIAL_HEX.test(hex)) return;
    setHexInput(hex);
    if (FULL_HEX.test(hex)) update({ codeColor: hex });
  };

  const handleDownload = async () => {
    if (!logoRef.current) return;
    setIsDownloading(true);
    try {
      await downloadLogo(logoRef.current, code, fileType);
      toast.success("Logo downloaded successfully.");
    } catch (error) {
      console.error("Error generating logo:", error);
      toast.error("Download failed. Please try a different browser or format.");
    } finally {
      setIsDownloading(false);
    }
  };

  return (
    <div className="flex min-h-screen flex-col bg-background lg:flex-row">
      <div
        className={cn(
          "sticky top-20 z-30 flex items-center justify-center gap-6 border-b border-border bg-muted p-4 lg:static lg:order-2 lg:flex-1 lg:gap-12 lg:border-b-0 lg:p-12",
          isTransparent &&
            "bg-[repeating-conic-gradient(#d4d4d4_0%_25%,#f5f5f5_0%_50%)] bg-size-[24px_24px]",
        )}
      >
        <CampusLogo
          ref={logoRef}
          {...logo}
          className={cn("size-32 lg:size-72", !isTransparent && "shadow-lg")}
        />
        {!isTransparent && (
          <CampusLogo
            {...logo}
            isDecorative
            className="size-32 rounded-full shadow-lg lg:size-64"
          />
        )}
      </div>

      <div className="w-full space-y-6 p-6 lg:order-1 lg:w-110 lg:p-10">
        <SectionHeading
          as="h1"
          align="left"
          size="sm"
          title="Logo Generator"
          description={`Type your campus code (${CODE_MIN_LENGTH} to ${CODE_MAX_LENGTH} characters), pick your colours and download your chapter logo.`}
        />

        <div>
          <Label htmlFor="campus-code" className="mb-2 block">
            Campus code
          </Label>
          <Input
            id="campus-code"
            type="text"
            placeholder="Enter campus code"
            maxLength={CODE_MAX_LENGTH}
            aria-describedby="campus-code-count"
            value={options.code}
            onChange={(e) => update({ code: e.target.value })}
          />
          <p
            id="campus-code-count"
            className="mt-1 flex justify-between text-xs text-muted-foreground"
          >
            <span>At least {CODE_MIN_LENGTH} characters</span>
            <span>
              {options.code.length}/{CODE_MAX_LENGTH}
            </span>
          </p>
        </div>

        <div>
          <Label htmlFor="campus-code-color" className="mb-2 block">
            Campus code colour
          </Label>
          <div className="flex items-center gap-3">
            <Popover>
              <PopoverTrigger asChild>
                <Button
                  type="button"
                  variant="plain"
                  size="icon"
                  className="size-10 shrink-0 rounded-lg border border-input"
                  style={{ backgroundColor: options.codeColor }}
                  aria-label="Open colour picker"
                />
              </PopoverTrigger>
              <PopoverContent align="start" className="w-auto p-3">
                <HexColorPicker color={options.codeColor} onChange={setCodeColor} />
              </PopoverContent>
            </Popover>
            <Input
              id="campus-code-color"
              type="text"
              placeholder="#ffffff"
              className="font-mono uppercase"
              value={hexInput}
              maxLength={7}
              onChange={(e) => handleHexChange(e.target.value)}
              onBlur={() => setHexInput(options.codeColor)}
            />
          </div>
        </div>

        <div>
          <p aria-hidden="true" className="mb-2 text-sm font-medium">
            Background
          </p>
          <FilterPills
            label="Background"
            options={logoVariants}
            value={options.variant}
            onChange={(variant) => update({ variant })}
            className="justify-start"
          />
        </div>

        <ColorSwatches
          label="Logo colour"
          colors={logoColors}
          value={options.logoColor}
          onChange={(logoColor) => update({ logoColor })}
        />

        <ColorSwatches
          label="Background colour"
          colors={backgroundColors}
          value={options.backgroundColor}
          onChange={(backgroundColor) => update({ backgroundColor })}
          disabled={isTransparent}
        />

        <p role="status" className="text-sm font-medium text-destructive empty:hidden">
          {hiddenParts.length > 0 &&
            `The ${hiddenParts.join(" and ")} can't be seen: the colour is the same as the background.`}
        </p>

        <div>
          <p aria-hidden="true" className="mb-2 text-sm font-medium">
            File type
          </p>
          <FilterPills
            label="File type"
            options={fileTypes}
            value={fileType}
            onChange={setFileType}
            className="justify-start"
          />
        </div>

        <Button
          className="w-full"
          onClick={handleDownload}
          disabled={isDownloading || !isCodeReady}
        >
          {isDownloading ? "Downloading..." : isCodeReady ? "Download logo" : "Enter campus code"}
        </Button>
      </div>
    </div>
  );
}
