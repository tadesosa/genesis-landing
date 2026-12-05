const REDUCED_MOTION_QUERY = "(prefers-reduced-motion: reduce)";

/** `true` si la persona pidió reducir el movimiento en su sistema operativo. Solo en el navegador. */
export function prefersReducedMotion() {
  return typeof window !== "undefined" && window.matchMedia(REDUCED_MOTION_QUERY).matches;
}
