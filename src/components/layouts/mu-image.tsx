"use client";

import Image, { type ImageProps } from "next/image";
import { useState } from "react";

export interface MuImageProps extends Omit<ImageProps, "priority" | "unoptimized"> {
  fallbackSrc?: string;
}

const getPath = (src: ImageProps["src"]) => {
  if (typeof src === "string") return src;
  return "default" in src ? src.default.src : src.src;
};

export function MuImage({
  src,
  alt,
  fallbackSrc,
  preload,
  fetchPriority,
  onError,
  ...props
}: MuImageProps) {
  const [failedPath, setFailedPath] = useState("");
  const path = getPath(src);
  const source = fallbackSrc && (!path || failedPath === path) ? fallbackSrc : src;
  const isGif = /\.gif(\?|$)/i.test(getPath(source));

  if (process.env.NODE_ENV !== "production" && !props.sizes && !isGif) {
    if (props.fill || Number(props.width) > 640) {
      console.warn(`MuImage: "${path}" needs a sizes prop, or phones download an oversized file.`);
    }
  }

  return (
    <Image
      {...props}
      src={source}
      alt={alt}
      unoptimized={isGif}
      preload={preload}
      fetchPriority={fetchPriority ?? (preload ? "high" : undefined)}
      onError={(event) => {
        setFailedPath(path);
        onError?.(event);
      }}
    />
  );
}
