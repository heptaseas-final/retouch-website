import heroPhonesSrc from "./assets/hero-phones.mp4";
import hookHandMirrorSrc from "./assets/hook-hand-mirror.png";
import hookPhoneLockscreenSrc from "./assets/hook-phone-lockscreen.png";
import featureAutoZoomSrc from "./assets/feature-auto-zoom.mp4";
import featureAutoLightSrc from "./assets/feature-auto-light.mp4";
import featureSteadyViewSrc from "./assets/feature-steady-view.mp4";
import featureOverallCheckSrc from "./assets/feature-overall-check.mp4";
import ribbonSmoothZoomSrc from "./assets/ribbon-smooth-zoom.png";
import ticketTryItSrc from "./assets/ticket-try-it.png";
import lidiaSrc from "./assets/Lidia.png";
import azkaSrc from "./assets/Azka.png";
import davinSrc from "./assets/Davin.png";
import alifSrc from "./assets/Alif.png";
import gabySrc from "./assets/Gaby.png";
import naylaSrc from "./assets/Nayla.png";

/**
 * Every image, illustration and clip on the landing page, in one place.
 *
 * Each entry starts with `src: null`, which makes <AssetSlot> draw a dashed
 * placeholder at the right aspect ratio, labelled with the file it expects.
 * The layout is already final, so the page looks "finished but empty" until
 * the real files arrive.
 *
 * TO SWAP IN A REAL ASSET (one entry at a time):
 *   1. Export the file from Figma and save it at the `path` shown below
 *      (all of them live in src/assets/landing/).
 *   2. Uncomment the matching import line at the top of this file.
 *   3. Replace `src: null` with the imported name, e.g. `src: heroPhones`.
 *   4. If your export has a different shape, update `ratio` to its
 *      width / height so the slot never crops or stretches it.
 *
 * Nothing in Home.tsx or styles.css has to change.
 */


export type SiteAsset = {
  /** The imported file, or null while the placeholder is showing. */
  src: string | null;
  /** Defaults to "image". Use "video" for .mp4 / .webm clips. */
  kind?: "image" | "video";
  /** Alt text, also read out for the placeholder. Empty = decorative. */
  alt: string;
  /** CSS aspect-ratio, width / height of the exported file. */
  ratio: string;
  /** Short name printed inside the placeholder. */
  label: string;
  /** Where the real file should be saved. Printed inside the placeholder. */
  path: string;
};

/** Upright iPhone mockup. CSS rotates it, so export the phone NOT tilted. */
const PHONE_RATIO = "9 / 18.6";

export const siteAssets = {
  /* ---- Hero ------------------------------------------------------------ */
  heroPhones: {
    src: heroPhonesSrc,
    kind: "video",
    alt: "Two iPhones running Re-touch: one zoomed in on an eye, one replaying a full-length outfit check.",
    ratio: "520 / 450",
    label: "Hero: 2 HP miring (1 gambar gabungan)",
    path: "src/assets/hero-phones.mp4",
  },

  /* ---- Hook ------------------------------------------------------------ */
  hookHandMirror: {
    src: hookHandMirrorSrc,
    alt: "",
    ratio: "485 / 520",
    label: "Ilustrasi cermin tangan pink (sudah miring, PNG transparan)",
    path: "src/assets/hook-hand-mirror.png",
  },
  hookPhone: {
    src: hookPhoneLockscreenSrc,
    alt: "An iPhone lock screen showing 9:41.",
    ratio: PHONE_RATIO,
    label: "HP lock screen (tegak, PNG transparan)",
    path: "src/assets/hook-phone-lockscreen.png",
  },

  /* ---- Features (zig-zag) ---------------------------------------------- */
  featureAutoZoom: {
    src: featureAutoZoomSrc,
    kind: "video",
    alt: "Re-touch zoomed in on an eye as a finger comes close to it.",
    ratio: PHONE_RATIO,
    label: "Auto Zoom: mockup HP (tegak)",
    path: "src/assets/feature-auto-zoom.mp4",
  },
  featureAutoLight: {
    src: featureAutoLightSrc,
    kind: "video",
    alt: "Re-touch with a white glow around a close-up of an eye being lined.",
    ratio: PHONE_RATIO,
    label: "Auto Light: mockup HP (tegak)",
    path: "src/assets/feature-auto-light.mp4",
  },
  featureSteadyView: {
    src: featureSteadyViewSrc,
    kind: "video",
    alt: "A hand holding a phone running Re-touch steady inside a moving car.",
    ratio: "5 / 3",
    label: "Steady View: foto/video preview kamera (landscape, tanpa bubble teks)",
    path: "src/assets/feature-steady-view.mp4",
  },
  featureOverallCheck: {
    src: featureOverallCheckSrc,
    kind: "video",
    alt: "Re-touch replaying a full-face check with Delete and Save buttons.",
    ratio: PHONE_RATIO,
    label: "Overall Check: mockup HP (tegak)",
    path: "src/assets/feature-overall-check.mp4",
  },
  featureLockWidget: {
    src: null,
    alt: "Re-touch opened from the lock screen widget, showing a replay.",
    ratio: PHONE_RATIO,
    label: "Lock Screen Widget: mockup HP (tegak)",
    path: "src/assets/landing/feature-lock-widget.png",
  },

  /* ---- Divider + ticket -------------------------------------------------- */
  ribbonSmoothZoom: {
    src: ribbonSmoothZoomSrc,
    alt: "",
    ratio: "1667 / 180",
    label: "Divider pita teks miring (2 pita bersilang, full width)",
    path: "src/assets/ribbon-smooth-zoom.png",
  },
  ticketTryIt: {
    src: ticketTryItSrc,
    alt: "",
    ratio: "1130 / 330",
    label: "Tiket “Try it on your own face” (tegak, TANPA badge App Store)",
    path: "src/assets/ticket-try-it.png",
  },

  /* ---- Team ------------------------------------------------------------ */
  teamLidia: {
    src: lidiaSrc,
    alt: "", // decorative: the name is printed on the card
    ratio: "4 / 5",
    label: "Team: Lidia",
    path: "src/assets/Lidia.png",
  },
  teamAzka: {
    src: azkaSrc,
    alt: "", // decorative: the name is printed on the card
    ratio: "4 / 5",
    label: "Team: Azka",
    path: "src/assets/Azka.png",
  },
  teamDavin: {
    src: davinSrc,
    alt: "", // decorative: the name is printed on the card
    ratio: "4 / 5",
    label: "Team: Davin",
    path: "src/assets/Davin.png",
  },
  teamAlif: {
    src: alifSrc,
    alt: "", // decorative: the name is printed on the card
    ratio: "4 / 5",
    label: "Team: Alif",
    path: "src/assets/Alif.png",
  },
  teamGabriella: {
    src: gabySrc,
    alt: "", // decorative: the name is printed on the card
    ratio: "4 / 5",
    label: "Team: Gabriella",
    path: "src/assets/Gaby.png",
  },
  teamNaila: {
    src: naylaSrc,
    alt: "", // decorative: the name is printed on the card
    ratio: "4 / 5",
    label: "Team: Naila",
    path: "src/assets/Nayla.png",
  },
} satisfies Record<string, SiteAsset>;

export type SiteAssetKey = keyof typeof siteAssets;