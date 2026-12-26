import React from 'react';

export default function HeroSection({ onExploreStack, onExploreStructural, onExplore3DPlans }) {
  return (
    <section className="hero-section">
      <div className="container hero-content-inner">
        <div className="hero-pill-badge">
          <span className="dot"></span>
          <span>AUTODESK REVIT • MIXED-USE B+G+9 DESIGN CHALLENGE</span>
        </div>

        <h1 className="hero-main-title">
          LUMINA VERTEX<br/>
          <span className="gradient-text">URBAN MIXED-USE</span>
        </h1>

        <p className="hero-lead-text">
          A climate-responsive B+G+9 mixed-use landmark engineered in Autodesk Revit 2026 on an 8m × 8m grid. Centered around a 12m × 15m breathable courtyard, uniting an active commercial podium with 48 biophilic residences, dual fire cores, and an EV substructure.
        </p>

        {/* Hero Quick Metrics */}
        <div className="hero-metrics-grid">
          <div className="hero-metric-card glass">
            <span className="hm-value">B+G+9</span>
            <span className="hm-label">11 Total Levels</span>
            <span className="hm-desc">34,100 mm Height</span>
          </div>
          <div className="hero-metric-card glass">
            <span className="hm-value highlight">48 Units</span>
            <span className="hm-label">6 Units / Floor</span>
            <span className="hm-desc">In/Out Dual Balconies</span>
          </div>
          <div className="hero-metric-card glass">
            <span className="hm-value">12 EV Bays</span>
            <span className="hm-label">3.6m Ramp 1:8</span>
            <span className="hm-desc">55 Total Car Spaces</span>
          </div>
          <div className="hero-metric-card glass">
            <span className="hm-value cyan-text">12 × 15 m</span>
            <span className="hm-label">Breathing Courtyard</span>
            <span className="hm-desc">Stack Ventilation Lung</span>
          </div>
          <div className="hero-metric-card glass">
            <span className="hm-value highlight">Jaali Screen</span>
            <span className="hm-label">NBC Compliant</span>
            <span className="hm-desc">2 Lifts + 2 Fire Stairs</span>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="hero-cta-group">
          <button className="primary-cta-btn" onClick={onExploreStack}>
            Explore Architectural Stack ↓
          </button>
          <button className="secondary-cta-btn" onClick={onExploreStructural}>
            📐 View 2D Structural Drawings
          </button>
          <button className="glass-cta-btn highlight" onClick={onExplore3DPlans}>
            🏢 View Full Building in 3D →
          </button>
        </div>

        {/* Compliance Stamp */}
        <div className="compliance-banner glass">
          <div className="comp-item">
            <span className="comp-icon">🏛️</span>
            <span><strong>Native Autodesk Revit Model:</strong> 100% compliant with hackathon submission guidelines (Zero external AI content).</span>
          </div>
          <div className="comp-item">
            <span className="comp-icon">📏</span>
            <span><strong>Standard Units:</strong> Millimeter (mm) precision across all architectural & structural sheets.</span>
          </div>
        </div>
      </div>
    </section>
  );
}
