import React from "react";
import "./homepage.css";
import Footer from "./footer.jsx";

export default function HomePage({ onGetStarted }) {
  return (
    <>
      <div className="hp-root">
        <header className="hp-header">
          <div className="hp-logo">DATUM</div>

          <nav className="hp-nav">
            <a href="#">Markets</a>
            <a href="#">Dashboards</a>
            <a href="#">Reports</a>
            <a href="#">Pricing</a>
          </nav>

          <div className="hp-actions">
            <button className="hp-login">Login</button>
          </div>
        </header>

        <main>
          <section className="hp-hero">
            <div className="hp-hero-inner">
              <h1 className="hp-title">India’s Retail & Consumer Data Platform</h1>
              <p className="hp-sub">
                Deep insights on retail, eCommerce, quick commerce, payments, and consumer markets.
              </p>

              <div className="hp-cta-row">
                <button className="btn btn-primary" onClick={onGetStarted}>
                  Get Started
                </button>
                <button className="btn btn-ghost">View Sample Data</button>
              </div>
            </div>
          </section>

          <section className="hp-cards-wrap">
            <div className="hp-card">
              <h3>Market Dashboards</h3>
              <p className="muted">
                Track growth, category share, and trends across retail, eCommerce, and Q-commerce.
              </p>
              <div className="hp-placeholder">Image / illustration</div>
            </div>

            <div className="hp-card">
              <h3>Company Profiles</h3>
              <p className="muted">
                Store counts, GMV, revenue trajectories, and market presence of leading brands.
              </p>
              <div className="hp-placeholder">Image / illustration</div>
            </div>

            <div className="hp-card">
              <h3>City & Pincode Data</h3>
              <p className="muted">
                Ward-level and pincode-level population, store presence, and consumption metrics.
              </p>
              <div className="hp-placeholder">Image / illustration</div>
            </div>
          </section>
        </main>
      </div>

      {/* Footer must be OUTSIDE hp-root */}
      <Footer />
    </>
  );
}
