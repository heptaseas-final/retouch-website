// /**
//  * Every piece of page copy and every media reference lives here, so swapping a
//  * clip or rewording a caption never means touching a component.
//  *
//  * The clips are code-generated artwork, not recordings of a real person, so
//  * there is no likeness to clear before publishing them.
//  *
//  * To swap a clip: drop the new file into src/assets/ and change the import.
//  * To fill the one remaining gap, replace the `missing` entry on the shade
//  * feature with { kind: "video" | "image", src: <import>, alt: "..." }.
//  * Nothing else needs to change.
//  */

// import zoomEyeLoop from "./assets/zoom-eye-loop.mp4";
// import zoomHeadTurnLoop from "./assets/zoom-head-turn-loop.mp4";
// import autoLightLoop from "./assets/auto-light-loop.mp4";

// export type Media =
//   | { kind: "video"; src: string; poster?: string; alt: string }
//   | { kind: "image"; src: string; alt: string }
//   | { kind: "missing"; label: string; note: string };

// export const hero = {
//   headline: "Turn your phone into a real mirror with Re-touch.",
//   description:
//     "An ergonomic beauty mirror for on-the-go makeup, with gesture zoom, auto lighting, and no beauty filter, so your blush never goes invisible again.",
//   cta: "Try Re-touch",
//   media: {
//     kind: "video",
//     src: zoomEyeLoop,
//     alt: "An illustrated face with a brush coming near one eye, and the mirror view zooming to it.",
//   } satisfies Media,
//   secondaryMedia: {
//     kind: "video",
//     src: zoomHeadTurnLoop,
//     alt: "An illustrated face turning, with the mirror view following to that side.",
//   } satisfies Media,
// };

// export const hook = {
//   question: "What if you forgot your mirror?",
//   answer: "Anywhere, anytime. Your phone is already your mirror.",
// };

// export type Feature = {
//   id: string;
//   label: string;
//   caption: string;
//   media: Media;
//   /** "card" for clips that already show a phone in a scene. */
//   frame?: "phone" | "card";
// };

// export const features: Feature[] = [
//   {
//     id: "zoom",
//     label: "Zoom",
//     caption: "Hold the brush near your eye. Re-touch zooms in for you.",
//     media: {
//       kind: "video",
//       src: zoomEyeLoop,
//       alt: "An illustrated brush approaches an eye and the mirror view zooms to it.",
//     },
//   },
//   {
//     id: "light",
//     label: "Light",
//     caption: "Dim spot? Re-touch lights you up.",
//     frame: "card",
//     media: {
//       kind: "video",
//       src: autoLightLoop,
//       alt: "An illustrated figure holds up a phone in a dark room and the screen lights their face.",
//     },
//   },
//   {
//     id: "shade",
//     label: "Shade",
//     caption: "See every shade as your eyes do.",
//     media: {
//       kind: "missing",
//       label: "Shade comparison",
//       note: "Needs a before and after pair: washed-out blush next to true color.",
//     },
//   },
// ];

// export const smoothZoom = "Zoom so smooth, you'll barely notice.";

// export const roadmap = {
//   line: "Building for iPhone, iPad, and MacBook, with voice control.",
//   devices: [
//     { name: "iPhone", status: "Available" },
//     { name: "iPad", status: "In progress" },
//     { name: "MacBook", status: "In progress" },
//     { name: "Voice control", status: "Planned" },
//   ],
// };

// export const finalCta = {
//   headline: "Try it on your own face.",
//   cta: "Try Re-touch",
// };

// export const faq = [
//   {
//     q: "Why does the camera need permission?",
//     a: "Only to show you the mirror and to adjust zoom and lighting. The camera feed is processed on your device, and Re-touch does not upload photos or video.",
//   },
//   {
//     q: "Why is the screen brighter in dark places?",
//     a: "That is auto lighting. In a dim spot Re-touch raises the screen brightness and turns on an edge light so you can see your face. Your original brightness comes back when you leave the app.",
//   },
//   {
//     q: "How does gesture zoom work?",
//     a: "Hold a brush near an eye or near your lips and the view zooms to that feature. Turning your head zooms to that side of your face.",
//   },
//   {
//     q: "Does Re-touch save my photos?",
//     a: "Only if you tap Save on a highlight. Kept only for the replay. Saved only if you download it. It goes to your Photos library, and Re-touch can add items but cannot read your library. Re-touch does not upload photos or video.",
//   },
//   {
//     q: "Which devices are supported?",
//     a: "iPhone running iOS 26 or later. iPad and Mac are in progress.",
//   },
//   {
//     q: "How do I report a bug?",
//     a: "Email us and describe what you were doing when it happened. Your device model and iOS version help.",
//   },
// ];

