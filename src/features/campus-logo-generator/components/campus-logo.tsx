import { type Ref, useId } from "react";
import { GRADIENT_END, GRADIENT_START, logoPaths, stripePaths } from "../data/campus-logo.data";
import type { CampusLogoOptions } from "../types/campus-logo.types";

const SIZE = 288;
const LOGO_WIDTH = 180;
const LOGO_LEFT = (SIZE - LOGO_WIDTH) / 2;
const MAX_FONT_SIZE = 30;
const AVERAGE_LETTER_WIDTH = 0.72;

interface CampusLogoProps extends CampusLogoOptions {
  ref?: Ref<SVGSVGElement>;
  className?: string;
  isDecorative?: boolean;
}

export function CampusLogo({
  ref,
  code,
  codeColor,
  logoColor,
  backgroundColor,
  variant,
  className,
  isDecorative = false,
}: CampusLogoProps) {
  const id = useId().replace(/[^a-zA-Z0-9]/g, "");
  const label = code || "Campus";
  const fontSize = Math.min(MAX_FONT_SIZE, LOGO_WIDTH / (label.length * AVERAGE_LETTER_WIDTH));

  return (
    <svg
      ref={ref}
      xmlns="http://www.w3.org/2000/svg"
      viewBox={`0 0 ${SIZE} ${SIZE}`}
      className={className}
      role="img"
      aria-hidden={isDecorative}
      aria-label={`µLearn ${label} logo`}
    >
      <defs>
        <linearGradient
          id={`gradient-${id}`}
          x1="0"
          y1="0"
          x2="726"
          y2="168"
          gradientUnits="userSpaceOnUse"
        >
          <stop offset="0" stopColor={GRADIENT_START} />
          <stop offset="1" stopColor={GRADIENT_END} />
        </linearGradient>
        <clipPath id={`clip-${id}`}>
          <rect width={SIZE} height={SIZE} />
        </clipPath>
      </defs>
      {variant === "profile" && (
        <>
          <rect width={SIZE} height={SIZE} fill={backgroundColor} />
          <g clipPath={`url(#clip-${id})`}>
            <g transform={`scale(${SIZE / 1080})`} fill="#ffffff" opacity="0.042">
              {stripePaths.map((path) => (
                <path key={path} d={path} />
              ))}
            </g>
          </g>
        </>
      )}
      <g
        transform={`translate(${LOGO_LEFT} 123.2) scale(${LOGO_WIDTH / 726})`}
        fill={logoColor === "gradient" ? `url(#gradient-${id})` : logoColor}
      >
        {logoPaths.map((path) => (
          <path key={path} d={path} />
        ))}
      </g>
      <text
        x={LOGO_LEFT + LOGO_WIDTH}
        y={170 + fontSize * 0.8}
        textAnchor="end"
        fontSize={fontSize}
        fontWeight="700"
        fill={codeColor}
        opacity="0.9"
      >
        {label}
      </text>
    </svg>
  );
}
