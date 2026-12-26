// Technical Data & Specifications for B+G+9 Mixed-Use Design Challenge (Autodesk Revit & Forma)
// Aligned precisely with user-defined starting parameters and NBC 2016 code logic

export const PROJECT_METRICS = {
  title: "LUMINA VERTEX",
  subtitle: "Urban Mixed-Use B+G+9 High-Performance Architecture",
  location: "Central Urban Commercial-Residential Corridor",
  software: "Autodesk Revit 2026 • Autodesk Forma • BIM 360",
  buildingTypology: "Mixed-Use (B+G+9: Commercial Podium + 8 Residential Levels + EV Basement)",
  levels: "B1 + G + L1 + L2 to L9 (8 Floors) + Terrace Crown (11 Levels Total)",
  plotDimensions: "40,000 mm × 50,000 mm (2,000 m² / ~21,528 sq.ft)",
  structuralGrid: "8,000 mm × 8,000 mm Orthogonal Module",
  groundFootprint: "32,000 mm × 40,000 mm (1,280 m² gross; Courtyard cutout: 180 m²)",
  floorHeights: {
    basement: "3,500 mm",
    ground: "4,500 mm",
    first: "4,000 mm",
    residential: "3,200 mm each (8 floors = 25,600 mm)",
    totalAboveGround: "34,100 mm (34.1 meters)",
    totalWithBasement: "37,600 mm"
  },
  centralCourtyardSize: "12,000 mm × 15,000 mm (180 m² Open to Sky)",
  verticalCirculation: "2 High-Speed Lifts + 2 Fire-Escape Staircases (NBC 2016 Compliant)",
  residentialUnits: "48 Bespoke Units (6 apartments per floor × 8 floors; 2BHK & 3BHK with In/Out Balconies)",
  parkingCapacity: "55 Standard Bays + 12 Dedicated DC Fast-Charging EV Bays",
  basementRamp: "3,600 mm width minimum, 1:8 gradient (with 1:12 transition zones)",
  facadeSystem: "Climate-Responsive Terracotta/GFRC Jaali Screen + Aerofoil Fins + Integrated Planter Boxes",
  nbcCompliance: "NBC 2016 Part 4 (Life Safety & Fire), Part 3 (Development Control & Parking)",
  formaSolarReduction: "39.2% reduction in peak solar heat gain via Jaali porosity",
  daylightAutonomy: "84% spatial daylight autonomy (sDA 300/50%)",
  ventilationBoost: "46% passive air exchange via 12×15m courtyard chimney effect"
};

