import React, { useState } from 'react';

export default function FloorPlansViewer() {
  const [selectedPlan, setSelectedPlan] = useState('ground');
  const [showDimensions, setShowDimensions] = useState(true);
  const [showGrid, setShowGrid] = useState(true);

  return (
    <section className="plans-section container">
      <div className="section-header">
        <div className="section-badge">Revit Architectural Documentation (mm Units)</div>
        <h2 className="section-title">
          Commercial Podium <span>Architectural Floor Plans & Schedules</span>
        </h2>
        <p className="section-subtitle">
          Full 2D BIM working drawings generated from Autodesk Revit: Basement (-3,500 mm), Ground Floor (0.00 mm), First Floor (+4,500 mm), and Podium Roof (+8,500 mm) on an 8,000 × 8,000 mm structural grid.
        </p>
      </div>

      {/* Plan Selector Navigation */}
      <div className="plan-nav-row glass">
        <div className="plan-buttons">
          <button 
            className={`plan-btn ${selectedPlan === 'basement' ? 'active' : ''}`}
            onClick={() => setSelectedPlan('basement')}
          >
            🚗 Basement B1 (-3,500 mm) Parking & EV
          </button>
          <button 
            className={`plan-btn ${selectedPlan === 'ground' ? 'active' : ''}`}
            onClick={() => setSelectedPlan('ground')}
          >
            🛍️ Ground Floor (0.00 mm) Commercial & Courtyard
          </button>
          <button 
            className={`plan-btn ${selectedPlan === 'first' ? 'active' : ''}`}
            onClick={() => setSelectedPlan('first')}
          >
            💼 First Floor (+4,500 mm) Community, Coworking & Gym
          </button>
          <button 
            className={`plan-btn ${selectedPlan === 'terrace' ? 'active' : ''}`}
            onClick={() => setSelectedPlan('terrace')}
          >
            🌿 Podium Roof (+8,500 mm) Garden & Pergolas
          </button>
        </div>

        <div className="plan-toggles">
          <button 
            className={`toggle-ctrl-btn ${showDimensions ? 'active' : ''}`}
            onClick={() => setShowDimensions(!showDimensions)}
          >
            Dimensions (mm): {showDimensions ? 'ON' : 'OFF'}
          </button>
          <button 
            className={`toggle-ctrl-btn ${showGrid ? 'active' : ''}`}
            onClick={() => setShowGrid(!showGrid)}
          >
            Grid 8m (A-E, 1-6): {showGrid ? 'ON' : 'OFF'}
          </button>
        </div>
      </div>

      {/* Plan Blueprint Canvas */}
      <div className="plan-canvas-wrap glass">
        <div className="plan-meta-banner">
          <div>
            <strong className="cyan-text">
              {selectedPlan === 'basement' && 'AUTODESK REVIT • SHEET A-101 • BASEMENT MOBILITY, PARKING & EV INFRASTRUCTURE (-3,500 mm)'}
              {selectedPlan === 'ground' && 'AUTODESK REVIT • SHEET A-102 • GROUND FLOOR PODIUM & 12×15m COURTYARD HEARTH (0.00 mm)'}
              {selectedPlan === 'first' && 'AUTODESK REVIT • SHEET A-103 • FIRST FLOOR COMMUNITY HALL, CO-WORKING & GYM (+4,500 mm)'}
              {selectedPlan === 'terrace' && 'AUTODESK REVIT • SHEET A-104 • PODIUM ROOF TERRACE GARDEN & PERGOLAS (+8,500 mm)'}
            </strong>
          </div>
          <div>LEVEL HEIGHT: {selectedPlan === 'ground' ? '4,500 mm' : selectedPlan === 'first' ? '4,000 mm (+8,500 T.O.S)' : selectedPlan === 'basement' ? '3,500 mm (-3,500 F.F.L)' : 'Parapet +1,100 mm'}</div>
        </div>

        <svg viewBox="0 0 1000 680" className="floorplan-svg">
          <rect width="1000" height="680" fill="#070c16" />

          {/* Plot Boundary (40m x 50m) */}
          <rect x="70" y="40" width="860" height="600" fill="none" stroke="rgba(255,255,255,0.15)" strokeWidth="1.5" strokeDasharray="10 5"/>
          <text x="80" y="60" fill="var(--text-muted)" fontSize="10">PLOT BOUNDARY: 40,000 × 50,000 mm (2,000 m²)</text>

          {/* Setbacks: Front 6m, Sides 4m, Rear 4m */}
          {showDimensions && (
            <g>
              <text x="500" y="32" textAnchor="middle" fill="var(--cyan)" fontSize="10">FRONT ROAD SETBACK: 6,000 mm (PEDESTRIAN PLAZA)</text>
              <text x="45" y="340" textAnchor="middle" transform="rotate(-90 45 340)" fill="var(--text-muted)" fontSize="9">SIDE SETBACK: 4,000 mm</text>
            </g>
          )}

          {/* Commercial Podium Envelope (32,000 × 40,000 mm) */}
          <rect x="140" y="90" width="720" height="500" fill="rgba(255,255,255,0.02)" stroke="var(--cyan)" strokeWidth="2.5"/>

          {/* 8,000 mm Grid Lines & Bubbles (A-E, 1-6) */}
          {showGrid && (
            <g opacity="0.35">
              {/* Vertical Grids 1 to 6 (Spacing: 144px = 8,000 mm) */}
              {[
                { x: 140, id: '1' },
                { x: 284, id: '2' },
                { x: 428, id: '3' },
                { x: 572, id: '4' },
                { x: 716, id: '5' },
                { x: 860, id: '6' }
              ].map(g => (
                <g key={`vg-${g.id}`}>
                  <line x1={g.x} y1="70" x2={g.x} y2="610" stroke="var(--accent)" strokeWidth="1" strokeDasharray="4 2"/>
                  <circle cx={g.x} cy="70" r="10" fill="#0f172a" stroke="var(--accent)" strokeWidth="1"/>
                  <text x={g.x} y="74" textAnchor="middle" fill="var(--accent)" fontSize="9" fontWeight="bold">{g.id}</text>
                </g>
              ))}

              {/* Horizontal Grids A to E (Spacing: 125px = 8,000 mm) */}
              {[
                { y: 90, id: 'A' },
                { y: 215, id: 'B' },
                { y: 340, id: 'C' },
                { y: 465, id: 'D' },
                { y: 590, id: 'E' }
              ].map(g => (
                <g key={`hg-${g.id}`}>
                  <line x1="120" y1={g.y} x2="880" y2={g.y} stroke="var(--accent)" strokeWidth="1" strokeDasharray="4 2"/>
                  <circle cx="120" cy={g.y} r="10" fill="#0f172a" stroke="var(--accent)" strokeWidth="1"/>
                  <text x="120" y={g.y + 4} textAnchor="middle" fill="var(--accent)" fontSize="9" fontWeight="bold">{g.id}</text>
                </g>
              ))}
            </g>
          )}

          {/* Continuous Structural Columns (500x500 mm / 600x600 mm on Grid) */}
          {[140, 284, 428, 572, 716, 860].map(x => 
            [90, 215, 340, 465, 590].map(y => {
              // Exclude columns inside courtyard center
              if ((x === 428 || x === 572) && y === 340) return null;
              return (
                <rect key={`col-${x}-${y}`} x={x - 6} y={y - 6} width="12" height="12" fill="#818cf8" stroke="#4338ca" strokeWidth="1"/>
              );
            })
          )}

          {/* ======================================================== */}
          {/* 1. BASEMENT PLAN (-3,500 mm) */}
          {/* ======================================================== */}
          {selectedPlan === 'basement' && (
            <g>
              {/* 300 mm Concrete Retaining Perimeter Walls */}
              <rect x="136" y="86" width="728" height="508" fill="none" stroke="#64748b" strokeWidth="8"/>
              <text x="145" y="82" fill="#94a3b8" fontSize="9">300 mm RCC RETAINING WALL (WATERPROOFED)</text>

              {/* 3,600 mm One-Way Vehicular Access Ramp (1:8 slope) */}
              <g transform="translate(70, 100)">
                <rect x="0" y="0" width="65" height="240" fill="rgba(147, 51, 234, 0.2)" stroke="#9333ea" strokeWidth="2"/>
                <text x="32" y="120" textAnchor="middle" transform="rotate(-90 32 120)" fill="#c084fc" fontSize="10" fontWeight="bold">
                  3,600 mm RAMP (1:8 SLOPE DOWN TO -3,500)
                </text>
                <line x1="10" y1="20" x2="10" y2="220" stroke="#9333ea" strokeWidth="1.5" strokeDasharray="5 3"/>
              </g>

              {/* 6,000 mm Central Two-Way Driveway */}
              <rect x="230" y="160" width="540" height="360" fill="none" stroke="rgba(255,255,255,0.2)" strokeWidth="1.5" strokeDasharray="8 6"/>
              <text x="500" y="340" textAnchor="middle" fill="rgba(255,255,255,0.6)" fontSize="11" fontWeight="bold">
                6,000 mm TWO-WAY DRIVE AISLE (NBC COMPLIANT)
              </text>

              {/* Standard Parking Bays (2,500 × 5,000 mm) - Top Row */}
              {[155, 195, 235, 275, 315, 355, 645, 685, 725, 765, 805].map(x => (
                <g key={`park-t-${x}`}>
                  <rect x={x} y="100" width="36" height="55" fill="rgba(255,255,255,0.06)" stroke="rgba(255,255,255,0.3)" strokeWidth="1"/>
                  <text x={x + 18} y="132" textAnchor="middle" fill="#64748b" fontSize="8">CAR</text>
                </g>
              ))}

              {/* 12 Dedicated EV Fast Charging Bays (South Row) */}
              {[155, 195, 235, 275, 315, 355, 395, 435, 475, 515, 555, 595].map((x) => (
                <g key={`ev-${x}`}>
                  <rect x={x} y="530" width="36" height="55" fill="rgba(0, 229, 255, 0.18)" stroke="var(--cyan)" strokeWidth="1.5"/>
                  <circle cx={x + 18} cy="545" r="7" fill="#00e5ff"/>
                  <text x={x + 18} y="548" textAnchor="middle" fill="#0a0a0c" fontSize="7" fontWeight="bold">EV</text>
                  {/* Charging Unit Pillar */}
                  <rect x={x + 13} y="580" width="10" height="4" fill="#00e5ff"/>
                </g>
              ))}

              {/* Two-Wheeler & Bicycle Parking Zone */}
              <rect x="645" y="530" width="195" height="55" fill="rgba(46, 204, 113, 0.12)" stroke="#2ecc71" strokeWidth="1.5"/>
              <text x="742" y="555" textAnchor="middle" fill="#2ecc71" fontSize="10" fontWeight="bold">30× TWO-WHEELER PARKING</text>
              <text x="742" y="572" textAnchor="middle" fill="#fff" fontSize="8">1,000 × 2,000 mm Stalls + EV Scooter Plugs</text>

              {/* Light Wells under Courtyard for Daylight & Passive Ventilation */}
              <rect x="390" y="240" width="70" height="70" fill="rgba(0, 229, 255, 0.12)" stroke="#00e5ff" strokeWidth="1.5" strokeDasharray="4 2"/>
              <text x="425" y="275" textAnchor="middle" fill="#00e5ff" fontSize="9" fontWeight="bold">LIGHT WELL 1</text>
              <text x="425" y="290" textAnchor="middle" fill="#fff" fontSize="7">Daylight & Vent</text>

              <rect x="540" y="240" width="70" height="70" fill="rgba(0, 229, 255, 0.12)" stroke="#00e5ff" strokeWidth="1.5" strokeDasharray="4 2"/>
              <text x="575" y="275" textAnchor="middle" fill="#00e5ff" fontSize="9" fontWeight="bold">LIGHT WELL 2</text>
              <text x="575" y="290" textAnchor="middle" fill="#fff" fontSize="7">Smoke Clear</text>

              {/* Plant Room, Water Tanks & Electrical Substation */}
              <rect x="420" y="360" width="160" height="150" fill="rgba(212,175,55,0.15)" stroke="var(--accent)" strokeWidth="2"/>
              <text x="500" y="385" textAnchor="middle" fill="var(--accent)" fontSize="11" fontWeight="bold">CENTRAL MEP UTILITIES</text>
              <text x="500" y="405" textAnchor="middle" fill="#fff" fontSize="9">50 kL Domestic & Fire Water Tank</text>
              <text x="500" y="420" textAnchor="middle" fill="#fff" fontSize="9">Water Treatment & STP Plant</text>
              <text x="500" y="435" textAnchor="middle" fill="#fff" fontSize="9">Electrical Substation & DG Panel</text>
              <text x="500" y="455" textAnchor="middle" fill="#2ecc71" fontSize="9" fontWeight="bold">Direct Fire Pump Supply</text>

              {/* Southwest Fire Exit Core (Direct to Exterior) */}
              <rect x="150" y="465" width="70" height="60" fill="rgba(239, 68, 68, 0.25)" stroke="#ef4444" strokeWidth="2"/>
              <text x="185" y="495" textAnchor="middle" fill="#ef4444" fontSize="9" fontWeight="bold">FIRE EXIT ST-1</text>
              <text x="185" y="510" textAnchor="middle" fill="#fff" fontSize="7">Direct Outdoor Exit</text>

              {/* Northeast Elevator & Stair Core */}
              <rect x="780" y="160" width="70" height="60" fill="rgba(0, 229, 255, 0.25)" stroke="#00e5ff" strokeWidth="2"/>
              <text x="815" y="190" textAnchor="middle" fill="#00e5ff" fontSize="9" fontWeight="bold">2× HIGH-SPEED</text>
              <text x="815" y="205" textAnchor="middle" fill="#fff" fontSize="8">LIFTS + ST-2</text>
            </g>
          )}

          {/* ======================================================== */}
          {/* 2. GROUND FLOOR COMMERCIAL ACTIVATION (0.00 mm) */}
          {/* ======================================================== */}
          {selectedPlan === 'ground' && (
            <g>
              {/* Storefront Glazing Curtain Wall (Cyan Line) */}
              <line x1="140" y1="90" x2="860" y2="90" stroke="#00e5ff" strokeWidth="4"/>
              <text x="500" y="105" textAnchor="middle" fill="#00e5ff" fontSize="10" fontWeight="bold">
                DOUBLE-HEIGHT CURTAIN WALL STOREFRONT GLAZING + CANOPY
              </text>

              {/* Central Landscaped Courtyard (12,000 × 15,000 mm) */}
              <rect x="380" y="215" width="240" height="250" fill="rgba(46, 204, 113, 0.12)" stroke="#2ecc71" strokeWidth="2.5"/>
              <text x="500" y="240" textAnchor="middle" fill="#2ecc71" fontSize="12" fontWeight="bold">
                CENTRAL BREATHING COURTYARD (12m × 15m)
              </text>
              <text x="500" y="258" textAnchor="middle" fill="#fff" fontSize="9">
                Open to Sky Atrium • Biophilic Hearth & Chimney Lung
              </text>
              {/* Water Feature Mirror with Stepping Stones */}
              <rect x="420" y="275" width="160" height="85" fill="#00b4d8" opacity="0.6" rx="4"/>
              <text x="500" y="320" textAnchor="middle" fill="#fff" fontSize="10" fontWeight="bold">
                Reflective Water Mirror (-3.2°C Cooling)
              </text>
              {/* Native Shade Trees */}
              <circle cx="405" cy="235" r="14" fill="#27ae60" opacity="0.8"/>
              <circle cx="595" cy="235" r="14" fill="#27ae60" opacity="0.8"/>
              <circle cx="405" cy="445" r="14" fill="#27ae60" opacity="0.8"/>
              <circle cx="595" cy="445" r="14" fill="#27ae60" opacity="0.8"/>

              {/* Anchor Retail Store 01 (West) */}
              <rect x="150" y="115" width="215" height="180" fill="rgba(212,175,55,0.12)" stroke="var(--accent)" strokeWidth="1.5"/>
              <text x="257" y="195" textAnchor="middle" fill="var(--accent)" fontSize="12" fontWeight="bold">RETAIL STORE 01 (240 m²)</text>
              <text x="257" y="215" textAnchor="middle" fill="#fff" fontSize="9">"THE BOOK NOOK" Flagship</text>
              <text x="257" y="230" textAnchor="middle" fill="var(--text-muted)" fontSize="8">Polished Terrazzo Flooring</text>

              {/* Anchor Retail Store 02 (East) */}
              <rect x="635" y="115" width="215" height="180" fill="rgba(212,175,55,0.12)" stroke="var(--accent)" strokeWidth="1.5"/>
              <text x="742" y="195" textAnchor="middle" fill="var(--accent)" fontSize="12" fontWeight="bold">RETAIL STORE 02 (240 m²)</text>
              <text x="742" y="215" textAnchor="middle" fill="#fff" fontSize="9">"CITY APOTHECARY" Showroom</text>
              <text x="742" y="230" textAnchor="middle" fill="var(--text-muted)" fontSize="8">Double-Height Glazed Entry</text>

              {/* Cafe & Alfresco Outdoor Dining (South of Courtyard) */}
              <rect x="380" y="475" width="240" height="105" fill="rgba(245, 158, 11, 0.15)" stroke="#f59e0b" strokeWidth="1.5"/>
              <text x="500" y="515" textAnchor="middle" fill="#f59e0b" fontSize="12" fontWeight="bold">
                "CAFE LUNA" & ALFRESCO DINING (160 m²)
              </text>
              <text x="500" y="535" textAnchor="middle" fill="#fff" fontSize="9">
                Outdoor seating directly facing the reflective water mirror
              </text>
              <text x="500" y="550" textAnchor="middle" fill="var(--text-muted)" fontSize="8">
                Wooden parasols, barista bar & French bakery
              </text>

              {/* Dedicated Residential Tower Grand Lobby (NE Corner - Strictly Segregated!) */}
              <rect x="635" y="305" width="215" height="160" fill="rgba(0,229,255,0.18)" stroke="var(--cyan)" strokeWidth="2.5"/>
              <text x="742" y="360" textAnchor="middle" fill="var(--cyan)" fontSize="12" fontWeight="bold">
                RESIDENTIAL TOWER LOBBY
              </text>
              <text x="742" y="380" textAnchor="middle" fill="#fff" fontSize="9">
                Private Biometric Airlock & Security Desk
              </text>
              <text x="742" y="398" textAnchor="middle" fill="#2ecc71" fontSize="9" fontWeight="bold">
                2× Dedicated High-Speed Lifts
              </text>
              <text x="742" y="415" textAnchor="middle" fill="var(--accent)" fontSize="8">
                ZERO INTERACTION WITH COMMERCIAL SHOPPERS
              </text>

              {/* Service Entry, Loading Dock & Garbage Room (Rear NW) */}
              <rect x="150" y="305" width="215" height="130" fill="rgba(239, 68, 68, 0.12)" stroke="#ef4444" strokeWidth="1.5"/>
              <text x="257" y="355" textAnchor="middle" fill="#ef4444" fontSize="11" fontWeight="bold">
                SERVICE DOCK & LOADING BAY
              </text>
              <text x="257" y="375" textAnchor="middle" fill="#fff" fontSize="9">Rear Delivery Access & Freight Lifeline</text>
              <text x="257" y="390" textAnchor="middle" fill="#fff" fontSize="9">Segregated Waste & Recycling Compactor</text>

              {/* Public Restrooms & Facilities (SW Corner) */}
              <rect x="150" y="445" width="215" height="135" fill="rgba(148, 163, 184, 0.12)" stroke="#94a3b8" strokeWidth="1.5"/>
              <text x="257" y="500" textAnchor="middle" fill="#94a3b8" fontSize="11" fontWeight="bold">
                PUBLIC RESTROOMS & CHANGING
              </text>
              <text x="257" y="520" textAnchor="middle" fill="#fff" fontSize="9">Male, Female & Wheelchair Accessible Toilets</text>
              <text x="257" y="535" textAnchor="middle" fill="var(--cyan)" fontSize="8">NBC Part 3 Sanitary Fixture Standards</text>

              {/* Main Pedestrian Promenade */}
              <rect x="380" y="115" width="240" height="90" fill="none" stroke="var(--cyan)" strokeWidth="1" strokeDasharray="4 2"/>
              <text x="500" y="155" textAnchor="middle" fill="var(--cyan)" fontSize="11" fontWeight="bold">
                GRAND COVERED PEDESTRIAN GALLERIA
              </text>
              <text x="500" y="175" textAnchor="middle" fill="var(--text-muted)" fontSize="9">
                Clear Height 4,500 mm • Canopies & Direct Courtyard Path
              </text>
            </g>
          )}

          {/* ======================================================== */}
          {/* 3. FIRST FLOOR COMMUNITY & COMMERCIAL (+4,500 mm) */}
          {/* ======================================================== */}
          {selectedPlan === 'first' && (
            <g>
              {/* Central Courtyard Void (12m x 15m) */}
              <rect x="380" y="215" width="240" height="250" fill="rgba(0,0,0,0.5)" stroke="#2ecc71" strokeWidth="2" strokeDasharray="6 3"/>
              <text x="500" y="330" textAnchor="middle" fill="#2ecc71" fontSize="13" fontWeight="bold">
                OPEN COURTYARD VOID (12m × 15m)
              </text>

              {/* Cantilevered Viewing Terraces / Skybridge Overlooking Courtyard */}
              <rect x="360" y="195" width="280" height="20" fill="rgba(0,229,255,0.3)" stroke="var(--cyan)" strokeWidth="1.5"/>
              <text x="500" y="210" textAnchor="middle" fill="#fff" fontSize="8" fontWeight="bold">
                NORTH VIEWING DECK & GLASS BALUSTRADE
              </text>

              <rect x="360" y="465" width="280" height="20" fill="rgba(0,229,255,0.3)" stroke="var(--cyan)" strokeWidth="1.5"/>
              <text x="500" y="480" textAnchor="middle" fill="#fff" fontSize="8" fontWeight="bold">
                SOUTH COURTYARD VIEWING TERRACE WITH BUILT-IN PLANTERS
              </text>

              {/* Multipurpose Community Hall & Co-Working Hub (West Wing) */}
              <rect x="150" y="115" width="220" height="340" fill="rgba(0,229,255,0.08)" stroke="var(--cyan)" strokeWidth="1.5"/>
              <text x="260" y="200" textAnchor="middle" fill="var(--cyan)" fontSize="13" fontWeight="bold">
                COMMUNITY HALL & CO-WORKING
              </text>
              <text x="260" y="220" textAnchor="middle" fill="#fff" fontSize="10">Flexible 80 Workstations • 6 Meeting Pods</text>
              <text x="260" y="240" textAnchor="middle" fill="#fff" fontSize="10">Multi-purpose Townhall for 120 Guests</text>
              <text x="260" y="260" textAnchor="middle" fill="#2ecc71" fontSize="9">Acoustic Ceiling Baffles (Clear H: 3,400 mm)</text>

              {/* Fitness Gym & Yoga Studio (East Wing) */}
              <rect x="630" y="115" width="220" height="230" fill="rgba(155,89,182,0.15)" stroke="#9b59b6" strokeWidth="1.5"/>
              <text x="740" y="200" textAnchor="middle" fill="#9b59b6" fontSize="13" fontWeight="bold">
                FITNESS GYM & YOGA ROOM
              </text>
              <text x="740" y="220" textAnchor="middle" fill="#fff" fontSize="10">Cardio / Free Weights / Yoga Studio</text>
              <text x="740" y="240" textAnchor="middle" fill="#fff" fontSize="9">Rubberized anti-vibration sports flooring</text>

              {/* Boutique Food Court & Artisan Kiosks (South Wing) */}
              <rect x="380" y="495" width="470" height="85" fill="rgba(245, 158, 11, 0.12)" stroke="#f59e0b" strokeWidth="1.5"/>
              <text x="615" y="535" textAnchor="middle" fill="#f59e0b" fontSize="12" fontWeight="bold">
                GOURMET FOOD COURT & ARTISAN KIOSKS (280 m²)
              </text>
              <text x="615" y="555" textAnchor="middle" fill="#fff" fontSize="9">
                4 Food kiosks opening to South terrace overlooking the central courtyard
              </text>

              {/* 2 Fire Staircases & Elevator Cores (Providing Mandatory 2nd Fire Exit) */}
              <rect x="150" y="465" width="80" height="70" fill="rgba(239, 68, 68, 0.25)" stroke="#ef4444" strokeWidth="2"/>
              <text x="190" y="495" textAnchor="middle" fill="#ef4444" fontSize="10" fontWeight="bold">FIRE EXIT ST-1</text>
              <text x="190" y="515" textAnchor="middle" fill="#fff" fontSize="8">1,500 mm Flight</text>

              <rect x="770" y="355" width="80" height="130" fill="rgba(0, 229, 255, 0.25)" stroke="#00e5ff" strokeWidth="2"/>
              <text x="810" y="415" textAnchor="middle" fill="#00e5ff" fontSize="10" fontWeight="bold">CORE 2 (ST-2 + LIFTS)</text>
              <text x="810" y="435" textAnchor="middle" fill="#fff" fontSize="8">2nd Mandatory Fire Exit</text>
            </g>
          )}

          {/* ======================================================== */}
          {/* 4. PODIUM ROOF TERRACE (+8,500 mm) */}
          {/* ======================================================== */}
          {selectedPlan === 'terrace' && (
            <g>
              {/* Central Courtyard Void Parapet (+8,500 mm) */}
              <rect x="380" y="215" width="240" height="250" fill="rgba(212,175,55,0.15)" stroke="var(--accent)" strokeWidth="2.5"/>
              <text x="500" y="325" textAnchor="middle" fill="var(--accent)" fontSize="13" fontWeight="bold">
                COURTYARD LIGHTWELL ROOF APERTURE
              </text>
              <text x="500" y="345" textAnchor="middle" fill="#fff" fontSize="10">
                1,100 mm Safety Glass Parapet & Stack Vent Exhaust
              </text>

              {/* Timber Pergola Structure with Outdoor Seating (North) */}
              <rect x="380" y="115" width="240" height="90" fill="rgba(181, 138, 87, 0.25)" stroke="#b58a57" strokeWidth="2"/>
              <text x="500" y="155" textAnchor="middle" fill="#b58a57" fontSize="12" fontWeight="bold">
                TIMBER SHADE PERGOLA & SKY SEATING
              </text>
              <text x="500" y="175" textAnchor="middle" fill="#fff" fontSize="9">
                Weather-resistant teak trellis & outdoor garden benches
              </text>

              {/* Podium Roof Garden & Planter Beds (West) */}
              <rect x="150" y="115" width="220" height="465" fill="rgba(46, 204, 113, 0.2)" stroke="#2ecc71" strokeWidth="1.5"/>
              <text x="260" y="320" textAnchor="middle" fill="#2ecc71" fontSize="13" fontWeight="bold">
                PODIUM ROOF GARDEN (380 m²)
              </text>
              <text x="260" y="345" textAnchor="middle" fill="#fff" fontSize="10">
                Sedum green turf trays & native flowering shrubs
              </text>
              <text x="260" y="365" textAnchor="middle" fill="var(--cyan)" fontSize="9">
                Retains 40% stormwater runoff & insulates ceiling below
              </text>

              {/* Sky Deck & Outdoor Wellness Platform (East) */}
              <rect x="630" y="115" width="220" height="465" fill="rgba(230, 126, 34, 0.18)" stroke="#e67e22" strokeWidth="1.5"/>
              <text x="740" y="320" textAnchor="middle" fill="#e67e22" fontSize="13" fontWeight="bold">
                COMMUNITY OBSERVATION DECK
              </text>
              <text x="740" y="345" textAnchor="middle" fill="#fff" fontSize="10">
                Anti-skid composite teak decking & yoga platform
              </text>
              <text x="740" y="365" textAnchor="middle" fill="#fff" fontSize="9">
                Overlooking the central courtyard and urban streetscape
              </text>
            </g>
          )}

          {/* Exterior Millimeter Dimensions */}
          {showDimensions && (
            <g>
              <line x1="140" y1="615" x2="860" y2="615" stroke="var(--accent)" strokeWidth="1.5"/>
              <text x="500" y="635" textAnchor="middle" fill="var(--accent)" fontSize="12" fontWeight="bold">
                PODIUM WIDTH: 32,000 mm (4 BAYS @ 8,000 mm)
              </text>

              <line x1="880" y1="90" x2="880" y2="590" stroke="var(--cyan)" strokeWidth="1.5"/>
              <text x="905" y="340" textAnchor="middle" transform="rotate(90 905 340)" fill="var(--cyan)" fontSize="12" fontWeight="bold">
                PODIUM DEPTH: 40,000 mm (5 BAYS @ 8,000 mm)
              </text>
            </g>
          )}
        </svg>

        {/* Room Area Schedule & Finishes Table */}
        <div className="area-schedule-wrap">
          <h4>Revit BIM Room Schedule & Finishes Legend (mm Units)</h4>
          <table className="area-schedule-table">
            <thead>
              <tr>
                <th>Room Tag</th>
                <th>Functional Space</th>
                <th>Dimensions (mm)</th>
                <th>Area (m²)</th>
                <th>Floor-to-Floor</th>
                <th>Clear Headroom</th>
                <th>Flooring Finish (Revit Parameter)</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td><strong>RET-01</strong></td>
                <td>Anchor Retail Store 01</td>
                <td>15,000 × 16,000 mm</td>
                <td>240.0 m²</td>
                <td>4,500 mm</td>
                <td>3,900 mm</td>
                <td>Polished Terrazzo Flooring (600×600 mm)</td>
              </tr>
              <tr>
                <td><strong>CAF-01</strong></td>
                <td>Alfresco Courtyard Cafe</td>
                <td>16,000 × 10,000 mm</td>
                <td>160.0 m²</td>
                <td>4,500 mm</td>
                <td>3,900 mm</td>
                <td>Anti-skid Porcelain + Flamed Teak Outdoor Deck</td>
              </tr>
              <tr>
                <td><strong>LOB-RES</strong></td>
                <td>Residential Tower Grand Lobby</td>
                <td>14,000 × 10,000 mm</td>
                <td>140.0 m²</td>
                <td>4,500 mm</td>
                <td>4,100 mm</td>
                <td>Calacatta Polished Porcelain Tiles (1200×600)</td>
              </tr>
              <tr>
                <td><strong>CRT-YARD</strong></td>
                <td>Central Landscaped Courtyard</td>
                <td>12,000 × 15,000 mm</td>
                <td>180.0 m²</td>
                <td>Open to Sky</td>
                <td>Open to Sky</td>
                <td>Flamed Granite Pavers + Reflective Water Mirror</td>
              </tr>
              <tr>
                <td><strong>COM-01</strong></td>
                <td>First Floor Community & Coworking</td>
                <td>22,000 × 15,000 mm</td>
                <td>330.0 m²</td>
                <td>4,000 mm</td>
                <td>3,400 mm</td>
                <td>Acoustic Carpet Tiles + Engineered Oak Wood</td>
              </tr>
              <tr>
                <td><strong>GYM-01</strong></td>
                <td>Fitness Gym & Yoga Room</td>
                <td>14,000 × 15,000 mm</td>
                <td>210.0 m²</td>
                <td>4,000 mm</td>
                <td>3,400 mm</td>
                <td>Rubberized Sports Flooring (12 mm impact)</td>
              </tr>
              <tr>
                <td><strong>PRK-B1</strong></td>
                <td>Basement Parking & EV Hub</td>
                <td>32,000 × 40,000 mm</td>
                <td>1,280.0 m²</td>
                <td>3,500 mm</td>
                <td>2,700 mm</td>
                <td>Heavy-Duty Dust-Proof Epoxy Coated Concrete</td>
              </tr>
              <tr>
                <td><strong>ROOF-GARDEN</strong></td>
                <td>Podium Roof Terrace Garden</td>
                <td>32,000 × 40,000 mm</td>
                <td>1,100.0 m²</td>
                <td>+8,500 mm</td>
                <td>Pergola 3.0 m</td>
                <td>Sedum Vegetation Trays + Teak Decking</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}
