import Lenis from "lenis";

/**
 * Optional smooth scrolling initialization using Lenis.
 * Kept optional to prevent conflicts with custom scroll triggers.
 */
export function initLenis(): Lenis | null {
  if (typeof window === "undefined") return null;

  const lenis = new Lenis({
    autoRaf: true,
  });

  return lenis;
}

