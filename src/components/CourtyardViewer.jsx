import React, { useState } from 'react';
import { COURTYARD_SYSTEM } from '../data/projectData';

export default function CourtyardViewer() {
  const [airflowActive, setAirflowActive] = useState(true);
  const [thermalMap, setThermalMap] = useState(false);
  const [activeFeature, setActiveFeature] = useState(0);

  return (
    <section className="courtyard-section container">
      <div className="section-header">
        <div className="section-badge">Defining Project Feature</div>
        <h2 className="section-title">The Breathing Heart: <span>Central Landscaped Courtyard</span></h2>
        <p className="section-subtitle">
          A 12,000 mm × 15,000 mm open-to-sky atrium functioning as a passive thermal chimney, daylight distributor, and restorative biophilic haven for the entire B+G+9 community.
        </p>
      </div>

      <div className="courtyard-main-layout">
        {/* Interactive Cross Section Graphic */}
        <div className="courtyard-interactive-canvas glass">
          <div className="canvas-toolbar">
            <span className="canvas-label">BIM BIOPHILIC & STACK SIMULATION</span>
            <div className="canvas-buttons">
              <button 
                className={`toggle-ctrl-btn ${airflowActive ? 'active' : ''}`}
                onClick={() => setAirflowActive(!airflowActive)}
              >
                Airflow Vectors: {airflowActive ? 'ACTIVE' : 'PAUSED'}
              </button>
              <button 
                className={`toggle-ctrl-btn ${thermalMap ? 'active' : ''}`}
                onClick={() => setThermalMap(!thermalMap)}
              >
                Thermal Gradient: {thermalMap ? 'SHOWN' : 'OFF'}
              </button>
            </div>
          </div>

          <svg viewBox="0 0 900 620" className="courtyard-svg">
            <defs>
              <linearGradient id="thermalGrad" x1="0" y1="1" x2="0" y2="0">
                <stop offset="0%" stopColor="#00e5ff" stopOpacity="0.25" />
                <stop offset="60%" stopColor="#d4af37" stopOpacity="0.15" />
                <stop offset="100%" stopColor="#ff5252" stopOpacity="0.35" />
              </linearGradient>

              <linearGradient id="sunbeamGrad" x1="0" y1="0" x2="0.3" y2="1">
                <stop offset="0%" stopColor="#fff8e7" stopOpacity="0.45" />
                <stop offset="100%" stopColor="#ffd54f" stopOpacity="0.02" />
              </linearGradient>

              <filter id="glow" x="-20%" y="-20%" width="140%" height="140%">
                <feGaussianBlur stdDeviation="4" result="blur" />
                <feComposite in="SourceGraphic" in2="blur" operator="over" />
              </filter>
            </defs>

            {/* Background Sky / Void */}
            <rect width="900" height="620" fill="#080c14" />

            {/* Building Left Wing (B1 to L9) */}
            <g transform="translate(40, 40)">
              {/* Residential Floors L9 down to L2 */}
              {[...Array(8)].map((_, i) => (
                <g key={`l-wing-${i}`} transform={`translate(0, ${i * 42})`}>
                  <rect x="0" y="0" width="240" height="38" fill="rgba(255,255,255,0.04)" stroke="rgba(212,175,55,0.4)" strokeWidth="1"/>
                  <text x="12" y="24" fill="var(--text-muted)" fontSize="10">L{9 - i} Residential</text>
                  {/* Cantilevered Balcony with Green Planter */}
                  <rect x="220" y="10" width="30" height="28" fill="#1b382b" stroke="#2ecc71" strokeWidth="1"/>
                  <circle cx="235" cy="18" r="6" fill="#2ecc71" opacity="0.8"/>
                </g>
              ))}

              {/* Commercial L1 */}
              <g transform="translate(0, 336)">
                <rect x="0" y="0" width="260" height="52" fill="rgba(0,229,255,0.08)" stroke="var(--cyan)" strokeWidth="1.5"/>
                <text x="12" y="30" fill="var(--cyan)" fontSize="11" fontWeight="bold">L1 Co-Working & Balcony</text>
              </g>

              {/* Commercial Ground Floor */}
              <g transform="translate(0, 388)">
                <rect x="0" y="0" width="280" height="62" fill="rgba(0,229,255,0.12)" stroke="var(--cyan)" strokeWidth="2"/>
                <text x="12" y="36" fill="#fff" fontSize="12" fontWeight="bold">G Grand Retail Foyer</text>
              </g>

              {/* Basement B1 */}
              <g transform="translate(0, 450)">
                <rect x="0" y="0" width="280" height="50" fill="rgba(255,255,255,0.02)" stroke="#555" strokeWidth="1.5"/>
                <text x="12" y="30" fill="#888" fontSize="11">B1 Substructure & EV</text>
              </g>
            </g>

            {/* Building Right Wing (B1 to L9) */}
            <g transform="translate(620, 40)">
              {/* Residential Floors */}
              {[...Array(8)].map((_, i) => (
                <g key={`r-wing-${i}`} transform={`translate(0, ${i * 42})`}>
                  <rect x="0" y="0" width="240" height="38" fill="rgba(255,255,255,0.04)" stroke="rgba(212,175,55,0.4)" strokeWidth="1"/>
                  <text x="50" y="24" fill="var(--text-muted)" fontSize="10">L{9 - i} Residential</text>
                  {/* Planter Balcony */}
                  <rect x="-10" y="10" width="30" height="28" fill="#1b382b" stroke="#2ecc71" strokeWidth="1"/>
                  <circle cx="5" cy="18" r="6" fill="#2ecc71" opacity="0.8"/>
                </g>
              ))}

              {/* Commercial L1 */}
              <g transform="translate(-20, 336)">
                <rect x="0" y="0" width="260" height="52" fill="rgba(0,229,255,0.08)" stroke="var(--cyan)" strokeWidth="1.5"/>
                <text x="30" y="30" fill="var(--cyan)" fontSize="11" fontWeight="bold">L1 Retail & Gallery</text>
              </g>

              {/* Commercial Ground Floor */}
              <g transform="translate(-40, 388)">
                <rect x="0" y="0" width="280" height="62" fill="rgba(0,229,255,0.12)" stroke="var(--cyan)" strokeWidth="2"/>
                <text x="50" y="36" fill="#fff" fontSize="12" fontWeight="bold">G Anchor Showroom</text>
              </g>

              {/* Basement B1 */}
              <g transform="translate(-40, 450)">
                <rect x="0" y="0" width="280" height="50" fill="rgba(255,255,255,0.02)" stroke="#555" strokeWidth="1.5"/>
                <text x="50" y="30" fill="#888" fontSize="11">B1 Parking Bays</text>
              </g>
            </g>

            {/* Central Courtyard Core Area (Width: 320px = 16,000 mm in model) */}
            <g transform="translate(290, 40)">
              {/* Thermal Gradient Backdrop if active */}
              {thermalMap && (
                <rect x="0" y="0" width="320" height="450" fill="url(#thermalGrad)" />
              )}

              {/* Golden Sunbeam Penetration */}
              <polygon points="40,0 280,0 310,420 10,420" fill="url(#sunbeamGrad)" />

              {/* Roof Pergola & Open Crown */}
              <line x1="-10" y1="0" x2="330" y2="0" stroke="var(--accent)" strokeWidth="3"/>
              {[20, 60, 100, 140, 180, 220, 260, 300].map(x => (
                <line key={`perg-${x}`} x1={x} y1="-15" x2={x} y2="5" stroke="var(--accent)" strokeWidth="2"/>
              ))}
              <text x="160" y="-22" textAnchor="middle" fill="var(--accent)" fontSize="10" fontWeight="bold">SOLAR PERGOLA CROWN & EXHAUST</text>

              {/* Sky Bridge at Level 1 */}
              <rect x="0" y="336" width="320" height="12" fill="rgba(0,229,255,0.3)" stroke="var(--cyan)" strokeWidth="1.5"/>
              <text x="160" y="330" textAnchor="middle" fill="var(--cyan)" fontSize="9" fontWeight="bold">L1 TRANSPARENT SKYBRIDGE</text>

              {/* Courtyard Ground Level Features */}
              {/* Central Reflective Water Mirror / Fountain */}
              <ellipse cx="160" cy="425" rx="80" ry="14" fill="#00e5ff" opacity="0.4" stroke="#00e5ff" strokeWidth="2"/>
              <text x="160" y="429" textAnchor="middle" fill="#ffffff" fontSize="9" fontWeight="bold">Reflective Water Feature (-3.2°C)</text>

              {/* Native Shade Trees */}
              <g transform="translate(60, 385)">
                <path d="M 15 35 L 15 20 Q 5 15 5 5 Q 15 -10 25 5 Q 25 15 15 20" fill="#2ecc71" opacity="0.85"/>
                <line x1="15" y1="20" x2="15" y2="40" stroke="#795548" strokeWidth="3"/>
              </g>
              <g transform="translate(230, 385)">
                <path d="M 15 35 L 15 20 Q 5 15 5 5 Q 15 -10 25 5 Q 25 15 15 20" fill="#2ecc71" opacity="0.85"/>
                <line x1="15" y1="20" x2="15" y2="40" stroke="#795548" strokeWidth="3"/>
              </g>

              {/* Cascading Vertical Living Walls on Left & Right Courtyard Edges */}
              {[80, 160, 240].map(y => (
                <g key={`clw-${y}`}>
                  <rect x="0" y={y} width="14" height="40" fill="#27ae60" opacity="0.9"/>
                  <rect x="306" y={y} width="14" height="40" fill="#27ae60" opacity="0.9"/>
                </g>
              ))}

              {/* Airflow Vector Particles (Animated via CSS) */}
              {airflowActive && (
                <g className="airflow-particles">
                  {/* Inflow from bottom left & right */}
                  <path d="M -50 410 Q 60 410 140 370" fill="none" stroke="#00e5ff" strokeWidth="2.5" strokeDasharray="6 4" className="stream-cool"/>
                  <path d="M 370 410 Q 260 410 180 370" fill="none" stroke="#00e5ff" strokeWidth="2.5" strokeDasharray="6 4" className="stream-cool"/>

                  {/* Vertical updraft columns */}
                  <path d="M 120 370 Q 120 180 140 20" fill="none" stroke="#ffd54f" strokeWidth="3" strokeDasharray="8 6" className="stream-up"/>
                  <path d="M 160 370 Q 160 180 160 20" fill="none" stroke="#ff7043" strokeWidth="3" strokeDasharray="8 6" className="stream-up"/>
                  <path d="M 200 370 Q 200 180 180 20" fill="none" stroke="#ffd54f" strokeWidth="3" strokeDasharray="8 6" className="stream-up"/>

                  {/* Top Exhaust plume */}
                  <path d="M 140 20 Q 100 -20 60 -30" fill="none" stroke="#ff5252" strokeWidth="2" strokeDasharray="4 4"/>
                  <path d="M 180 20 Q 220 -20 260 -30" fill="none" stroke="#ff5252" strokeWidth="2" strokeDasharray="4 4"/>
                </g>
              )}

              {/* Dimension Annotation */}
              <line x1="0" y1="465" x2="320" y2="465" stroke="var(--accent)" strokeWidth="1.5"/>
              <text x="160" y="485" textAnchor="middle" fill="var(--accent)" fontSize="11" fontWeight="bold">COURTYARD = 12,000 mm × 15,000 mm (OPEN TO SKY)</text>
            </g>
          </svg>
        </div>

        {/* Courtyard Intelligence Cards */}
        <div className="courtyard-info-panel">
          <div className="features-accordion">
            {COURTYARD_SYSTEM.features.map((feature, idx) => (
              <div 
                key={idx}
                className={`accordion-item glass ${activeFeature === idx ? 'expanded' : ''}`}
                onClick={() => setActiveFeature(idx)}
              >
                <div className="accordion-header">
                  <div className="item-title-row">
                    <span className="feat-num">0{idx + 1}</span>
                    <h3 className="feat-title">{feature.title}</h3>
                  </div>
                  <span className="feat-stat-badge">{feature.stat}</span>
                </div>
                {activeFeature === idx && (
                  <div className="accordion-body">
                    <p>{feature.description}</p>
                  </div>
                )}
              </div>
            ))}
          </div>

          <div className="biophilic-takeaway glass">
            <h4>🌿 Well-Being & Human-Centric Impact</h4>
            <ul>
              <li><strong>Direct Nature Access:</strong> 100% of residential units overlook greenery, reducing mental fatigue and cortisol levels.</li>
              <li><strong>Passive Comfort:</strong> Over 1,200 hours/year of free natural ventilation without operating mechanical HVAC chillers.</li>
              <li><strong>Rainwater Bio-Swale:</strong> Central soil beds filter and recharge 50,000 liters of annual runoff into the subsoil.</li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
