// // import { APP_LINK } from "../config";

// // /**
// //  * The primary call to action. Until APP_LINK points at TestFlight or the App
// //  * Store the button says "Coming soon" and is disabled, so the page never ships
// //  * a link that goes nowhere.
// //  */
// // export default function CtaButton({ label }: { label: string }) {
// //   if (!APP_LINK) {
// //     return (
// //       <button type="button" className="btn btn-disabled" disabled>
// //         Coming soon
// //       </button>
// //     );
// //   }

// //   return (
// //     <a className="btn btn-primary" href={APP_LINK}>
// //       {label}
// //     </a>
// //   );
// // }

// import { APP_LINK } from "../config";
// import appStoreBadge from "../assets/app-store-badge.png";

// export default function CtaButton({ label }: { label?: string }) {
//   if (!APP_LINK) {
//     return (
//       <button type="button" className="btn btn-disabled" disabled>
//         Coming soon
//       </button>
//     );
//   }

//   return (
//     <a
//       className="app-store-link"
//       href={APP_LINK}
//       target="_blank"
//       rel="noopener noreferrer"
//       aria-label={label || "Download on the App Store"}
//     >
//       <img
//         src={appStoreBadge}
//         alt="Download on the App Store"
//         className="app-store-badge"
//       />
//     </a>
//   );
// }

import { APP_LINK } from "../config";
import appStoreBadge from "../assets/app-store-badge.png";

/**
 * The official "Download on the App Store" badge, linking to APP_LINK.
 * Until APP_LINK is set it shows a disabled "Coming soon" pill instead, so the
 * page never ships a link that goes nowhere.
 *
 * `className` lets each placement size it: .cta-hero (top right of the hero)
 * and .cta-ticket (inside the ticket).
 */
export default function CtaButton({
  label,
  className = "",
}: {
  label?: string;
  className?: string;
}) {
  if (!APP_LINK) {
    return (
      <button type="button" className={`btn btn-disabled ${className}`} disabled>
        Coming soon
      </button>
    );
  }

  return (
    <a
      className={`app-store-link ${className}`.trim()}
      href={APP_LINK}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={label || "Download on the App Store"}
    >
      <img
        src={appStoreBadge}
        alt=""
        className="app-store-badge"
        width={193}
        height={64}
      />
    </a>
  );
}