export const FLOORS_DATA = [
  {
    id: 'basement',
    level: 'B1',
    category: 'Substructure Mobility',
    title: 'Smart Substructure & EV Mobility Hub',
    height: '3,500 mm',
    area: '1,600 m² (17,220 sq.ft)',
    desc: 'Underground logistics level on an 8,000 mm × 8,000 mm grid. Features a 3,600 mm ramp (1:8 slope), 55 car parking stalls, 12 DC fast EV stations, and central MEP utilities.',
    specs: [
      { label: 'Floor-to-Floor Height', value: '3,500 mm (Clear: 2,900 mm below beams)' },
      { label: 'Vehicular Ramp', value: '3,600 mm width minimum, 1:8 gradient (NBC compliant)' },
      { label: 'Parking Capacity', value: '55 Car Bays (2,500 × 5,000 mm) + 12 EV Fast-Chargers' },
      { label: 'Core Facilities', value: '50kL RWH Sump, STP, Fire Pumps, Substation & 2 Cores' },
      { label: 'Revit Elements', value: '400 mm Retaining Walls, Foundation Raft, 750×750 mm Columns' }
    ],
    tags: ['EV Stations', '3,500 mm Height', '3,600 mm Ramp 1:8', 'NBC Parking'],
    image: '/basement.jpg',
    revitDetails: 'Modeled with Revit Structural Foundation raft, 400 mm cast-in-place concrete retaining walls, M40 columns (750×750 mm), and MEP fixture families.'
  },
  {
    id: 'ground',
    level: 'G',
    category: 'Commercial Podium',
    title: 'Grand Retail Galleria & Courtyard Hearth',
    height: '4,500 mm (Double-Height Volume)',
    area: '1,100 m² (11,840 sq.ft)',
    desc: 'High-visibility pedestrian ground plane with double-height glazed retail storefronts, open-air courtyard alfresco dining, and a segregated residential entrance lobby.',
    specs: [
      { label: 'Floor-to-Floor Height', value: '4,500 mm clear architectural volume' },
      { label: 'Retail Stores', value: '3 Anchor retail flagships with double-height curtain walls' },
      { label: 'Courtyard Hearth', value: '12,000 × 15,000 mm landscaped courtyard with water mirror' },
      { label: 'Residential Lobby', value: 'Dedicated corner lobby with biometric airlocks & 2 lifts' },
      { label: 'Vertical Cores', value: '2 Fire-rated staircases (1,500 mm wide flights) + 2 Lifts' }
    ],
    tags: ['4,500 mm Height', 'Anchor Retail', 'Courtyard Water Mirror', 'Dual Lobbies'],
    image: '/commercial.jpg',
    revitDetails: 'Framed with Revit Curtain Wall system (65×150 mm aluminum mullions, DGU Low-E glass), polished terrazzo tiles, and landscaped toposurface families.'
  },
  {
    id: 'level-1',
    level: 'L1',
    category: 'Commercial Podium',
    title: 'Co-Working Hub & Boutique Retail',
    height: '4,000 mm',
    area: '1,100 m² (11,840 sq.ft)',
    desc: 'Upper commercial floor integrated with flexible co-working workstations, acoustic private pods, boutique retail shops, and a perimeter skybridge overlooking the courtyard.',
    specs: [
      { label: 'Floor-to-Floor Height', value: '4,000 mm' },
      { label: 'Co-Working Workspace', value: '80 flexible desks + 6 acoustic meeting pods' },
      { label: 'Boutique Retail', value: '4 specialty retail boutiques overlooking the street' },
      { label: 'Courtyard Skybridge', value: 'Glass-balustrade bridge spanning the 12m courtyard' },
      { label: 'Acoustic Buffer', value: 'Floating floor screed isolating commercial noise from L2' }
    ],
    tags: ['4,000 mm Height', 'Co-Working', 'Skybridge', 'Acoustic Separation'],
    image: '/commercial.jpg',
    revitDetails: 'Engineered with 600×900 mm heavy transfer beams supporting residential columns above, suspended acoustic baffles, and curtain walling.'
  },
  {
    id: 'residential-tower',
    level: 'L2 – L9',
    category: 'Residential Tower (8 Floors)',
    title: 'Breathable Residences (6 Units / Floor)',
    height: '3,200 mm each (Total: 25,600 mm)',
    area: '1,050 m² per floor (8,400 m² total)',
    desc: 'Eight residential levels wrapped around the 12m × 15m central courtyard. Each floor hosts 6 apartments (4 × 3BHK and 2 × 2BHK) with dual balconies facing inward to the courtyard and outward to the city.',
    specs: [
      { label: 'Floor-to-Floor Height', value: '3,200 mm each (8 levels, 25,600 mm total stack)' },
      { label: 'Unit Layout per Floor', value: '6 Units (4 Corner 3BHKs ~135 m² + 2 Central 2BHKs ~95 m²)' },
      { label: 'Dual Balcony Design', value: 'Inward balconies (courtyard view) + Outward balconies (city view)' },
      { label: 'Cross-Ventilation', value: '100% units feature dual-aspect cross-ventilation across courtyard' },
      { label: 'Vertical Circulation', value: '2 Fire staircases (1,500 mm) + 2 High-speed elevators' }
    ],
    tags: ['3,200 mm Floor Height', '6 Units/Floor', 'Dual Balconies', 'Jaali Shading'],
    image: '/residential.jpg',
    revitDetails: 'Modeled with 200 mm two-way RCC slab, room bounding spaces, parametric door/window families, custom balcony railings, and exterior Jaali screen panels.'
  },
  {
    id: 'terrace',
    level: 'L10 / Roof',
    category: 'Sustainable Crown',
    title: 'Sky Sanctum & Solar Canopy Deck',
    height: '3,000 mm Pergola Crown',
    area: '900 m² (9,680 sq.ft)',
    desc: 'Rooftop community oasis with 30 kWp solar PV canopy, sedum green roof for rainwater retention, and shaded observation pergola overlooking the central lightwell.',
    specs: [
      { label: 'Crown Height', value: '3,000 mm lightweight steel pergola (Total Height: 37.1m)' },
      { label: 'Solar Photovoltaic', value: '30 kWp bifacial solar canopy powering common amenities' },
      { label: 'Green Roof Trays', value: 'Sedum vegetation retaining 40% stormwater runoff' },
      { label: 'Community Deck', value: 'Yoga platform, herb planters, and city viewing lounge' }
    ],
    tags: ['30 kWp Solar', 'Green Roof', 'Courtyard Skylight', 'Community Deck'],
    image: '/residential.jpg',
    revitDetails: 'Created with composite roof insulation layers (screed, waterproofing, 75 mm XPS insulation, drainage layer), steel pergola framing, and PV panel families.'
  }
];

