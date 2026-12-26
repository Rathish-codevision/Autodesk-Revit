import React, { useState } from 'react';

export default function ClimateCirculationDiagrams() {
  const [activeDiagram, setActiveDiagram] = useState('sunpath'); // 'sunpath', 'ventilation', 'circulation'
  const [solarTime, setSolarTime] = useState('noon'); // 'morning', 'noon', 'afternoon'

  return (
    <section className="diagrams-section container">
      <div className="section-header">
        <div className="section-badge">Passive Environmental & Functional Diagrams</div>
        <h2 className="section-title">
          Sun Path, Stack Ventilation & <span>Circulation Diagrams</span>
        </h2>
        <p className="section-subtitle">
          Engineered diagrams validating climate-responsive facade orientation, passive courtyard chimney aerodynamics, and strict commercial vs. residential traffic segregation.
        </p>
      </div>

      {/* Navigation Pills */}
      <div className="diagram-nav-row glass">
        <div className="diagram-buttons">
          <button 
            className={`plan-btn ${activeDiagram === 'sunpath' ? 'active' : ''}`}
            onClick={() => setActiveDiagram('sunpath')}
          >
            ☀️ Sun Path & Facade Shading
          </button>
          <button 
            className={`plan-btn ${activeDiagram === 'ventilation' ? 'active' : ''}`}
            onClick={() => setActiveDiagram('ventilation')}
          >
            💨 Courtyard Stack Ventilation
          </button>
          <button 
            className={`plan-btn ${activeDiagram === 'circulation' ? 'active' : ''}`}
            onClick={() => setActiveDiagram('circulation')}
          >
            🚶 Circulation & Traffic Segregation
          </button>
        </div>

        {activeDiagram === 'sunpath' && (
          <div className="time-selector">
            <span className="ctrl-label">Solar Angle:</span>
            <button 
              className={`pill-btn ${solarTime === 'morning' ? 'active' : ''}`}
              onClick={() => setSolarTime('morning')}
            >
              Morning 09:00 (East Low Sun 38°)
            </button>
            <button 
              className={`pill-btn ${solarTime === 'noon' ? 'active' : ''}`}
              onClick={() => setSolarTime('noon')}
            >
              Solar Noon 12:30 (High Sun 78°)
            </button>
            <button 
              className={`pill-btn ${solarTime === 'afternoon' ? 'active' : ''}`}
              onClick={() => setSolarTime('afternoon')}
            >
              Afternoon 16:00 (West Low Glare 28°)
            </button>
          </div>
        )}
      </div>

      {/* Diagram Canvas Box */}
      <div className="diagram-canvas-wrap glass">
        {/* ============================================================== */}
        {/* 1. SUN PATH & SOLAR SHADING DIAGRAM */}
        {/* ============================================================== */}
        {activeDiagram === 'sunpath' && (
          <div className="diagram-inner">
            <div className="diagram-header-bar">
              <div>
                <strong className="cyan-text">DIAGRAM 01: ORIENTATION-BASED SOLAR SHADING & SUN TRAJECTORY</strong>
                <span className="diagram-subtext"> • Altitude & Azimuth response: South 450 mm overhangs + West 40% Jaali & 32° vertical fins</span>
              </div>
              <div className="badge-tag">NBC Part 8 & ECBC Compliant</div>
            </div>

            <svg viewBox="0 0 960 480" className="interactive-diagram-svg">
              {/* Sky Background */}
              <defs>
                <linearGradient id="skyGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#081026" />
                  <stop offset="100%" stopColor="#0d1829" />
                </linearGradient>
                <linearGradient id="sunBeam" x1="0" y1="0" x2="1" y2="1">
                  <stop offset="0%" stopColor="rgba(255, 215, 0, 0.45)" />
                  <stop offset="100%" stopColor="rgba(255, 140, 0, 0.0)" />
                </linearGradient>
                <linearGradient id="coolShadow" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="rgba(0, 229, 255, 0.15)" />
                  <stop offset="100%" stopColor="rgba(0, 229, 255, 0.02)" />
                </linearGradient>
              </defs>
              <rect width="960" height="480" fill="url(#skyGrad)" rx="8" />

              {/* Sun Path Arc */}
              <path d="M 80 400 A 420 320 0 0 1 880 400" fill="none" stroke="rgba(255, 215, 0, 0.25)" strokeWidth="2" strokeDasharray="6 4" />
              <text x="90" y="415" fill="#f59e0b" fontSize="11" fontWeight="bold">EAST (Sunrise 06:00)</text>
              <text x="480" y="70" textAnchor="middle" fill="#f59e0b" fontSize="12" fontWeight="bold">SOUTH (Solar Noon High Altitude 78°)</text>
              <text x="870" y="415" textAnchor="end" fill="#f59e0b" fontSize="11" fontWeight="bold">WEST (Sunset 18:30 Low Glare)</text>

              {/* Ground & Basement Datum Line */}
              <line x1="60" y1="360" x2="900" y2="360" stroke="#334155" strokeWidth="2" />
              <text x="70" y="352" fill="#94a3b8" fontSize="10">GROUND LEVEL ±0.00 mm</text>
              <line x1="60" y1="440" x2="900" y2="440" stroke="#1e293b" strokeWidth="1.5" strokeDasharray="4 2" />
              <text x="70" y="432" fill="#64748b" fontSize="9">BASEMENT LEVEL -3,500 mm</text>

              {/* Podium Building Cross-Section Profile */}
              {/* Basement Box */}
              <rect x="260" y="360" width="440" height="70" fill="#0f172a" stroke="#334155" strokeWidth="1.5" />
              <text x="480" y="400" textAnchor="middle" fill="#64748b" fontSize="11">BASEMENT PARKING & EV INFRASTRUCTURE (-3,500 mm)</text>

              {/* Ground Floor (0 to +4.5m) */}
              <rect x="260" y="270" width="440" height="90" fill="rgba(255,255,255,0.03)" stroke="#475569" strokeWidth="1.5" />
              {/* Central Courtyard Cutout (12m x 15m) */}
              <rect x="410" y="270" width="140" height="90" fill="rgba(46, 204, 113, 0.08)" stroke="#2ecc71" strokeWidth="1" strokeDasharray="3 3" />
              <text x="480" y="315" textAnchor="middle" fill="#2ecc71" fontSize="10" fontWeight="bold">COURTYARD VOID</text>

              {/* First Floor (+4.5 to +8.5m) */}
              <rect x="260" y="190" width="440" height="80" fill="rgba(255,255,255,0.03)" stroke="#475569" strokeWidth="1.5" />
              <rect x="410" y="190" width="140" height="80" fill="none" stroke="#2ecc71" strokeWidth="1" strokeDasharray="3 3" />

              {/* Roof Terrace (+8.5m) */}
              <line x1="240" y1="190" x2="720" y2="190" stroke="#d4af37" strokeWidth="3" />
              <text x="730" y="194" fill="#d4af37" fontSize="10" fontWeight="bold">ROOF TERRACE (+8,500 mm)</text>
              <text x="730" y="274" fill="#94a3b8" fontSize="10">FIRST FLOOR (+4,500 mm)</text>

              {/* Overhangs and Louvers / Jaali */}
              {/* West Facade (Right side) - Denser Jaali & Vertical Fins */}
              <rect x="700" y="190" width="22" height="80" fill="rgba(200, 125, 85, 0.3)" stroke="#c87d55" strokeWidth="1.5" />
              <line x1="722" y1="190" x2="722" y2="270" stroke="#f59e0b" strokeWidth="3" />
              <text x="735" y="235" fill="#f59e0b" fontSize="10" fontWeight="bold">WEST JAALI (40% POROSITY)</text>

              {/* South Facade Overhang (450 mm cantilevers) */}
              <rect x="235" y="185" width="25" height="6" fill="#d4af37" />
              <rect x="235" y="265" width="25" height="6" fill="#d4af37" />
              <text x="160" y="225" fill="#d4af37" fontSize="10" fontWeight="bold">450 mm DEEP SHADING</text>

              {/* Dynamic Sun Position & Beams */}
              {solarTime === 'morning' && (
                <g>
                  {/* Sun at East */}
                  <circle cx="210" cy="240" r="24" fill="#f59e0b" filter="drop-shadow(0 0 16px #f59e0b)" />
                  <text x="210" y="244" textAnchor="middle" fill="#000" fontSize="10" fontWeight="bold">SUN 38°</text>
                  {/* Solar Ray Path */}
                  <polygon points="210,240 260,280 260,360 210,360" fill="url(#sunBeam)" />
                  <line x1="210" y1="240" x2="260" y2="280" stroke="#f59e0b" strokeWidth="2" strokeDasharray="5 3" />
                  {/* Annotations */}
                  <rect x="80" y="130" width="200" height="70" rx="6" fill="#0f172a" stroke="#f59e0b" strokeWidth="1" />
                  <text x="90" y="150" fill="#f59e0b" fontSize="11" fontWeight="bold">EAST MORNING SUN (09:00)</text>
                  <text x="90" y="168" fill="#e2e8f0" fontSize="9">• Gentle thermal wake-up</text>
                  <text x="90" y="184" fill="#e2e8f0" fontSize="9">• Glare-free daylight harvested in retail</text>
                </g>
              )}

              {solarTime === 'noon' && (
                <g>
                  {/* Sun at Solar Noon */}
                  <circle cx="480" cy="85" r="28" fill="#fbbf24" filter="drop-shadow(0 0 20px #fbbf24)" />
                  <text x="480" y="89" textAnchor="middle" fill="#000" fontSize="11" fontWeight="bold">SUN 78°</text>
                  {/* Solar Rays Blocked by 450 mm Overhangs */}
                  <polygon points="480,85 240,190 260,190" fill="url(#sunBeam)" />
                  <polygon points="480,85 410,190 550,190" fill="url(#sunBeam)" />
                  {/* Shadow Cast on Facade Glazing */}
                  <rect x="260" y="200" width="150" height="70" fill="url(#coolShadow)" />
                  <text x="335" y="240" textAnchor="middle" fill="#00e5ff" fontSize="10" fontWeight="bold">100% SHADED GLASS</text>
                  {/* Sun reaches courtyard floor directly */}
                  <polygon points="480,85 415,360 545,360" fill="rgba(255, 215, 0, 0.12)" />
                  <text x="480" y="340" textAnchor="middle" fill="#f59e0b" fontSize="10" fontWeight="bold">SUNLIT COURTYARD HEARTH</text>

                  <rect x="680" y="80" width="220" height="75" rx="6" fill="#0f172a" stroke="#00e5ff" strokeWidth="1" />
                  <text x="690" y="100" fill="#00e5ff" fontSize="11" fontWeight="bold">SOLAR NOON CUT-OFF (12:30)</text>
                  <text x="690" y="118" fill="#e2e8f0" fontSize="9">• High summer sun angle: 78° elevation</text>
                  <text x="690" y="132" fill="#e2e8f0" fontSize="9">• 450 mm overhangs shade 100% glazing</text>
                  <text x="690" y="146" fill="#2ecc71" fontSize="9">• Zero air-conditioning cooling penalty</text>
                </g>
              )}

              {solarTime === 'afternoon' && (
                <g>
                  {/* Sun at West Low Angle */}
                  <circle cx="780" cy="270" r="26" fill="#ea580c" filter="drop-shadow(0 0 20px #ea580c)" />
                  <text x="780" y="274" textAnchor="middle" fill="#fff" fontSize="10" fontWeight="bold">SUN 28°</text>
                  {/* Rays intercepted by Jaali screen & 32° vertical fins */}
                  <line x1="780" y1="270" x2="722" y2="230" stroke="#ea580c" strokeWidth="2.5" strokeDasharray="5 3" />
                  <line x1="780" y1="270" x2="722" y2="250" stroke="#ea580c" strokeWidth="2.5" strokeDasharray="5 3" />
                  <line x1="780" y1="270" x2="700" y2="330" stroke="#ea580c" strokeWidth="2.5" strokeDasharray="5 3" />
                  {/* Soft filtered light behind Jaali */}
                  <rect x="630" y="195" width="70" height="70" fill="rgba(0, 229, 255, 0.1)" stroke="var(--cyan)" strokeWidth="1" strokeDasharray="2 2" />
                  <text x="665" y="235" textAnchor="middle" fill="var(--cyan)" fontSize="9" fontWeight="bold">FILTERED 60%</text>

                  <rect x="680" y="320" width="240" height="75" rx="6" fill="#0f172a" stroke="#ea580c" strokeWidth="1" />
                  <text x="690" y="340" fill="#ea580c" fontSize="11" fontWeight="bold">WEST AFTERNOON GLARE (16:00)</text>
                  <text x="690" y="358" fill="#e2e8f0" fontSize="9">• Low altitude 28° west harsh solar glare</text>
                  <text x="690" y="372" fill="#e2e8f0" fontSize="9">• Terracotta Jaali screen blocks 54% glare</text>
                  <text x="690" y="386" fill="#2ecc71" fontSize="9">• Balcony planter boxes absorb thermal radiant load</text>
                </g>
              )}
            </svg>
          </div>
        )}

        {/* ============================================================== */}
        {/* 2. COURTYARD STACK VENTILATION DIAGRAM */}
        {/* ============================================================== */}
        {activeDiagram === 'ventilation' && (
          <div className="diagram-inner">
            <div className="diagram-header-bar">
              <div>
                <strong className="cyan-text">DIAGRAM 02: CENTRAL COURTYARD PASSIVE STACK CHIMNEY EFFECT</strong>
                <span className="diagram-subtext"> • Natural convective draft: Cool air intakes over water mirror, warm air buoyant exhaust</span>
              </div>
              <div className="badge-tag">Biophilic -3.2°C Cooling</div>
            </div>

            <svg viewBox="0 0 960 480" className="interactive-diagram-svg">
              <rect width="960" height="480" fill="#070c16" rx="8" />

              {/* Levels Datum */}
              <line x1="80" y1="360" x2="880" y2="360" stroke="#334155" strokeWidth="2" />
              <text x="90" y="352" fill="#94a3b8" fontSize="10">GROUND LEVEL (0.00 mm)</text>
              <line x1="80" y1="440" x2="880" y2="440" stroke="#1e293b" strokeWidth="1.5" strokeDasharray="4 2" />
              <text x="90" y="432" fill="#64748b" fontSize="9">BASEMENT LEVEL (-3,500 mm)</text>
              <line x1="80" y1="260" x2="880" y2="260" stroke="#334155" strokeWidth="1.5" strokeDasharray="4 2" />
              <text x="90" y="252" fill="#94a3b8" fontSize="10">FIRST FLOOR (+4,500 mm)</text>
              <line x1="80" y1="160" x2="880" y2="160" stroke="#d4af37" strokeWidth="2" />
              <text x="90" y="152" fill="#d4af37" fontSize="10" fontWeight="bold">PODIUM ROOF TERRACE (+8,500 mm)</text>

              {/* Building Massing Wings */}
              {/* West Commercial Wing */}
              <rect x="180" y="160" width="220" height="200" fill="rgba(255,255,255,0.02)" stroke="#475569" strokeWidth="2" />
              <text x="290" y="210" textAnchor="middle" fill="#fff" fontSize="12" fontWeight="bold">COMMUNITY HALL & CO-WORKING</text>
              <text x="290" y="230" textAnchor="middle" fill="var(--cyan)" fontSize="10">First Floor (+4,500 mm)</text>
              <text x="290" y="310" textAnchor="middle" fill="#fff" fontSize="12" fontWeight="bold">RETAIL GALLERIA & BOUTIQUES</text>
              <text x="290" y="330" textAnchor="middle" fill="var(--accent)" fontSize="10">Ground Floor (0.00 mm)</text>

              {/* East Commercial Wing */}
              <rect x="560" y="160" width="220" height="200" fill="rgba(255,255,255,0.02)" stroke="#475569" strokeWidth="2" />
              <text x="670" y="210" textAnchor="middle" fill="#fff" fontSize="12" fontWeight="bold">FITNESS GYM & YOGA DECK</text>
              <text x="670" y="230" textAnchor="middle" fill="var(--cyan)" fontSize="10">First Floor (+4,500 mm)</text>
              <text x="670" y="310" textAnchor="middle" fill="#fff" fontSize="12" fontWeight="bold">ALFRESCO CAFE & RESIDENTIAL LOBBY</text>
              <text x="670" y="330" textAnchor="middle" fill="var(--accent)" fontSize="10">Ground Floor (0.00 mm)</text>

              {/* Central 12m x 15m Courtyard Lightwell */}
              <rect x="400" y="160" width="160" height="200" fill="rgba(46, 204, 113, 0.05)" stroke="#2ecc71" strokeWidth="1.5" strokeDasharray="4 2" />
              {/* Water Feature Mirror at Courtyard Base */}
              <rect x="420" y="348" width="120" height="12" fill="#00e5ff" opacity="0.7" rx="3" />
              <text x="480" y="358" textAnchor="middle" fill="#070c16" fontSize="9" fontWeight="bold">WATER MIRROR (-3.2°C)</text>

              {/* Basement Light Wells / Ventilation Grates */}
              <rect x="420" y="360" width="40" height="80" fill="rgba(0, 229, 255, 0.08)" stroke="#00e5ff" strokeWidth="1" strokeDasharray="3 3" />
              <rect x="500" y="360" width="40" height="80" fill="rgba(0, 229, 255, 0.08)" stroke="#00e5ff" strokeWidth="1" strokeDasharray="3 3" />
              <text x="480" y="410" textAnchor="middle" fill="#00e5ff" fontSize="9" fontWeight="bold">LIGHT WELLS</text>

              {/* Flow Arrows & Vector Lines */}
              {/* 1. Cool Fresh Air Intake at Ground Pedestrian Promenade (Blue Arrows) */}
              <path d="M 80 340 Q 140 340 180 340" fill="none" stroke="#00e5ff" strokeWidth="3" markerEnd="url(#blueArrow)" />
              <path d="M 880 340 Q 820 340 780 340" fill="none" stroke="#00e5ff" strokeWidth="3" />
              <text x="130" y="330" textAnchor="middle" fill="#00e5ff" fontSize="10" fontWeight="bold">COOL INTAKE 1.3 m/s</text>
              <text x="830" y="330" textAnchor="middle" fill="#00e5ff" fontSize="10" fontWeight="bold">COOL INTAKE 1.3 m/s</text>

              {/* Air flowing across water mirror, cooling and evaporating */}
              <path d="M 380 345 C 410 345, 420 340, 440 330" fill="none" stroke="#00e5ff" strokeWidth="2.5" />
              <path d="M 580 345 C 550 345, 540 340, 520 330" fill="none" stroke="#00e5ff" strokeWidth="2.5" />

              {/* 2. Rising Warm Air Convection Stack (Warm Cyan -> Amber Arrows Ascending) */}
              <g stroke="#f59e0b" strokeWidth="2.5" fill="none">
                <path d="M 450 320 Q 445 240 455 140" strokeDasharray="6 4" />
                <path d="M 480 310 Q 480 230 480 120" strokeDasharray="6 4" />
                <path d="M 510 320 Q 515 240 505 140" strokeDasharray="6 4" />
              </g>

              {/* Exhaust Plume at Roof Pergola */}
              <ellipse cx="480" cy="115" rx="60" ry="20" fill="rgba(245, 158, 11, 0.15)" stroke="#f59e0b" strokeWidth="1" strokeDasharray="4 2" />
              <text x="480" y="112" textAnchor="middle" fill="#f59e0b" fontSize="11" fontWeight="bold">WARM EXHAUST PLUME</text>
              <text x="480" y="126" textAnchor="middle" fill="#94a3b8" fontSize="8">Open Sky Roof Crown (+8,500 mm)</text>

              {/* Cross-Breeze Ventilation into First Floor Terraces */}
              <path d="M 430 240 Q 370 230 310 230" fill="none" stroke="#2ecc71" strokeWidth="2" strokeDasharray="4 2" />
              <path d="M 530 240 Q 590 230 650 230" fill="none" stroke="#2ecc71" strokeWidth="2" strokeDasharray="4 2" />
              <text x="480" y="240" textAnchor="middle" fill="#2ecc71" fontSize="10" fontWeight="bold">INDUCED INDOOR CROSS-DRAFT</text>

              {/* Technical Performance Schedule */}
              <rect x="180" y="40" width="600" height="70" rx="6" fill="#0f172a" stroke="#2ecc71" strokeWidth="1" />
              <text x="195" y="62" fill="#2ecc71" fontSize="11" fontWeight="bold">PASSIVE VENTILATION SIMULATION RESULTS (NBC PART 8 / ASHRAE 55)</text>
              <text x="195" y="80" fill="#e2e8f0" fontSize="10">• Air Change Rate (ACH): 8.4 Air Changes/Hour passively driven through courtyard chimney</text>
              <text x="195" y="96" fill="#00e5ff" fontSize="10">• Microclimate Drop: -3.2°C ambient reduction via water evaporation & native Champa/Neem trees</text>
            </svg>
          </div>
        )}

        {/* ============================================================== */}
        {/* 3. CIRCULATION & FUNCTIONAL SEGREGATION DIAGRAM */}
        {/* ============================================================== */}
        {activeDiagram === 'circulation' && (
          <div className="diagram-inner">
            <div className="diagram-header-bar">
              <div>
                <strong className="cyan-text">DIAGRAM 03: MULTI-TIER CIRCULATION & FIRE EGRESS FLOWCHART</strong>
                <span className="diagram-subtext"> • Segregated Commercial, Residential Tower, Service/Loading, and Vehicular Access</span>
              </div>
              <div className="badge-tag">NBC Part 4 Compliant</div>
            </div>

            <svg viewBox="0 0 960 480" className="interactive-diagram-svg">
              <rect width="960" height="480" fill="#070c16" rx="8" />

              {/* Legend Bar */}
              <g transform="translate(60, 20)">
                <circle cx="10" cy="10" r="6" fill="#00e5ff" />
                <text x="25" y="14" fill="#00e5ff" fontSize="10" fontWeight="bold">Commercial Retail & Cafe Guests</text>

                <circle cx="240" cy="10" r="6" fill="#d4af37" />
                <text x="255" y="14" fill="#d4af37" fontSize="10" fontWeight="bold">Private Residential Tower Residents</text>

                <circle cx="510" cy="10" r="6" fill="#9333ea" />
                <text x="525" y="14" fill="#9333ea" fontSize="10" fontWeight="bold">Vehicular Ramp & EV Parking (1:8)</text>

                <circle cx="760" cy="10" r="6" fill="#ef4444" />
                <text x="775" y="14" fill="#ef4444" fontSize="10" fontWeight="bold">Service Loading & 2× Fire Exits</text>
              </g>

              {/* Site Plan Geometry (40m x 50m Plot) */}
              <rect x="140" y="60" width="680" height="380" fill="none" stroke="rgba(255,255,255,0.15)" strokeWidth="1.5" strokeDasharray="6 4" />
              <text x="150" y="80" fill="#64748b" fontSize="10">SITE BOUNDARY: 40,000 × 50,000 mm</text>

              {/* Podium Footprint (32m x 40m) */}
              <rect x="220" y="100" width="520" height="300" fill="rgba(255,255,255,0.03)" stroke="var(--cyan)" strokeWidth="2" />

              {/* Central Courtyard (12m x 15m) */}
              <rect x="390" y="170" width="180" height="160" fill="rgba(46, 204, 113, 0.12)" stroke="#2ecc71" strokeWidth="2" />
              <text x="480" y="245" textAnchor="middle" fill="#2ecc71" fontSize="12" fontWeight="bold">CENTRAL COURTYARD</text>
              <text x="480" y="265" textAnchor="middle" fill="#fff" fontSize="9">12,000 × 15,000 mm Open Atrium</text>

              {/* Functional Zones */}
              {/* Anchor Retail 1 (West) */}
              <rect x="235" y="115" width="140" height="120" fill="rgba(0, 229, 255, 0.08)" stroke="#00e5ff" strokeWidth="1" />
              <text x="305" y="170" textAnchor="middle" fill="#00e5ff" fontSize="10" fontWeight="bold">RETAIL SHOP 01</text>
              <text x="305" y="185" textAnchor="middle" fill="#94a3b8" fontSize="8">Double-Height Glazing</text>

              {/* Anchor Retail 2 (East Front) */}
              <rect x="585" y="115" width="140" height="120" fill="rgba(0, 229, 255, 0.08)" stroke="#00e5ff" strokeWidth="1" />
              <text x="655" y="170" textAnchor="middle" fill="#00e5ff" fontSize="10" fontWeight="bold">RETAIL SHOP 02</text>
              <text x="655" y="185" textAnchor="middle" fill="#94a3b8" fontSize="8">Boutique Flagship</text>

              {/* Cafe & Alfresco (South of Courtyard) */}
              <rect x="390" y="340" width="180" height="50" fill="rgba(245, 158, 11, 0.12)" stroke="#f59e0b" strokeWidth="1" />
              <text x="480" y="370" textAnchor="middle" fill="#f59e0b" fontSize="10" fontWeight="bold">ALFRESCO CAFE & PATIO</text>

              {/* Residential Grand Lobby (Isolated NE Corner) */}
              <rect x="620" y="250" width="105" height="140" fill="rgba(212, 175, 55, 0.18)" stroke="#d4af37" strokeWidth="2" />
              <text x="672" y="300" textAnchor="middle" fill="#d4af37" fontSize="10" fontWeight="bold">RESIDENTIAL</text>
              <text x="672" y="315" textAnchor="middle" fill="#d4af37" fontSize="10" fontWeight="bold">TOWER LOBBY</text>
              <text x="672" y="335" textAnchor="middle" fill="#fff" fontSize="8">2 Dedicated Lifts</text>
              <text x="672" y="350" textAnchor="middle" fill="#2ecc71" fontSize="8">Biometric Airlock</text>

              {/* Service & Loading Dock (Rear NW) */}
              <rect x="235" y="250" width="140" height="70" fill="rgba(239, 68, 68, 0.12)" stroke="#ef4444" strokeWidth="1.5" />
              <text x="305" y="280" textAnchor="middle" fill="#ef4444" fontSize="10" fontWeight="bold">SERVICE & LOADING</text>
              <text x="305" y="295" textAnchor="middle" fill="#fff" fontSize="8">Garbage Chute / Delivery Bay</text>

              {/* Toilets & Facilities (Rear SW) */}
              <rect x="235" y="330" width="140" height="60" fill="rgba(148, 163, 184, 0.12)" stroke="#94a3b8" strokeWidth="1" />
              <text x="305" y="360" textAnchor="middle" fill="#94a3b8" fontSize="10" fontWeight="bold">PUBLIC RESTROOMS (M/F/Accessible)</text>

              {/* Ramp Entry to Basement (West side) */}
              <rect x="145" y="115" width="60" height="150" fill="rgba(147, 51, 234, 0.2)" stroke="#9333ea" strokeWidth="2" />
              <text x="175" y="190" textAnchor="middle" transform="rotate(-90 175 190)" fill="#9333ea" fontSize="10" fontWeight="bold">3,600 mm RAMP (1:8)</text>

              {/* 2 Fire Staircases */}
              <rect x="345" y="115" width="30" height="40" fill="#ef4444" opacity="0.8" />
              <text x="360" y="138" textAnchor="middle" fill="#fff" fontSize="8" fontWeight="bold">ST-1</text>
              <rect x="585" y="350" width="30" height="40" fill="#ef4444" opacity="0.8" />
              <text x="600" y="373" textAnchor="middle" fill="#fff" fontSize="8" fontWeight="bold">ST-2</text>

              {/* Flow Path Lines */}
              {/* Path 1: Pedestrian Retail Promenade (Cyan) */}
              <path d="M 480 60 L 480 115 L 480 170" fill="none" stroke="#00e5ff" strokeWidth="3" strokeDasharray="6 3" />
              <circle cx="480" cy="90" r="4" fill="#00e5ff" />
              <text x="490" y="90" fill="#00e5ff" fontSize="9" fontWeight="bold">Main Pedestrian Galleria</text>

              {/* Path 2: Dedicated Residential Resident Entry (Gold) */}
              <path d="M 750 60 L 750 250 L 725 250" fill="none" stroke="#d4af37" strokeWidth="3" />
              <circle cx="750" cy="150" r="4" fill="#d4af37" />
              <text x="760" y="150" fill="#d4af37" fontSize="9" fontWeight="bold">Private Resident Pathway (No Retail Mixing)</text>

              {/* Path 3: Service & Delivery Vehicles (Red) */}
              <path d="M 205 440 L 205 285 L 235 285" fill="none" stroke="#ef4444" strokeWidth="2.5" strokeDasharray="4 2" />
              <text x="120" y="420" fill="#ef4444" fontSize="9" fontWeight="bold">Rear Service Entry</text>
            </svg>
          </div>
        )}
      </div>
    </section>
  );
}
