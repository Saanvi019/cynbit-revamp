"use client";

interface MovingBorderCaterpillarProps {
  color: "green" | "blue" | "purple";
  duration?: number;
  size?: number;
}

const COLOR_CONFIG = {
  green: {
    // Cynbit Studio - Emerald Green
    main: "#047857",
    bright: "#10b981",
    highlight: "#6ee7b7",
    glowRgba: "rgba(16, 185, 129, 0.95)",
    softGlow: "rgba(16, 185, 129, 0.45)",
    conic: "conic-gradient(from 0deg at 50% 50%, transparent 0deg, transparent 310deg, #047857 335deg, #10b981 350deg, #6ee7b7 360deg)",
  },
  blue: {
    // TenantEase - Sky Blue
    main: "#0369a1",
    bright: "#0284c7",
    highlight: "#38bdf8",
    glowRgba: "rgba(2, 132, 199, 0.95)",
    softGlow: "rgba(2, 132, 199, 0.45)",
    conic: "conic-gradient(from 0deg at 50% 50%, transparent 0deg, transparent 310deg, #0369a1 335deg, #0284c7 350deg, #38bdf8 360deg)",
  },
  purple: {
    // Revio - Deep Purple
    main: "#6d28d9",
    bright: "#7c3aed",
    highlight: "#c084fc",
    glowRgba: "rgba(124, 58, 237, 0.95)",
    softGlow: "rgba(124, 58, 237, 0.45)",
    conic: "conic-gradient(from 0deg at 50% 50%, transparent 0deg, transparent 310deg, #6d28d9 335deg, #7c3aed 350deg, #c084fc 360deg)",
  },
};

export default function MovingBorderCaterpillar({
  color,
  duration = 10,
  size = 320,
}: MovingBorderCaterpillarProps) {
  const config = COLOR_CONFIG[color];

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-0 overflow-hidden rounded-3xl"
    >
      {/* ──────────────────────────────────────────────────────────
          1. Modern CSS Motion Path Caterpillar (Smooth Perimeter Crawl)
         ────────────────────────────────────────────────────────── */}
      <div
        className="caterpillar-beam absolute"
        style={{
          width: `${size}px`,
          height: `${size * 0.5}px`,
          offsetPath: "rect(0 auto auto 0 round 24px)",
          offsetAnchor: "100% 50%",
          offsetRotate: "auto",
          animation: `caterpillar-crawl ${duration}s linear infinite`,
        }}
      >
        {/* Soft atmospheric glow aura */}
        <div
          className="absolute inset-0 rounded-full"
          style={{
            background: `radial-gradient(circle at 100% 50%, ${config.softGlow} 0%, transparent 70%)`,
            filter: "blur(14px)",
          }}
        />

        {/* Caterpillar Body (Tapered gradient tail to head) */}
        <div
          className="absolute top-1/2 left-0 -translate-y-1/2 w-full h-[3.5px] rounded-full"
          style={{
            background: `linear-gradient(to right, transparent 0%, ${config.main} 40%, ${config.bright} 80%, ${config.highlight} 100%)`,
            boxShadow: `0 0 14px 2px ${config.glowRgba}`,
          }}
        />

        {/* Caterpillar Glowing Head (Bright leading spark) */}
        <div
          className="absolute top-1/2 right-0 -translate-y-1/2 w-[5px] h-[5px] rounded-full bg-white"
          style={{
            boxShadow: `0 0 12px 3px ${config.glowRgba}, 0 0 4px 1px #ffffff`,
          }}
        />
      </div>

      {/* ──────────────────────────────────────────────────────────
          2. Progressive Enhancement Fallback (Rotating Conic Glow)
         ────────────────────────────────────────────────────────── */}
      <div
        className="caterpillar-fallback hidden absolute -inset-[150%] m-auto aspect-square animate-[spin_10s_linear_infinite]"
        style={{
          background: config.conic,
        }}
      />
    </div>
  );
}