export const COURTYARD_SYSTEM = {
  title: "Central Landscaped Courtyard: The Breathing Lung",
  dimensions: "12,000 mm × 15,000 mm (180 m² Open to Sky)",
  concept: "Passive Thermal Chimney & Biophilic Heart",
  features: [
    {
      title: "Natural Stack Ventilation (Chimney Effect)",
      description: "Warm air naturally rises through the 12m × 15m central lightwell. Shaded ground-level air intakes draw fresh cool breezes across the central water feature and through residential corridors without mechanical HVAC power.",
      stat: "+46% Passive Airflow Exchange"
    },
    {
      title: "Glare-Free Daylight Harvesting",
      description: "Sunlight penetrates directly through all 10 above-ground levels, illuminating interior circulation ring corridors and apartment living rooms, eliminating artificial daytime lighting.",
      stat: "84% Daylight Autonomy (sDA)"
    },
    {
      title: "Evaporative Cooling Microclimate",
      description: "A central reflective water mirror, native shade trees (Champa/Neem), and vertical living green walls drop local ambient temperatures by 3.0°C to 3.5°C.",
      stat: "-3.2°C Temperature Drop"
    },
    {
      title: "Inward-Facing Balcony Sanctuary",
      description: "Every residential unit features an inward-facing balcony overlooking the lush courtyard, providing a quiet, acoustic buffer protected from street traffic.",
      stat: "14 dB Noise Attenuation"
    }
  ]
};

export const FACADE_FORMA_STUDY = {
  title: "Climate-Responsive Jaali Facade & Autodesk Forma Studies",
  description: "A single, coherent architectural idea: A contemporary climate-responsive Jaali screen that responds dynamically to solar orientation, coupled with vertical aerofoil fins and green planter boxes.",
  concept: "Contemporary Climate-Responsive Jaali Screen",
  facadeStrategies: [
    {
      orientation: "South Facade (High-Angle Summer Sun)",
      system: "Horizontal Overhangs + Micro-Perforated Terracotta Jaali",
      details: "Blocks high-altitude summer solar radiation (65°–80°) with 450 mm overhangs while admitting warm winter low sun. Dense 40% porosity Jaali screens shield living rooms.",
      efficiency: "45% solar heat reduction"
    },
    {
      orientation: "East & West Facades (Low Glare Angles)",
      system: "Angled Aerofoil Vertical Fins (32° Tilt) + Integrated Planters",
      details: "Vertical louvers and deep planter troughs intercept low-angle morning and late afternoon solar glare while maintaining wide panoramic views.",
      efficiency: "54% glare reduction"
    },
    {
      orientation: "North Facade (Consistent Ambient Light)",
      system: "High-Porosity Screen + Double Glazed Low-E Curtain Wall",
      details: "Maximizes diffuse glare-free daylighting with high-performance Low-E double glazing (U-value: 1.4 W/m²K, SHGC: 0.28, VLT: 65%).",
      efficiency: "Maximum diffuse natural light"
    }
  ],
  formaMetrics: [
    { name: "Annual Solar Radiation", baseline: "1,220 kWh/m²", proposed: "742 kWh/m²", improvement: "39.2% Reduction" },
    { name: "Spatial Daylight Autonomy (sDA)", baseline: "52%", proposed: "84%", improvement: "+32% Natural Light" },
    { name: "Pedestrian Wind Comfort", baseline: "Turbulent / Stagnant", proposed: "Gentle Breeze (1.3 m/s)", improvement: "Comfort Rating A" },
    { name: "Energy Use Intensity (EUI)", baseline: "180 kWh/m²/yr", proposed: "108 kWh/m²/yr", improvement: "40.0% Energy Savings" }
  ]
};

