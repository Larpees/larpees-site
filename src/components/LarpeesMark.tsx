import { useId } from "react";

interface LarpeesMarkProps {
  size: "sm" | "hero";
  className?: string;
  decorative?: boolean;
}

export function LarpeesMark({
  size,
  className,
  decorative = false,
}: LarpeesMarkProps) {
  const rawId = useId();
  const gradientId = `larpees-silver-${rawId.replace(/:/g, "")}`;
  const sizeClass = size === "hero" ? "tile-hero" : "tile-sm";
  const classes = ["icon-tile", sizeClass, className].filter(Boolean).join(" ");

  return (
    <span
      className={classes}
      role={decorative ? undefined : "img"}
      aria-label={decorative ? undefined : "Larpees crown logo"}
      aria-hidden={decorative ? true : undefined}
    >
      <svg viewBox="0 0 192 192" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <linearGradient id={gradientId} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#ffffff" />
            <stop offset="38%" stopColor="#9ca3af" />
            <stop offset="68%" stopColor="#f4f4f5" />
            <stop offset="100%" stopColor="#6b7280" />
          </linearGradient>
        </defs>
        <rect width="192" height="192" fill={`url(#${gradientId})`} />
        <g transform="rotate(18 96 96)">
          <polygon
            points="36,128 38,68 58,68 72,92 86,50 110,50 122,88 138,76 156,76 154,128"
            fill="#000000"
          />
        </g>
      </svg>
    </span>
  );
}
