import React from "react";
import "./datum.css";

export default function DatumHomepage() {
  return (
    <div className="datum-wrapper">
      {/* HEADER */}
      <header>
        <div className="logo"><strong>DATUM</strong></div>
        <nav>
          <a href="#">Products</a>
          <a href="#">Markets</a>
          <a href="#">Dashboards</a>
          <a href="#">Companies</a>
          <a href="#">Reports</a>
        </nav>
      </header>

      {/* HERO */}
      <section className="hero-section">
        <input
          className="hero-search"
          placeholder="Search markets, brands, cities, categories..."
        />
      </section>

      {/* KPI GRID */}
      <section className="kpi-grid">
        {[ 
          { h: "₹XXT", p: "Retail Market Size" },
          { h: "₹XXB", p: "Online Commerce" },
          { h: "₹XXB", p: "Quick Commerce" },
          { h: "XXB Txns", p: "UPI Payments (Monthly)" },
        ].map((k, i) => (
          <div key={i} className="kpi-card">
            <h3>{k.h}</h3>
            <p>{k.p}</p>
          </div>
        ))}
      </section>

      {/* DASHBOARDS */}
      <section className="dashboard-grid">
        {[ 
          "Retail Store Locator →",
          "UPI & Payments Monitor →",
          "Quick Commerce Tracker →",
        ].map((t, i) => (
          <div key={i} className="dashboard-card">{t}</div>
        ))}
      </section>

      {/* CHARTS */}
      <section className="charts-grid">
        {[ 
          "Chart: Zudio Store Growth",
          "Chart: UPI Volume Trend",
          "Chart: Beauty Market YoY",
        ].map((t, i) => (
          <div key={i} className="chart-box">{t}</div>
        ))}
      </section>

      {/* MARKETS */}
      <section className="market-grid">
        {[ 
          "Retail",
          "eCommerce",
          "Q-Commerce",
          "Beauty",
          "Fashion",
          "Foodservice",
          "Payments",
          "Airport Retail",
          "Liquor",
          "Smartphones",
        ].map((m, i) => (
          <div key={i} className="market-item">{m}</div>
        ))}
      </section>

      {/* COMPANIES */}
      <section className="company-row">
        {[ "Decathlon", "Zudio", "FirstCry", "Nykaa", "Blinkit", "DMart" ].map((c, i) => (
          <div key={i} className="company-card">{c}</div>
        ))}
      </section>

      {/* REPORTS */}
      <section className="report-row">
        {[ 
          "K-Beauty India 2025 →",
          "Quick Commerce Outlook →",
          "India Retail Landscape →",
        ].map((r, i) => (
          <div key={i} className="report-card">{r}</div>
        ))}
      </section>

      {/* CTA */}
      <section className="cta-section">
        <h2>Unlock India’s Retail & Consumer Data</h2>
        <p>Full access to dashboards, charts, reports & weekly insights</p>
        <button>Subscribe to Datum Premium</button>
      </section>

      {/* FOOTER */}
      <footer>
        <div>
          <h4>Markets</h4>
          <p>Retail</p>
          <p>Q-Commerce</p>
          <p>Beauty</p>
        </div>
        <div>
          <h4>Dashboards</h4>
          <p>UPI</p>
          <p>Store Locator</p>
        </div>
        <div>
          <h4>Companies</h4>
          <p>Zudio</p>
          <p>Decathlon</p>
        </div>
        <div>
          <h4>About</h4>
          <p>Contact</p>
          <p>Privacy</p>
        </div>
      </footer>
    </div>
  );
}