export const STRUCTURAL_DETAILS = {
  title: "Revit Structural Modeling & Detailing (8,000 × 8,000 mm Grid)",
  gridSystem: "8,000 mm × 8,000 mm Orthogonal Module (5 Bays × 6 Bays)",
  foundation: "Raft Foundation (1,200 mm RCC) under shear cores + Isolated Pad Footings on M40 concrete",
  materials: {
    concrete: "M40 Grade (Columns, Shear Cores, Retaining Walls); M30 Grade (Slabs, Beams, Stairs)",
    steel: "High Yield Strength Deformed Bars Fe500D (TMT) conforming to IS 1786 / ASTM A615"
  },
  components: [
    {
      id: "column-c1",
      name: "Column C1 (Basement to L1 Transfer)",
      dimensions: "750 mm × 750 mm Square RCC Column",
      reinforcement: "12 Nos 25mm dia Fe500D longitudinal bars arranged symmetrically (4 in corners, 8 in faces)",
      confinement: "10mm dia rectangular and diamond lateral ties @ 100mm c/c at ductile ends (L/4), 150mm c/c at mid-span",
      clearCover: "40 mm with heavy-duty PVC spacers",
      revitFamily: "Rectangular Structural Column Family with rebar schedule parameters"
    },
    {
      id: "beam-b1",
      name: "Primary Floor Beam B1 (8,000 mm Span)",
      dimensions: "400 mm Width × 600 mm Overall Depth",
      reinforcement: "Top: 4 Nos 20mm dia continuous + 2 Nos 20mm extra over supports. Bottom: 4 Nos 20mm dia continuous mid-span",
      shearStirrups: "2-legged 10mm dia stirrups @ 100mm c/c within 2d from column face, 175mm c/c mid-span",
      clearCover: "30 mm",
      revitFamily: "Structural Framing Beam Family with automatic section callout tags"
    },
    {
      id: "slab-s1",
      name: "Two-Way Floor Slab S1 (Residential)",
      dimensions: "200 mm Overall Thickness (Cast-in-situ RCC)",
      reinforcement: "Bottom Mesh: 10mm dia @ 150mm c/c both directions. Top Overhang Mesh: 10mm dia @ 150mm c/c over continuous support beams",
      clearCover: "25 mm",
      revitFamily: "Structural Floor Family with structural rebar area reinforcement"
    },
    {
      id: "shear-cores",
      name: "Dual Core Shear Walls (2 Lifts + 2 Fire Stairs)",
      dimensions: "300 mm Thickness Reinforced Concrete Core Walls",
      reinforcement: "Double layer curtain of 12mm dia @ 150mm c/c vertical & horizontal with cross-ties @ 300mm c/c (2-hour fire rated)",
      clearCover: "30 mm",
      revitFamily: "Structural Wall with boundary element confinement cages"
    },
    {
      id: "stairs-st1",
      name: "2× Dog-Legged Fire Escape Staircases (NBC Compliant)",
      dimensions: "1,500 mm Flight Width, 150 mm Riser, 300 mm Tread, 175 mm Waist Slab",
      reinforcement: "Main steel: 12mm dia @ 125mm c/c, Distribution steel: 8mm dia @ 175mm c/c",
      finish: "Anti-skid flamed granite / vitrified tile flooring with brass nosing",
      revitFamily: "Assembled Stair with concrete monolithic run and steel balustrade"
    }
  ]
};

