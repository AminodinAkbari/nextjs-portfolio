import React from "react";

export function ScallopDivider({
  fill = "#8AD3C5",
  flip = false,
  className = "",
}: {
  fill?: string;
  flip?: boolean;
  className?: string;
}) {
  return (
    <div
      aria-hidden="true"
      className={`w-full overflow-hidden leading-none select-none ${
        flip ? "rotate-180" : ""
      } ${className}`}
    >
      <svg
        viewBox="0 0 1200 48"
        preserveAspectRatio="none"
        className="block h-5 w-full sm:h-7 md:h-8"
      >
        <path
          d="M0,48 L0,26 Q30,0 60,26 Q90,0 120,26 Q150,0 180,26 Q210,0 240,26 Q270,0 300,26 Q330,0 360,26 Q390,0 420,26 Q450,0 480,26 Q510,0 540,26 Q570,0 600,26 Q630,0 660,26 Q690,0 720,26 Q750,0 780,26 Q810,0 840,26 Q870,0 900,26 Q930,0 960,26 Q990,0 1020,26 Q1050,0 1080,26 Q1110,0 1140,26 Q1170,0 1200,26 L1200,48 Z"
          fill={fill}
        />
      </svg>
    </div>
  );
}

export function DaisySticker({
  className = "h-12 w-12",
  petalColor = "#9B9FE4",
  centerColor = "#FFFFFF",
}: {
  className?: string;
  petalColor?: string;
  centerColor?: string;
}) {
  return (
    <svg
      viewBox="0 0 80 80"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <circle cx="40" cy="40" r="36" fill={petalColor} />
      {Array.from({ length: 12 }).map((_, idx) => {
        const angle = idx * 30;
        return (
          <ellipse
            key={angle}
            cx="40"
            cy="21"
            rx="4.2"
            ry="10.5"
            fill={centerColor}
            transform={`rotate(${angle} 40 40)`}
          />
        );
      })}
      <circle cx="40" cy="40" r="8.5" fill={petalColor} />
      <circle cx="40" cy="40" r="4.5" fill="#FDE593" />
    </svg>
  );
}

export function AsteriskFlower({
  className = "h-9 w-9",
  color = "#A9D84E",
}: {
  className?: string;
  color?: string;
}) {
  return (
    <svg
      viewBox="0 0 64 64"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      {[0, 45, 90, 135].map((angle) => (
        <rect
          key={angle}
          x="27.5"
          y="6"
          width="9"
          height="52"
          rx="4.5"
          fill={color}
          transform={`rotate(${angle} 32 32)`}
        />
      ))}
      <circle cx="32" cy="32" r="7" fill="#FFFDF9" />
    </svg>
  );
}

export function HeartSticker({
  className = "h-7 w-7",
  color = "#F488B6",
}: {
  className?: string;
  color?: string;
}) {
  return (
    <svg
      viewBox="0 0 36 36"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <path
        d="M18 31.2C17.4 31.2 16.8 31 16.3 30.5C9.2 24.1 4.5 19.6 4.5 13.4C4.5 8.9 8 5.5 12.3 5.5C14.8 5.5 17.2 6.7 18 8.7C18.8 6.7 21.2 5.5 23.7 5.5C28 5.5 31.5 8.9 31.5 13.4C31.5 19.6 26.8 24.1 19.7 30.5C19.2 31 18.6 31.2 18 31.2Z"
        fill={color}
      />
    </svg>
  );
}
