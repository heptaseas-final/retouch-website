import { useEffect, useRef } from "react";
import usePrefersReducedMotion from "../usePrefersReducedMotion";

/**
 * The soft plum glow on the left and right edges of the landing page.
 *
 * A fixed layer behind all content holds three blurred blobs. On scroll the
 * component writes three CSS variables onto that layer, and styles.css turns
 * them into movement:
 *
 *   --glow-p     0 → 1   progress from the top of the page to the ticket
 *   --glow-sway -1 → 1   a slow side-to-side wave over the same distance
 *   --glow-fade  1 → 0   fades the whole layer out once the ticket is passed
 *
 * Writing variables straight onto the DOM node (instead of React state) means
 * scrolling never re-renders anything, and requestAnimationFrame caps the
 * work at one update per frame. The CSS `transition` on the blobs adds a
 * little lag, so the motion feels floaty rather than glued to the scrollbar.
 *
 * With reduced motion on, the blobs stay put (only the fade still applies).
 */
type Props = {
  /** id of the element where the animation should finish (the ticket). */
  endId?: string;
};

export default function AmbientGlow({ endId = "try-it" }: Props) {
  const layerRef = useRef<HTMLDivElement>(null);
  const reducedMotion = usePrefersReducedMotion();

  useEffect(() => {
    const layer = layerRef.current;
    if (!layer) return;

    let frame = 0;
    let endY = 1;

    /** Scroll position at which the ticket sits in the middle of the screen. */
    const measure = () => {
      const end = document.getElementById(endId);
      const top = end
        ? end.getBoundingClientRect().top + window.scrollY
        : document.documentElement.scrollHeight;
      endY = Math.max(1, top - window.innerHeight * 0.5);
    };

    const update = () => {
      frame = 0;
      const y = window.scrollY;
      const p = Math.min(1, Math.max(0, y / endY));
      const sway = Math.sin(p * Math.PI * 3);
      const past = Math.max(0, y - endY);
      const fade = 1 - Math.min(1, past / (window.innerHeight * 0.6));

      layer.style.setProperty("--glow-p", p.toFixed(4));
      layer.style.setProperty("--glow-sway", sway.toFixed(4));
      layer.style.setProperty("--glow-fade", fade.toFixed(3));
    };

    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    const onResize = () => {
      measure();
      onScroll();
    };

    measure();
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onResize);

    // Images and fonts that load late change the page height, and with it
    // where the ticket sits, so re-measure whenever the body resizes.
    const observer = new ResizeObserver(onResize);
    observer.observe(document.body);

    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onResize);
      observer.disconnect();
    };
  }, [endId]);

  return (
    <div
      ref={layerRef}
      className={`ambient-glow${reducedMotion ? " is-static" : ""}`}
      aria-hidden="true"
    >
      <span className="glow glow-left" />
      <span className="glow glow-right" />
      <span className="glow glow-left-low" />
    </div>
  );
}
