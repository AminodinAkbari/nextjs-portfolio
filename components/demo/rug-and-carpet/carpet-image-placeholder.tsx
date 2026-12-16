"use client";

import React, { useState } from "react";
import Image from "next/image";
import { ImageIcon } from "lucide-react";

import { PersianPattern, ToranjMedallion } from "@/components/demo/rug-and-carpet/persian-ornament";
import type { RugImageSlot } from "@/lib/rug-and-carpet";

type Status = "loading" | "loaded" | "error";

interface CarpetImagePlaceholderProps {
  image: RugImageSlot;
  /** `next/image` sizes hint */
  sizes?: string;
  priority?: boolean;
  /** "surface" follows the active demo theme; "dark" is for hero/banner contexts. */
  tone?: "surface" | "dark";
  /** Hide the filename label (e.g. for decorative background layers). */
  hideLabel?: boolean;
  /** Where the filename label sits — "top" avoids overlapping overlaid copy. */
  labelPlacement?: "bottom" | "top";
  /** Hide the centre medallion (useful for wide background layers). */
  hideMedallion?: boolean;
  className?: string;
  imageClassName?: string;
}

/**
 * Fills its (relatively-positioned) parent. Tries to render the local image
 * from `public/` and shows a luxury Persian-pattern placeholder underneath
 * until the file loads — or permanently if the file is missing.
 */
export function CarpetImagePlaceholder({
  image,
  sizes = "100vw",
  priority = false,
  tone = "surface",
  hideLabel = false,
  labelPlacement = "bottom",
  hideMedallion = false,
  className = "",
  imageClassName = "",
}: CarpetImagePlaceholderProps) {
  const [status, setStatus] = useState<Status>("loading");
  const fileName = image.src.split("/").pop() ?? image.src;
  const isDark = tone === "dark";

  return (
    <div className={`absolute inset-0 overflow-hidden ${className}`}>
      {status !== "loaded" && (
        <div
          role="img"
          aria-label={image.alt}
          className="absolute inset-0 flex items-center justify-center"
          style={{
            background: isDark
              ? "radial-gradient(120% 90% at 50% 40%, #4A1424 0%, #2A0E15 55%, #160A0C 100%)"
              : "radial-gradient(120% 90% at 50% 35%, var(--tk-ph-a) 0%, var(--tk-ph-b) 100%)",
          }}
        >
          <PersianPattern
            color={isDark ? "rgba(217, 176, 97, 0.16)" : "var(--tk-ph-line)"}
            size={48}
          />
          {/* inner border like a rug's hashiyeh */}
          <div
            className="absolute inset-2.5 rounded-xl border border-dashed"
            style={{ borderColor: isDark ? "rgba(217,176,97,0.28)" : "var(--tk-ph-line)" }}
          />
          {!hideMedallion && (
            <ToranjMedallion
              className="relative h-14 w-14 sm:h-16 sm:w-16"
              color={isDark ? "rgba(217, 176, 97, 0.55)" : "var(--tk-gold)"}
            />
          )}

          {!hideLabel && (
            <span
              dir="ltr"
              className={`absolute ${
                labelPlacement === "top" ? "top-3" : "bottom-3"
              } left-1/2 z-[1] inline-flex max-w-[90%] -translate-x-1/2 items-center gap-1.5 truncate rounded-full px-2.5 py-1 font-sans text-[10px] font-semibold tracking-wide backdrop-blur-sm`}
              style={{
                backgroundColor: isDark ? "rgba(0,0,0,0.38)" : "color-mix(in srgb, var(--tk-surface) 82%, transparent)",
                color: isDark ? "rgba(245,239,230,0.85)" : "var(--tk-text-muted)",
                border: `1px solid ${isDark ? "rgba(217,176,97,0.3)" : "var(--tk-border)"}`,
              }}
            >
              <ImageIcon className="h-3 w-3 shrink-0" />
              <span className="truncate">
                {fileName} • {image.aspect}
              </span>
            </span>
          )}
        </div>
      )}

      {status !== "error" && (
        <Image
          src={image.src}
          alt={image.alt}
          fill
          sizes={sizes}
          priority={priority}
          onLoad={() => setStatus("loaded")}
          onError={() => setStatus("error")}
          className={`object-cover transition-opacity duration-500 ${
            status === "loaded" ? "opacity-100" : "opacity-0"
          } ${imageClassName}`}
        />
      )}
    </div>
  );
}