// export const privacy = {
//   title: "Privacy Policy for Re-touch",
//   intro:
//     "Re-touch is an iOS app that works as a beauty mirror. It is made by Heptaseas. This policy explains what the app does with your information.",
//   sections: [
//     {
//       heading: "Camera",
//       body: "Re-touch uses the front camera to display a live mirror view and to adjust zoom and lighting. Camera video, face and hand tracking, and tool detection are processed on your device. Re-touch does not upload photos or video.",
//     },
//     {
//       heading: "Photos",
//       body: "If you tap Save on a highlight, Re-touch saves it to your Photos library. This uses add-only permission: Re-touch can add items but cannot read your library. Saved highlights stay on your device.",
//     },
//     {
//       heading: "Screen brightness",
//       body: "The app may temporarily raise your screen brightness in dim places and restores your original brightness when you leave the app.",
//     },
//     {
//       heading: "Information we collect",
//       body: "Re-touch has no account system and does not ask for your name, email, or phone number. To understand how the app is used and to improve it, we use Mixpanel analytics, which receives:",
//       items: [
//         "A random device identifier (not linked to your name or account)",
//         "Approximate location (city, region, and country, derived from your IP address)",
//         "Device and app information (model, iOS version, app version, screen size, carrier, Wi-Fi status)",
//         "Usage events (such as opening the mirror, using auto zoom, changing light color, and completing onboarding)",
//         "Technical data (such as device heat state and face brightness reading)",
//       ],
//       after:
//         "We use this data only for analytics. We do not use it for advertising, do not sell it, and do not combine it with other companies' data to track you.",
//     },
//     {
//       heading: "Third parties",
//       body: "Re-touch contains no advertising. Analytics data is processed by Mixpanel on its servers, which may be outside Indonesia. See Mixpanel's privacy policy at",
//       link: "https://mixpanel.com/legal/privacy-policy",
//     },
//     {
//       heading: "Retention and your choices",
//       body: "Analytics data is kept for 12 months. To ask us to delete the analytics data linked to your device, email us at the address below.",
//     },
//     {
//       heading: "Your rights",
//       body: "You may ask us to access, correct, or delete your data, or withdraw your consent, in line with applicable law, including Indonesia's Personal Data Protection Law (Law No. 27 of 2022).",
//     },
//     {
//       heading: "Children",
//       body: "Re-touch is not directed at children and we do not knowingly collect personal information from children.",
//     },
//     {
//       heading: "Changes",
//       body: "If this policy changes, the updated version will be posted on this page with a new date.",
//     },
//   ] as {
//     heading: string;
//     body: string;
//     items?: string[];
//     after?: string;
//     link?: string;
//   }[],
// };

/**
 * Every piece of page copy lives here, so rewording a caption never means
 * touching a component. Images and clips live in src/siteAssets.ts.
 *
 * The landing page copy below follows the Figma design one to one.
 */

import type { SiteAssetKey } from "./siteAssets";

/** Media for <MediaSlot>: a clip, a still, or a labelled gap. */
export type Media =
  | { kind: "video"; src: string; poster?: string; alt: string }
  | { kind: "image"; src: string; alt: string }
  | { kind: "missing"; label: string; note: string };

/* ---------------------------------------------------------------------------
   Hero
   --------------------------------------------------------------------------- */

export const hero = {
  /** One entry per line, exactly as the lines break in Figma. */
  headlineLines: ["Turn your", "phone into", "a real mirror", "with Re-touch"],
  description:
    "An ergonomic beauty mirror for on-the-go makeup, with gesture zoom, auto lighting, and no beauty filter, so your blush never goes invisible again.",
  cta: "Download Re-touch on the App Store",
};

/* ---------------------------------------------------------------------------
   Hook ("What if you forgot your mirror?")
   --------------------------------------------------------------------------- */

export const hook = {
  question: "What if you forgot your mirror?",
  answer: "Anywhere, anytime. Your phone is already your mirror.",
};

/* ---------------------------------------------------------------------------
   Features, laid out as a zig-zag

   layout:
     "media-left"   phone on the left, text on the right (right-aligned)
     "media-right"  text on the left (left-aligned), phone on the right
     "stacked"      wide card on top, centred text below (Steady View)
   tilt: rotation of the phone mockup in degrees, measured from Figma.
   --------------------------------------------------------------------------- */

export type Feature = {
  id: string;
  title: string;
  body: string;
  asset: SiteAssetKey;
  layout: "media-left" | "media-right" | "stacked";
  tilt?: number;
  /** Optional speech bubble drawn over the media (Steady View only). */
  bubble?: string;
};