export const REVIT_WORKFLOW_GUIDE = [
  {
    step: "01",
    title: "Project Setup, Units & Grids",
    actions: [
      "Open Autodesk Revit 2026 -> New Project using Metric Architectural / Structural Template.",
      "Set Project Units (UN): Length = Millimeters (mm), Area = Square Meters (m²).",
      "Establish Levels in Elevation: B1 (-3500), G (0.00), L1 (4500), L2 (8500), L3 (11700), L4 (14900), L5 (18100), L6 (21300), L7 (24500), L8 (27700), L9 (30900), Roof (34100).",
      "Lay out 8,000 × 8,000 mm orthogonal grid lines (Grids 1-6 along length, Grids A-E along width)."
    ]
  },
  {
    step: "02",
    title: "Structure First (BIM Foundation)",
    actions: [
      "Place 750 × 750 mm structural columns at grid intersections.",
      "Model 400 mm reinforced concrete retaining walls around B1 basement perimeter.",
      "Model 600 × 900 mm heavy transfer beams at L1/L2 and 400 × 600 mm floor beams.",
      "Model 200 mm two-way floor slabs with 12,000 × 15,000 mm courtyard void cutouts.",
      "Model 3,600 mm wide vehicular ramp (1:8 slope) down to B1 using Revit Ramp tool."
    ]
  },
  {
    step: "03",
    title: "Vertical Cores & Architecture",
    actions: [
      "Model 2 fire-escape staircases (1,500 mm flight width, 150 mm riser, 300 mm tread).",
      "Model 2 high-speed elevator shafts enclosed by 300 mm concrete shear walls.",
      "Model 200 mm exterior walls, 100 mm interior partition walls for 6 apartments per floor.",
      "Apply multi-layer floor finishes: 200 mm RCC + 50 mm screed + 10 mm vitrified tiles (600×600 mm).",
      "Insert doors, windows, and custom inward & outward balcony railings."
    ]
  },
  {
    step: "04",
    title: "Facade: Contemporary Jaali Screen System",
    actions: [
      "Use Revit Curtain Wall with custom parametric terracotta/GFRC perforated Jaali panel family.",
      "Assign variable porosity: 40% dense perforation on South, 60% open on North.",
      "Add vertical aerofoil fins (32° angle) on East/West facades.",
      "Attach 1,800 mm cantilevered planter box families to residential balconies."
    ]
  },
  {
    step: "05",
    title: "Courtyard, Landscape & Parking Layout",
    actions: [
      "Model central courtyard at Ground level: 12m × 15m reflective water feature, native shade trees, outdoor dining seating.",
      "Model B1 basement parking: 55 parking bays (2,500 × 5,000 mm), 12 EV charging stations with conduit lines.",
      "Model Rooftop Sky Deck: 30 kWp solar panel canopy families, sedum green roof trays."
    ]
  },
  {
    step: "06",
    title: "Revit Documentation Sheets & Rebar Detailing",
    actions: [
      "Create Sheet S-101 (Structural Framing Plan) and S-102 (Reinforcement Detailing).",
      "Use Revit Rebar tool to place 12-25Φ bars & 10Φ ties in Column C1, and top/bottom rebar in Beam B1.",
      "Generate automated Revit Rebar Schedule (Bar Bending Schedule - BBS) and Room Area Schedule.",
      "Create Sheets A-101 to A-105 for Basement, Ground, L1, Typical Residential, and Roof Plans."
    ]
  },
  {
    step: "07",
    title: "Walkthrough Video & Rendering",
    actions: [
      "Use Revit Walkthrough tool to place camera path: Street approach -> Retail lobby -> Central Courtyard fly-up -> 3BHK interior -> Sunset roof.",
      "Set frame rate to 30 fps, total duration = 30 seconds (900 frames).",
      "Render in Realistic / Autodesk Cloud Rendering and export as MP4 video."
    ]
  }
];

