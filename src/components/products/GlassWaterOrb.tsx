"use client";

import { useEffect, useRef } from "react";

export type ProductType = "studio" | "tenantease" | "revio";

interface GlassWaterOrbProps {
  selectedProduct: ProductType;
  onSelectProduct?: (product: ProductType) => void;
  className?: string;
}

// Color palettes for the internal water and glow
interface OrbTheme {
  primary: [number, number, number];    // Main fluid color
  secondary: [number, number, number];  // Caustic / highlight wave
  deep: [number, number, number];       // Deep pool shade
  glowRgba: string;                     // Ambient halo
  name: string;
  tagline: string;
}

const THEMES: Record<ProductType, OrbTheme> = {
  studio: {
    // Emerald Green Glow
    primary: [16, 185, 129],      // #10b981
    secondary: [110, 231, 183],   // #6ee7b7
    deep: [4, 120, 87],           // #047857
    glowRgba: "rgba(16, 185, 129, 0.45)",
    name: "Cynbit Studio",
    tagline: "Career & AI Growth Engine",
  },
  tenantease: {
    // Sky Blue Glow
    primary: [2, 132, 199],       // #0284c7
    secondary: [56, 189, 248],    // #38bdf8
    deep: [3, 105, 161],          // #0369a1
    glowRgba: "rgba(2, 132, 199, 0.45)",
    name: "TenantEase",
    tagline: "Smart Property Intelligence",
  },
  revio: {
    // Electric Purple Glow
    primary: [124, 58, 237],      // #7c3aed
    secondary: [192, 132, 252],   // #c084fc
    deep: [109, 40, 217],         // #6d28d9
    glowRgba: "rgba(124, 58, 237, 0.45)",
    name: "Revio",
    tagline: "Reputation Architecture",
  },
};

// Helper: Linear interpolation
function lerp(start: number, end: number, t: number): number {
  return start + (end - start) * t;
}

