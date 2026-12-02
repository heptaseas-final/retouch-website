import type { CSSProperties } from "react";
import AmbientGlow from "../components/AmbientGlow";
import AssetSlot from "../components/AssetSlot";
import CtaButton from "../components/CtaButton";
import useDocumentMeta from "../useDocumentMeta";
import { siteAssets } from "../siteAssets";
import {
  features,
  hero,
  hook,
  reviews,
  reviewsHeading,
  smoothZoom,
  team,
  ticket,
  type Review,
} from "../content";

/** Passes a rotation in degrees to CSS as --tilt. */
const tilt = (deg = 0) => ({ "--tilt": `${deg}deg` }) as CSSProperties;

/* ---------------------------------------------------------------------------
   Small pieces used more than once
   --------------------------------------------------------------------------- */

/**
 * Two crossing ribbons with "Zoom so smooth…" repeated along them.
 * Built in HTML/CSS (no image) so the text is always seamless and every band
 * runs past both edges of the screen, whatever its width. The phrase is
 * repeated RIBBON_REPEAT times: enough to cover a 4K-wide window.
 */
const RIBBON_REPEAT = 12;

function Ribbon() {
  const run = Array.from({ length: RIBBON_REPEAT }, () => smoothZoom).join(" ");
  return (
    <div className="ribbon" role="img" aria-label={smoothZoom}>
      <div className="ribbon-band ribbon-band--back" aria-hidden="true">
        <span className="ribbon-text">{run}</span>
      </div>
      <div className="ribbon-band ribbon-band--front" aria-hidden="true">
        <span className="ribbon-text">{run}</span>
      </div>
    </div>
  );
}

function ReviewCard({ review }: { review: Review }) {
  return (
    <figure className="review">
      <div className="review-card">
        <figcaption className="review-title">{review.title}</figcaption>
        <blockquote className="review-body">
          {review.body.map((p) => (
            <p key={p}>{p}</p>
          ))}
          {review.list && (
            <ol>
              {review.list.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ol>
          )}
        </blockquote>
      </div>
    </figure>
  );
}

/* ---------------------------------------------------------------------------
   Page
   --------------------------------------------------------------------------- */

export default function Home() {
  useDocumentMeta({
    title: "Re-touch, a real mirror on your phone",
    description: hero.description,
    path: "/",
  });

  return (
    <div className="home">
      {/* Animated plum glow on both edges, from the top down to the ticket. */}
      <AmbientGlow endId="try-it" />

      {/* ============================== HERO ============================== */}
      <section className="hero" aria-labelledby="hero-title">
        <div className="container hero-grid">
          <h1 className="hero-title" id="hero-title">
            {hero.headlineLines.map((line, i) => (
              <span className="hero-title-line" key={line}>
                {line}
                {i < hero.headlineLines.length - 1 && " "}
              </span>
            ))}
          </h1>

          <div className="hero-media">
            <AssetSlot asset={siteAssets.heroPhones} eager />
          </div>

          <div className="hero-aside">
            <p className="hero-lede">{hero.description}</p>
            <CtaButton label={hero.cta} className="cta-hero" />
          </div>
        </div>
      </section>

      {/* ============================== HOOK ============================== */}
      <section className="hook" aria-labelledby="hook-heading">
        <div className="container hook-grid">
          <div className="hook-mirror">
            <AssetSlot asset={siteAssets.hookHandMirror} />
          </div>

          <div className="hook-copy">
            <h2 className="hook-question" id="hook-heading">
              {hook.question}
            </h2>
            <p className="hook-answer">{hook.answer}</p>
          </div>

          <div className="hook-phone phone-tilt" style={tilt(11)}>
            <AssetSlot asset={siteAssets.hookPhone} />
          </div>
        </div>
      </section>

      {/* ============================ FEATURES ============================ */}
      <section className="features" id="features" aria-labelledby="features-heading">
        <h2 className="visually-hidden" id="features-heading">
          What Re-touch does
        </h2>
        <div className="container feature-list">
          {features.map((feature) => (
            <article className={`feature feature--${feature.layout}`} key={feature.id}>
              <div
                className={`feature-media${feature.layout === "stacked" ? "" : " phone-tilt"}`}
              >
                <AssetSlot asset={siteAssets[feature.asset]} />
                {feature.bubble && (
                  <span className="feature-bubble" aria-hidden="true">
                    {feature.bubble}
                  </span>
                )}
              </div>
              <div className="feature-copy">
                <h3 className="feature-title">{feature.title}</h3>
                <p className="feature-body">{feature.body}</p>
              </div>
            </article>
          ))}
        </div>
      </section>

      <Ribbon />

      {/* ============================= TICKET ============================= */}
      <section className="ticket-section" id="try-it" aria-labelledby="ticket-heading">
        <div className="container">
          {/* No CSS tilt here: the exported ticket PNG is already tilted.
              The badge gets the same angle through --art-tilt in styles.css. */}
          <div className="ticket">
            {/* The ticket artwork is an image. The words on it are repeated
                here for screen readers and search engines only. */}
            <AssetSlot asset={siteAssets.ticketTryIt} className="ticket-art" />
            <div className="visually-hidden">
              <h2 id="ticket-heading">{ticket.headline}</h2>
              <p>
                Admit one. Location: {ticket.location}. When: {ticket.when}.
              </p>
            </div>
            {/* Real, clickable badge laid over the empty box on the ticket. */}
            <CtaButton label={ticket.cta} className="cta-ticket" />
          </div>
        </div>
      </section>

      {/* ============================ REVIEWS ============================= */}
      <section className="reviews" aria-labelledby="reviews-heading">
        <div className="container">
          <h2 className="section-title" id="reviews-heading">
            {reviewsHeading}
          </h2>
        </div>
        <div className="reviews-track" tabIndex={0} aria-label="Customer reviews">
          {reviews.map((review) => (
            <ReviewCard review={review} key={review.title} />
          ))}
        </div>
      </section>

      <Ribbon />

      {/* ============================== TEAM ============================== */}
      <section className="team" id="team" aria-labelledby="team-heading">
        <div className="container">
          <h2 className="team-label" id="team-heading">
            Our Team
          </h2>
          <ul className="team-row">
            {team.map((member) => (
              <li className="team-card" key={member.name} style={tilt(member.tilt)}>
                <AssetSlot asset={siteAssets[member.asset]} className="team-photo" />
                
              </li>
            ))}
          </ul>
        </div>
      </section>
    </div>
  );
}