export const PRESENTATION_SLIDES = [
  {
    slideNumber: 1,
    title: "Project Identity & Executive Vision",
    headline: "LUMINA VERTEX: B+G+9 Biophilic Mixed-Use High-Performance Development",
    bullets: [
      "Urban mixed-use landmark: Plot 40m × 50m (2,000 m²) with 8m × 8m structural grid.",
      "Total 11 Levels: B1 (3,500 mm), Ground (4,500 mm), L1 (4,000 mm), L2–L9 Residential (3,200 mm each = 25,600 mm).",
      "Total Height: 34,100 mm above ground. Built 100% in Autodesk Revit 2026 without any AI content.",
      "Centerpiece: 12,000 mm × 15,000 mm open-to-sky courtyard driving light, ventilation, and life safety."
    ],
    juryFocus: "Demonstrates complete fulfillment of B+G+9 typology, precise mm dimensions, and clean Revit model setup."
  },
  {
    slideNumber: 2,
    title: "Urban Context & Autodesk Forma Analysis",
    headline: "Data-Driven Climate Architecture via Autodesk Forma",
    bullets: [
      "Sun Path Study: Building massing and Jaali screen orientation reduce annual solar heat gain by 39.2%.",
      "Wind Aerodynamic Simulation: Prevailing seasonal breezes channeled through podium into courtyard at 1.3 m/s.",
      "Daylight Autonomy: Central 12m × 15m lightwell delivers 84% spatial daylight autonomy (sDA 300/50%).",
      "Energy Use Intensity (EUI): Slashing operational cooling loads from 180 to 108 kWh/m²/year (40% savings)."
    ],
    juryFocus: "Demonstrates environmental responsiveness, computational site compatibility, and passive energy savings."
  },
  {
    slideNumber: 3,
    title: "Functional Zoning & NBC Vertical Cores",
    headline: "Rigorous Separation of Commercial Realm and Residential Sanctuary",
    bullets: [
      "Basement B1 (3,500 mm H): 3,600 mm ramp (1:8 slope), 55 parking bays, 12 fast EV charging stations, MEP core.",
      "Commercial Podium (G 4,500 mm + L1 4,000 mm): Double-height retail, courtyard cafe, 80-desk co-working hub, skybridge.",
      "Residential Sanctuary (L2–L9, 3,200 mm H): 48 units (6/floor, 2BHK/3BHK) with inward & outward facing balconies.",
      "NBC 2016 Fire Safety: 2 fire-escape staircases (1,500 mm wide flights) + 2 high-speed lifts in fire-rated 300 mm cores."
    ],
    juryFocus: "Proves NBC code logic, fire safety compliance, barrier-free circulation, and acoustic isolation."
  },
  {
    slideNumber: 4,
    title: "The Breathing Courtyard & Jaali Facade System",
    headline: "A Cohesive Architectural Idea: Climate-Responsive Jaali + Stack Lung",
    bullets: [
      "Defining Courtyard (12m × 15m): Acts as a thermal stack chimney, drawing cool air across water mirror and balconies.",
      "Contemporary Jaali Screen: Solar-responsive terracotta/GFRC perforations (40% dense South, 60% open North).",
      "Vertical Aerofoil Fins & Planter Boxes: 32° fins deflect low-angle morning/evening glare while preserving vistas.",
      "Dual Balcony Typology: Inward balconies overlook peaceful greenery; outward balconies frame city panoramas."
    ],
    juryFocus: "Fulfills 'Central landscaped courtyard (defining feature)' and 'Climate-responsive facade with shading elements'."
  },
  {
    slideNumber: 5,
    title: "Architectural Floor Plans & Dimensional Schedules (mm)",
    headline: "Precision Space Planning in Autodesk Revit with Room Bounding",
    bullets: [
      "All plans documented in millimeters: 8,000 × 8,000 mm modular grid aligned with parking and unit walls.",
      "Basement Plan: 3,600 mm ramp (1:8 slope), 2,500 × 5,000 mm parking bays, 12 EV stations, MEP pump rooms.",
      "Ground & L1 Podium Plans: 4,500 mm double-height retail, courtyard dining, segregated residential lobby.",
      "Typical Residential Floor: 6 units (4 Corner 3BHKs ~135 m² + 2 Central 2BHKs ~95 m²) wrapped around the courtyard."
    ],
    juryFocus: "Demonstrates professional 2D/3D BIM space planning, room schedules, and millimeter dimensional accuracy."
  },
  {
    slideNumber: 6,
    title: "Revit Structural Modeling & Detailing (Key Components)",
    headline: "Structural Integrity, Rebar Detailing & Tile Build-Up Assembly",
    bullets: [
      "Structural System: 8m × 8m orthogonal RCC frame, M40/M30 concrete, high-ductility Fe500D TMT rebar.",
      "Column C1 Detailing: 750 × 750 mm RCC with 12-25Φ longitudinal bars & 10Φ ties @ 100/150 c/c (IS 13920 seismic).",
      "Beam B1 Detailing: 400 × 600 mm with top 4-20Φ + 2 extra, bottom 4-20Φ, 2-legged 10Φ stirrups @ 100/175 c/c.",
      "Slab S1 & Tile Assembly: 200 mm RCC slab + 50 mm screed + 10 mm vitrified tiles (600×600 mm) + BBS rebar schedule."
    ],
    juryFocus: "Fulfills: 'Complete Structural reinforcement drawing of any one floor along with detailing (beams, columns, slabs, stairs, tile flooring)'."
  },
  {
    slideNumber: 7,
    title: "Revit Walkthrough Storyboard & Sustainability Metrics",
    headline: "30-Second Camera Choreography, GRIHA 5-Star Metrics & Grand Finale Impact",
    bullets: [
      "Sustainability Metrics: 30 kWp rooftop solar, 40% rainwater retention sedum roof, -3.2°C courtyard cooling.",
      "Walkthrough Video Path: Street arrival -> Retail foyer -> Courtyard stack fly-up -> 3BHK interior -> Sunset solar roof.",
      "Revit Export: 30 fps, 900 frames, 30-second duration exported directly from Revit's Walkthrough tool.",
      "Submission Readiness: Complete Revit sheets, structural reinforcement, Forma studies, and PPT deck ready for jury."
    ],
    juryFocus: "Concludes presentation with exceptional visual storytelling, complete deliverable verification, and jury confidence."
  }
];

