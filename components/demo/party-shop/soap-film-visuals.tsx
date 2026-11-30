"use client";

import { useState } from "react";
import { Sparkles } from "lucide-react";

import type { CustomIllustrationId } from "@/lib/party-shop";

export function HeroFloatingDecorations() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden select-none"
    >
      {/* Floating Pastel Cotton-Pink Balloon (Top Right) */}
      <svg
        viewBox="0 0 110 165"
        className="animate-party-float absolute -top-5 -right-2 w-14 sm:w-16 md:w-20 opacity-80 will-change-transform"
        fill="none"
      >
        <defs>
          <radialGradient id="balloonPink" cx="35%" cy="28%" r="68%">
            <stop offset="0%" stopColor="#FFFFFF" />
            <stop offset="32%" stopColor="#FFD0E6" />
            <stop offset="82%" stopColor="#F8A8CF" />
            <stop offset="100%" stopColor="#E4B8FF" />
          </radialGradient>
        </defs>
        <ellipse cx="55" cy="54" rx="40" ry="48" fill="url(#balloonPink)" />
        <ellipse
          cx="41"
          cy="35"
          rx="10"
          ry="16"
          transform="rotate(-18 41 35)"
          fill="#FFFFFF"
          fillOpacity="0.65"
        />
        <path d="M51 101 L59 101 L55 107 Z" fill="#F29EC8" />
        <path
          d="M55 107 C48 124, 65 138, 52 162"
          stroke="#E5B2D9"
          strokeWidth="1.8"
          strokeLinecap="round"
        />
      </svg>

      {/* Floating Baby Lavender Balloon (Top Left) */}
      <svg
        viewBox="0 0 100 155"
        className="animate-party-float-alt absolute top-1 -left-2 sm:left-0 w-12 sm:w-16 opacity-75 will-change-transform"
        fill="none"
      >
        <defs>
          <radialGradient id="balloonLilac" cx="32%" cy="26%" r="70%">
            <stop offset="0%" stopColor="#FFFFFF" />
            <stop offset="36%" stopColor="#E9DBFF" />
            <stop offset="80%" stopColor="#CBB2FF" />
            <stop offset="100%" stopColor="#B8E4FF" />
          </radialGradient>
        </defs>
        <ellipse cx="50" cy="50" rx="35" ry="43" fill="url(#balloonLilac)" />
        <ellipse
          cx="38"
          cy="33"
          rx="8"
          ry="13"
          transform="rotate(-16 38 33)"
          fill="#FFFFFF"
          fillOpacity="0.7"
        />
        <path d="M46 92 L54 92 L50 98 Z" fill="#C6ABFA" />
        <path
          d="M50 98 C57 116, 40 132, 52 152"
          stroke="#C9B4EE"
          strokeWidth="1.7"
          strokeLinecap="round"
        />
      </svg>

      {/* Floating Iridescent Soap Bubble (Mid Right) */}
      <div className="animate-party-float-alt hidden md:block absolute top-44 right-10 h-14 w-14 rounded-full border border-white/90 bg-gradient-to-br from-white/85 via-pink-100/45 to-cyan-100/50 shadow-[inset_0_3px_8px_rgba(255,255,255,0.95),0_10px_24px_rgba(205,152,226,0.25)] backdrop-blur-sm" />

      {/* Floating Butter-Yellow Star & Pastel Ribbon (Lower Left) */}
      <svg
        viewBox="0 0 64 64"
        className="animate-party-twinkle absolute bottom-10 left-8 w-8 sm:w-10 opacity-85"
        fill="none"
      >
        <path
          d="M32 4 L38.5 23.5 L58 30 L38.5 36.5 L32 56 L25.5 36.5 L6 30 L25.5 23.5 Z"
          fill="#FFE89E"
          stroke="#FFFFFF"
          strokeWidth="2.5"
          strokeLinejoin="round"
        />
      </svg>

      {/* Delicate Ribbon Swirl (Upper Center-Left) */}
      <svg
        viewBox="0 0 120 48"
        className="animate-party-float hidden sm:block absolute top-6 left-1/4 w-24 opacity-70"
        fill="none"
      >
        <path
          d="M6 34 C28 8, 46 44, 68 18 C86 -2, 102 32, 114 14"
          stroke="url(#ribbonGrad)"
          strokeWidth="3.5"
          strokeLinecap="round"
        />
        <defs>
          <linearGradient id="ribbonGrad" x1="0" y1="0" x2="120" y2="0">
            <stop offset="0%" stopColor="#FFB5D8" />
            <stop offset="50%" stopColor="#CDB4FF" />
            <stop offset="100%" stopColor="#9CEBD5" />
          </linearGradient>
        </defs>
      </svg>

      {/* Tiny Pearl Sparkle (Right Bottom) */}
      <svg
        viewBox="0 0 40 40"
        className="animate-party-twinkle absolute bottom-16 right-1/4 w-6 opacity-80"
        fill="none"
      >
        <path
          d="M20 3 L23.5 16.5 L37 20 L23.5 23.5 L20 37 L16.5 23.5 L3 20 L16.5 16.5 Z"
          fill="#FFB8DB"
          stroke="#FFFFFF"
          strokeWidth="1.5"
        />
      </svg>
    </div>
  );
}

