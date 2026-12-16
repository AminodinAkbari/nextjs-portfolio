import React, { useId } from "react";

/**
 * Subtle geometric Persian lattice (lozenges + eight-point stars) used as a
 * decorative layer on placeholders, the hero and banners. Pure SVG, no assets.
 */
export function PersianPattern({
  color = "currentColor",
  opacity = 1,
  size = 56,
  className = "",
}: {
  color?: string;
  opacity?: number;
  size?: number;
  className?: string;
}) {
  const rawId = useId();
  const id = `tk-pattern-${rawId.replace(/:/g, "")}`;

  return (
    <svg
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 h-full w-full ${className}`}
      style={{ opacity }}
    >
      <defs>
        <pattern id={id} width={size} height={size} patternUnits="userSpaceOnUse">
          <g fill="none" stroke={color} strokeWidth="1">
            {/* lozenge lattice */}
            <path d={`M${size / 2} 0 L${size} ${size / 2} L${size / 2} ${size} L0 ${size / 2} Z`} />
            {/* eight-point star */}
            <path
              d={`M${size / 2} ${size * 0.3} L${size * 0.56} ${size * 0.44} L${size * 0.7} ${size / 2} L${size * 0.56} ${size * 0.56} L${size / 2} ${size * 0.7} L${size * 0.44} ${size * 0.56} L${size * 0.3} ${size / 2} L${size * 0.44} ${size * 0.44} Z`}
            />
            <circle cx={size / 2} cy={size / 2} r={size * 0.05} />
            <circle cx="0" cy="0" r={size * 0.08} />
            <circle cx={size} cy="0" r={size * 0.08} />
            <circle cx="0" cy={size} r={size * 0.08} />
            <circle cx={size} cy={size} r={size * 0.08} />
          </g>
        </pattern>
      </defs>
      <rect width="100%" height="100%" fill={`url(#${id})`} />
    </svg>
  );
}

/** Small medallion (toranj) ornament used as a centrepiece in placeholders. */
export function ToranjMedallion({
  className = "",
  color = "currentColor",
}: {
  className?: string;
  color?: string;
}) {
  return (
    <svg aria-hidden="true" viewBox="0 0 100 100" className={className} fill="none" stroke={color}>
      <path d="M50 4 L64 22 L86 18 L80 40 L96 50 L80 60 L86 82 L64 78 L50 96 L36 78 L14 82 L20 60 L4 50 L20 40 L14 18 L36 22 Z" strokeWidth="1.6" />
      <path d="M50 20 L60 40 L80 50 L60 60 L50 80 L40 60 L20 50 L40 40 Z" strokeWidth="1.4" />
      <circle cx="50" cy="50" r="8" strokeWidth="1.4" />
      <circle cx="50" cy="50" r="2.5" fill={color} />
    </svg>
  );
}

/** Thin gold divider with a central diamond. */
export function OrnamentDivider({ className = "" }: { className?: string }) {
  return (
    <div aria-hidden="true" className={`flex items-center gap-2 ${className}`}>
      <span className="h-px w-8 bg-current opacity-60" />
      <span className="h-1.5 w-1.5 rotate-45 bg-current" />
      <span className="h-px w-8 bg-current opacity-60" />
    </div>
  );
}
