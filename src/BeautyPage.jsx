import React from "react";
import "./beauty.css";
import Footer from "./footer.jsx";

export default function BeautyPage({ onBack }) {
  return (
    <>
      {/* MAIN WRAPPER */}
      <div className="beauty-container">

        {/* BACK BUTTON */}
        <button className="back-btn" onClick={onBack}>← Back</button>

        {/* NAVBAR */}
        <header className="beauty-header">
          <div className="logo">DATUM</div>

          <nav className="beauty-nav">
            <a>Products</a>
            <a>Markets</a>
            <a>Dashboards</a>
            <a>Companies</a>
            <a>Reports</a>
          </nav>
        </header>

        {/* PAGE TITLE */}
        <h1 className="beauty-title">Beauty & Personal Care in India</h1>
        <p className="beauty-sub">
          Updated: October 2025 • Source: Datum Intelligence
        </p>

        {/* KPI GRID */}
        <div className="kpi-section">
          {[
            { h: "₹XX bn", p: "Total Market Size" },
            { h: "+XX%", p: "YoY Growth" },
            { h: "XX%", p: "Online Penetration" },
            { h: "XX%", p: "5Y CAGR" }
          ].map((k, i) => (
            <div className="kpi-card" key={i}>
              <h2>{k.h}</h2>
              <p>{k.p}</p>
            </div>
          ))}
        </div>

        {/* DESCRIPTION */}
        <p className="beauty-description">
          India’s beauty and personal care market continues to expand steadily, driven 
          by premiumisation, accelerated online adoption, and rising consumption in 
          metros and Tier 2–3 cities. Growth remains resilient despite softening 
          discretionary spend in select quarters.
        </p>

        {/* CHART GRID */}
        <div className="chart-grid">
          {[
            "Market Size Trend (Chart)",
            "Online Share Over Time",
            "Category Share Breakdown",
            "Price Segment Mix",
            "Channel Mix",
            "Competitive Landscape Chart"
          ].map((title, i) => (
            <div className="chart-card" key={i}>
              {title}
            </div>
          ))}
        </div>

        {/* DRIVERS & CHALLENGES */}
        <div className="two-column">

          <div className="box">
            <h2>Market Drivers</h2>
            <ul>
              <li>Premiumisation and upgrading behaviour</li>
              <li>Gen-Z adoption and social commerce</li>
              <li>Q-commerce trial and replenishment</li>
              <li>Online discovery acceleration</li>
            </ul>
          </div>

          <div className="box">
            <h2>Market Challenges</h2>
            <ul>
              <li>High customer acquisition costs</li>
              <li>Heavy discounting pressure</li>
              <li>Category fragmentation</li>
              <li>Offline store productivity volatility</li>
            </ul>
          </div>

        </div>

        {/* ANALYST INSIGHTS */}
        <div className="insight-box">
          <h2>Analyst Insights</h2>

          <p>Premiumisation is accelerating fastest in metros, while Q-commerce drives trial in smaller cities.</p>

          <p>Marketplace discovery remains dominant, but D2C conversion is improving with deeper assortments.</p>

          <p>Offline productivity varies sharply by geography, shaping future expansion decisions.</p>
        </div>
      </div>

      <Footer />
    </>
  );
}
