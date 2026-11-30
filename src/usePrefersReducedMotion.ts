import { useEffect, useState } from "react";

const motionQuery = "(prefers-reduced-motion: reduce)";

/**
 * True when the visitor has asked the OS for reduced motion. Initialised from
 * the live media query so the first render already has the right answer.
 * Shared by AssetSlot (pauses clips) and AmbientGlow (freezes the blobs).
 */
export default function usePrefersReducedMotion() {
  const [reduced, setReduced] = useState(
    () => window.matchMedia(motionQuery).matches,
  );

  useEffect(() => {
    const query = window.matchMedia(motionQuery);
    const onChange = (event: MediaQueryListEvent) => setReduced(event.matches);
    query.addEventListener("change", onChange);
    return () => query.removeEventListener("change", onChange);
  }, []);

  return reduced;
}