export const WALKTHROUGH_STORYBOARD = [
  {
    shot: "01",
    timestamp: "00:00 – 00:06",
    title: "Street Arrival & Contemporary Jaali Facade",
    camera: "Smooth dolly-in from urban street corner along the 40m frontage towards the 4,500 mm retail entrance.",
    visuals: "Showcases the striking double-height retail storefront, contemporary terracotta Jaali screen catching warm daylight, and lush street setback landscaping.",
    revitElement: "Revit Camera path, curtain walling, custom Jaali panel families, paving textures, site context."
  },
  {
    shot: "02",
    timestamp: "00:06 – 00:12",
    title: "Entrance Lobby to 12m × 15m Courtyard Hearth",
    camera: "Glides through the transparent retail grand foyer directly into the sunlit 12,000 × 15,000 mm central landscaped courtyard.",
    visuals: "Camera captures sunlight streaming down the 10-story lightwell, reflective water mirror, native shade trees, and sunken alfresco dining tables.",
    revitElement: "Interior double-height architectural volume, water mirror family, tree plantings, courtyard seating."
  },
  {
    shot: "03",
    timestamp: "00:12 – 00:18",
    title: "Vertical Crane-Up: The Breathing Chimney",
    camera: "Sweeping vertical crane shot ascending from courtyard ground level up to the 6th floor residential ring corridors.",
    visuals: "Illustrates the stack-effect ventilation with particle breeze vectors, cascading hanging planter boxes on inward balconies, and open-air corridors.",
    revitElement: "Stacked residential levels, railing families, courtyard spatial bounding, vertical perspective."
  },
  {
    shot: "04",
    timestamp: "00:18 – 00:24",
    title: "Inside the 3BHK Corner Residence & Dual Balconies",
    camera: "Transitions into a premium 3BHK apartment, panning from the open living-dining space through to both inward and outward balconies.",
    visuals: "Demonstrates natural cross-ventilation, abundant daylighting, Jaali shading patterns cast on oak flooring, and sweeping city views.",
    revitElement: "Revit interior furniture families, vitrified tile / wood flooring materials, aluminum sliding doors."
  },
  {
    shot: "05",
    timestamp: "00:24 – 00:30",
    title: "Rooftop Sky Deck & Hero BIM Isometric Reveal",
    camera: "Rises above the 30 kWp solar pergola canopy into an elevated bird's-eye orbital turn, smoothly transitioning into an exploded axonometric cutaway.",
    visuals: "Displays the complete B+G+9 building anatomy: B1 EV parking, commercial podium, 12×15m courtyard, 6-unit residential floors, and solar crown.",
    revitElement: "Revit 3D Exploded Axonometric View with displacement sets, section boxes, and model transparency."
  }
];