export const features: Feature[] = [
  {
    id: "auto-zoom",
    title: "Auto Zoom",
    body: "Bring your brush near your eye or lips and the view will zoom in on its own.",
    asset: "featureAutoZoom",
    layout: "media-left",
    tilt: -10,
  },
  {
    id: "auto-light",
    title: "Auto Light",
    body: "Re-touch measures the light on your face and turns part of the screen into a soft glow when it’s dim.",
    asset: "featureAutoLight",
    layout: "media-right",
    tilt: 10,
  },
  {
    id: "steady-view",
    title: "Steady View",
    body: "Small shakes are smoothed out, so you can comfortably do your makeup on a bumpy ride and with a shaky hand.",
    asset: "featureSteadyView",
    layout: "stacked",
    bubble: "Enjoy a more stabilized view",
  },
  {
    id: "overall-check",
    title: "Overall Check",
    body: "Step back to see your full look, outfit included, in a quick replay.",
    asset: "featureOverallCheck",
    layout: "media-left",
    tilt: -10,
  },
  // {
  //   id: "lock-screen-widget",
  //   title: "Lock Screen Widget",
  //   // TODO: Figma still repeats the Auto Light copy here. Replace with the
  //   // real Lock Screen Widget description when it is written.
  //   body: "Re-touch measures the light on your face and turns part of the screen into a soft glow when it’s dim.",
  //   asset: "featureLockWidget",
  //   layout: "media-right",
  //   tilt: 8,
  // },
];

/** The text printed on the tilted ribbon divider (used as the a11y label). */
export const smoothZoom = "Zoom so smooth, you'll barely notice.";

/* ---------------------------------------------------------------------------
   Ticket
   --------------------------------------------------------------------------- */

export const ticket = {
  headline: "Try it on your own face.",
  location: "Anywhere",
  when: "Anytime",
  cta: "Download Re-touch on the App Store",
};

/* ---------------------------------------------------------------------------
   Reviews. Copied word for word from the App Store reviews in Figma, typos
   included, because they are quotes.
   --------------------------------------------------------------------------- */

export type Review = {
  title: string;
  rating: number;
  /** Paragraphs before the list. */
  body: string[];
  /** Optional numbered list after the paragraphs. */
  list?: string[];
};

export const reviewsHeading = "What our customer say :";

export const reviews: Review[] = [
  {
    title: "Helpful and Something New",
    rating: 5,
    body: [
      "Never thought an app could implement a tracking camera technology like this:",
    ],
    list: [
      "The tutorial is very helpful, although maybe the fit-check function should be introduced too",
      "Very personalized, you could customized the button size a little and the color of the light",
      "Robust tracking, the tracking technology not only tracks the designated part but calculate it based on the other facial feature too",
    ],
  },
  {
    title: "Makeup Made Easy!",
    rating: 5,
    body: [
      "love ts app! It makes doing my makeup so much easier...The lighting n zoom features are super helpful. Such a useful little app. Definitely recommend!!",
    ],
  },
  {
    title: "Good app idea",
    rating: 5,
    // TODO: the Figma frame crops this card. Paste the full review text here.
    body: ["suprisingly the app is useful and many people even didn't see through that idea and realization it, good works!"],
  },
  {
    title: "the best mirror!!",
    rating: 5,
    body: [
      "love the light feature, super helpful when doing touch ups in dark environment ^^",
    ],
  },
  {
    title: "every girl needs this!",
    rating: 5,
    body: [
      "literally my pocket mirror but better. perfect mirror for makeup in any condition + hands-free outfit check. 10/10",
    ],
  },
  {
    title: "Simple and efficient",
    rating: 5,
    body: [
      "I use it to check my makeup and overall look. The full body mirror feature is such a nice touch too. Simple app 😌",
    ],
  },
  {
    title: "Like a real mirror 🪞",
    rating: 5,
    body: [
      "Really usefull for daily makeup like you using a real mirror, good idea! 👍🏼",
    ],
  },
  {
    title: "Helpful!!",
    rating: 5,
    body: [
      "This app really helps me with my make up retouch. Especially since i cant wear my glasses while retouching my make up!!",
    ],
  },
  {
    title: "Interesting makeup mirror",
    rating: 5,
    body: [
      "very interesting app! Now I can do my makeup easier especially when I need touch ups, I recommend this to my sister and she likes it!",
    ],
  },
  {
    title: "more than just a mirror! 🪞",
    rating: 5,
    body: [
      "such a clever and useful app for everyday make-up-routines. the face detection feature is incredibly helpful, as it automatically identifies the areas that need a little retouch and zooms in for a closer look. i love how this app makes makeup touch-ups so much easier, definitely worth trying!💅🪞💖",
    ],
  },
  {
    title: "Love it!",
    rating: 5,
    body: [
      "I absolutely love this app! Highly recommend it to all the girls who love doing their makeup or need a quick touch-up. No need for a mirror anymore, just use this app! The auto-zoom feature, extra lighting, and OOTD viewing option are all super helpful. Love it! ❤️",
    ],
  },
];

