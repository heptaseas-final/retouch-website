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
    src: "src/assets/hero-phones.mp4",
    alt: "Two iPhones running Re-touch: one zoomed in on an eye, one replaying a full-length outfit check.",
    ratio: "520 / 450",
    label: "Hero: 2 HP miring (1 gambar gabungan)",
    path: "src/assets/hero-phones.mp4",
  },

  /* ---- Hook ------------------------------------------------------------ */
  hookHandMirror: {
    src: "src/assets/hook-hand-mirror.png",
    alt: "",
    ratio: "485 / 520",
    label: "Ilustrasi cermin tangan pink (sudah miring, PNG transparan)",
    path: "src/assets/hook-hand-mirror.png",
  },
  hookPhone: {
    src: "src/assets/hook-phone-lockscreen.png",
    alt: "An iPhone lock screen showing 9:41.",
    ratio: PHONE_RATIO,
    label: "HP lock screen (tegak, PNG transparan)",
    path: "src/assets/hook-phone-lockscreen.png",
  },

  /* ---- Features (zig-zag) ---------------------------------------------- */
  featureAutoZoom: {
    src: "src/assets/feature-auto-zoom.mp4",
    kind: "video",
    alt: "Re-touch zoomed in on an eye as a finger comes close to it.",
    ratio: PHONE_RATIO,
    label: "Auto Zoom: mockup HP (tegak)",
    path: "src/assets/feature-auto-zoom.mp4",
  },
  featureAutoLight: {
    src: "src/assets/feature-auto-light.mp4",
    alt: "Re-touch with a white glow around a close-up of an eye being lined.",
    ratio: PHONE_RATIO,
    label: "Auto Light: mockup HP (tegak)",
    path: "src/assets/feature-auto-light.mp4",
  },
  featureSteadyView: {
    src: "src/assets/feature-steady-view.mp4",
    kind: "video",
    alt: "A hand holding a phone running Re-touch steady inside a moving car.",
    ratio: "5 / 3",
    label: "Steady View: foto/video preview kamera (landscape, tanpa bubble teks)",
    path: "src/assets/feature-steady-view.mp4",
  },
  featureOverallCheck: {
    src: "src/assets/feature-overall-check.mp4",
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
    src: "src/assets/ribbon-smooth-zoom.png",
    alt: "",
    ratio: "1667 / 180",
    label: "Divider pita teks miring (2 pita bersilang, full width)",
    path: "src/assets/ribbon-smooth-zoom.png",
  },
  ticketTryIt: {
    src: "src/assets/ticket-try-it.png",
    alt: "",
    ratio: "1130 / 330",
    label: "Tiket “Try it on your own face” (tegak, TANPA badge App Store)",
    path: "src/assets/ticket-try-it.png",
  },

  /* ---- Team ------------------------------------------------------------ */
  teamLidia: {
    src: "src/assets/lidia.png",
    alt: "", // decorative: the name is printed on the card
    ratio: "4 / 5",
    path: "src/assets/Lidia.png",
  },
  teamAzka: {
    src: "src/assets/Azka.png",
    alt: "", // decorative: the name is printed on the card
    ratio: "4 / 5",
    path: "src/assets/Azka.png",
  },
  teamDavin: {
    src: "src/assets/Davin.png",
     // decorative: the name is printed on the card
    ratio: "4 / 5",
    path: "src/assets/Davin.png",
  },
  teamAlif: {
    src: "src/assets/Alif.png",
    alt: "", // decorative: the name is printed on the card
    ratio: "4 / 5",
    path: "src/assets/Alif.png",
  },
  teamGabriella: {
    src: "src/assets/Gaby.png",
    alt: "", // decorative: the name is printed on the card
    ratio: "4 / 5",
    path: "src/assets/Gaby.png",
  },
  teamNaila: {
    src: "src/assets/Nayla.png",
    alt: "", // decorative: the name is printed on the card
    ratio: "4 / 5",
    path: "src/assets/Nayla.png",
  },
} satisfies Record<SiteAsset>;

export type SiteAssetKey = keyof typeof siteAssets;
