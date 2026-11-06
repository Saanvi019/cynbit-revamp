"use client";

import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import { gsap, ScrollTrigger } from "@/lib/gsap";
import ProductCard from "./ProductCard";
import ScheduleDemoCard from "./ScheduleDemoCard";
import { Product } from "@/types/products";

interface ProductScrollProps {
  products: Product[];
}

export default function ProductScroll({ products }: ProductScrollProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const cardsWrapperRef = useRef<HTMLDivElement>(null);
  const cardRefs = useRef<(HTMLDivElement | null)[]>([]);
  const glowCircleRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const prefersReducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
      ).matches;

      const isMobile = window.innerWidth < 768;
      const isTablet = window.innerWidth >= 768 && window.innerWidth < 1024;

      // 3D rotation and vertical offset values tuned per device
      const liftRotateX = prefersReducedMotion ? 0 : isMobile ? 12 : 24;
      const yOffset = isMobile ? 20 : isTablet ? 30 : 38;

      const cards = cardRefs.current.filter(Boolean) as HTMLDivElement[];
      if (cards.length < 4) return;

      // ──────────────────────────────────────────────────────────
      // 1. INITIAL 4-TIER PHYSICAL STACK
      // Strict Z-depth separation prevents any layer intersecting or clipping
      // ──────────────────────────────────────────────────────────
      gsap.set(cards[0], {
        y: 0,
        z: 0,
        scale: 1,
        rotateX: 0,
        opacity: 1,
        zIndex: 40,
        transformOrigin: "center top",
        force3D: true,
      });

      gsap.set(cards[1], {
        y: yOffset,
        z: -40,
        scale: 0.96,
        rotateX: 0, // Flat resting state to prevent 3D clipping
        opacity: 1,
        zIndex: 30,
        transformOrigin: "center top",
        force3D: true,
      });

      gsap.set(cards[2], {
        y: yOffset * 2,
        z: -80,
        scale: 0.92,
        rotateX: 0, // Flat resting state
        opacity: 1,
        zIndex: 20,
        transformOrigin: "center top",
        force3D: true,
      });

      // Card 3: Schedule a Demo (Starts hidden deep below until circle expands)
      gsap.set(cards[3], {
        y: isMobile ? 120 : 180,
        z: -60,
        scale: 0.90,
        rotateX: 0,
        opacity: 0,
        pointerEvents: "none",
        zIndex: 50,
        transformOrigin: "center top",
        force3D: true,
      });

      // Glowing Teal Circle (Initial compact state in center, hidden until Revio slides up)
      if (glowCircleRef.current) {
        gsap.set(glowCircleRef.current, {
          xPercent: -50,
          yPercent: -50,
          opacity: 0,
          scale: 0.6,
          transformOrigin: "50% 50%",
          force3D: true,
        });
      }

      // ──────────────────────────────────────────────────────────
      // 2. SCROLL-DRIVEN TIMELINE
      // Calibrated with a calm, deliberate scroll pace (6600px track)
      // ──────────────────────────────────────────────────────────
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top top",
          end: "+=6600",
          pin: true,
          scrub: 0.6,
          anticipatePin: 1,
          invalidateOnRefresh: true,
        },
      });

      // Initial reading pause on Card 0 (Cynbit Studio) so it doesn't immediately slide away
      tl.to({}, { duration: 0.5 });

      // ──────────────────────────────────────────────────────────
      // TRANSITION 1: Card 0 (Studio) -> Card 1 (TenantEase)
      // Slower, graceful 3D sliding transition
      // ──────────────────────────────────────────────────────────
      tl.addLabel("transition1")
        .to(
          cards[0],
          {
            yPercent: -135,
            z: 50,
            rotateX: liftRotateX,
            scale: 0.92,
            opacity: 1,
            ease: "power1.inOut",
            duration: 2.2, // Slower, clearly visible movement
          },
          "transition1"
        )
        .to(
          cards[1],
          {
            y: 0,
            z: 0,
            scale: 1,
            rotateX: 0,
            opacity: 1,
            zIndex: 40,
            ease: "power1.out",
            duration: 2.2,
          },
          "transition1"
        )
        .to(
          cards[2],
          {
            y: yOffset,
            z: -40,
            scale: 0.96,
            rotateX: 0,
            opacity: 1,
            zIndex: 30,
            ease: "power1.out",
            duration: 2.2,
          },
          "transition1"
        );

      // Comfortable reading plateau on Card 1 (TenantEase)
      tl.to({}, { duration: 0.8 });

      // ──────────────────────────────────────────────────────────
      // TRANSITION 2: Card 1 (TenantEase) -> Card 2 (Revio)
      // Slower, graceful 3D sliding transition
      // ──────────────────────────────────────────────────────────
      tl.addLabel("transition2")
        .to(
          cards[1],
          {
            yPercent: -135,
            z: 50,
            rotateX: liftRotateX,
            scale: 0.92,
            opacity: 1,
            ease: "power1.inOut",
            duration: 2.2, // Slower, clearly visible movement
          },
          "transition2"
        )
        .to(
          cards[2],
          {
            y: 0,
            z: 0,
            scale: 1,
            rotateX: 0,
            opacity: 1,
            zIndex: 40,
            ease: "power1.out",
            duration: 2.2,
          },
          "transition2"
        );

      // Comfortable reading plateau on Card 2 (Revio)
      tl.to({}, { duration: 0.8 });

      // ──────────────────────────────────────────────────────────
      // 3-STAGE FINALE FOR DEMO CARD:
      //
      // STAGE 1: Revio slides up slowly -> reveals ONLY the compact glowing teal circle
      // STAGE 2: Circle expands UNIFORMLY at each scroll across 3 distinct scrolls
      // STAGE 3: Immediately after the 3 scrolls, the translucent "Book A Demo" card appears
      // ──────────────────────────────────────────────────────────

      // ──── STAGE 1: Revio Slides Up Slowly & Only The Compact Glowing Circle Appears ────
      tl.addLabel("stage1_revio_slides_up")
        .to(
          cards[2],
          {
            yPercent: -135,
            z: 50,
            rotateX: liftRotateX,
            scale: 0.92,
            opacity: 1,
            ease: "power1.inOut",
            duration: 2.2, // Slower, deliberate exit
          },
          "stage1_revio_slides_up"
        );

      if (glowCircleRef.current) {
        tl.to(
          glowCircleRef.current,
          {
            opacity: 1,
            scale: 1.0, // Rests as the standalone glowing circle
            ease: "power1.out",
            duration: 1.2,
          },
          "stage1_revio_slides_up+=0.4"
        );
      }

      // Plateau: User clearly observes the standalone glowing circle in the center
      tl.to({}, { duration: 0.4 });

      // ──── STAGE 2: Uniform 3-Scroll Expansion (Contained Circular Aura) ────
      tl.addLabel("stage2_circle_expands");
      if (glowCircleRef.current) {
        tl.to(
          glowCircleRef.current,
          {
            scale: isMobile ? 1.7 : 2.2, // Contained circular aura around the card, doesn't flood the page
            opacity: 0.9,
            ease: "none", // Strictly linear & uniform increase at each scroll notch
            duration: 2.4, // Calibrated distance spanning exactly 3 uniform scrolls
          },
          "stage2_circle_expands"
        );
      }

      // ──── STAGE 3: After the 3 Scrolls -> Translucent Demo Card Glides Up Smoothly ────
      tl.addLabel("stage3_demo_card_appears")
        .to(
          cards[3],
          {
            opacity: 1,
            y: 0,
            z: 0,
            scale: 1,
            rotateX: 0,
            pointerEvents: "auto",
            ease: "power2.out",
            duration: 1.4,
          },
          "stage3_demo_card_appears"
        );

      return () => {
        ScrollTrigger.getAll().forEach((trigger) => trigger.kill());
      };
    },
    { scope: containerRef }
  );

  return (
    <div
      ref={containerRef}
      className="relative w-full min-h-screen flex flex-col items-center justify-center overflow-hidden pt-28 sm:pt-32 md:pt-36 pb-10 sm:pb-14 md:pb-16"
      style={{
        perspective: "1400px",
        perspectiveOrigin: "center 42%",
      }}
    >
      {/* Standalone Luminous Glowing Teal Circle (Contained Circular Aura around Demo Card) */}
      <div
        ref={glowCircleRef}
        aria-hidden="true"
        className="pointer-events-none absolute top-[52%] sm:top-[53%] md:top-[54%] left-1/2 will-change-transform z-0 flex items-center justify-center"
        style={{
          width: "400px",
          height: "400px",
          opacity: 0,
        }}
      >
        {/* Outer diffused halo - contained falloff that stays circular */}
        <div
          className="absolute inset-[-20px] rounded-full"
          style={{
            background:
              "radial-gradient(circle, rgba(13, 148, 136, 0.40) 0%, rgba(20, 184, 166, 0.22) 40%, rgba(94, 234, 212, 0.08) 58%, transparent 72%)",
            filter: "blur(36px)",
          }}
        />
        {/* Core luminous teal aura with deep Cynbit center */}
        <div
          className="relative w-full h-full rounded-full"
          style={{
            background:
              "radial-gradient(circle at 45% 45%, rgba(0, 78, 84, 0.95) 0%, rgba(0, 96, 103, 0.85) 30%, rgba(13, 148, 136, 0.55) 55%, rgba(45, 212, 191, 0.18) 70%, transparent 82%)",
            filter: "blur(24px)",
          }}
        />
        {/* High-intensity dense center core */}
        <div
          className="absolute w-2/5 h-2/5 rounded-full"
          style={{
            background:
              "radial-gradient(circle at 45% 45%, rgba(0, 60, 65, 1) 0%, rgba(0, 96, 103, 0.9) 60%, transparent 85%)",
            filter: "blur(12px)",
          }}
        />
      </div>

      {/* 3D Stacked Cards Stage (Holding the 3 Products + Schedule a Demo Card) */}
      <div
        ref={cardsWrapperRef}
        className="relative w-full max-w-7xl lg:max-w-[1340px] mx-auto px-4 sm:px-6 lg:px-8 min-h-[520px] md:min-h-[560px] flex items-center justify-center z-10"
        style={{ transformStyle: "preserve-3d" }}
      >
        {/* The 3 Product Cards */}
        {products.map((product, index) => (
          <div
            key={product.id}
            ref={(el) => {
              cardRefs.current[index] = el;
            }}
            className="absolute inset-x-4 sm:inset-x-6 lg:inset-x-8 top-0 will-change-transform"
            style={{
              transformStyle: "preserve-3d",
              backfaceVisibility: "hidden",
            }}
          >
            <ProductCard product={product} />
          </div>
        ))}

        {/* Card 4: Translucent Schedule A Demo (Offset to match visual center of product deck & clear navbar) */}
        <div
          ref={(el) => {
            cardRefs.current[3] = el;
          }}
          className="absolute inset-x-4 sm:inset-x-6 lg:inset-x-8 top-6 sm:top-8 md:top-12 will-change-transform flex items-center justify-center pointer-events-none"
          style={{
            transformStyle: "preserve-3d",
            backfaceVisibility: "hidden",
          }}
        >
          <ScheduleDemoCard />
        </div>
      </div>
    </div>
  );
}