export function CustomProductIllustration({
  id,
}: {
  id: CustomIllustrationId;
}) {
  if (id === "confetti-popper") {
    return (
      <div className="relative flex h-full w-full items-center justify-center overflow-hidden bg-gradient-to-br from-[#FFF1F8] via-[#FAF2FF] to-[#FFF9E6]">
        <div className="absolute -top-6 -right-6 h-28 w-28 rounded-full bg-pink-200/45 blur-2xl" />
        <div className="absolute -bottom-6 -left-6 h-28 w-28 rounded-full bg-amber-200/45 blur-2xl" />
        <svg viewBox="0 0 280 210" className="relative h-full w-full p-4" fill="none">
          <defs>
            <linearGradient id="popperBody" x1="65" y1="75" x2="155" y2="175" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#FFD4EA" />
              <stop offset="50%" stopColor="#E5CCFF" />
              <stop offset="100%" stopColor="#FFF0B8" />
            </linearGradient>
            <linearGradient id="popperRim" x1="120" y1="74" x2="178" y2="132" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#FFFFFF" />
              <stop offset="100%" stopColor="#F5B8DC" />
            </linearGradient>
          </defs>
          {/* Soft pedestal shadow */}
          <ellipse cx="140" cy="176" rx="76" ry="12" fill="#E9CCE3" fillOpacity="0.4" />
          {/* Popper tube */}
          <g transform="rotate(-32 128 134)">
            <rect
              x="92"
              y="88"
              width="58"
              height="92"
              rx="18"
              fill="url(#popperBody)"
              stroke="#FFFFFF"
              strokeWidth="3"
            />
            <path d="M95 118 H147" stroke="#FFFFFF" strokeOpacity="0.85" strokeWidth="6" />
            <path d="M95 144 H147" stroke="#FFFFFF" strokeOpacity="0.6" strokeWidth="4" />
            <ellipse
              cx="121"
              cy="90"
              rx="29"
              ry="11"
              fill="url(#popperRim)"
              stroke="#FFFFFF"
              strokeWidth="2.5"
            />
          </g>
          {/* Bursting pastel hearts, stars, and pearlescent circles */}
          <path
            d="M178 46 C178 39 188 37 190 44 C192 37 202 39 202 46 C202 54 190 61 190 61 C190 61 178 54 178 46 Z"
            fill="#FF9ECA"
            stroke="#FFFFFF"
            strokeWidth="2"
          />
          <path
            d="M138 36 L142 46 L152 50 L142 54 L138 64 L134 54 L124 50 L134 46 Z"
            fill="#FFE28A"
            stroke="#FFFFFF"
            strokeWidth="1.8"
          />
          <circle cx="212" cy="84" r="9" fill="#B8F0DF" stroke="#FFFFFF" strokeWidth="2.5" />
          <circle cx="164" cy="72" r="6" fill="#D4B8FF" stroke="#FFFFFF" strokeWidth="2" />
          <circle cx="222" cy="54" r="5" fill="#FFC2DE" stroke="#FFFFFF" strokeWidth="1.8" />
          <rect
            x="194"
            y="102"
            width="14"
            height="7"
            rx="3.5"
            transform="rotate(24 194 102)"
            fill="#FFF0A8"
            stroke="#FFFFFF"
            strokeWidth="1.5"
          />
          <path
            d="M150 86 C168 62, 186 76, 206 60"
            stroke="#E5B0FF"
            strokeWidth="3"
            strokeLinecap="round"
          />
          <path
            d="M164 102 C188 94, 198 118, 224 108"
            stroke="#FFAAD2"
            strokeWidth="2.6"
            strokeLinecap="round"
          />
        </svg>
      </div>
    );
  }

  if (id === "foil-bouquet") {
    return (
      <div className="relative flex h-full w-full items-center justify-center overflow-hidden bg-gradient-to-br from-[#EBFFF8] via-[#F6F0FF] to-[#FFF0F7]">
        <div className="absolute -top-6 left-4 h-28 w-28 rounded-full bg-emerald-200/40 blur-2xl" />
        <div className="absolute -bottom-6 right-4 h-28 w-28 rounded-full bg-purple-200/45 blur-2xl" />
        <svg viewBox="0 0 280 210" className="relative h-full w-full p-3" fill="none">
          <defs>
            <radialGradient id="foilHeart" cx="35%" cy="30%" r="70%">
              <stop offset="0%" stopColor="#FFFFFF" />
              <stop offset="35%" stopColor="#FFD2E9" />
              <stop offset="78%" stopColor="#F5A8D6" />
              <stop offset="100%" stopColor="#CBB8FF" />
            </radialGradient>
            <radialGradient id="foilStar" cx="38%" cy="32%" r="68%">
              <stop offset="0%" stopColor="#FFFFFF" />
              <stop offset="40%" stopColor="#E1D0FF" />
              <stop offset="82%" stopColor="#B8E8FF" />
              <stop offset="100%" stopColor="#A6F0DC" />
            </radialGradient>
            <radialGradient id="foilBubble" cx="32%" cy="28%" r="72%">
              <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.95" />
              <stop offset="55%" stopColor="#FFF6D4" stopOpacity="0.72" />
              <stop offset="100%" stopColor="#FFD0E8" stopOpacity="0.82" />
            </radialGradient>
          </defs>
          {/* Strings meeting at bow */}
          <path d="M110 112 C122 142, 134 156, 140 176" stroke="#D9B6E8" strokeWidth="2" />
          <path d="M174 106 C160 138, 146 156, 140 176" stroke="#D9B6E8" strokeWidth="2" />
          <path d="M140 94 L140 176" stroke="#EAB8D5" strokeWidth="2" />
          {/* Left Iridescent Heart Foil Balloon */}
          <path
            d="M72 78 C72 56 98 50 108 68 C118 50 144 56 144 78 C144 104 108 122 108 122 C108 122 72 104 72 78 Z"
            fill="url(#foilHeart)"
            stroke="#FFFFFF"
            strokeWidth="3"
          />
          <ellipse cx="92" cy="72" rx="7" ry="11" transform="rotate(-24 92 72)" fill="#FFFFFF" fillOpacity="0.6" />
          {/* Right Holographic Star Foil Balloon */}
          <path
            d="M176 42 L188 68 L216 72 L195 90 L200 118 L176 104 L152 118 L157 90 L136 72 L164 68 Z"
            fill="url(#foilStar)"
            stroke="#FFFFFF"
            strokeWidth="3"
            strokeLinejoin="round"
          />
          {/* Center Top Pearl Bobo Balloon */}
          <circle
            cx="140"
            cy="56"
            r="32"
            fill="url(#foilBubble)"
            stroke="#FFFFFF"
            strokeWidth="3"
          />
          <ellipse cx="128" cy="44" rx="7" ry="11" transform="rotate(-25 128 44)" fill="#FFFFFF" fillOpacity="0.8" />
          {/* Satin bow knot */}
          <path
            d="M140 174 C126 164, 118 184, 136 180 C154 184, 154 164, 140 174 Z"
            fill="#FFB5D8"
            stroke="#FFFFFF"
            strokeWidth="2"
          />
          <circle cx="140" cy="175" r="4" fill="#FFFFFF" />
        </svg>
      </div>
    );
  }

  return (
    <div className="relative flex h-full w-full items-center justify-center overflow-hidden bg-gradient-to-br from-[#F7EEFF] via-[#FFF4F9] to-[#EEF8FF]">
      <div className="absolute -top-6 right-6 h-28 w-28 rounded-full bg-purple-200/45 blur-2xl" />
      <div className="absolute -bottom-6 left-6 h-28 w-28 rounded-full bg-pink-200/45 blur-2xl" />
      <svg viewBox="0 0 280 210" className="relative h-full w-full p-4" fill="none">
        <defs>
          <linearGradient id="giftBox" x1="80" y1="80" x2="200" y2="176" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#FFFFFF" />
            <stop offset="48%" stopColor="#F5E6FF" />
            <stop offset="100%" stopColor="#FFD9EC" />
          </linearGradient>
          <linearGradient id="giftRibbon" x1="126" y1="54" x2="154" y2="174" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#FFB0D6" />
            <stop offset="55%" stopColor="#CBAEFF" />
            <stop offset="100%" stopColor="#9CE8D8" />
          </linearGradient>
        </defs>
        <ellipse cx="140" cy="178" rx="74" ry="11" fill="#DEC4EB" fillOpacity="0.4" />
        {/* Box body */}
        <rect
          x="84"
          y="92"
          width="112"
          height="82"
          rx="16"
          fill="url(#giftBox)"
          stroke="#FFFFFF"
          strokeWidth="3"
        />
        {/* Box lid */}
        <rect
          x="76"
          y="74"
          width="128"
          height="26"
          rx="12"
          fill="#FFFFFF"
          fillOpacity="0.92"
          stroke="#F0D7F7"
          strokeWidth="2.5"
        />
        {/* Vertical iridescent ribbon */}
        <rect x="129" y="74" width="22" height="100" rx="4" fill="url(#giftRibbon)" />
        {/* Top fluffy bow */}
        <path
          d="M140 74 C118 42, 92 58, 114 74 C124 80, 134 78, 140 74 Z"
          fill="#FFC4E2"
          stroke="#FFFFFF"
          strokeWidth="2.5"
        />
        <path
          d="M140 74 C162 42, 188 58, 166 74 C156 80, 146 78, 140 74 Z"
          fill="#D9C2FF"
          stroke="#FFFFFF"
          strokeWidth="2.5"
        />
        <circle cx="140" cy="73" r="8" fill="#FFFFFF" stroke="#EAB8E4" strokeWidth="2.5" />
        {/* Pearl beads accent */}
        <circle cx="96" cy="116" r="3.5" fill="#FFFFFF" />
        <circle cx="106" cy="116" r="3.5" fill="#FFFFFF" />
        <circle cx="174" cy="116" r="3.5" fill="#FFFFFF" />
        <circle cx="184" cy="116" r="3.5" fill="#FFFFFF" />
        {/* Tiny butterfly tag */}
        <path
          d="M188 46 C182 36, 170 42, 178 52 C170 58, 182 64, 188 54 C194 64, 206 58, 198 52 C206 42, 194 36, 188 46 Z"
          fill="#C2EEFF"
          stroke="#FFFFFF"
          strokeWidth="2"
        />
      </svg>
    </div>
  );
}

export function ProductVisual({
  imageSrc,
  illustrationId,
  alt,
  accentTint,
}: {
  imageSrc?: string;
  illustrationId?: CustomIllustrationId;
  alt: string;
  accentTint: string;
}) {
  const [failed, setFailed] = useState(false);

  if (illustrationId || !imageSrc || failed) {
    if (illustrationId) {
      return <CustomProductIllustration id={illustrationId} />;
    }
    return (
      <div
        className="flex h-full w-full flex-col items-center justify-center gap-2 p-6 text-center"
        style={{
          background: `linear-gradient(135deg, ${accentTint} 0%, #FFFFFF 100%)`,
        }}
      >
        <Sparkles className="h-8 w-8 text-[#B779B9]" />
        <span className="text-xs font-medium text-[#6B4E71]">{alt}</span>
      </div>
    );
  }

  return (
    <img
      src={imageSrc}
      alt={alt}
      referrerPolicy="no-referrer"
      loading="lazy"
      onError={() => setFailed(true)}
      className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.04]"
    />
  );
}
