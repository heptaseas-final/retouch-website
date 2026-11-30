import type { CSSProperties } from "react";
import type { SiteAsset } from "../siteAssets";
import usePrefersReducedMotion from "../usePrefersReducedMotion";

/**
 * Draws one entry from src/siteAssets.ts.
 *
 * - `src: null`  → a dashed placeholder at the exact aspect ratio, showing the
 *                  label and the path where the real file should go.
 * - image        → a lazy-loaded <img>.
 * - video        → a muted looping clip that autoplays, unless the visitor
 *                  prefers reduced motion (then it is paused with controls).
 *
 * The slot always reserves its aspect ratio, so swapping the placeholder for
 * the real file never makes the layout jump.
 */
type Props = {
  asset: SiteAsset;
  className?: string;
  /** Load immediately (use for the hero only). */
  eager?: boolean;
};

export default function AssetSlot({ asset, className = "", eager = false }: Props) {
  const reducedMotion = usePrefersReducedMotion();
  // Placeholders and clips use the ratio from siteAssets.ts. A real image uses
  // its own natural shape ("auto"), falling back to that ratio only while it
  // loads, so an export with a slightly different size is never letterboxed
  // (which would shift anything positioned on top of it, like the ticket badge).
  const style = {
    aspectRatio: asset.src && asset.kind !== "video" ? `auto ${asset.ratio}` : asset.ratio,
  } as CSSProperties;
  const decorative = asset.alt === "";
  const classes = `asset-slot ${className}`.trim();

  if (!asset.src) {
    return (
      <div
        className={`${classes} asset-placeholder`}
        style={style}
        data-asset-path={asset.path}
        {...(decorative
          ? { "aria-hidden": true }
          : { role: "img", "aria-label": asset.alt })}
      >
        <span className="asset-placeholder-label">{asset.label}</span>
        <code className="asset-placeholder-path">{asset.path}</code>
      </div>
    );
  }

  if (asset.kind === "video") {
    return (
      <video
        className={classes}
        style={style}
        src={asset.src}
        aria-label={decorative ? undefined : asset.alt}
        aria-hidden={decorative || undefined}
        autoPlay={!reducedMotion}
        controls={reducedMotion}
        loop
        muted
        playsInline
        preload="metadata"
      />
    );
  }

  return (
    <img
      className={classes}
      style={style}
      src={asset.src}
      alt={asset.alt}
      loading={eager ? "eager" : "lazy"}
      decoding="async"
    />
  );
}