import React from "react";
import "./footer.css";

export default function Footer() {
  return (
    <div className="footer-wrapper">

      {/* CTA PURPLE SECTION */}
      <section className="cta-block">
        <h2>Start Your Access to India’s Retail Intelligence</h2>
        <p>
          Join now to unlock datasets, dashboards, company profiles, and weekly insights.
        </p>
        <button className="cta-btn">Subscribe to Datum</button>
      </section>

      {/* BLACK FOOTER SECTION */}
      <footer className="main-footer">

        <div className="footer-col">
          <h4>Markets</h4>
          <p>Retail</p>
          <p>Q-Commerce</p>
          <p>Beauty</p>
        </div>

        <div className="footer-col">
          <h4>Dashboards</h4>
          <p>UPI</p>
          <p>Store Locator</p>
        </div>

        <div className="footer-col">
          <h4>Company Profiles</h4>
          <p>Zudio</p>
          <p>Decathlon</p>
        </div>

        <div className="footer-col">
          <h4>About</h4>
          <p>Contact</p>
          <p>Privacy</p>
        </div>

      </footer>
    </div>
  );
}
