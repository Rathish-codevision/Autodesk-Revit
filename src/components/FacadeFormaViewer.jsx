import React, { useState } from 'react';
import { FACADE_FORMA_STUDY } from '../data/projectData';

export default function FacadeFormaViewer() {
  const [solarAngle, setSolarAngle] = useState(65); // Summer sun angle in degrees
  const [selectedOrientation, setSelectedOrientation] = useState(0);

  const currentStrat = FACADE_FORMA_STUDY.facadeStrategies[selectedOrientation];

  return (
    <section className="facade-section container">
      <div className="section-header">
        <div className="section-badge">Forma Site Design & BIM Analysis</div>
        <h2 className="section-title">Climate-Responsive Facade & <span>Forma Environmental Studies</span></h2>
        <p className="section-subtitle">
          Tuned with Autodesk Forma computational site design to balance solar radiation reduction, natural daylight harvesting, and urban wind microclimate comfort.
        </p>
      </div>

      <div className="facade-grid">
        {/* Sun Angle Interactive Shading Simulator */}
        <div className="sun-simulator-card glass">
          <div className="card-top-bar">
            <h3>☀️ Solar Shading & Louver Simulator</h3>
            <span className="sun-angle-pill">Sun Angle: {solarAngle}° ({solarAngle > 55 ? 'Summer High Sun' : 'Winter Low Sun'})</span>
          </div>

          <div className="slider-control-row">
            <span className="slider-lbl">Winter (30°)</span>
            <input 
              type="range" 
              min="30" 
              max="80" 
              value={solarAngle} 
              onChange={(e) => setSolarAngle(Number(e.target.value))}
              className="sun-slider"
            />
            <span className="slider-lbl">Summer (80°)</span>
          </div>

          {/* SVG Shading Interactive Diagram */}
          <div className="shading-svg-box">
            <svg viewBox="0 0 600 380" className="shading-svg">
              <defs>
                <linearGradient id="sunbeam" x1="0" y1="0" x2="1" y2="1">
                  <stop offset="0%" stopColor="#ffeb3b" stopOpacity="0.8" />
                  <stop offset="100%" stopColor="#ff9800" stopOpacity="0.1" />
                </linearGradient>
              </defs>

              <rect width="600" height="380" fill="#080c14" />

              {/* Floor Slab Cutout */}
              <rect x="50" y="240" width="380" height="40" fill="rgba(255,255,255,0.06)" stroke="var(--cyan)" strokeWidth="1.5"/>
              <text x="70" y="265" fill="var(--text-muted)" fontSize="11">Concrete Slab (200 mm)</text>

              {/* Ceiling Slab Cutout */}
              <rect x="50" y="40" width="380" height="30" fill="rgba(255,255,255,0.06)" stroke="var(--cyan)" strokeWidth="1.5"/>
              <text x="70" y="60" fill="var(--text-muted)" fontSize="11">Upper Floor Slab</text>

              {/* Window Glazing (DGU Low-E) */}
              <rect x="300" y="70" width="12" height="170" fill="rgba(0, 229, 255, 0.4)" stroke="var(--cyan)" strokeWidth="2"/>
              <text x="325" y="150" fill="var(--cyan)" fontSize="10" fontWeight="bold">DGU Low-E Glazing</text>

              {/* Cantilever Balcony / Overhang (450 mm Brise-Soleil) */}
              <rect x="300" y="70" width="130" height="20" fill="var(--accent)" stroke="#fff" strokeWidth="1"/>
              <text x="365" y="62" textAnchor="middle" fill="var(--accent)" fontSize="10" fontWeight="bold">450 mm Overhang</text>

              {/* Lower Cantilever Balcony Deck (1,800 mm Balcony) */}
              <rect x="300" y="240" width="180" height="20" fill="var(--accent)" opacity="0.85"/>
              <rect x="470" y="190" width="10" height="50" fill="var(--accent)"/>
              <text x="390" y="255" textAnchor="middle" fill="#fff" fontSize="10" fontWeight="bold">1,800 mm Balcony</text>

              {/* Dynamic Sun Position & Rays */}
              {(() => {
                const angleRad = (solarAngle * Math.PI) / 180;
                const sunDist = 280;
                const sunX = 430 - Math.cos(angleRad) * sunDist;
                const sunY = 70 - Math.sin(angleRad) * sunDist * 0.7;

                // Ray tangent to the overhang tip (430, 90)
                const blockedSlope = Math.tan(angleRad);
                const rayFloorX = 430 - (240 - 90) / blockedSlope;

                const isBlocked = rayFloorX > 300;

                return (
                  <g>
                    {/* Sun Disc */}
                    <circle cx={sunX} cy={sunY} r="22" fill="#ffd700" filter="url(#glow)"/>
                    <circle cx={sunX} cy={sunY} r="16" fill="#fff"/>

                    {/* Sun Rays */}
                    <line x1={sunX} y1={sunY} x2="430" y2="90" stroke="#ffd700" strokeWidth="3" strokeDasharray="6 3"/>

                    {/* Shaded Shadow Polygon */}
                    <polygon 
                      points={`430,90 430,70 300,70 300,${Math.min(240, 90 + (300 - 430) * -blockedSlope)}`} 
                      fill="rgba(0, 229, 255, 0.15)"
                    />

                    {/* Ray extending downwards */}
                    <line x1="430" y1="90" x2={rayFloorX} y2="240" stroke="#ffd700" strokeWidth="2" strokeDasharray="4 2"/>

                    {/* Performance Status Box */}
                    <rect x="50" y="100" width="220" height="85" rx="6" fill="#0f172a" stroke={isBlocked ? '#2ecc71' : '#f39c12'} strokeWidth="1.5"/>
                    <text x="65" y="125" fill="#fff" fontSize="12" fontWeight="bold">
                      {isBlocked ? '🛡️ 100% Direct Glare Blocked' : '☀️ Direct Solar Penetration'}
                    </text>
                    <text x="65" y="145" fill="var(--text-muted)" fontSize="10">
                      {isBlocked 
                        ? 'Overhang casts full shadow over glass. Reduces chiller AC load by 44%.' 
                        : 'Low-angle winter light warms interior thermal mass naturally.'}
                    </text>
                    <text x="65" y="170" fill={isBlocked ? '#2ecc71' : '#f39c12'} fontSize="11" fontWeight="bold">
                      {isBlocked ? 'Zero Solar Heat Penalty' : 'Passive Winter Solar Gain'}
                    </text>
                  </g>
                );
              })()}
            </svg>
          </div>

          {/* Orientation Strategy Picker */}
          <div className="orientation-picker">
            {FACADE_FORMA_STUDY.facadeStrategies.map((strat, idx) => (
              <button
                key={idx}
                className={`orient-btn ${selectedOrientation === idx ? 'active' : ''}`}
                onClick={() => setSelectedOrientation(idx)}
              >
                {strat.orientation.split(' ')[0]} Facade
              </button>
            ))}
          </div>

          <div className="current-strat-info glass">
            <h4>{currentStrat.orientation}</h4>
            <div className="strat-feature-badge">{currentStrat.system}</div>
            <p>{currentStrat.details}</p>
            <div className="strat-efficiency">
              <span className="eff-lbl">Engineered Efficiency:</span>
              <span className="eff-val highlight">{currentStrat.efficiency}</span>
            </div>
          </div>
        </div>

        {/* Autodesk Forma Metrics & Wind Simulation */}
        <div className="forma-metrics-card glass">
          <div className="card-top-bar">
            <h3>🌪️ Autodesk Forma Computational Studies</h3>
            <span className="forma-tag">Forma Site Engine</span>
          </div>

          <p className="forma-intro">
            Simulated in Autodesk Forma for microclimate wind comfort, daylight autonomy, and solar radiation optimization across the 60m × 50m plot.
          </p>

          {/* Comparative Forma Metrics */}
          <div className="metrics-bars-container">
            {FACADE_FORMA_STUDY.formaMetrics.map((metric, idx) => (
              <div key={idx} className="metric-bar-group">
                <div className="metric-header">
                  <span className="metric-name">{metric.name}</span>
                  <span className="metric-imp-badge">{metric.improvement}</span>
                </div>
                <div className="bar-track">
                  <div className="bar-baseline" style={{ width: '100%' }}>
                    <span className="bar-lbl">Baseline: {metric.baseline}</span>
                  </div>
                  <div 
                    className="bar-proposed" 
                    style={{ width: idx === 0 ? '61.7%' : idx === 1 ? '82%' : idx === 3 ? '60.5%' : '75%' }}
                  >
                    <span className="bar-lbl-prop">Forma Design: {metric.proposed}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Wind Microclimate Analysis Diagram */}
          <div className="wind-sim-panel glass">
            <div className="wind-sim-header">
              <h4>Wind Microclimate & Airflow Channeling</h4>
              <span className="wind-spd-badge">Comfort Rating: Category A (1.4 m/s)</span>
            </div>

            <svg viewBox="0 0 500 200" className="wind-svg">
              <rect width="500" height="200" fill="#080e18" rx="8" />

              {/* Ground & Buildings */}
              {/* Left Wing */}
              <rect x="100" y="50" width="100" height="130" fill="rgba(212,175,55,0.2)" stroke="var(--accent)" strokeWidth="1.5"/>
              <text x="150" y="115" textAnchor="middle" fill="var(--accent)" fontSize="10">West Wing</text>

              {/* Courtyard Void */}
              <rect x="200" y="50" width="100" height="130" fill="rgba(0,229,255,0.05)" stroke="var(--cyan)" strokeWidth="1" strokeDasharray="3 3"/>
              <text x="250" y="115" textAnchor="middle" fill="var(--cyan)" fontSize="9" fontWeight="bold">COURTYARD</text>

              {/* Right Wing */}
              <rect x="300" y="50" width="100" height="130" fill="rgba(212,175,55,0.2)" stroke="var(--accent)" strokeWidth="1.5"/>
              <text x="350" y="115" textAnchor="middle" fill="var(--accent)" fontSize="10">East Wing</text>

              {/* Prevailing Wind Streamlines (Left to Right) */}
              <path d="M 20 80 Q 70 80 95 60" fill="none" stroke="#00e5ff" strokeWidth="2.5" strokeDasharray="5 3"/>
              <path d="M 20 120 Q 60 120 95 130" fill="none" stroke="#00e5ff" strokeWidth="2" strokeDasharray="5 3"/>

              {/* Wind Scoop channeling into Courtyard */}
              <path d="M 95 60 Q 200 40 250 80" fill="none" stroke="#00e5ff" strokeWidth="3" strokeDasharray="6 2" className="wind-active"/>
              <path d="M 250 80 Q 250 140 250 170" fill="none" stroke="#00e5ff" strokeWidth="3" strokeDasharray="6 2" className="wind-active"/>

              {/* Accelerated Gentle Breeze through Ground Plenum */}
              <path d="M 20 165 H 480" fill="none" stroke="#2ecc71" strokeWidth="2.5" strokeDasharray="8 4"/>
              <text x="40" y="155" fill="#2ecc71" fontSize="9" fontWeight="bold">Pedestrian Breeze (1.4 m/s)</text>

              <text x="250" y="35" textAnchor="middle" fill="var(--text-muted)" fontSize="10">Prevailing SW Breeze Channeling</text>
            </svg>

            <p className="wind-summary">
              Forma fluid aerodynamics verify that podium recesses scoop prevailing South-West breezes into the central courtyard, eliminating urban wind stagnation and creating pleasant 1.2–1.5 m/s air speeds at the ground cafe terraces.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