export default function GlassWaterOrb({
  selectedProduct,
  onSelectProduct,
  className = "",
}: GlassWaterOrbProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  // Animated color state (smooth transitions between green, blue, purple)
  const currentThemeRef = useRef({
    primary: [...THEMES[selectedProduct].primary] as [number, number, number],
    secondary: [...THEMES[selectedProduct].secondary] as [number, number, number],
    deep: [...THEMES[selectedProduct].deep] as [number, number, number],
  });

  const activeTheme = THEMES[selectedProduct];

  // ──────────────────────────────────────────────────────────
  // HTML5 Canvas Procedural Water & Refraction Simulation
  // ──────────────────────────────────────────────────────────
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animationFrameId: number;
    let time = 0;

    // Micro-bubbles rising through liquid
    const bubbles = Array.from({ length: 14 }, () => ({
      x: Math.random() * 260 + 20,
      y: Math.random() * 260 + 20,
      radius: Math.random() * 3 + 1.2,
      speed: Math.random() * 0.6 + 0.3,
      wobbleSpeed: Math.random() * 0.04 + 0.02,
      wobbleAmp: Math.random() * 12 + 4,
      seed: Math.random() * 100,
      alpha: Math.random() * 0.5 + 0.25,
    }));

    const render = () => {
      time += 0.025;
      const width = canvas.width;
      const height = canvas.height;
      const centerX = width / 2;
      const centerY = height / 2;
      const radius = width * 0.44;

      // Smooth color lerp towards target selected product (60fps transition)
      const target = THEMES[selectedProduct];
      const cur = currentThemeRef.current;
      for (let i = 0; i < 3; i++) {
        cur.primary[i] = lerp(cur.primary[i], target.primary[i], 0.06);
        cur.secondary[i] = lerp(cur.secondary[i], target.secondary[i], 0.06);
        cur.deep[i] = lerp(cur.deep[i], target.deep[i], 0.06);
      }

      ctx.clearRect(0, 0, width, height);

      // Save before clipping inside orb sphere
      ctx.save();

      // Spherical circular path for water clipping
      ctx.beginPath();
      ctx.arc(centerX, centerY, radius, 0, Math.PI * 2);
      ctx.clip();

      // 1. Deep Liquid Core Background Gradient
      const baseGrad = ctx.createRadialGradient(
        centerX - radius * 0.3,
        centerY - radius * 0.3,
        radius * 0.1,
        centerX,
        centerY,
        radius
      );
      baseGrad.addColorStop(
        0,
        `rgba(${Math.round(cur.secondary[0])}, ${Math.round(cur.secondary[1])}, ${Math.round(cur.secondary[2])}, 0.55)`
      );
      baseGrad.addColorStop(
        0.5,
        `rgba(${Math.round(cur.primary[0])}, ${Math.round(cur.primary[1])}, ${Math.round(cur.primary[2])}, 0.65)`
      );
      baseGrad.addColorStop(
        1,
        `rgba(${Math.round(cur.deep[0])}, ${Math.round(cur.deep[1])}, ${Math.round(cur.deep[2])}, 0.92)`
      );
      ctx.fillStyle = baseGrad;
      ctx.fillRect(0, 0, width, height);

      // 2. Swirling Water Waves (Layer 1: Back Wave)
      ctx.beginPath();
      ctx.moveTo(0, height);
      for (let x = 0; x <= width; x += 6) {
        const y =
          centerY +
          Math.sin(x * 0.015 + time * 1.2) * 16 +
          Math.cos(x * 0.025 - time * 0.8) * 12 +
          Math.sin(time * 0.5) * 8;
        ctx.lineTo(x, y);
      }
      ctx.lineTo(width, height);
      ctx.closePath();
      ctx.fillStyle = `rgba(${Math.round(cur.deep[0])}, ${Math.round(cur.deep[1])}, ${Math.round(cur.deep[2])}, 0.6)`;
      ctx.fill();

      // 3. Swirling Water Waves (Layer 2: Foreground Luminous Wave)
      ctx.beginPath();
      ctx.moveTo(0, height);
      for (let x = 0; x <= width; x += 5) {
        const y =
          centerY +
          Math.sin(x * 0.022 - time * 1.5) * 18 +
          Math.cos(x * 0.014 + time * 0.9) * 14 -
          Math.cos(time * 0.7) * 10;
        ctx.lineTo(x, y);
      }
      ctx.lineTo(width, height);
      ctx.closePath();
      const waveGrad = ctx.createLinearGradient(0, centerY - 20, 0, height);
      waveGrad.addColorStop(
        0,
        `rgba(${Math.round(cur.secondary[0])}, ${Math.round(cur.secondary[1])}, ${Math.round(cur.secondary[2])}, 0.85)`
      );
      waveGrad.addColorStop(
        1,
        `rgba(${Math.round(cur.primary[0])}, ${Math.round(cur.primary[1])}, ${Math.round(cur.primary[2])}, 0.4)`
      );
      ctx.fillStyle = waveGrad;
      ctx.fill();

      // 4. Rotating Liquid Caustic Rings
      ctx.save();
      ctx.translate(centerX, centerY);
      ctx.rotate(time * 0.4);

      for (let i = 0; i < 3; i++) {
        const ringRadius = radius * (0.35 + i * 0.22);
        const wobble = Math.sin(time * 2 + i * 1.5) * 8;
        ctx.beginPath();
        ctx.ellipse(0, 0, ringRadius + wobble, ringRadius * 0.65 - wobble, (i * Math.PI) / 3, 0, Math.PI * 2);
        ctx.strokeStyle = `rgba(${Math.round(cur.secondary[0])}, ${Math.round(cur.secondary[1])}, ${Math.round(cur.secondary[2])}, ${0.28 - i * 0.06})`;
        ctx.lineWidth = 3 - i * 0.5;
        ctx.stroke();
      }
      ctx.restore();

      // 5. Rising Micro-Bubbles
      bubbles.forEach((b) => {
        b.y -= b.speed;
        if (b.y < centerY - radius * 0.9) {
          b.y = centerY + radius * 0.85;
          b.x = centerX + (Math.random() - 0.5) * radius * 1.4;
        }
        const currentX = b.x + Math.sin(time + b.seed) * b.wobbleAmp;

        // Draw bubble
        ctx.beginPath();
        ctx.arc(currentX, b.y, b.radius, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(255, 255, 255, ${b.alpha})`;
        ctx.fill();

        // Bubble gleam
        ctx.beginPath();
        ctx.arc(currentX - b.radius * 0.3, b.y - b.radius * 0.3, b.radius * 0.35, 0, Math.PI * 2);
        ctx.fillStyle = "rgba(255, 255, 255, 0.9)";
        ctx.fill();
      });

      // 6. Spherical Inner Shadow (Deep 3D Volume)
      const innerShadow = ctx.createRadialGradient(
        centerX,
        centerY,
        radius * 0.65,
        centerX,
        centerY,
        radius
      );
      innerShadow.addColorStop(0, "rgba(0, 0, 0, 0)");
      innerShadow.addColorStop(0.8, "rgba(0, 0, 0, 0.25)");
      innerShadow.addColorStop(1, "rgba(0, 0, 0, 0.65)");
      ctx.fillStyle = innerShadow;
      ctx.fillRect(0, 0, width, height);

      // Restore clipping
      ctx.restore();

      animationFrameId = requestAnimationFrame(render);
    };

    render();

    return () => {
      cancelAnimationFrame(animationFrameId);
    };
  }, [selectedProduct]);

  return (
    <div
      className={`relative flex flex-col items-center justify-center select-none ${className}`}
    >
      {/* ──────────────────────────────────────────────────────────
          Ambient Backdrop Glow (Dynamically transitions color)
         ────────────────────────────────────────────────────────── */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute w-[360px] h-[360px] sm:w-[420px] sm:h-[420px] rounded-full transition-all duration-700 ease-out"
        style={{
          background: `radial-gradient(circle, ${activeTheme.glowRgba} 0%, rgba(255,255,255,0.05) 55%, transparent 72%)`,
          filter: "blur(48px)",
          transform: "scale(1.1)",
        }}
      />

      {/* ──────────────────────────────────────────────────────────
          The Morphing Rotating Glass Water Orb
         ────────────────────────────────────────────────────────── */}
      <div className="relative w-64 h-64 sm:w-72 sm:h-72 md:w-80 md:h-80 flex items-center justify-center">
        {/* Outer Liquid Morph Container (Simulates Zero-G Water Surface Tension) */}
        <div
          className="relative w-full h-full p-2"
          style={{
            animation: "liquid-morph 11s ease-in-out infinite, float-slow 6s ease-in-out infinite",
          }}
        >
          {/* Chromatic Prism Rainbow Rim (Exact Match to User Reference Screenshot) */}
          <div
            className="absolute inset-0 rounded-full pointer-events-none opacity-85"
            style={{
              background:
                "conic-gradient(from 120deg, #38bdf8 0deg, #a855f7 70deg, #ec4899 140deg, #f59e0b 210deg, #10b981 280deg, #38bdf8 360deg)",
              filter: "blur(2.5px)",
              maskImage: "radial-gradient(circle, transparent 65%, black 72%, transparent 74%)",
              WebkitMaskImage: "radial-gradient(circle, transparent 65%, black 72%, transparent 74%)",
              animation: "orb-spin-slow 20s linear infinite",
            }}
          />

          {/* 3D Glass Shell Frame */}
          <div
            className="relative w-full h-full rounded-full overflow-hidden shadow-[0_20px_50px_rgba(0,0,0,0.22)] border border-white/60 backdrop-blur-md"
            style={{
              boxShadow: `
                inset 0 0 35px rgba(255, 255, 255, 0.75),
                inset 10px 10px 30px rgba(255, 255, 255, 0.65),
                inset -12px -12px 35px rgba(0, 0, 0, 0.4),
                0 25px 60px ${activeTheme.glowRgba}
              `,
            }}
          >
            {/* HTML5 Canvas with Swirling Water Dynamics */}
            <canvas
              ref={canvasRef}
              width={320}
              height={320}
              className="w-full h-full block"
            />

            {/* Rotating Glass Surface Caustic Reflection Layer */}
            <div
              className="pointer-events-none absolute inset-0 opacity-40 mix-blend-overlay"
              style={{
                background:
                  "radial-gradient(ellipse at 35% 25%, rgba(255,255,255,0.9) 0%, transparent 50%), radial-gradient(ellipse at 70% 80%, rgba(255,255,255,0.6) 0%, transparent 40%)",
                animation: "orb-spin-slow 16s linear infinite reverse",
              }}
            />

            {/* Upper Glass Specular Crescent (Realistic Gloss Highlight) */}
            <div
              className="pointer-events-none absolute top-3 left-6 w-36 h-20 sm:w-44 sm:h-24 rounded-[100%] -rotate-35"
              style={{
                background:
                  "radial-gradient(ellipse at center, rgba(255,255,255,0.95) 0%, rgba(255,255,255,0.4) 40%, transparent 75%)",
                filter: "blur(1.5px)",
              }}
            />

            {/* Bottom-Right Secondary Rim Fresnel Reflection */}
            <div
              className="pointer-events-none absolute bottom-4 right-6 w-28 h-14 rounded-[100%] rotate-45"
              style={{
                background:
                  "radial-gradient(ellipse at center, rgba(255,255,255,0.7) 0%, rgba(255,255,255,0.2) 50%, transparent 80%)",
                filter: "blur(2px)",
              }}
            />

            {/* Pinpoint Specular Light Sparkle */}
            <div className="pointer-events-none absolute top-10 left-14 w-3.5 h-3.5 rounded-full bg-white shadow-[0_0_12px_4px_rgba(255,255,255,0.9)]" />
          </div>
        </div>

        {/* Liquid Drop Shadow on Pedestal Floor */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-5 left-1/2 -translate-x-1/2 w-48 h-6 rounded-full"
          style={{
            background: `radial-gradient(ellipse, ${activeTheme.glowRgba} 0%, rgba(0,0,0,0.18) 40%, transparent 75%)`,
            filter: "blur(6px)",
            transform: "scale(1.1)",
          }}
        />
      </div>

      {/* ──────────────────────────────────────────────────────────
          Interactive Status Pill & Node Info
         ────────────────────────────────────────────────────────── */}
      <div className="mt-8 text-center">
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/90 border border-black/5 shadow-xs backdrop-blur-md">
          <span
            className="w-2 h-2 rounded-full animate-ping"
            style={{
              backgroundColor: `rgb(${activeTheme.primary.join(",")})`,
            }}
          />
          <span className="text-[10px] font-mono font-bold tracking-[0.16em] uppercase text-stone-800">
            {activeTheme.name}
          </span>
        </div>

        <p className="font-editorial-serif italic text-base sm:text-lg text-stone-700 mt-2">
          “{activeTheme.tagline}”
        </p>

        {/* Quick Product Color Switcher Pills (Optional Interactive Trigger) */}
        {onSelectProduct && (
          <div className="flex items-center justify-center gap-2 mt-3">
            {(["studio", "tenantease", "revio"] as ProductType[]).map((tab) => {
              const isSelected = selectedProduct === tab;
              const tabTheme = THEMES[tab];
              return (
                <button
                  key={tab}
                  type="button"
                  onClick={() => onSelectProduct(tab)}
                  className={`w-5 h-5 rounded-full transition-all duration-300 relative flex items-center justify-center ${
                    isSelected
                      ? "ring-2 ring-offset-2 scale-110 shadow-xs"
                      : "opacity-60 hover:opacity-100 scale-95"
                  }`}
                  style={{
                    backgroundColor: `rgb(${tabTheme.primary.join(",")})`,
                    boxShadow: isSelected
                      ? `0 0 0 2px #ffffff, 0 0 0 4px rgb(${tabTheme.primary.join(",")})`
                      : undefined,
                  }}
                  title={`Switch to ${tabTheme.name}`}
                  aria-label={`Switch to ${tabTheme.name}`}
                >
                  {isSelected && (
                    <span className="w-1.5 h-1.5 rounded-full bg-white shadow-xs" />
                  )}
                </button>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
