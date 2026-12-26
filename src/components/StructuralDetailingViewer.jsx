import React, { useState } from 'react';

export default function StructuralDetailingViewer() {
  const [activeTab, setActiveTab] = useState('framing');
  const [showDimensions, setShowDimensions] = useState(true);
  const [showCallouts, setShowCallouts] = useState(true);

  return (
    <section className="structural-section container">
      <div className="section-header">
        <div className="section-badge">Revit BIM Deliverable</div>
        <h2 className="section-title">2D Structural Drawings & <span>Reinforcement Detailing</span></h2>
        <p className="section-subtitle">
          Engineering documentation complying with IS 13920 / ACI 318 seismic ductile detailing. Modeled in Autodesk Revit with full rebar schedules and millimeter dimensions.
        </p>
      </div>

      {/* Structural Stats Banner */}
      <div className="structural-stats-grid glass">
        <div className="stat-item">
          <span className="stat-label">Structural Grid</span>
          <span className="stat-val highlight">8,000 × 8,000 mm</span>
          <span className="stat-sub">Optimized for 3 parking bays</span>
        </div>
        <div className="stat-item">
          <span className="stat-label">Concrete Grades</span>
          <span className="stat-val">M40 / M30</span>
          <span className="stat-sub">Columns M40 • Slabs/Beams M30</span>
        </div>
        <div className="stat-item">
          <span className="stat-label">Reinforcement Grade</span>
          <span className="stat-val highlight">Fe500D TMT</span>
          <span className="stat-sub">High ductility seismic grade</span>
        </div>
        <div className="stat-item">
          <span className="stat-label">Lateral Stability</span>
          <span className="stat-val">Dual Shear Cores</span>
          <span className="stat-sub">300 mm thick RCC core walls</span>
        </div>
      </div>

      {/* Drawing Sub-Navigation */}
      <div className="drawing-nav-bar glass">
        <div className="drawing-tabs">
          <button 
            className={`drawing-tab-btn ${activeTab === 'framing' ? 'active' : ''}`}
            onClick={() => setActiveTab('framing')}
          >
            📐 Floor Framing Plan (Level 2)
          </button>
          <button 
            className={`drawing-tab-btn ${activeTab === 'column' ? 'active' : ''}`}
            onClick={() => setActiveTab('column')}
          >
            🏛️ Column C1 Section & Elevation
          </button>
          <button 
            className={`drawing-tab-btn ${activeTab === 'beam' ? 'active' : ''}`}
            onClick={() => setActiveTab('beam')}
          >
            📏 Beam B1 Reinforcement
          </button>
          <button 
            className={`drawing-tab-btn ${activeTab === 'slab' ? 'active' : ''}`}
            onClick={() => setActiveTab('slab')}
          >
            🧱 Slab S1 & Tile Flooring
          </button>
          <button 
            className={`drawing-tab-btn ${activeTab === 'stairs' ? 'active' : ''}`}
            onClick={() => setActiveTab('stairs')}
          >
            🪜 Staircase ST1 Detailing
          </button>
          <button 
            className={`drawing-tab-btn ${activeTab === 'schedule' ? 'active' : ''}`}
            onClick={() => setActiveTab('schedule')}
          >
            📋 Rebar Schedule (BBS)
          </button>
        </div>

        <div className="drawing-controls">
          <button 
            className={`toggle-ctrl-btn ${showDimensions ? 'active' : ''}`}
            onClick={() => setShowDimensions(!showDimensions)}
            title="Toggle mm Dimensions"
          >
            Dimensions (mm): {showDimensions ? 'ON' : 'OFF'}
          </button>
          <button 
            className={`toggle-ctrl-btn ${showCallouts ? 'active' : ''}`}
            onClick={() => setShowCallouts(!showCallouts)}
            title="Toggle Revit Tags"
          >
            Tags: {showCallouts ? 'ON' : 'OFF'}
          </button>
        </div>
      </div>

      {/* Blueprint Canvas Container */}
      <div className="blueprint-stage glass">
        <div className="blueprint-sheet-header">
          <div className="sheet-id">AUTODESK REVIT 2026 • SHEET S-102</div>
          <div className="sheet-title">
            {activeTab === 'framing' && 'LEVEL 2 STRUCTURAL FRAMING PLAN (RESIDENTIAL TRANSFER)'}
            {activeTab === 'column' && 'TYPICAL COLUMN C1 (750×750 mm) CROSS SECTION & ELEVATION'}
            {activeTab === 'beam' && 'LONGITUDINAL REINFORCEMENT SECTION OF BEAM B1 (400×600 mm)'}
            {activeTab === 'slab' && 'TWO-WAY SLAB S1 REINFORCEMENT & VITRIFIED TILE FLOORING BUILD-UP'}
            {activeTab === 'stairs' && 'DOG-LEGGED EGRESS STAIRCASE ST1 WAIST SLAB DETAILING'}
            {activeTab === 'schedule' && 'REINFORCEMENT BAR BENDING SCHEDULE (BBS) & MATERIAL ESTIMATE'}
          </div>
          <div className="sheet-scale">SCALE: {activeTab === 'framing' ? '1:100' : '1:20'} | UNITS: MM</div>
        </div>

        {/* Dynamic Blueprint Content */}
        <div className="blueprint-viewport">
          {activeTab === 'framing' && (
            <svg viewBox="0 0 1000 680" className="blueprint-svg">
              <defs>
                <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
                  <path d="M 40 0 L 0 0 0 40" fill="none" stroke="rgba(0, 229, 255, 0.08)" strokeWidth="1"/>
                </pattern>
                <marker id="arrow" viewBox="0 0 10 10" refX="5" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
                  <path d="M 0 0 L 10 5 L 0 10 z" fill="var(--cyan)"/>
                </marker>
              </defs>

              <rect width="1000" height="680" fill="rgba(8, 14, 26, 0.95)" />
              <rect width="1000" height="680" fill="url(#grid)" />

              {/* Grid Lines - Horizontal (A to F) */}
              {[120, 220, 320, 420, 520, 620].map((y, idx) => (
                <g key={`h-grid-${idx}`}>
                  <line x1="80" y1={y} x2="920" y2={y} stroke="rgba(212, 175, 55, 0.4)" strokeWidth="1" strokeDasharray="6 3"/>
                  <circle cx="50" cy={y} r="14" fill="#0a0a0c" stroke="var(--accent)" strokeWidth="1.5"/>
                  <text x="50" y={y + 5} textAnchor="middle" fill="var(--accent)" fontSize="12" fontWeight="bold">{String.fromCharCode(65 + idx)}</text>
                  <circle cx="950" cy={y} r="14" fill="#0a0a0c" stroke="var(--accent)" strokeWidth="1.5"/>
                  <text x="950" y={y + 5} textAnchor="middle" fill="var(--accent)" fontSize="12" fontWeight="bold">{String.fromCharCode(65 + idx)}</text>
                </g>
              ))}

              {/* Grid Lines - Vertical (1 to 7) */}
              {[120, 240, 360, 480, 600, 720, 840].map((x, idx) => (
                <g key={`v-grid-${idx}`}>
                  <line x1={x} y1="80" x2={x} y2="640" stroke="rgba(212, 175, 55, 0.4)" strokeWidth="1" strokeDasharray="6 3"/>
                  <circle cx={x} cy="50" r="14" fill="#0a0a0c" stroke="var(--accent)" strokeWidth="1.5"/>
                  <text x={x} y="55" textAnchor="middle" fill="var(--accent)" fontSize="12" fontWeight="bold">{idx + 1}</text>
                  <circle cx={x} cy="660" r="14" fill="#0a0a0c" stroke="var(--accent)" strokeWidth="1.5"/>
                  <text x={x} y="665" textAnchor="middle" fill="var(--accent)" fontSize="12" fontWeight="bold">{idx + 1}</text>
                </g>
              ))}

              {/* Primary Floor Slab S1 Fill */}
              <rect x="120" y="120" width="720" height="500" fill="rgba(0, 229, 255, 0.05)" stroke="var(--cyan)" strokeWidth="2"/>

              {/* Central Courtyard Cutout (16m x 14m = 2 bays x 2 bays) */}
              <g>
                <rect x="360" y="220" width="240" height="200" fill="#0a0a0c" stroke="var(--accent)" strokeWidth="2.5" strokeDasharray="8 4"/>
                <line x1="360" y1="220" x2="600" y2="420" stroke="rgba(212, 175, 55, 0.3)" strokeWidth="1"/>
                <line x1="600" y1="220" x2="360" y2="420" stroke="rgba(212, 175, 55, 0.3)" strokeWidth="1"/>
                <rect x="400" y="300" width="160" height="40" rx="4" fill="rgba(25, 25, 30, 0.85)" stroke="var(--accent)" strokeWidth="1"/>
                <text x="480" y="324" textAnchor="middle" fill="var(--accent)" fontSize="12" fontWeight="bold">OPEN COURTYARD</text>
                <text x="480" y="338" textAnchor="middle" fill="var(--text-muted)" fontSize="9">12,000 × 15,000 mm (OPEN TO SKY)</text>
              </g>

              {/* Shear Walls around Elevators & Stairs */}
              <rect x="230" y="215" width="20" height="110" fill="var(--accent)" opacity="0.8"/>
              <rect x="230" y="215" width="110" height="20" fill="var(--accent)" opacity="0.8"/>
              <rect x="710" y="215" width="20" height="110" fill="var(--accent)" opacity="0.8"/>
              <rect x="620" y="215" width="110" height="20" fill="var(--accent)" opacity="0.8"/>

              {/* Primary Beams B1 (400 x 600 mm) */}
              {[120, 220, 320, 420, 520, 620].map((y) => (
                <line key={`b-h-${y}`} x1="120" y1={y} x2="840" y2={y} stroke="var(--cyan)" strokeWidth="4" opacity="0.7"/>
              ))}
              {[120, 240, 360, 480, 600, 720, 840].map((x) => (
                <line key={`b-v-${x}`} x1={x} y1="120" x2={x} y2="620" stroke="var(--cyan)" strokeWidth="4" opacity="0.7"/>
              ))}

              {/* Columns C1 (750 x 750 mm) at all Grid Intersections */}
              {[120, 220, 320, 420, 520, 620].map((y) => 
                [120, 240, 360, 480, 600, 720, 840].map((x) => {
                  // Skip columns inside courtyard cutout except edge perimeter
                  if (x > 360 && x < 600 && y > 220 && y < 420) return null;
                  return (
                    <g key={`col-${x}-${y}`}>
                      <rect x={x - 10} y={y - 10} width="20" height="20" fill="#ffffff" stroke="var(--accent)" strokeWidth="1.5"/>
                      <line x1={x - 10} y1={y - 10} x2={x + 10} y2={y + 10} stroke="#333" strokeWidth="1"/>
                      <line x1={x + 10} y1={y - 10} x2={x - 10} y2={y + 10} stroke="#333" strokeWidth="1"/>
                    </g>
                  );
                })
              )}

              {/* Dimensions in mm */}
              {showDimensions && (
                <g>
                  {/* Grid spacing callouts */}
                  <line x1="120" y1="95" x2="240" y2="95" stroke="var(--cyan)" strokeWidth="1.5" markerStart="url(#arrow)" markerEnd="url(#arrow)"/>
                  <text x="180" y="88" textAnchor="middle" fill="var(--cyan)" fontSize="11" fontWeight="bold">8,000 mm</text>

                  <line x1="240" y1="95" x2="360" y2="95" stroke="var(--cyan)" strokeWidth="1.5" markerStart="url(#arrow)" markerEnd="url(#arrow)"/>
                  <text x="300" y="88" textAnchor="middle" fill="var(--cyan)" fontSize="11" fontWeight="bold">8,000 mm</text>

                  {/* Vertical Bay Spacing */}
                  <line x1="90" y1="120" x2="90" y2="220" stroke="var(--cyan)" strokeWidth="1.5" markerStart="url(#arrow)" markerEnd="url(#arrow)"/>
                  <text x="80" y="175" textAnchor="end" fill="var(--cyan)" fontSize="11" fontWeight="bold">8,000 mm</text>

                  {/* Overall Dimensions */}
                  <line x1="120" y1="645" x2="840" y2="645" stroke="var(--accent)" strokeWidth="2" markerStart="url(#arrow)" markerEnd="url(#arrow)"/>
                  <text x="480" y="660" textAnchor="middle" fill="var(--accent)" fontSize="13" fontWeight="bold">BUILDING ENVELOPE: 32,000 × 40,000 mm (8m × 8m GRID • PLOT 40×50m)</text>
                </g>
              )}

              {/* Callouts & Annotations */}
              {showCallouts && (
                <g>
                  {/* Column Tag */}
                  <path d="M 120 120 L 160 80 H 210" fill="none" stroke="var(--cyan)" strokeWidth="1"/>
                  <rect x="210" y="65" width="70" height="24" rx="3" fill="#141419" stroke="var(--cyan)" strokeWidth="1"/>
                  <text x="245" y="81" textAnchor="middle" fill="var(--cyan)" fontSize="10" fontWeight="bold">C1 (750×750)</text>

                  {/* Beam Tag */}
                  <path d="M 300 220 L 330 180 H 380" fill="none" stroke="var(--accent)" strokeWidth="1"/>
                  <rect x="380" y="165" width="70" height="24" rx="3" fill="#141419" stroke="var(--accent)" strokeWidth="1"/>
                  <text x="415" y="181" textAnchor="middle" fill="var(--accent)" fontSize="10" fontWeight="bold">B1 (400×600)</text>

                  {/* Slab Tag */}
                  <rect x="210" y="490" width="100" height="30" rx="3" fill="#141419" stroke="var(--cyan)" strokeWidth="1"/>
                  <text x="260" y="508" textAnchor="middle" fill="#fff" fontSize="10" fontWeight="bold">SLAB S1 (200 mm)</text>
                  <text x="260" y="518" textAnchor="middle" fill="var(--cyan)" fontSize="8">Fe500D 10Φ @ 150 c/c</text>

                  {/* Shear Core Tag */}
                  <rect x="200" y="270" width="110" height="22" rx="3" fill="#141419" stroke="var(--accent)" strokeWidth="1"/>
                  <text x="255" y="285" textAnchor="middle" fill="var(--accent)" fontSize="9" fontWeight="bold">SW-1 (300 mm CORE)</text>
                </g>
              )}
            </svg>
          )}

          {activeTab === 'column' && (
            <svg viewBox="0 0 1000 680" className="blueprint-svg">
              <rect width="1000" height="680" fill="rgba(8, 14, 26, 0.95)" />

              {/* Column Cross Section (Left) */}
              <g transform="translate(80, 100)">
                <text x="180" y="30" textAnchor="middle" fill="var(--accent)" fontSize="16" fontWeight="bold">CROSS SECTION C1-C1</text>
                <text x="180" y="50" textAnchor="middle" fill="var(--text-muted)" fontSize="12">SCALE 1:10 • CONCRETE M40</text>

                {/* Column Body 750 x 750 mm representation */}
                <rect x="30" y="80" width="300" height="300" fill="rgba(255,255,255,0.04)" stroke="var(--cyan)" strokeWidth="3"/>
                {/* 40 mm Clear Cover Offset */}
                <rect x="46" y="96" width="268" height="268" fill="none" stroke="rgba(212,175,55,0.6)" strokeWidth="2" strokeDasharray="3 3"/>

                {/* 10mm Outer Rectangular Tie */}
                <rect x="48" y="98" width="264" height="264" rx="8" fill="none" stroke="var(--accent)" strokeWidth="2.5"/>

                {/* 10mm Diamond Inner Tie */}
                <polygon points="180,98 312,230 180,362 48,230" fill="none" stroke="var(--accent)" strokeWidth="2" strokeDasharray="4 2"/>

                {/* 12 Longitudinal Rebar (25 mm dia) */}
                {[
                  // 4 Corner Bars
                  { cx: 65, cy: 115 }, { cx: 295, cy: 115 },
                  { cx: 65, cy: 345 }, { cx: 295, cy: 345 },
                  // 2 Top & 2 Bottom Face Bars
                  { cx: 142, cy: 115 }, { cx: 218, cy: 115 },
                  { cx: 142, cy: 345 }, { cx: 218, cy: 345 },
                  // 2 Left & 2 Right Face Bars
                  { cx: 65, cy: 192 }, { cx: 65, cy: 268 },
                  { cx: 295, cy: 192 }, { cx: 295, cy: 268 },
                ].map((bar, i) => (
                  <g key={`bar-${i}`}>
                    <circle cx={bar.cx} cy={bar.cy} r="9" fill="#00e5ff" stroke="#ffffff" strokeWidth="1.5"/>
                    <circle cx={bar.cx} cy={bar.cy} r="4" fill="#0a0a0c"/>
                  </g>
                ))}

                {/* Dimensions */}
                {showDimensions && (
                  <g>
                    <line x1="30" y1="410" x2="330" y2="410" stroke="var(--cyan)" strokeWidth="1.5"/>
                    <text x="180" y="430" textAnchor="middle" fill="var(--cyan)" fontSize="13" fontWeight="bold">750 mm</text>
                    <line x1="360" y1="80" x2="360" y2="380" stroke="var(--cyan)" strokeWidth="1.5"/>
                    <text x="380" y="235" textAnchor="start" fill="var(--cyan)" fontSize="13" fontWeight="bold">750 mm</text>
                    <text x="180" y="470" textAnchor="middle" fill="var(--accent)" fontSize="12">CLEAR COVER = 40 mm ALL SIDES</text>
                  </g>
                )}

                {/* Callout */}
                <path d="M 295 115 L 340 70 H 420" fill="none" stroke="var(--cyan)" strokeWidth="1"/>
                <text x="350" y="65" fill="#fff" fontSize="11" fontWeight="bold">12 Nos 25Φ Fe500D</text>
                <text x="350" y="80" fill="var(--cyan)" fontSize="9">Main Longitudinal Rebar</text>

                <path d="M 180 98 L 220 50 H 300" fill="none" stroke="var(--accent)" strokeWidth="1"/>
                <text x="230" y="45" fill="var(--accent)" fontSize="10" fontWeight="bold">10Φ Ties @ 100/150 c/c</text>
              </g>

              {/* Column Elevation / Ductile Detailing (Right) */}
              <g transform="translate(560, 60)">
                <text x="160" y="30" textAnchor="middle" fill="var(--accent)" fontSize="16" fontWeight="bold">COLUMN ELEVATION & CONFINEMENT</text>
                <text x="160" y="50" textAnchor="middle" fill="var(--text-muted)" fontSize="12">SEISMIC DUCTILITY ZONE (IS 13920 / ACI 318)</text>

                {/* Floor Beam Slab intersection */}
                <rect x="20" y="70" width="280" height="50" fill="rgba(0,229,255,0.15)" stroke="var(--cyan)" strokeWidth="1.5"/>
                <text x="160" y="100" textAnchor="middle" fill="var(--cyan)" fontSize="11" fontWeight="bold">FLOOR SLAB & BEAM JUNCTION</text>

                {/* Column Body Height */}
                <rect x="70" y="120" width="180" height="420" fill="rgba(255,255,255,0.03)" stroke="var(--cyan)" strokeWidth="2"/>

                {/* Confinement Zones */}
                {/* Zone L/4 Upper (100 c/c) */}
                <rect x="70" y="120" width="180" height="100" fill="rgba(212,175,55,0.12)" stroke="var(--accent)" strokeWidth="1" strokeDasharray="3 3"/>
                {[135, 150, 165, 180, 195, 210].map(y => (
                  <line key={`tie-u-${y}`} x1="75" y1={y} x2="245" y2={y} stroke="var(--accent)" strokeWidth="1.5"/>
                ))}
                <text x="260" y="170" fill="var(--accent)" fontSize="10" fontWeight="bold">Zone 1: Ties @ 100 c/c</text>
                <text x="260" y="185" fill="var(--text-muted)" fontSize="8">Lo = Max(750, H/6, 450 mm)</text>

                {/* Zone Mid-Height (150 c/c) */}
                {[240, 270, 300, 330, 360, 390].map(y => (
                  <line key={`tie-m-${y}`} x1="75" y1={y} x2="245" y2={y} stroke="rgba(255,255,255,0.4)" strokeWidth="1.5"/>
                ))}
                <text x="260" y="320" fill="#fff" fontSize="10">Mid Zone: Ties @ 150 c/c</text>

                {/* Zone L/4 Lower (100 c/c) */}
                <rect x="70" y="440" width="180" height="100" fill="rgba(212,175,55,0.12)" stroke="var(--accent)" strokeWidth="1" strokeDasharray="3 3"/>
                {[455, 470, 485, 500, 515, 530].map(y => (
                  <line key={`tie-l-${y}`} x1="75" y1={y} x2="245" y2={y} stroke="var(--accent)" strokeWidth="1.5"/>
                ))}
                <text x="260" y="490" fill="var(--accent)" fontSize="10" fontWeight="bold">Zone 3: Ties @ 100 c/c</text>

                {/* Longitudinal rebar running vertically */}
                <line x1="85" y1="70" x2="85" y2="550" stroke="#00e5ff" strokeWidth="4"/>
                <line x1="160" y1="70" x2="160" y2="550" stroke="#00e5ff" strokeWidth="4"/>
                <line x1="235" y1="70" x2="235" y2="550" stroke="#00e5ff" strokeWidth="4"/>

                {/* Lap Splice Callout */}
                <rect x="65" y="270" width="190" height="45" fill="none" stroke="var(--cyan)" strokeWidth="1.5" strokeDasharray="4 2"/>
                <text x="50" y="300" textAnchor="end" fill="var(--cyan)" fontSize="10" fontWeight="bold">Staggered Lap Ld (50Φ)</text>
              </g>
            </svg>
          )}

          {activeTab === 'beam' && (
            <svg viewBox="0 0 1000 680" className="blueprint-svg">
              <rect width="1000" height="680" fill="rgba(8, 14, 26, 0.95)" />

              {/* Longitudinal Elevation */}
              <g transform="translate(60, 60)">
                <text x="440" y="30" textAnchor="middle" fill="var(--accent)" fontSize="16" fontWeight="bold">BEAM B1 (400 × 600 mm) LONGITUDINAL REINFORCEMENT</text>
                <text x="440" y="50" textAnchor="middle" fill="var(--text-muted)" fontSize="12">CLEAR SPAN = 7,250 mm (8,000 mm C/C) • CONCRETE M30 • Fe500D</text>

                {/* Left Column Support */}
                <rect x="20" y="80" width="80" height="320" fill="rgba(255,255,255,0.06)" stroke="var(--accent)" strokeWidth="1.5"/>
                <text x="60" y="240" textAnchor="middle" fill="var(--accent)" fontSize="11" fontWeight="bold">COL C1</text>

                {/* Right Column Support */}
                <rect x="780" y="80" width="80" height="320" fill="rgba(255,255,255,0.06)" stroke="var(--accent)" strokeWidth="1.5"/>
                <text x="820" y="240" textAnchor="middle" fill="var(--accent)" fontSize="11" fontWeight="bold">COL C1</text>

                {/* Beam Outline (400 x 600 mm) */}
                <rect x="100" y="120" width="680" height="200" fill="rgba(0, 229, 255, 0.05)" stroke="var(--cyan)" strokeWidth="2.5"/>

                {/* Top Rebar - Continuous (4 Nos 20Φ) */}
                <line x1="50" y1="145" x2="830" y2="145" stroke="#00e5ff" strokeWidth="4"/>
                {/* 90 degree hook into column */}
                <line x1="50" y1="145" x2="50" y2="220" stroke="#00e5ff" strokeWidth="4"/>
                <line x1="830" y1="145" x2="830" y2="220" stroke="#00e5ff" strokeWidth="4"/>

                {/* Extra Top Rebar over Supports (2 Nos 20Φ, L/3 curtailment = 2,400 mm) */}
                <line x1="50" y1="160" x2="320" y2="160" stroke="#d4af37" strokeWidth="3"/>
                <line x1="560" y1="160" x2="830" y2="160" stroke="#d4af37" strokeWidth="3"/>

                {/* Bottom Rebar - Continuous (4 Nos 20Φ) */}
                <line x1="50" y1="300" x2="830" y2="300" stroke="#00e5ff" strokeWidth="4"/>
                {/* 90 degree hook upwards */}
                <line x1="50" y1="300" x2="50" y2="230" stroke="#00e5ff" strokeWidth="4"/>
                <line x1="830" y1="300" x2="830" y2="230" stroke="#00e5ff" strokeWidth="4"/>

                {/* Shear Stirrups: 2d Zone @ 100 c/c (2d = 1,100 mm) */}
                {[120, 140, 160, 180, 200, 220, 240].map(x => (
                  <line key={`st-l-${x}`} x1={x} y1="145" x2={x} y2="300" stroke="var(--accent)" strokeWidth="1.5"/>
                ))}
                {[640, 660, 680, 700, 720, 740, 760].map(x => (
                  <line key={`st-r-${x}`} x1={x} y1="145" x2={x} y2="300" stroke="var(--accent)" strokeWidth="1.5"/>
                ))}

                {/* Mid-span Stirrups @ 175 c/c */}
                {[280, 320, 360, 400, 440, 480, 520, 560, 600].map(x => (
                  <line key={`st-m-${x}`} x1={x} y1="145" x2={x} y2="300" stroke="rgba(255,255,255,0.4)" strokeWidth="1.5"/>
                ))}

                {/* Callout Annotations */}
                <path d="M 200 145 L 230 100 H 360" fill="none" stroke="var(--cyan)" strokeWidth="1"/>
                <text x="240" y="95" fill="#fff" fontSize="10" fontWeight="bold">Top: 4-20Φ Cont. + 2-20Φ Extra</text>

                <path d="M 440 300 L 470 360 H 600" fill="none" stroke="var(--cyan)" strokeWidth="1"/>
                <text x="480" y="355" fill="#fff" fontSize="10" fontWeight="bold">Bottom: 4-20Φ Fe500D Cont.</text>

                <path d="M 180 220 L 150 260 H 260" fill="none" stroke="var(--accent)" strokeWidth="1"/>
                <text x="160" y="275" fill="var(--accent)" fontSize="10" fontWeight="bold">2-L 10Φ Stirrups @ 100 c/c</text>

                <text x="440" y="220" textAnchor="middle" fill="rgba(255,255,255,0.6)" fontSize="10">Mid Span: Stirrups @ 175 c/c</text>

                {/* Dimension Line */}
                {showDimensions && (
                  <g>
                    <line x1="100" y1="390" x2="780" y2="390" stroke="var(--cyan)" strokeWidth="1.5"/>
                    <text x="440" y="410" textAnchor="middle" fill="var(--cyan)" fontSize="12" fontWeight="bold">CLEAR SPAN = 7,250 mm (GRID = 8,000 mm)</text>
                  </g>
                )}
              </g>

              {/* Cross Sections at Support and Mid-span */}
              <g transform="translate(180, 480)">
                {/* Section at Support */}
                <g>
                  <text x="80" y="20" textAnchor="middle" fill="var(--accent)" fontSize="12" fontWeight="bold">SEC AT SUPPORT (A-A)</text>
                  <rect x="20" y="35" width="120" height="140" fill="rgba(255,255,255,0.04)" stroke="var(--cyan)" strokeWidth="2"/>
                  <rect x="28" y="43" width="104" height="124" fill="none" stroke="var(--accent)" strokeWidth="1.5"/>
                  {/* Top 6 bars */}
                  {[38, 54, 70, 86, 102, 118].map((cx, i) => (
                    <circle key={`t-bar-${i}`} cx={cx} cy="52" r="4.5" fill="#00e5ff"/>
                  ))}
                  {/* Bottom 4 bars */}
                  {[42, 66, 90, 114].map((cx, i) => (
                    <circle key={`b-bar-${i}`} cx={cx} cy="158" r="4.5" fill="#00e5ff"/>
                  ))}
                  <text x="80" y="195" textAnchor="middle" fill="var(--text-muted)" fontSize="10">400 × 600 mm (Top 6-20Φ, Btm 4-20Φ)</text>
                </g>

                {/* Section at Midspan */}
                <g transform="translate(420, 0)">
                  <text x="80" y="20" textAnchor="middle" fill="var(--cyan)" fontSize="12" fontWeight="bold">SEC AT MID-SPAN (B-B)</text>
                  <rect x="20" y="35" width="120" height="140" fill="rgba(255,255,255,0.04)" stroke="var(--cyan)" strokeWidth="2"/>
                  <rect x="28" y="43" width="104" height="124" fill="none" stroke="var(--accent)" strokeWidth="1.5"/>
                  {/* Top 2 hanger bars */}
                  {[38, 118].map((cx, i) => (
                    <circle key={`t-bar-m-${i}`} cx={cx} cy="52" r="4" fill="#d4af37"/>
                  ))}
                  {/* Bottom 4 main bars */}
                  {[42, 66, 90, 114].map((cx, i) => (
                    <circle key={`b-bar-m-${i}`} cx={cx} cy="158" r="4.5" fill="#00e5ff"/>
                  ))}
                  <text x="80" y="195" textAnchor="middle" fill="var(--text-muted)" fontSize="10">400 × 600 mm (Top 2-12Φ Hanger, Btm 4-20Φ)</text>
                </g>
              </g>
            </svg>
          )}

          {activeTab === 'slab' && (
            <svg viewBox="0 0 1000 680" className="blueprint-svg">
              <rect width="1000" height="680" fill="rgba(8, 14, 26, 0.95)" />

              <g transform="translate(80, 50)">
                <text x="420" y="30" textAnchor="middle" fill="var(--accent)" fontSize="16" fontWeight="bold">SLAB S1 (200 mm RCC) & ARCHITECTURAL FLOORING ASSEMBLY</text>
                <text x="420" y="50" textAnchor="middle" fill="var(--text-muted)" fontSize="12">DETAIL SECTION INCLUDING 600×600 mm VITRIFIED TILES • SCALE 1:5</text>

                {/* Detailed Layer Assembly */}
                <g transform="translate(40, 80)">
                  {/* Layer 1: Vitrified Tile 10 mm */}
                  <rect x="0" y="0" width="760" height="24" fill="#d4af37" stroke="#ffffff" strokeWidth="1"/>
                  <text x="780" y="16" fill="var(--accent)" fontSize="11" fontWeight="bold">1. 600×600 mm Vitrified Tile (10 mm thk, Anti-stain)</text>

                  {/* Tile Joint lines */}
                  {[120, 240, 360, 480, 600, 720].map(x => (
                    <line key={`tj-${x}`} x1={x} y1="0" x2={x} y2="24" stroke="#000" strokeWidth="2"/>
                  ))}

                  {/* Layer 2: Cement Adhesive Bed 20 mm */}
                  <rect x="0" y="24" width="760" height="30" fill="rgba(180, 160, 120, 0.4)" stroke="#999" strokeWidth="1"/>
                  <text x="780" y="44" fill="#e0e0e0" fontSize="11">2. Polymer-Modified Adhesive Bed (20 mm)</text>

                  {/* Layer 3: Screed Bed 30 mm */}
                  <rect x="0" y="54" width="760" height="40" fill="rgba(120, 120, 140, 0.4)" stroke="#777" strokeWidth="1"/>
                  <text x="780" y="78" fill="#aaa" fontSize="11">3. Cement Screed to Fall / Sound Insulation (30 mm)</text>

                  {/* Layer 4: Concrete Slab 200 mm */}
                  <rect x="0" y="94" width="760" height="220" fill="rgba(0, 229, 255, 0.08)" stroke="var(--cyan)" strokeWidth="2.5"/>
                  <text x="780" y="190" fill="var(--cyan)" fontSize="12" fontWeight="bold">4. Cast-in-Situ Reinforced Slab (200 mm, M30)</text>

                  {/* Top Reinforcement Mesh (Over supports) */}
                  <line x1="0" y1="125" x2="300" y2="125" stroke="#00e5ff" strokeWidth="3"/>
                  <line x1="460" y1="125" x2="760" y2="125" stroke="#00e5ff" strokeWidth="3"/>
                  {[20, 60, 100, 140, 180, 220, 260, 480, 520, 560, 600, 640, 680, 720].map(x => (
                    <circle key={`mesh-t-${x}`} cx={x} cy="125" r="4.5" fill="#d4af37"/>
                  ))}

                  {/* Bottom Reinforcement Mesh (Continuous) */}
                  <line x1="0" y1="285" x2="760" y2="285" stroke="#00e5ff" strokeWidth="3"/>
                  {[30, 80, 130, 180, 230, 280, 330, 380, 430, 480, 530, 580, 630, 680, 730].map(x => (
                    <circle key={`mesh-b-${x}`} cx={x} cy="285" r="4.5" fill="#00e5ff"/>
                  ))}

                  {/* Layer 5: Plaster & Paint */}
                  <rect x="0" y="314" width="760" height="16" fill="rgba(255,255,255,0.15)" stroke="#666" strokeWidth="1"/>
                  <text x="780" y="326" fill="#888" fontSize="10">5. Ceiling Plaster & Low-VOC Emulsion (12 mm)</text>

                  {/* Dimension Bracket */}
                  {showDimensions && (
                    <g>
                      <line x1="-20" y1="0" x2="-20" y2="330" stroke="var(--cyan)" strokeWidth="1.5"/>
                      <line x1="-30" y1="0" x2="-10" y2="0" stroke="var(--cyan)" strokeWidth="1.5"/>
                      <line x1="-30" y1="94" x2="-10" y2="94" stroke="var(--cyan)" strokeWidth="1.5"/>
                      <line x1="-30" y1="314" x2="-10" y2="314" stroke="var(--cyan)" strokeWidth="1.5"/>
                      <text x="-40" y="50" textAnchor="end" fill="var(--accent)" fontSize="10">60 mm Finishes</text>
                      <text x="-40" y="210" textAnchor="end" fill="var(--cyan)" fontSize="12" fontWeight="bold">200 mm RCC Slab</text>
                    </g>
                  )}

                  {/* Rebar Mesh Details Tag */}
                  <rect x="220" y="180" width="320" height="50" rx="4" fill="#0f172a" stroke="var(--cyan)" strokeWidth="1.5"/>
                  <text x="380" y="202" textAnchor="middle" fill="#fff" fontSize="11" fontWeight="bold">TWO-WAY REBAR SPECIFICATION</text>
                  <text x="380" y="218" textAnchor="middle" fill="var(--cyan)" fontSize="10">Bottom: 10Φ @ 150 mm c/c both ways • Top: 10Φ @ 150 mm c/c</text>
                </g>
              </g>
            </svg>
          )}

          {activeTab === 'stairs' && (
            <svg viewBox="0 0 1000 680" className="blueprint-svg">
              <rect width="1000" height="680" fill="rgba(8, 14, 26, 0.95)" />

              <g transform="translate(80, 50)">
                <text x="420" y="30" textAnchor="middle" fill="var(--accent)" fontSize="16" fontWeight="bold">DOG-LEGGED STAIRCASE ST1 (FLIGHT 1500 mm WIDE)</text>
                <text x="420" y="50" textAnchor="middle" fill="var(--text-muted)" fontSize="12">150 mm RISER • 300 mm TREAD • 175 mm WAIST SLAB • ANTI-SKID VITRIFIED TILES</text>

                {/* Stair profile */}
                <g transform="translate(60, 80)">
                  {/* Lower landing */}
                  <rect x="0" y="360" width="180" height="60" fill="rgba(0,229,255,0.08)" stroke="var(--cyan)" strokeWidth="2"/>
                  <text x="90" y="400" textAnchor="middle" fill="var(--cyan)" fontSize="11" fontWeight="bold">LOWER LANDING (1,500 mm)</text>

                  {/* Stepped Profile */}
                  <path d="
                    M 180 360
                    H 230 V 315
                    H 280 V 270
                    H 330 V 225
                    H 380 V 180
                    H 430 V 135
                    H 480 V 90
                    H 530 V 45
                    H 580 V 0
                    H 760 V 60
                    H 610
                    L 210 420
                    H 0
                  " fill="rgba(0,229,255,0.06)" stroke="var(--cyan)" strokeWidth="2.5"/>

                  {/* Upper landing */}
                  <rect x="580" y="0" width="180" height="60" fill="rgba(0,229,255,0.08)" stroke="var(--cyan)" strokeWidth="2"/>
                  <text x="670" y="40" textAnchor="middle" fill="var(--cyan)" fontSize="11" fontWeight="bold">MID LANDING (1,500 mm)</text>

                  {/* Main tension rebar running along waist slab */}
                  <path d="M 20 400 H 200 L 590 50 H 740" fill="none" stroke="#00e5ff" strokeWidth="3.5"/>
                  {/* Distribution bars */}
                  {[
                    {cx: 240, cy: 345}, {cx: 290, cy: 300}, {cx: 340, cy: 255},
                    {cx: 390, cy: 210}, {cx: 440, cy: 165}, {cx: 490, cy: 120},
                    {cx: 540, cy: 75}
                  ].map((pt, i) => (
                    <circle key={`st-rebar-${i}`} cx={pt.cx} cy={pt.cy} r="4.5" fill="#d4af37"/>
                  ))}

                  {/* Anti-skid nosing */}
                  {[
                    {x: 230, y: 315}, {x: 280, y: 270}, {x: 330, y: 225},
                    {x: 380, y: 180}, {x: 430, y: 135}, {x: 480, y: 90}, {x: 530, y: 45}
                  ].map((pt, i) => (
                    <rect key={`nose-${i}`} x={pt.x - 6} y={pt.y} width="6" height="4" fill="var(--accent)"/>
                  ))}

                  {/* Dimensions */}
                  {showDimensions && (
                    <g>
                      {/* Riser & Tread dimensions */}
                      <line x1="330" y1="225" x2="380" y2="225" stroke="var(--accent)" strokeWidth="1.5"/>
                      <text x="355" y="215" textAnchor="middle" fill="var(--accent)" fontSize="10" fontWeight="bold">Tread: 300 mm</text>
                      <line x1="380" y1="225" x2="380" y2="180" stroke="var(--accent)" strokeWidth="1.5"/>
                      <text x="425" y="205" textAnchor="middle" fill="var(--accent)" fontSize="10" fontWeight="bold">Riser: 150 mm</text>

                      {/* Waist slab thickness */}
                      <text x="320" y="320" fill="var(--cyan)" fontSize="10" fontWeight="bold">Waist Slab = 175 mm</text>
                    </g>
                  )}

                  {/* Callout */}
                  <rect x="260" y="440" width="340" height="40" rx="3" fill="#0f172a" stroke="var(--accent)" strokeWidth="1"/>
                  <text x="430" y="458" textAnchor="middle" fill="#fff" fontSize="10" fontWeight="bold">REINFORCEMENT SPECIFICATION</text>
                  <text x="430" y="472" textAnchor="middle" fill="var(--cyan)" fontSize="9">Main: 12Φ @ 125 c/c Fe500D • Distribution: 8Φ @ 175 c/c</text>
                </g>
              </g>
            </svg>
          )}

          {activeTab === 'schedule' && (
            <div className="schedule-table-wrap">
              <table className="schedule-table">
                <thead>
                  <tr>
                    <th>Member ID</th>
                    <th>Element Description</th>
                    <th>Bar Mark</th>
                    <th>Rebar Dia (mm)</th>
                    <th>Shape / Configuration</th>
                    <th>Spacing / Nos</th>
                    <th>Cut Length (mm)</th>
                    <th>Weight / Floor (kg)</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td><strong className="highlight">C1</strong></td>
                    <td>750×750 mm Column (B1 to L1)</td>
                    <td>01</td>
                    <td>25 mm (Fe500D)</td>
                    <td>Straight vertical with L-bend</td>
                    <td>12 Nos / Column</td>
                    <td>4,850</td>
                    <td>224 kg/col</td>
                  </tr>
                  <tr>
                    <td><strong className="highlight">C1</strong></td>
                    <td>Column Confinement Ties</td>
                    <td>02</td>
                    <td>10 mm (Fe500D)</td>
                    <td>Rectangular + Diamond ties with 135° hooks</td>
                    <td>@ 100/150 mm c/c</td>
                    <td>2,850</td>
                    <td>42 kg/col</td>
                  </tr>
                  <tr>
                    <td><strong className="cyan-text">B1</strong></td>
                    <td>Primary Beam (400×600 mm)</td>
                    <td>03</td>
                    <td>20 mm (Fe500D)</td>
                    <td>Continuous top & bottom with 90° hooks</td>
                    <td>4 Nos Top, 4 Nos Btm</td>
                    <td>9,200</td>
                    <td>181 kg/beam</td>
                  </tr>
                  <tr>
                    <td><strong className="cyan-text">B1</strong></td>
                    <td>Primary Beam Stirrups</td>
                    <td>04</td>
                    <td>10 mm (Fe500D)</td>
                    <td>2-Legged closed stirrups</td>
                    <td>@ 100/175 mm c/c</td>
                    <td>1,840</td>
                    <td>38 kg/beam</td>
                  </tr>
                  <tr>
                    <td><strong className="highlight">S1</strong></td>
                    <td>Two-Way Floor Slab (200 mm)</td>
                    <td>05</td>
                    <td>10 mm (Fe500D)</td>
                    <td>Bottom orthogonal mesh</td>
                    <td>@ 150 mm c/c both ways</td>
                    <td>8,150</td>
                    <td>1,420 kg/panel</td>
                  </tr>
                  <tr>
                    <td><strong className="highlight">S1</strong></td>
                    <td>Top Overhang / Negative Mesh</td>
                    <td>06</td>
                    <td>10 mm (Fe500D)</td>
                    <td>Top perimeter cantilever over beams</td>
                    <td>@ 150 mm c/c</td>
                    <td>2,400</td>
                    <td>680 kg/panel</td>
                  </tr>
                  <tr>
                    <td><strong className="cyan-text">ST1</strong></td>
                    <td>Dog-Legged Stairs (175 mm waist)</td>
                    <td>07</td>
                    <td>12 mm (Fe500D)</td>
                    <td>Cranked main tensile reinforcement</td>
                    <td>@ 125 mm c/c</td>
                    <td>4,200</td>
                    <td>186 kg/flight</td>
                  </tr>
                  <tr>
                    <td><strong className="cyan-text">SW-1</strong></td>
                    <td>300 mm Core Shear Wall</td>
                    <td>08</td>
                    <td>12 mm (Fe500D)</td>
                    <td>Double curtain vertical & horizontal</td>
                    <td>@ 150 mm c/c both ways</td>
                    <td>6,400</td>
                    <td>2,850 kg/core</td>
                  </tr>
                </tbody>
              </table>

              <div className="schedule-summary-cards">
                <div className="card glass">
                  <span className="card-lbl">Total Steel per Typical Floor</span>
                  <span className="card-val highlight">18.4 Metric Tonnes</span>
                  <span className="card-sub">Steel Index: ~82 kg/m² of built-up area</span>
                </div>
                <div className="card glass">
                  <span className="card-lbl">Total Concrete Volume (Floor)</span>
                  <span className="card-val cyan-text">340 m³</span>
                  <span className="card-sub">Columns: M40 | Slabs & Beams: M30</span>
                </div>
                <div className="card glass">
                  <span className="card-lbl">Revit Schedule Category</span>
                  <span className="card-val">Structural Rebar</span>
                  <span className="card-sub">Automated quantity takeoff (QTO)</span>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
