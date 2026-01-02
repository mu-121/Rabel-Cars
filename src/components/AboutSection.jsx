import React from "react";

export default function AboutSection() {
  return (
    <section className="about" id="about">
      <div className="container">
        <div className="about__header">
          <div className="about__badge">🎮 ABOUT GAMING PLATFORM</div>
          <h2 className="about__title">
            Powering the Future of{" "}
            <span className="about__accent">Competitive Gaming</span>
          </h2>
          <p className="about__subtitle">
            We're the leading gaming platform that connects players worldwide.
            Our advanced server infrastructure ensures low latency, high
            performance, and seamless gaming experiences across all tournaments
            and events.
          </p>
        </div>

        <div className="about__content">
          <div className="about__features">
            <div className="feature-card">
              <div className="feature-card__header">
                <div className="feature-card__icon feature-card__icon--blue">
                  <svg width="32" height="32" viewBox="0 0 24 24" fill="none">
                    <path
                      d="M13 2L3 14h9l-1 8 10-12h-9l1-8z"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </div>
                <h3 className="feature-card__title">Low Latency</h3>
              </div>
              <p className="feature-card__desc">
                Ultra-fast servers strategically placed worldwide ensure minimal
                lag and optimal performance for competitive gaming.
              </p>
              <div className="feature-card__highlight">
                <span>Sub-50ms latency guaranteed</span>
              </div>
            </div>

            <div className="feature-card">
              <div className="feature-card__header">
                <div className="feature-card__icon feature-card__icon--purple">
                  <svg width="32" height="32" viewBox="0 0 24 24" fill="none">
                    <path
                      d="M6 9H4.5a2.5 2.5 0 0 1 0-5H6"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                    <path
                      d="M18 9h1.5a2.5 2.5 0 0 0 0-5H18"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                    <path
                      d="M4 22h16"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                    <path
                      d="M10 14.66V17c0 .55.47.98.97 1.21C11.25 18.48 11.62 18.67 12 18.67s.75-.19 1.03-.46c.5-.23.97-.66.97-1.21v-2.34"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                    <path
                      d="M18 2H6v7a6 6 0 0 0 12 0V2Z"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </div>
                <h3 className="feature-card__title">Tournaments</h3>
              </div>
              <p className="feature-card__desc">
                Regular competitions with amazing prizes, from weekly
                tournaments to major championships with substantial rewards.
              </p>
              <div className="feature-card__highlight">
                <span>$1M+ in annual prizes</span>
              </div>
            </div>

            <div className="feature-card">
              <div className="feature-card__header">
                <div className="feature-card__icon feature-card__icon--green">
                  <svg width="32" height="32" viewBox="0 0 24 24" fill="none">
                    <circle
                      cx="12"
                      cy="12"
                      r="10"
                      stroke="currentColor"
                      strokeWidth="2"
                    />
                    <path
                      d="M12 6v6l4 2"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </div>
                <h3 className="feature-card__title">Global Community</h3>
              </div>
              <p className="feature-card__desc">
                Connect with players from around the world, join teams, make
                friends, and compete in our thriving gaming ecosystem.
              </p>
              <div className="feature-card__highlight">
                <span>Players in 150+ countries</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