/* ---------------------------------------------------------------------------
   Team. `tilt` is the card rotation in degrees, read off the Figma frame.
   --------------------------------------------------------------------------- */

export type TeamMember = {
  name: string;
  role: string;
  asset: SiteAssetKey;
  tilt: number;
};

export const team: TeamMember[] = [
  { name: "Lidia Julean", role: "Product Manager", asset: "teamLidia", tilt: -7 },
  { name: "Naila lauza", role: "Co-Product Manager", asset: "teamNaila", tilt: 0 },
  { name: "Azka Azkia", role: "Product Designer", asset: "teamAzka", tilt: 3 },
  { name: "Davin", role: "Tech Lead", asset: "teamDavin", tilt: 0 },
  { name: "Alif Tito", role: "iOS Engineer", asset: "teamAlif", tilt: 4 },
  { name: "Gabriella", role: "iOS Engineer", asset: "teamGabriella", tilt: -4 },
];

export const faq = [
  {
    q: "Why does the camera need permission?",
    a: "Only to show you the mirror and to adjust zoom and lighting. The camera feed is processed on your device, and Re-touch does not upload photos or video.",
  },
  {
    q: "Why is the screen brighter in dark places?",
    a: "That is auto lighting. In a dim spot Re-touch raises the screen brightness and turns on an edge light so you can see your face. Your original brightness comes back when you leave the app.",
  },
  {
    q: "How does gesture zoom work?",
    a: "Hold a brush near an eye or near your lips and the view zooms to that feature. Turning your head zooms to that side of your face.",
  },
  {
    q: "Does Re-touch save my photos?",
    a: "Only if you tap Save on a highlight. Kept only for the replay. Saved only if you download it. It goes to your Photos library, and Re-touch can add items but cannot read your library. Re-touch does not upload photos or video.",
  },
  {
    q: "Which devices are supported?",
    a: "iPhone running iOS 26 or later. iPad and Mac are in progress.",
  },
  {
    q: "How do I report a bug?",
    a: "Email us and describe what you were doing when it happened. Your device model and iOS version help.",
  },
];

export const privacy = {
  title: "Privacy Policy for Re-touch",
  intro:
    "Re-touch is an iOS app that works as a beauty mirror. It is made by Heptaseas. This policy explains what the app does with your information.",
  sections: [
    {
      heading: "Camera",
      body: "Re-touch uses the front camera to display a live mirror view and to adjust zoom and lighting. Camera video, face and hand tracking, and tool detection are processed on your device. Re-touch does not upload photos or video.",
    },
    {
      heading: "Photos",
      body: "If you tap Save on a highlight, Re-touch saves it to your Photos library. This uses add-only permission: Re-touch can add items but cannot read your library. Saved highlights stay on your device.",
    },
    {
      heading: "Screen brightness",
      body: "The app may temporarily raise your screen brightness in dim places and restores your original brightness when you leave the app.",
    },
    {
      heading: "Information we collect",
      body: "Re-touch has no account system and does not ask for your name, email, or phone number. To understand how the app is used and to improve it, we use Mixpanel analytics, which receives:",
      items: [
        "A random device identifier (not linked to your name or account)",
        "Approximate location (city, region, and country, derived from your IP address)",
        "Device and app information (model, iOS version, app version, screen size, carrier, Wi-Fi status)",
        "Usage events (such as opening the mirror, using auto zoom, changing light color, and completing onboarding)",
        "Technical data (such as device heat state and face brightness reading)",
      ],
      after:
        "We use this data only for analytics. We do not use it for advertising, do not sell it, and do not combine it with other companies' data to track you.",
    },
    {
      heading: "Third parties",
      body: "Re-touch contains no advertising. Analytics data is processed by Mixpanel on its servers, which may be outside Indonesia. See Mixpanel's privacy policy at",
      link: "https://mixpanel.com/legal/privacy-policy",
    },
    {
      heading: "Retention and your choices",
      body: "Analytics data is kept for 12 months. To ask us to delete the analytics data linked to your device, email us at the address below.",
    },
    {
      heading: "Your rights",
      body: "You may ask us to access, correct, or delete your data, or withdraw your consent, in line with applicable law, including Indonesia's Personal Data Protection Law (Law No. 27 of 2022).",
    },
    {
      heading: "Children",
      body: "Re-touch is not directed at children and we do not knowingly collect personal information from children.",
    },
    {
      heading: "Changes",
      body: "If this policy changes, the updated version will be posted on this page with a new date.",
    },
  ] as {
    heading: string;
    body: string;
    items?: string[];
    after?: string;
    link?: string;
  }[],
};