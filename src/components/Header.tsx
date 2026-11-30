// import { Link, NavLink } from "react-router-dom";
// import appIcon from "../assets/app-icon.png";

// export default function Header() {
//   return (
//     <header className="site-header">
//       <div className="container">
//         <Link to="/" className="brand">
//           <img className="brand-mark" src={appIcon} alt="" width={32} height={32} />
//           Re-touch
//         </Link>
//         <nav className="site-nav" aria-label="Main">
//           <NavLink to="/support">Support</NavLink>
//           <NavLink to="/privacy">Privacy</NavLink>
//         </nav>
//       </div>
//     </header>
//   );
// }

import { Link, NavLink } from "react-router-dom";
import appIcon from "../assets/app-icon.png";

/**
 * Floating white pill, as in Figma: logo + wordmark on the left, four links
 * centred. "Feature" and "Team" jump to sections of the landing page (the
 * hash scroll is handled by ScrollManager in App.tsx), so they work from
 * /support and /privacy too.
 */
export default function Header() {
  return (
    <header className="site-header">
      <div className="container">
        <div className="header-pill">
          <Link to="/" className="brand">
            <img className="brand-mark" src={appIcon} alt="" width={44} height={44} />
            Re-touch
          </Link>
          <nav className="site-nav" aria-label="Main">
            <Link to="/#features">Feature</Link>
            <Link to="/#team">Team</Link>
            <NavLink to="/support">Support</NavLink>
            <NavLink to="/privacy">Privacy</NavLink>
          </nav>
        </div>
      </div>
    </header>
  );
}
