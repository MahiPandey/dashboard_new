import React from "react";
import "./datum.css";
import Footer from "./footer.jsx";

export default function DashboardPage({ onMarketSelect }) {
  return (
    <>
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

        {/* HERO SEARCH */}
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
            { h: "XXB Txns", p: "UPI Payments (Monthly)" }
          ].map((k, i) => (
            <div key={i} className="kpi-card">
              <h3>{k.h}</h3>
              <p>{k.p}</p>
            </div>
          ))}
        </section>

        {/* DASHBOARD CARDS */}
        <section className="dashboard-grid">
          {[
            "Retail Store Locator →",
            "UPI & Payments Monitor →",
            "Quick Commerce Tracker →"
          ].map((t, i) => (
            <div key={i} className="dashboard-card">
              {t}
            </div>
          ))}
        </section>

        {/* MARKETS — Beauty Click Added */}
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
            "Smartphones"
          ].map((m, i) => (
            <div
              key={i}
              className="market-item"
              onClick={() => m === "Beauty" && onMarketSelect("beauty")}
              style={{ cursor: "pointer" }}
            >
              {m}
            </div>
          ))}
        </section>

      </div>

      <Footer />
    </>
  );
}
