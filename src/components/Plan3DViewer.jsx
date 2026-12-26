import React, { useEffect, useRef, useState, useCallback } from 'react';
import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import { REVIT_WORKFLOW_GUIDE } from '../data/projectData';
import { buildCommercialPodiumGroup, createPodiumMaterials } from '../utils/commercialPodiumModel';

const INDIVIDUAL_FLOORS = [
  { id: 'podium', label: '🏛️ Commercial Podium (B+G+1+Terrace)', shortLabel: 'Podium 4-Levels', levelName: 'Commercial Podium 3D BIM Model', elevation: '-3,500 mm to +8,500 mm', category: 'Commercial & Substructure', area: '4,580 m²', floorIndex: 0, desc: 'Requested commercial podium: Basement (-3,500 mm), Ground Floor (0.00 mm), First Floor (+4,500 mm), and Podium Roof (+8,500 mm) on an 8m grid with 12x15m courtyard.' },
  { id: 'full', label: '🏢 All Levels (Full B+G+9 Building)', shortLabel: 'Full B+G+9', levelName: 'Complete B+G+9 Building Model', elevation: '34,100 mm H', category: 'Architecture + Structure', area: '12,800 m²', floorIndex: 1, desc: 'Complete 11-level mixed-use tower: basement parking, ground retail, co-working, 8 residential levels, central courtyard, and solar canopy.' },
  { id: 'basement', label: '🚗 Basement B1 (-3.5m)', shortLabel: 'B1', levelName: 'Substructure B1 Parking', elevation: '-3,500 mm', category: 'EV Mobility & Logistics', area: '1,600 m²', floorIndex: 2, desc: '55 car stalls, 12 DC fast EV chargers, 3.6m access ramp (1:8 slope), 50 kL rainwater sump, and retaining walls.' },
  { id: 'ground', label: '🛍️ Ground Floor (0.0m)', shortLabel: 'Ground', levelName: 'Ground Floor Retail Galleria', elevation: '0.00 mm', category: 'Commercial Galleria & Hearth', area: '1,100 m²', floorIndex: 3, desc: 'Double-height retail flagships, South entrance canopy, 12×15m central landscaped courtyard with water mirror, shade trees, and alfresco dining.' },
  { id: 'level1', label: '💼 Level 1 (+4.5m)', shortLabel: 'L1', levelName: 'Level 01 Commercial Co-Working', elevation: '+4,500 mm', category: 'Commercial & Skybridge', area: '1,100 m²', floorIndex: 4, desc: '80 flexible desks, 6 acoustic pods, 4 boutiques, and glazed skybridge spanning across the central courtyard.' },
  { id: 'l2', label: '🏠 Level 2 (+8.5m)', shortLabel: 'L2', levelName: 'Level 02 Residential Transfer', elevation: '+8,500 mm', category: 'Residential Transfer', area: '1,050 m²', floorIndex: 5, desc: '6 apartments (4 Corner 3BHKs + 2 Central 2BHKs), dual balconies, heavy transfer slab framing above commercial podium.' },
  { id: 'l3', label: '🏠 Level 3 (+11.7m)', shortLabel: 'L3', levelName: 'Level 03 Typical Residential', elevation: '+11,700 mm', category: 'Typical Residential', area: '1,050 m²', floorIndex: 6, desc: '6 luxury apartments around the 12×15m courtyard with inward/outward balconies and cross-ventilation.' },
  { id: 'l4', label: '🏠 Level 4 (+14.9m)', shortLabel: 'L4', levelName: 'Level 04 Typical Residential', elevation: '+14,900 mm', category: 'Typical Residential', area: '1,050 m²', floorIndex: 7, desc: '6 apartments with contemporary terracotta Jaali shading screens and aerofoil fins.' },
  { id: 'l5', label: '🌿 Level 5 (+18.1m)', shortLabel: 'L5', levelName: 'Level 05 Mid-Rise Refuge & Deck', elevation: '+18,100 mm', category: 'NBC Refuge & Biophilic Deck', area: '1,050 m²', floorIndex: 8, desc: 'NBC-mandated mid-rise fire refuge terrace, community green pocket garden, and 6 apartments.' },
  { id: 'l6', label: '🏠 Level 6 (+21.3m)', shortLabel: 'L6', levelName: 'Level 06 Typical Residential', elevation: '+21,300 mm', category: 'Typical Residential', area: '1,050 m²', floorIndex: 9, desc: '6 apartments with courtyard lightwell views and acoustic inward buffer balconies.' },
  { id: 'l7', label: '🏠 Level 7 (+24.5m)', shortLabel: 'L7', levelName: 'Level 07 Typical Residential', elevation: '+24,500 mm', category: 'Typical Residential', area: '1,050 m²', floorIndex: 10, desc: '6 apartments with optimal solar daylight autonomy and natural stack ventilation.' },
  { id: 'l8', label: '🏠 Level 8 (+27.7m)', shortLabel: 'L8', levelName: 'Level 08 Upper Residential', elevation: '+27,700 mm', category: 'Upper Residential', area: '1,050 m²', floorIndex: 11, desc: 'Upper-tier residences with sweeping panoramic city views and private cantilevered planters.' },
  { id: 'l9', label: '👑 Level 9 (+30.9m)', shortLabel: 'L9', levelName: 'Level 09 Penthouse Sky Suites', elevation: '+30,900 mm', category: 'Penthouse Residences', area: '1,050 m²', floorIndex: 12, desc: 'Top residential floor: 6 luxury penthouse units with expanded private sky terraces and direct roof access.' },
  { id: 'terrace', label: '☀️ Level 10 / Roof (+34.1m)', shortLabel: 'Roof', levelName: 'Level 10 Rooftop Sky Sanctum', elevation: '+34,100 mm', category: 'Solar Crown & Amenities', area: '900 m²', floorIndex: 13, desc: '30 kWp solar PV pergola trellis, sedum green roof retention trays, and rooftop observation deck.' }
];

export default function Plan3DViewer() {
  const containerRef = useRef(null);
  const sceneRef = useRef(null);
  const rendererRef = useRef(null);
  const cameraRef = useRef(null);
  const controlsRef = useRef(null);
  const modelGroupRef = useRef(null);
  const animationFrameRef = useRef(null);

  // UI State - Default to Commercial Podium!
  const [activeLevel, setActiveLevel] = useState('podium');
  const [towerMode, setTowerMode] = useState('exterior'); // 'exterior', 'structural', 'cutaway', 'xray'
  const [autoRotate, setAutoRotate] = useState(false);
  const [cameraPreset, setCameraPreset] = useState('isometric');
  const [lightingMode, setLightingMode] = useState('day');
  const [explodeValue, setExplodeValue] = useState(0);
  const [wallCutHeight, setWallCutHeight] = useState(1.4);
  const [selectedBimObject, setSelectedBimObject] = useState(null);
  const [showFurniture, setShowFurniture] = useState(true);
  const [showWorkflowGuide, setShowWorkflowGuide] = useState(false);

  // Active Floor Metadata & Stepper Handlers
  const currentFloorIndex = INDIVIDUAL_FLOORS.findIndex(f => f.id === activeLevel);
  const currentFloorMeta = INDIVIDUAL_FLOORS[currentFloorIndex >= 0 ? currentFloorIndex : 0];

  const handleFloorSelect = (floorId) => {
    setActiveLevel(floorId);
    setSelectedBimObject(null);
    if (controlsRef.current && cameraRef.current) {
      if (floorId === 'full') {
        cameraRef.current.position.set(52, 42, 52);
        controlsRef.current.target.set(0, 16, 0);
      } else if (floorId === 'podium') {
        cameraRef.current.position.set(45, 30, 45);
        controlsRef.current.target.set(0, 4.0, 0);
      } else {
        cameraRef.current.position.set(40, 35, 40);
        controlsRef.current.target.set(0, 0, 0);
      }
      controlsRef.current.update();
    }
  };

  const handleStepFloor = (direction) => {
    let nextIdx = (currentFloorIndex >= 0 ? currentFloorIndex : 0) + direction;
    if (nextIdx < 0) nextIdx = INDIVIDUAL_FLOORS.length - 1;
    if (nextIdx >= INDIVIDUAL_FLOORS.length) nextIdx = 0;
    handleFloorSelect(INDIVIDUAL_FLOORS[nextIdx].id);
  };

  // Lighting References
  const dirLightRef = useRef(null);
  const hemiLightRef = useRef(null);
  const ambientLightRef = useRef(null);

  // Materials Cache
  const materialsRef = useRef({});

  const initMaterials = useCallback(() => {
    materialsRef.current = {
      concreteSlab: new THREE.MeshStandardMaterial({ color: 0x1e2430, roughness: 0.8, metalness: 0.1 }),
      rccColumn: new THREE.MeshStandardMaterial({ color: 0x818cf8, roughness: 0.6, metalness: 0.2 }),
      rccBeam: new THREE.MeshStandardMaterial({ color: 0x475569, roughness: 0.7, metalness: 0.2 }),
      flooringWood: new THREE.MeshStandardMaterial({ color: 0xb58a57, roughness: 0.5, metalness: 0.05 }),
      flooringTile: new THREE.MeshStandardMaterial({ color: 0x242d3d, roughness: 0.3, metalness: 0.2 }),
      flooringBasement: new THREE.MeshStandardMaterial({ color: 0x121620, roughness: 0.9, metalness: 0.1 }),
      flooringGrass: new THREE.MeshStandardMaterial({ color: 0x27ae60, roughness: 0.8, metalness: 0.0 }),
      wallCut: new THREE.MeshStandardMaterial({ color: 0xd4af37, roughness: 0.4, metalness: 0.3 }),
      wallCore: new THREE.MeshStandardMaterial({ color: 0x334155, roughness: 0.7, metalness: 0.1 }),
      facadeBronze: new THREE.MeshStandardMaterial({ color: 0xa87132, roughness: 0.4, metalness: 0.5 }),
      jaaliScreen: new THREE.MeshStandardMaterial({ color: 0xc87d55, roughness: 0.6, metalness: 0.1 }), // Terracotta Jaali
      glassCurtain: new THREE.MeshPhysicalMaterial({ color: 0x00e5ff, transparent: true, opacity: 0.35, roughness: 0.1, transmission: 0.6, thickness: 0.5 }),
      glassBalcony: new THREE.MeshPhysicalMaterial({ color: 0x2ecc71, transparent: true, opacity: 0.5, roughness: 0.1 }),
      waterMirror: new THREE.MeshPhysicalMaterial({ color: 0x00b4d8, transparent: true, opacity: 0.75, roughness: 0.05, metalness: 0.8, transmission: 0.4 }),
      furnitureDark: new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.6 }),
      furnitureWood: new THREE.MeshStandardMaterial({ color: 0x8b5a2b, roughness: 0.5 }),
      furnitureFabric: new THREE.MeshStandardMaterial({ color: 0x38bdf8, roughness: 0.8 }),
      furnitureWhite: new THREE.MeshStandardMaterial({ color: 0xf8fafc, roughness: 0.4 }),
      evStationGlow: new THREE.MeshStandardMaterial({ color: 0x00e5ff, emissive: 0x00e5ff, emissiveIntensity: 1.5 }),
      carPaintRed: new THREE.MeshStandardMaterial({ color: 0xe74c3c, roughness: 0.2, metalness: 0.8 }),
      carPaintSilver: new THREE.MeshStandardMaterial({ color: 0xd1d5db, roughness: 0.2, metalness: 0.9 }),
      carPaintCyan: new THREE.MeshStandardMaterial({ color: 0x0ea5e9, roughness: 0.2, metalness: 0.8 }),
      solarPanel: new THREE.MeshStandardMaterial({ color: 0x1e3a8a, metalness: 0.8, roughness: 0.2 }),
      treeCanopy: new THREE.MeshStandardMaterial({ color: 0x16a34a, roughness: 0.9 }),
      treeTrunk: new THREE.MeshStandardMaterial({ color: 0x5c4033, roughness: 0.9 }),
      canopySteel: new THREE.MeshStandardMaterial({ color: 0x475569, metalness: 0.8, roughness: 0.3 }),
      rampAsphalt: new THREE.MeshStandardMaterial({ color: 0x0f172a, roughness: 0.9 })
    };
  }, []);

  const createBox = (w, h, d, mat, x = 0, y = 0, z = 0, name = '') => {
    const geom = new THREE.BoxGeometry(w, h, d);
    const mesh = new THREE.Mesh(geom, mat);
    mesh.position.set(x, y, z);
    mesh.castShadow = true;
    mesh.receiveShadow = true;
    if (name) mesh.name = name;
    return mesh;
  };

  const createBed = (x, z, rot = 0) => {
    const group = new THREE.Group();
    const mattress = createBox(2.0, 0.4, 1.8, materialsRef.current.furnitureWhite, 0, 0.2, 0);
    const headboard = createBox(2.1, 1.0, 0.2, materialsRef.current.furnitureDark, 0, 0.5, -0.9);
    const blanket = createBox(1.9, 0.05, 1.0, materialsRef.current.furnitureFabric, 0, 0.42, 0.3);
    const pillow1 = createBox(0.6, 0.15, 0.4, materialsRef.current.furnitureWhite, -0.5, 0.45, -0.6);
    const pillow2 = createBox(0.6, 0.15, 0.4, materialsRef.current.furnitureWhite, 0.5, 0.45, -0.6);
    group.add(mattress, headboard, blanket, pillow1, pillow2);
    group.position.set(x, 0, z);
    group.rotation.y = rot;
    return group;
  };

  const createSofa = (x, z, rot = 0) => {
    const group = new THREE.Group();
    const seat = createBox(2.2, 0.35, 0.9, materialsRef.current.furnitureFabric, 0, 0.25, 0);
    const back = createBox(2.2, 0.7, 0.25, materialsRef.current.furnitureFabric, 0, 0.5, -0.35);
    const armL = createBox(0.25, 0.55, 0.9, materialsRef.current.furnitureDark, -1.0, 0.35, 0);
    const armR = createBox(0.25, 0.55, 0.9, materialsRef.current.furnitureDark, 1.0, 0.35, 0);
    const table = createBox(1.2, 0.3, 0.6, materialsRef.current.furnitureWood, 0, 0.15, 1.2);
    group.add(seat, back, armL, armR, table);
    group.position.set(x, 0, z);
    group.rotation.y = rot;
    return group;
  };

  const createDiningTable = (x, z) => {
    const group = new THREE.Group();
    const top = createBox(2.0, 0.08, 1.1, materialsRef.current.furnitureWood, 0, 0.75, 0);
    const leg1 = createBox(0.08, 0.75, 0.08, materialsRef.current.furnitureDark, -0.9, 0.375, -0.45);
    const leg2 = createBox(0.08, 0.75, 0.08, materialsRef.current.furnitureDark, 0.9, 0.375, -0.45);
    const leg3 = createBox(0.08, 0.75, 0.08, materialsRef.current.furnitureDark, -0.9, 0.375, 0.45);
    const leg4 = createBox(0.08, 0.75, 0.08, materialsRef.current.furnitureDark, 0.9, 0.375, 0.45);
    const chairOffsets = [
      { x: -0.5, z: -0.8, r: 0 }, { x: 0.5, z: -0.8, r: 0 },
      { x: -0.5, z: 0.8, r: Math.PI }, { x: 0.5, z: 0.8, r: Math.PI }
    ];
    chairOffsets.forEach(pos => {
      const seat = createBox(0.4, 0.05, 0.4, materialsRef.current.furnitureDark, pos.x, 0.45, pos.z);
      const back = createBox(0.4, 0.45, 0.05, materialsRef.current.furnitureDark, pos.x, 0.65, pos.z + (pos.r === 0 ? -0.18 : 0.18));
      group.add(seat, back);
    });
    group.add(top, leg1, leg2, leg3, leg4);
    group.position.set(x, 0, z);
    return group;
  };

  const createCar = (x, z, rot = 0, colorMat) => {
    const group = new THREE.Group();
    const bodyLower = createBox(2.0, 0.5, 4.2, colorMat, 0, 0.4, 0);
    const cabin = createBox(1.7, 0.45, 2.3, materialsRef.current.glassCurtain, 0, 0.8, -0.2);
    const roof = createBox(1.65, 0.05, 2.1, colorMat, 0, 1.05, -0.2);
    const wheelMat = materialsRef.current.furnitureDark;
    const w1 = createBox(0.2, 0.4, 0.4, wheelMat, -1.0, 0.2, 1.2);
    const w2 = createBox(0.2, 0.4, 0.4, wheelMat, 1.0, 0.2, 1.2);
    const w3 = createBox(0.2, 0.4, 0.4, wheelMat, -1.0, 0.2, -1.2);
    const w4 = createBox(0.2, 0.4, 0.4, wheelMat, 1.0, 0.2, -1.2);
    const h1 = createBox(0.3, 0.15, 0.1, materialsRef.current.evStationGlow, -0.7, 0.45, 2.1);
    const h2 = createBox(0.3, 0.15, 0.1, materialsRef.current.evStationGlow, 0.7, 0.45, 2.1);
    group.add(bodyLower, cabin, roof, w1, w2, w3, w4, h1, h2);
    group.position.set(x, 0, z);
    group.rotation.y = rot;
    return group;
  };

  const createTree = (x, z) => {
    const group = new THREE.Group();
    const trunkGeom = new THREE.CylinderGeometry(0.25, 0.35, 3.5, 8);
    const trunk = new THREE.Mesh(trunkGeom, materialsRef.current.treeTrunk);
    trunk.position.y = 1.75;
    trunk.castShadow = true;
    const f1Geom = new THREE.DodecahedronGeometry(1.6, 1);
    const f1 = new THREE.Mesh(f1Geom, materialsRef.current.treeCanopy);
    f1.position.y = 4.0;
    f1.castShadow = true;
    const f2Geom = new THREE.DodecahedronGeometry(1.2, 1);
    const f2 = new THREE.Mesh(f2Geom, materialsRef.current.treeCanopy);
    f2.position.set(0.5, 4.8, 0.3);
    f2.castShadow = true;
    group.add(trunk, f1, f2);
    group.position.set(x, 0, z);
    return group;
  };

  // Helper to create NBC-compliant Fire Staircase & Lift Cores
  const createVerticalCore = (x, z, h) => {
    const group = new THREE.Group();
    // 300 mm Concrete Shear Core (2-hour fire rated)
    const coreWalls = createBox(4.0, h, 6.0, materialsRef.current.wallCore, 0, h/2, 0);
    // Lift Shaft Opening / Door
    const liftDoor = createBox(1.6, 2.4, 0.1, materialsRef.current.wallCut, 0, 1.2, 3.01);
    // Dog-Legged Fire Staircase (1,500 mm wide flights)
    const stairSlab = createBox(1.5, 0.2, 4.0, materialsRef.current.flooringTile, -1.0, 0.1, 0);
    group.add(coreWalls, liftDoor, stairSlab);
    group.position.set(x, 0, z);
    return group;
  };

  // Build the 3D Floor Scenes with user-defined 40x50m plot, 8x8m grid, 12x15m courtyard
  const buildSceneForLevel = useCallback((level) => {
    if (!modelGroupRef.current) return;
    const group = modelGroupRef.current;
    
    while (group.children.length > 0) {
      const obj = group.children[0];
      group.remove(obj);
    }

    // Exact User Starting Parameters:
    // Plot: 40,000 x 50,000 mm
    // Grid: 8,000 x 8,000 mm
    // Building envelope: 32m x 40m (4 bays x 5 bays)
    // Courtyard: 12,000 x 15,000 mm
    const W = 32; // 32,000 mm
    const D = 40; // 40,000 mm
    const C_W = 12; // 12,000 mm
    const C_D = 15; // 15,000 mm
    const wallH = wallCutHeight;

    // =========================================================================
    // LEVEL: INDIVIDUAL RESIDENTIAL FLOORS (L2 TO L9, 3,200 mm H, 6 APARTMENTS/FLOOR)
    // =========================================================================
    if (level === 'residential' || /^l[2-9]$/.test(level)) {
      const resGroup = new THREE.Group();
      const floorNum = level === 'residential' ? 3 : parseInt(level.replace('l', ''), 10);
      resGroup.name = `Level_${floorNum}_Residential_3D_Plan`;

      // 1. Floor Slab (200 mm RCC with Engineered Timber Finish)
      const slab = createBox(W, 0.25, D, materialsRef.current.flooringWood, 0, -0.125, 0);
      resGroup.add(slab);

      // Courtyard opening (12m x 15m)
      const voidBorder = createBox(C_W, 0.05, C_D, materialsRef.current.wallCut, 0, 0.02, 0);
      resGroup.add(voidBorder);

      // 2. Dual Fire-Escape Vertical Cores (2 Lifts + 2 Fire Stairs - NBC 2016 Compliant)
      // Core 1 (North-East corner, 1,500 mm wide flights)
      resGroup.add(createVerticalCore(12, -14, wallH));
      // Core 2 (South-West corner, 1,500 mm wide flights)
      resGroup.add(createVerticalCore(-12, 14, wallH));

      // 3. Central Ring Corridor with Balustrade (Facing Inward to 12x15m Courtyard)
      const balH = 1.0;
      const bN = createBox(C_W, balH, 0.1, materialsRef.current.glassBalcony, 0, balH/2, -C_D/2);
      const bS = createBox(C_W, balH, 0.1, materialsRef.current.glassBalcony, 0, balH/2, C_D/2);
      const bW = createBox(0.1, balH, C_D, materialsRef.current.glassBalcony, -C_W/2, balH/2, 0);
      const bE = createBox(0.1, balH, C_D, materialsRef.current.glassBalcony, C_W/2, balH/2, 0);
      resGroup.add(bN, bS, bW, bE);

      // 4. Exterior Walls & Jaali Shading Screen Panels
      const wallThk = 0.3;
      const wNorth = createBox(W, wallH, wallThk, materialsRef.current.wallCut, 0, wallH/2, -D/2 + wallThk/2);
      const wSouth = createBox(W, wallH, wallThk, materialsRef.current.wallCut, 0, wallH/2, D/2 - wallThk/2);
      const wWest = createBox(wallThk, wallH, D, materialsRef.current.wallCut, -W/2 + wallThk/2, wallH/2, 0);
      const wEast = createBox(wallThk, wallH, D, materialsRef.current.wallCut, W/2 - wallThk/2, wallH/2, 0);
      resGroup.add(wNorth, wSouth, wWest, wEast);

      // Jaali Screen Panels (Terracotta / GFRC perforated screens on exterior facade)
      for (let z = -16; z <= 16; z += 8) {
        const jaaliWest = createBox(0.15, wallH, 4.0, materialsRef.current.jaaliScreen, -W/2 - 0.2, wallH/2, z);
        const jaaliEast = createBox(0.15, wallH, 4.0, materialsRef.current.jaaliScreen, W/2 + 0.2, wallH/2, z);
        resGroup.add(jaaliWest, jaaliEast);
      }

      // 5. Partition Walls for 6 APARTMENTS per floor:
      // - 4 Corner 3BHKs (~135 m² each)
      // - 2 Central 2BHKs (~95 m² each)
      const partThk = 0.2;
      const divNW = createBox(10, wallH, partThk, materialsRef.current.wallCore, -11, wallH/2, -8);
      const divNE = createBox(10, wallH, partThk, materialsRef.current.wallCore, 11, wallH/2, -8);
      const divSW = createBox(10, wallH, partThk, materialsRef.current.wallCore, -11, wallH/2, 8);
      const divSE = createBox(10, wallH, partThk, materialsRef.current.wallCore, 11, wallH/2, 8);
      const divMidN = createBox(partThk, wallH, 12, materialsRef.current.wallCore, 0, wallH/2, -14);
      const divMidS = createBox(partThk, wallH, 12, materialsRef.current.wallCore, 0, wallH/2, 14);
      resGroup.add(divNW, divNE, divSW, divSE, divMidN, divMidS);

      // 6. DUAL BALCONIES (Inward to Courtyard + Outward to City):
      // Inward Courtyard Balconies
      const inBalNW = createBox(3.0, 0.2, 1.5, materialsRef.current.flooringWood, -4.5, 0, -C_D/2 - 0.8);
      const inPlantNW = createBox(3.0, 0.6, 0.3, materialsRef.current.treeCanopy, -4.5, 0.3, -C_D/2 - 0.1);
      const inBalNE = createBox(3.0, 0.2, 1.5, materialsRef.current.flooringWood, 4.5, 0, -C_D/2 - 0.8);
      const inPlantNE = createBox(3.0, 0.6, 0.3, materialsRef.current.treeCanopy, 4.5, 0.3, -C_D/2 - 0.1);
      const inBalSW = createBox(3.0, 0.2, 1.5, materialsRef.current.flooringWood, -4.5, 0, C_D/2 + 0.8);
      const inBalSE = createBox(3.0, 0.2, 1.5, materialsRef.current.flooringWood, 4.5, 0, C_D/2 + 0.8);
      resGroup.add(inBalNW, inPlantNW, inBalNE, inPlantNE, inBalSW, inBalSE);

      // Outward City Balconies (1,800 mm Cantilever)
      const outBalW1 = createBox(1.8, 0.2, 10, materialsRef.current.flooringWood, -W/2 - 0.9, 0, -10);
      const outPlantW1 = createBox(0.4, 0.8, 9.8, materialsRef.current.treeCanopy, -W/2 - 1.6, 0.4, -10);
      const outBalW2 = createBox(1.8, 0.2, 10, materialsRef.current.flooringWood, -W/2 - 0.9, 0, 10);
      const outPlantW2 = createBox(0.4, 0.8, 9.8, materialsRef.current.treeCanopy, -W/2 - 1.6, 0.4, 10);
      const outBalE1 = createBox(1.8, 0.2, 10, materialsRef.current.flooringWood, W/2 + 0.9, 0, -10);
      const outPlantE1 = createBox(0.4, 0.8, 9.8, materialsRef.current.treeCanopy, W/2 + 1.6, 0.4, -10);
      const outBalE2 = createBox(1.8, 0.2, 10, materialsRef.current.flooringWood, W/2 + 0.9, 0, 10);
      const outPlantE2 = createBox(0.4, 0.8, 9.8, materialsRef.current.treeCanopy, W/2 + 1.6, 0.4, 10);
      resGroup.add(outBalW1, outPlantW1, outBalW2, outPlantW2, outBalE1, outPlantE1, outBalE2, outPlantE2);

      // Unique Floor Features:
      // LEVEL 5: Mid-Rise NBC Refuge Terrace & Biophilic Pocket Deck
      if (floorNum === 5) {
        const refDeck = createBox(10.0, 0.08, 4.5, materialsRef.current.furnitureWood, 0, 0.06, 5.0);
        const refBench1 = createBox(3.5, 0.45, 0.6, materialsRef.current.furnitureDark, -2.5, 0.25, 5.0);
        const refBench2 = createBox(3.5, 0.45, 0.6, materialsRef.current.furnitureDark, 2.5, 0.25, 5.0);
        const refPlanter = createBox(9.6, 0.6, 0.5, materialsRef.current.treeCanopy, 0, 0.35, 7.0);
        resGroup.add(refDeck, refBench1, refBench2, refPlanter);
      }

      // LEVEL 9: Penthouse Sky Terraces with Outdoor Lounges
      if (floorNum === 9) {
        const deckNW = createBox(6.0, 0.08, 4.5, materialsRef.current.furnitureWood, -11, 0.06, -16.5);
        const lounger1 = createBox(0.8, 0.3, 1.8, materialsRef.current.furnitureWhite, -12, 0.2, -16.5);
        const lounger2 = createBox(0.8, 0.3, 1.8, materialsRef.current.furnitureWhite, -10, 0.2, -16.5);
        const deckNE = createBox(6.0, 0.08, 4.5, materialsRef.current.furnitureWood, 11, 0.06, -16.5);
        const lounger3 = createBox(0.8, 0.3, 1.8, materialsRef.current.furnitureWhite, 10, 0.2, -16.5);
        const lounger4 = createBox(0.8, 0.3, 1.8, materialsRef.current.furnitureWhite, 12, 0.2, -16.5);
        resGroup.add(deckNW, lounger1, lounger2, deckNE, lounger3, lounger4);
      }

      // LEVEL 2: Residential Transfer Level Beams
      if (floorNum === 2) {
        const tBeam1 = createBox(31.6, 0.6, 0.5, materialsRef.current.rccBeam, 0, -0.4, -14);
        const tBeam2 = createBox(31.6, 0.6, 0.5, materialsRef.current.rccBeam, 0, -0.4, 14);
        resGroup.add(tBeam1, tBeam2);
      }

      // 7. Furniture Layout (6 Units)
      if (showFurniture) {
        // Master Beds
        resGroup.add(createBed(-12, -15, 0)); // NW 3BHK Bed
        resGroup.add(createBed(12, -15, 0));  // NE 3BHK Bed
        resGroup.add(createBed(-12, 15, Math.PI)); // SW 3BHK Bed
        resGroup.add(createBed(12, 15, Math.PI));  // SE 3BHK Bed
        resGroup.add(createBed(-4, -16, 0));       // North 2BHK Bed
        resGroup.add(createBed(4, 16, Math.PI));   // South 2BHK Bed

        // Living Sofas & Tables
        resGroup.add(createSofa(-12, -3, Math.PI/2)); // NW Living
        resGroup.add(createSofa(12, -3, -Math.PI/2)); // NE Living
        resGroup.add(createSofa(-12, 3, Math.PI/2));  // SW Living
        resGroup.add(createSofa(12, 3, -Math.PI/2));  // SE Living
        resGroup.add(createSofa(-3, -11, 0));         // North 2BHK Living
        resGroup.add(createSofa(3, 11, Math.PI));     // South 2BHK Living

        // Dining Tables
        resGroup.add(createDiningTable(-12, 0));
        resGroup.add(createDiningTable(12, 0));
      }

      // 8. Clickable BIM Room Tags (6 Units + 12x15m Courtyard)
      const uPrefix = `${floorNum}0`;
      const resRooms = [
        { name: `3BHK Corner Unit ${uPrefix}1 (NW)`, area: "135 m²", x: -11, z: -14, col: 0xd4af37, floor: `Level 0${floorNum}` },
        { name: `3BHK Corner Unit ${uPrefix}2 (NE)`, area: "135 m²", x: 11, z: -14, col: 0xd4af37, floor: `Level 0${floorNum}` },
        { name: `3BHK Corner Unit ${uPrefix}3 (SW)`, area: "135 m²", x: -11, z: 14, col: 0xd4af37, floor: `Level 0${floorNum}` },
        { name: `3BHK Corner Unit ${uPrefix}4 (SE)`, area: "135 m²", x: 11, z: 14, col: 0xd4af37, floor: `Level 0${floorNum}` },
        { name: `2BHK Central Unit ${uPrefix}5 (North)`, area: "95 m²", x: 0, z: -15, col: 0x00e5ff, floor: `Level 0${floorNum}` },
        { name: `2BHK Central Unit ${uPrefix}6 (South)`, area: "95 m²", x: 0, z: 15, col: 0x00e5ff, floor: `Level 0${floorNum}` },
        { name: `Central 12×15m Courtyard Lightwell`, area: "180 m² (Open Sky)", x: 0, z: 0, col: 0x2ecc71, floor: `Level 0${floorNum}` },
      ];

      resRooms.forEach(rm => {
        const markerGeom = new THREE.CylinderGeometry(0.8, 0.8, 0.05, 16);
        const markerMat = new THREE.MeshStandardMaterial({ color: rm.col, transparent: true, opacity: 0.7 });
        const markerMesh = new THREE.Mesh(markerGeom, markerMat);
        markerMesh.position.set(rm.x, 0.06, rm.z);
        markerMesh.userData = { isBimRoom: true, ...rm };
        resGroup.add(markerMesh);
      });

      group.add(resGroup);
    }

    // =========================================================================
    // LEVEL: GROUND FLOOR COMMERCIAL & 12×15m COURTYARD HEARTH (4,500 mm H)
    // =========================================================================
    else if (level === 'ground') {
      const gGroup = new THREE.Group();
      gGroup.name = "Ground_3D_Plan";

      // 1. Polished Terrazzo Slab
      const slab = createBox(W, 0.25, D, materialsRef.current.flooringTile, 0, -0.125, 0);
      gGroup.add(slab);

      // 2. Central 12,000 × 15,000 mm Courtyard Hearth
      const poolBorder = createBox(C_W, 0.3, C_D, materialsRef.current.wallCut, 0, 0.15, 0);
      const water = createBox(C_W - 0.8, 0.15, C_D - 0.8, materialsRef.current.waterMirror, 0, 0.2, 0);
      water.name = "Water_Mirror";
      gGroup.add(poolBorder, water);

      // Native shade trees in courtyard corners
      gGroup.add(createTree(-4.5, -5.5));
      gGroup.add(createTree(4.5, -5.5));
      gGroup.add(createTree(-4.5, 5.5));
      gGroup.add(createTree(4.5, 5.5));

      // Outdoor sunken cafe tables
      for (let i = -3.5; i <= 3.5; i += 2.5) {
        gGroup.add(createDiningTable(i, 8.5));
      }

      // 3. Double-Height Storefront Glass Enclosures (Clear H = 4.5m)
      const storeH = Math.min(wallH, 4.2);
      // West Anchor Retail Store (240 m²)
      const retWestW = createBox(0.3, storeH, 16, materialsRef.current.wallCut, -W/2 + 0.15, storeH/2, -8);
      const retWestFront = createBox(10, storeH, 0.1, materialsRef.current.glassCurtain, -W/2 + 5, storeH/2, -D/2 + 0.1);
      // East Anchor Retail Store (240 m²)
      const retEastW = createBox(0.3, storeH, 16, materialsRef.current.wallCut, W/2 - 0.15, storeH/2, -8);
      const retEastFront = createBox(10, storeH, 0.1, materialsRef.current.glassCurtain, W/2 - 5, storeH/2, -D/2 + 0.1);

      // 4. Dual Fire Cores (2 Lifts + 2 Fire Stairs - 1,500 mm wide)
      gGroup.add(createVerticalCore(12, -14, storeH));
      gGroup.add(createVerticalCore(-12, 14, storeH));

      // Dedicated Residential Grand Lobby (NE Corner)
      const lobbyDesk = createBox(2.6, 1.1, 0.8, materialsRef.current.furnitureDark, 12, 0.55, -8);
      gGroup.add(retWestW, retWestFront, retEastW, retEastFront, lobbyDesk);

      // Room tags
      const gRooms = [
        { name: "Double-Height Anchor Retail 01", area: "240 m²", x: -11, z: -8, col: 0xd4af37 },
        { name: "Double-Height Anchor Retail 02", area: "240 m²", x: 11, z: -8, col: 0xd4af37 },
        { name: "Central 12×15m Courtyard & Water Mirror", area: "180 m² (-3.2°C)", x: 0, z: 0, col: 0x00e5ff },
        { name: "Alfresco Courtyard Cafe Dining", area: "120 m²", x: 0, z: 9, col: 0xf39c12 },
        { name: "Residential Grand Lobby & 2 Lifts", area: "140 m²", x: 11, z: -14, col: 0x2ecc71 },
      ];

      gRooms.forEach(rm => {
        const markerGeom = new THREE.CylinderGeometry(0.9, 0.9, 0.05, 16);
        const markerMat = new THREE.MeshStandardMaterial({ color: rm.col, transparent: true, opacity: 0.7 });
        const markerMesh = new THREE.Mesh(markerGeom, markerMat);
        markerMesh.position.set(rm.x, 0.06, rm.z);
        markerMesh.userData = { isBimRoom: true, ...rm };
        gGroup.add(markerMesh);
      });

      group.add(gGroup);
    }

    // =========================================================================
    // LEVEL: BASEMENT B1 PARKING & 12 EV FAST CHARGERS (3,500 mm H, 3.6m RAMP)
    // =========================================================================
    else if (level === 'basement') {
      const bGroup = new THREE.Group();
      bGroup.name = "Basement_3D_Plan";

      // 1. Dark Epoxy Concrete Slab
      const slab = createBox(W + 2, 0.3, D + 2, materialsRef.current.flooringBasement, 0, -0.15, 0);
      bGroup.add(slab);

      // 2. Heavy RCC Retaining Walls (400 mm thk, 3.5m H)
      const bH = wallH;
      const retNorth = createBox(W + 2, bH, 0.4, materialsRef.current.wallCore, 0, bH/2, -(D+2)/2 + 0.2);
      const retSouth = createBox(W + 2, bH, 0.4, materialsRef.current.wallCore, 0, bH/2, (D+2)/2 - 0.2);
      const retWest = createBox(0.4, bH, D + 2, materialsRef.current.wallCore, -(W+2)/2 + 0.2, bH/2, 0);
      const retEast = createBox(0.4, bH, D + 2, materialsRef.current.wallCore, (W+2)/2 - 0.2, bH/2, 0);
      bGroup.add(retNorth, retSouth, retWest, retEast);

      // 3. Central MEP Core & Sump (under courtyard)
      const mepCore = createBox(12, bH, 15, materialsRef.current.wallCore, 0, bH/2, 0);
      bGroup.add(mepCore);

      // 4. Two-Way 3,600 mm Wide Sloping Ramp (1:8 slope as specified!)
      const rampGeom = new THREE.BoxGeometry(3.6, 0.25, 16);
      const ramp = new THREE.Mesh(rampGeom, materialsRef.current.flooringTile);
      ramp.position.set(-13, 0.9, 10);
      ramp.rotation.x = -0.125; // 1:8 slope
      bGroup.add(ramp);

      // 5. 12 Dedicated DC Fast-Charging EV Bays (South side with glowing chargers)
      const evStartX = -14;
      for (let i = 0; i < 12; i++) {
        const x = evStartX + i * 2.5;
        const stallMark = createBox(2.4, 0.02, 5.0, materialsRef.current.wallCut, x, 0.01, 16.5);
        const post = createBox(0.4, 1.5, 0.3, materialsRef.current.furnitureDark, x - 0.8, 0.75, 18.5);
        const glowScreen = createBox(0.3, 0.35, 0.05, materialsRef.current.evStationGlow, x - 0.8, 1.1, 18.35);
        bGroup.add(stallMark, post, glowScreen);

        if (i % 2 === 0) {
          const carMat = i % 4 === 0 ? materialsRef.current.carPaintCyan : materialsRef.current.carPaintRed;
          bGroup.add(createCar(x, 16.5, 0, carMat));
        }
      }

      // Regular Parking Bays (North side)
      for (let i = 0; i < 12; i++) {
        const x = evStartX + i * 2.5;
        const stallMark = createBox(2.4, 0.02, 5.0, materialsRef.current.concreteSlab, x, 0.01, -16.5);
        bGroup.add(stallMark);
        if (i % 3 === 0) {
          bGroup.add(createCar(x, -16.5, Math.PI, materialsRef.current.carPaintSilver));
        }
      }

      // Structural Columns C1 (750 x 750 mm on 8m grid)
      for (let x = -12; x <= 12; x += 8) {
        for (let z = -16; z <= 16; z += 8) {
          if (Math.abs(x) < 6 && Math.abs(z) < 7) continue;
          const col = createBox(0.75, bH, 0.75, materialsRef.current.wallCut, x, bH/2, z);
          bGroup.add(col);
        }
      }

      // Dual Cores (2 Lifts + 2 Fire Stairs)
      bGroup.add(createVerticalCore(12, -14, bH));
      bGroup.add(createVerticalCore(-12, 14, bH));

      // Room tags
      const bRooms = [
        { name: "12× DC Fast EV Charging Stations (50 kW)", area: "150 m²", x: 0, z: 16.5, col: 0x00e5ff },
        { name: "55 Car Parking Bays (2.5×5.0 m)", area: "687 m²", x: 0, z: -16.5, col: 0xd4af37 },
        { name: "Central MEP Core (50kL RWH + STP)", area: "180 m²", x: 0, z: 0, col: 0x9b59b6 },
        { name: "Vehicular Ramp (3,600 mm Wide, 1:8 Slope)", area: "58 m²", x: -13, z: 10, col: 0x2ecc71 },
      ];

      bRooms.forEach(rm => {
        const markerGeom = new THREE.CylinderGeometry(0.9, 0.9, 0.05, 16);
        const markerMat = new THREE.MeshStandardMaterial({ color: rm.col, transparent: true, opacity: 0.7 });
        const markerMesh = new THREE.Mesh(markerGeom, markerMat);
        markerMesh.position.set(rm.x, 0.06, rm.z);
        markerMesh.userData = { isBimRoom: true, ...rm };
        bGroup.add(markerMesh);
      });

      group.add(bGroup);
    }

    // =========================================================================
    // LEVEL: LEVEL 1 CO-WORKING & BOUTIQUE RETAIL (4,000 mm H)
    // =========================================================================
    else if (level === 'level1') {
      const l1Group = new THREE.Group();
      l1Group.name = "Level1_3D_Plan";

      const slab = createBox(W, 0.25, D, materialsRef.current.flooringTile, 0, -0.125, 0);
      l1Group.add(slab);

      // Transparent Connector Skybridge across 12m Courtyard
      const bridgeSlab = createBox(C_W, 0.2, 2.8, materialsRef.current.glassCurtain, 0, 0.1, 0);
      const bridgeRailingL = createBox(C_W, 1.0, 0.1, materialsRef.current.glassBalcony, 0, 0.6, -1.4);
      const bridgeRailingR = createBox(C_W, 1.0, 0.1, materialsRef.current.glassBalcony, 0, 0.6, 1.4);
      l1Group.add(bridgeSlab, bridgeRailingL, bridgeRailingR);

      // Co-Working Desks (West Wing)
      for (let z = -12; z <= 12; z += 4) {
        l1Group.add(createDiningTable(-11, z));
      }

      // Boutique Retail (East Wing)
      const partH = wallH;
      for (let z = -10; z <= 10; z += 6.5) {
        const shopWall = createBox(10, partH, 0.2, materialsRef.current.wallCore, 11, partH/2, z);
        l1Group.add(shopWall);
      }

      // Dual Fire Cores
      l1Group.add(createVerticalCore(12, -14, partH));
      l1Group.add(createVerticalCore(-12, 14, partH));

      // Room tags
      const l1Rooms = [
        { name: "Co-Working Hub (80 Desks + 6 Pods)", area: "260 m²", x: -11, z: 0, col: 0x00e5ff },
        { name: "Boutique Retail Suites (4 Shops)", area: "210 m²", x: 11, z: 0, col: 0xd4af37 },
        { name: "Transparent Courtyard Skybridge", area: "36 m²", x: 0, z: 0, col: 0x2ecc71 },
      ];

      l1Rooms.forEach(rm => {
        const markerGeom = new THREE.CylinderGeometry(0.9, 0.9, 0.05, 16);
        const markerMat = new THREE.MeshStandardMaterial({ color: rm.col, transparent: true, opacity: 0.7 });
        const markerMesh = new THREE.Mesh(markerGeom, markerMat);
        markerMesh.position.set(rm.x, 0.06, rm.z);
        markerMesh.userData = { isBimRoom: true, ...rm };
        l1Group.add(markerMesh);
      });

      group.add(l1Group);
    }

    // =========================================================================
    // LEVEL: TERRACE SKY DECK & SOLAR PERGOLA (3,000 mm Crown)
    // =========================================================================
    else if (level === 'terrace') {
      const tGroup = new THREE.Group();
      tGroup.name = "Terrace_3D_Plan";

      const slab = createBox(W, 0.25, D, materialsRef.current.flooringGrass, 0, -0.125, 0);
      tGroup.add(slab);

      // Courtyard Skylight Rim
      const skyRim = createBox(C_W, 0.6, C_D, materialsRef.current.wallCut, 0, 0.3, 0);
      tGroup.add(skyRim);

      // 30 kWp Solar Photovoltaic Canopy
      for (let x = -14; x <= 14; x += 3.5) {
        for (let z = -12; z <= -4; z += 2.2) {
          const pv = createBox(3.2, 0.05, 2.0, materialsRef.current.solarPanel, x, 3.2, z);
          pv.rotation.x = 0.2;
          tGroup.add(pv);
        }
      }

      // Pergola Posts
      for (let x = -14; x <= 14; x += 7) {
        const p1 = createBox(0.2, 3.2, 0.2, materialsRef.current.wallCut, x, 1.6, -12);
        const p2 = createBox(0.2, 3.2, 0.2, materialsRef.current.wallCut, x, 1.6, -4);
        tGroup.add(p1, p2);
      }

      // Wooden Yoga Deck (South)
      const deck = createBox(24, 0.15, 8, materialsRef.current.flooringWood, 0, 0.08, 12);
      tGroup.add(deck);

      // Dual Fire Core Penthouses
      tGroup.add(createVerticalCore(12, -14, 2.8));
      tGroup.add(createVerticalCore(-12, 14, 2.8));

      // Room tags
      const tRooms = [
        { name: "30 kWp Solar Photovoltaic Array", area: "280 m² (Renewable)", x: 0, z: -8, col: 0x00e5ff },
        { name: "Sky Yoga & Community Deck", area: "192 m²", x: 0, z: 12, col: 0xd4af37 },
        { name: "Sedum Green Roof & Rainwater Retention", area: "320 m²", x: -10, z: 0, col: 0x2ecc71 },
      ];

      tRooms.forEach(rm => {
        const markerGeom = new THREE.CylinderGeometry(0.9, 0.9, 0.05, 16);
        const markerMat = new THREE.MeshStandardMaterial({ color: rm.col, transparent: true, opacity: 0.7 });
        const markerMesh = new THREE.Mesh(markerGeom, markerMat);
        markerMesh.position.set(rm.x, 0.06, rm.z);
        markerMesh.userData = { isBimRoom: true, ...rm };
        tGroup.add(markerMesh);
      });

      group.add(tGroup);
    }

    // =========================================================================
    // LEVEL: COMMERCIAL PODIUM (BASEMENT + GROUND + FIRST + TERRACE AT +8,500 mm)
    // =========================================================================
    else if (level === 'podium') {
      const podiumMats = { ...materialsRef.current, ...createPodiumMaterials(THREE, towerMode) };
      const podiumGroup = buildCommercialPodiumGroup({
        THREE,
        materials: podiumMats,
        explodeValue,
        towerMode,
        showFurniture
      });
      group.add(podiumGroup);
    }
    // =========================================================================
    // LEVEL: FULL B+G+9 TOWER (COMPLETE ARCHITECTURE & STRUCTURE 3D MODEL)
    // =========================================================================
    else if (level === 'full') {
      const fullTower = new THREE.Group();
      fullTower.name = "Full_B_G_9_Tower";

      // 11 Levels Setup:
      // B1: 3,500 mm (yBase = -3.5)
      // Ground: 4,500 mm (yBase = 0)
      // L1: 4,000 mm (yBase = 4.5)
      // L2 to L9: 3,200 mm each (8 residential floors, yBase = 8.5 to 30.9)
      // Roof Crown: 3,200 mm (yBase = 34.1)
      const floorHeights = [
        { name: "B1 Basement Parking (3,500 mm)", h: 3.5, yBase: -3.5, type: 'basement' },
        { name: "Ground Retail Galleria (4,500 mm)", h: 4.5, yBase: 0, type: 'ground' },
        { name: "Level 1 Co-Working & Skybridge (4,000 mm)", h: 4.0, yBase: 4.5, type: 'commercial' },
        ...[...Array(8)].map((_, i) => ({
          name: `Level ${i + 2} Residential (6 Units, 3,200 mm)`,
          h: 3.2,
          yBase: 8.5 + i * 3.2,
          type: 'residential',
          levelNum: i + 2
        })),
        { name: "Roof Sky Sanctum & Solar Canopy (3,200 mm)", h: 3.2, yBase: 34.1, type: 'roof' }
      ];

      // Structural Grid Column Coordinates (8m x 8m grid with courtyard boundary)
      const colCoords = [
        // South facade (Z = -19.4)
        { x: -15.4, z: -19.4 }, { x: -8.0, z: -19.4 }, { x: 0, z: -19.4 }, { x: 8.0, z: -19.4 }, { x: 15.4, z: -19.4 },
        // North facade (Z = 19.4)
        { x: -15.4, z: 19.4 }, { x: -8.0, z: 19.4 }, { x: 0, z: 19.4 }, { x: 8.0, z: 19.4 }, { x: 15.4, z: 19.4 },
        // West facade intermediate (X = -15.4)
        { x: -15.4, z: -9.5 }, { x: -15.4, z: 0 }, { x: -15.4, z: 9.5 },
        // East facade intermediate (X = 15.4)
        { x: 15.4, z: -9.5 }, { x: 15.4, z: 0 }, { x: 15.4, z: 9.5 },
        // Courtyard perimeter columns (12m x 15m void boundaries at X = ±6.0, Z = ±7.5)
        { x: -6.0, z: -7.5 }, { x: 0, z: -7.5 }, { x: 6.0, z: -7.5 },
        { x: -6.0, z: 7.5 }, { x: 0, z: 7.5 }, { x: 6.0, z: 7.5 }
      ];

      floorHeights.forEach((fl, idx) => {
        const floorGroup = new THREE.Group();
        floorGroup.name = fl.name;

        // Explode offset based on slider
        const explodeOffset = idx * explodeValue * 8.5;
        floorGroup.position.y = fl.yBase + explodeOffset;

        const isStructural = towerMode === 'structural';
        const isCutaway = towerMode === 'cutaway';
        const isXray = towerMode === 'xray';
        const colSize = fl.type === 'residential' ? 0.6 : 0.75;

        // -----------------------------------------------------------
        // 1. STRUCTURAL COLUMNS (M40 Concrete, 8m grid)
        // -----------------------------------------------------------
        colCoords.forEach((col, cIdx) => {
          const colMesh = createBox(colSize, fl.h, colSize, materialsRef.current.rccColumn, col.x, fl.h / 2, col.z, `Col_${idx}_${cIdx}`);
          floorGroup.add(colMesh);
        });

        // -----------------------------------------------------------
        // 2. PRIMARY STRUCTURAL BEAMS (Connecting columns at top of floor)
        // -----------------------------------------------------------
        const beamY = fl.h - 0.25;
        const bSouth = createBox(31.6, 0.5, 0.4, materialsRef.current.rccBeam, 0, beamY, -19.4);
        const bNorth = createBox(31.6, 0.5, 0.4, materialsRef.current.rccBeam, 0, beamY, 19.4);
        const bWest = createBox(0.4, 0.5, 39.2, materialsRef.current.rccBeam, -15.4, beamY, 0);
        const bEast = createBox(0.4, 0.5, 39.2, materialsRef.current.rccBeam, 15.4, beamY, 0);
        const bCourtyardS = createBox(12.4, 0.5, 0.4, materialsRef.current.rccBeam, 0, beamY, -7.5);
        const bCourtyardN = createBox(12.4, 0.5, 0.4, materialsRef.current.rccBeam, 0, beamY, 7.5);
        const bCourtyardW = createBox(0.4, 0.5, 15.4, materialsRef.current.rccBeam, -6.0, beamY, 0);
        const bCourtyardE = createBox(0.4, 0.5, 15.4, materialsRef.current.rccBeam, 6.0, beamY, 0);
        floorGroup.add(bSouth, bNorth, bWest, bEast, bCourtyardS, bCourtyardN, bCourtyardW, bCourtyardE);

        // -----------------------------------------------------------
        // 3. DUAL VERTICAL SHEAR WALL CORES (NBC 2016 Fire Escape + Lifts)
        // -----------------------------------------------------------
        const coreNE = createBox(4.8, fl.h, 6.4, materialsRef.current.wallCore, 10.5, fl.h / 2, 13.5);
        const coreSW = createBox(4.8, fl.h, 6.4, materialsRef.current.wallCore, -10.5, fl.h / 2, -13.5);
        floorGroup.add(coreNE, coreSW);

        // -----------------------------------------------------------
        // 4. FLOOR SLABS (With 12m x 15m Central Courtyard Cutout)
        // -----------------------------------------------------------
        const slabMat = fl.type === 'residential' ? materialsRef.current.flooringWood :
                        fl.type === 'basement' ? materialsRef.current.flooringBasement :
                        fl.type === 'roof' ? materialsRef.current.concreteSlab : materialsRef.current.flooringTile;

        const slabS = createBox(32, 0.25, 12.5, slabMat, 0, 0.125, -13.75); // South wing
        const slabN = createBox(32, 0.25, 12.5, slabMat, 0, 0.125, 13.75);  // North wing
        const slabW = createBox(10, 0.25, 15.0, slabMat, -11, 0.125, 0);     // West wing
        const slabE = createBox(10, 0.25, 15.0, slabMat, 11, 0.125, 0);      // East wing
        floorGroup.add(slabS, slabN, slabW, slabE);

        // -----------------------------------------------------------
        // 5. LEVEL-SPECIFIC ARCHITECTURAL & BIOPHILIC CONTENT
        // -----------------------------------------------------------
        if (fl.type === 'basement') {
          const retS = createBox(32.8, fl.h, 0.4, materialsRef.current.concreteSlab, 0, fl.h / 2, -20.2);
          const retN = createBox(32.8, fl.h, 0.4, materialsRef.current.concreteSlab, 0, fl.h / 2, 20.2);
          const retE = createBox(0.4, fl.h, 40.8, materialsRef.current.concreteSlab, 16.2, fl.h / 2, 0);
          floorGroup.add(retS, retN, retE);

          // 3.6m wide vehicular entrance ramp (1:8 slope from Ground down to B1)
          const rampGeom = new THREE.BoxGeometry(3.6, 0.25, 26);
          const rampMesh = new THREE.Mesh(rampGeom, materialsRef.current.rampAsphalt);
          rampMesh.position.set(-17.5, fl.h / 2, 0);
          rampMesh.rotation.x = -Math.atan(fl.h / 26);
          floorGroup.add(rampMesh);

          // 12 DC Fast EV charging stations
          for (let ev = 0; ev < 6; ev++) {
            const ev1 = createBox(0.5, 1.4, 0.4, materialsRef.current.evStationGlow, -14.5, 0.7, -15 + ev * 5);
            const ev2 = createBox(0.5, 1.4, 0.4, materialsRef.current.evStationGlow, 14.5, 0.7, -15 + ev * 5);
            floorGroup.add(ev1, ev2);
          }

          floorGroup.add(
            createCar(-10, -14, 0, materialsRef.current.carPaintCyan),
            createCar(-10, -6, 0, materialsRef.current.carPaintRed),
            createCar(10, 8, Math.PI, materialsRef.current.carPaintSilver)
          );
        }

        else if (fl.type === 'ground') {
          // Central 12m x 15m Landscaped Courtyard Hearth
          const pool = createBox(6, 0.1, 8, materialsRef.current.waterMirror, 0, 0.2, 0, "Water_Mirror");
          const deckN = createBox(8, 0.12, 1.2, materialsRef.current.furnitureWood, 0, 0.18, 4.6);
          const deckS = createBox(8, 0.12, 1.2, materialsRef.current.furnitureWood, 0, 0.18, -4.6);
          floorGroup.add(pool, deckN, deckS);

          floorGroup.add(
            createTree(-4.2, -4.8),
            createTree(4.2, -4.8),
            createTree(-4.2, 4.8),
            createTree(4.2, 4.8)
          );

          if (!isStructural) {
            const curMat = isXray ? materialsRef.current.glassCurtain :
                           new THREE.MeshPhysicalMaterial({ color: 0x00e5ff, transparent: true, opacity: 0.4, roughness: 0.1, transmission: 0.7 });
            const glassW = createBox(0.2, fl.h - 0.2, 39.0, curMat, -15.9, fl.h / 2, 0);
            const glassE = createBox(0.2, fl.h - 0.2, 39.0, curMat, 15.9, fl.h / 2, 0);
            const glassN = createBox(31.8, fl.h - 0.2, 0.2, curMat, 0, fl.h / 2, 19.9);
            floorGroup.add(glassW, glassE, glassN);

            if (!isCutaway) {
              const glassS = createBox(31.8, fl.h - 0.2, 0.2, curMat, 0, fl.h / 2, -19.9);
              floorGroup.add(glassS);
            }

            // Grand south entrance canopy (3.8m high, 8m wide x 4m deep)
            const canopySlab = createBox(8.0, 0.25, 4.0, materialsRef.current.canopySteel, 0, 4.0, -21.8);
            const cPost1 = createBox(0.2, 4.0, 0.2, materialsRef.current.canopySteel, -3.8, 2.0, -23.6);
            const cPost2 = createBox(0.2, 4.0, 0.2, materialsRef.current.canopySteel, 3.8, 2.0, -23.6);
            floorGroup.add(canopySlab, cPost1, cPost2);
          }
        }

        else if (fl.type === 'commercial') {
          if (!isStructural) {
            const curMat = isXray ? materialsRef.current.glassCurtain :
                           new THREE.MeshPhysicalMaterial({ color: 0x0284c7, transparent: true, opacity: 0.45, roughness: 0.1, transmission: 0.6 });
            const glassW = createBox(0.2, fl.h - 0.2, 39.0, curMat, -15.9, fl.h / 2, 0);
            const glassE = createBox(0.2, fl.h - 0.2, 39.0, curMat, 15.9, fl.h / 2, 0);
            const glassN = createBox(31.8, fl.h - 0.2, 0.2, curMat, 0, fl.h / 2, 19.9);
            floorGroup.add(glassW, glassE, glassN);
            if (!isCutaway) {
              const glassS = createBox(31.8, fl.h - 0.2, 0.2, curMat, 0, fl.h / 2, -19.9);
              floorGroup.add(glassS);
            }
          }

          // Glazed Skybridge across central courtyard
          const skybridgeSlab = createBox(12.0, 0.25, 2.4, materialsRef.current.concreteSlab, 0, 0.125, 0);
          const sbRailing1 = createBox(12.0, 1.1, 0.1, materialsRef.current.glassCurtain, 0, 0.7, -1.15);
          const sbRailing2 = createBox(12.0, 1.1, 0.1, materialsRef.current.glassCurtain, 0, 0.7, 1.15);
          floorGroup.add(skybridgeSlab, sbRailing1, sbRailing2);
        }

        else if (fl.type === 'residential') {
          // Outward Cantilevered Balconies (1.8m deep)
          const balS1 = createBox(5.0, 0.2, 1.8, materialsRef.current.wallCut, -9.5, 0.1, -20.8);
          const balS2 = createBox(5.0, 0.2, 1.8, materialsRef.current.wallCut, 9.5, 0.1, -20.8);
          const railS1 = createBox(5.0, 1.0, 0.08, materialsRef.current.glassBalcony, -9.5, 0.65, -21.65);
          const railS2 = createBox(5.0, 1.0, 0.08, materialsRef.current.glassBalcony, 9.5, 0.65, -21.65);
          const planterS1 = createBox(4.8, 0.4, 0.35, materialsRef.current.treeCanopy, -9.5, 0.35, -21.45);
          const planterS2 = createBox(4.8, 0.4, 0.35, materialsRef.current.treeCanopy, 9.5, 0.35, -21.45);

          const balN1 = createBox(5.0, 0.2, 1.8, materialsRef.current.wallCut, -9.5, 0.1, 20.8);
          const balN2 = createBox(5.0, 0.2, 1.8, materialsRef.current.wallCut, 9.5, 0.1, 20.8);
          const railN1 = createBox(5.0, 1.0, 0.08, materialsRef.current.glassBalcony, -9.5, 0.65, 21.65);
          const railN2 = createBox(5.0, 1.0, 0.08, materialsRef.current.glassBalcony, 9.5, 0.65, 21.65);
          const planterN1 = createBox(4.8, 0.4, 0.35, materialsRef.current.treeCanopy, -9.5, 0.35, 21.45);
          const planterN2 = createBox(4.8, 0.4, 0.35, materialsRef.current.treeCanopy, 9.5, 0.35, 21.45);

          const balE = createBox(1.8, 0.2, 6.0, materialsRef.current.wallCut, 16.8, 0.1, 0);
          const railE = createBox(0.08, 1.0, 6.0, materialsRef.current.glassBalcony, 17.65, 0.65, 0);
          const planterE = createBox(0.35, 0.4, 5.8, materialsRef.current.treeCanopy, 17.45, 0.35, 0);

          const balW = createBox(1.8, 0.2, 6.0, materialsRef.current.wallCut, -16.8, 0.1, 0);
          const railW = createBox(0.08, 1.0, 6.0, materialsRef.current.glassBalcony, -17.65, 0.65, 0);
          const planterW = createBox(0.35, 0.4, 5.8, materialsRef.current.treeCanopy, -17.45, 0.35, 0);

          floorGroup.add(
            balN1, balN2, railN1, railN2, planterN1, planterN2,
            balE, railE, planterE,
            balW, railW, planterW
          );
          if (!isCutaway) {
            floorGroup.add(balS1, balS2, railS1, railS2, planterS1, planterS2);
          }

          // Inward Courtyard Balconies & Railings (wrapping 12m x 15m void)
          const railInS = createBox(12.0, 1.0, 0.08, materialsRef.current.glassBalcony, 0, 0.6, -7.4);
          const railInN = createBox(12.0, 1.0, 0.08, materialsRef.current.glassBalcony, 0, 0.6, 7.4);
          const railInW = createBox(0.08, 1.0, 15.0, materialsRef.current.glassBalcony, -5.9, 0.6, 0);
          const railInE = createBox(0.08, 1.0, 15.0, materialsRef.current.glassBalcony, 5.9, 0.6, 0);
          floorGroup.add(railInS, railInN, railInW, railInE);

          // Climate-Responsive Jaali Screen Panels & Aerofoil Louvers
          if (!isStructural) {
            const wallMat = isXray ? materialsRef.current.glassCurtain : materialsRef.current.wallCore;
            const jaaliMat = materialsRef.current.jaaliScreen;

            const extN = createBox(31.8, fl.h - 0.3, 0.3, wallMat, 0, fl.h / 2, 19.8);
            const extE = createBox(0.3, fl.h - 0.3, 39.2, wallMat, 15.8, fl.h / 2, 0);
            const extW = createBox(0.3, fl.h - 0.3, 39.2, wallMat, -15.8, fl.h / 2, 0);
            floorGroup.add(extN, extE, extW);

            if (!isCutaway) {
              const extS = createBox(31.8, fl.h - 0.3, 0.3, wallMat, 0, fl.h / 2, -19.8);
              floorGroup.add(extS);
            }

            const jaaliW1 = createBox(0.2, fl.h - 0.4, 6.0, jaaliMat, -16.2, fl.h / 2, -12);
            const jaaliW2 = createBox(0.2, fl.h - 0.4, 6.0, jaaliMat, -16.2, fl.h / 2, 12);
            floorGroup.add(jaaliW1, jaaliW2);

            if (!isCutaway) {
              const jaaliS1 = createBox(6.0, fl.h - 0.4, 0.2, jaaliMat, -3.0, fl.h / 2, -20.2);
              const jaaliS2 = createBox(6.0, fl.h - 0.4, 0.2, jaaliMat, 3.0, fl.h / 2, -20.2);
              floorGroup.add(jaaliS1, jaaliS2);
            }

            for (let fin = -14; fin <= 14; fin += 4) {
              if (Math.abs(fin) > 5) {
                if (!isCutaway) {
                  const finS = createBox(0.1, fl.h, 0.45, materialsRef.current.facadeBronze, fin, fl.h / 2, -20.1);
                  floorGroup.add(finS);
                }
                const finN = createBox(0.1, fl.h, 0.45, materialsRef.current.facadeBronze, fin, fl.h / 2, 20.1);
                floorGroup.add(finN);
              }
            }
          }
        }

        else if (fl.type === 'roof') {
          // Level 10 Rooftop Sky Sanctum & Solar Crown
          const pS = createBox(32.0, 1.2, 0.1, materialsRef.current.glassCurtain, 0, 0.6, -19.9);
          const pN = createBox(32.0, 1.2, 0.1, materialsRef.current.glassCurtain, 0, 0.6, 19.9);
          const pW = createBox(0.1, 1.2, 39.8, materialsRef.current.glassCurtain, -15.9, 0.6, 0);
          const pE = createBox(0.1, 1.2, 39.8, materialsRef.current.glassCurtain, 15.9, 0.6, 0);
          const pCourtyard = createBox(12.0, 1.2, 0.1, materialsRef.current.glassCurtain, 0, 0.6, -7.5);
          floorGroup.add(pS, pN, pW, pE, pCourtyard);

          const lawn1 = createBox(10.0, 0.05, 10.0, materialsRef.current.flooringGrass, -9.0, 0.26, -12.0);
          const lawn2 = createBox(10.0, 0.05, 10.0, materialsRef.current.flooringGrass, 9.0, 0.26, -12.0);
          floorGroup.add(lawn1, lawn2);

          // Solar Pergola Canopy Framework (+3.0m high)
          for (let rx = -14; rx <= 14; rx += 4.5) {
            const rafter = createBox(0.2, 0.3, 36.0, materialsRef.current.canopySteel, rx, 3.2, 0);
            floorGroup.add(rafter);
          }
          const post1 = createBox(0.3, 3.2, 0.3, materialsRef.current.canopySteel, -14, 1.6, -16);
          const post2 = createBox(0.3, 3.2, 0.3, materialsRef.current.canopySteel, 14, 1.6, -16);
          const post3 = createBox(0.3, 3.2, 0.3, materialsRef.current.canopySteel, -14, 1.6, 16);
          const post4 = createBox(0.3, 3.2, 0.3, materialsRef.current.canopySteel, 14, 1.6, 16);
          floorGroup.add(post1, post2, post3, post4);

          // Photovoltaic Solar Panels (angled at 15° facing South)
          const solarGeom = new THREE.BoxGeometry(26.0, 0.08, 12.0);
          const solarMesh1 = new THREE.Mesh(solarGeom, materialsRef.current.solarPanel);
          solarMesh1.position.set(0, 3.4, -10.0);
          solarMesh1.rotation.x = 0.26;
          const solarMesh2 = new THREE.Mesh(solarGeom, materialsRef.current.solarPanel);
          solarMesh2.position.set(0, 3.4, 10.0);
          solarMesh2.rotation.x = 0.26;
          floorGroup.add(solarMesh1, solarMesh2);
        }

        fullTower.add(floorGroup);
      });

      group.add(fullTower);
    }
  }, [wallCutHeight, showFurniture, explodeValue, towerMode]);

  // Handle Raycasting for Room Clicks
  const handleCanvasClick = (event) => {
    if (!rendererRef.current || !cameraRef.current || !sceneRef.current) return;
    const rect = rendererRef.current.domElement.getBoundingClientRect();
    const mouse = new THREE.Vector2(
      ((event.clientX - rect.left) / rect.width) * 2 - 1,
      -((event.clientY - rect.top) / rect.height) * 2 + 1
    );

    const raycaster = new THREE.Raycaster();
    raycaster.setFromCamera(mouse, cameraRef.current);
    const intersects = raycaster.intersectObjects(modelGroupRef.current.children, true);

    for (let hit of intersects) {
      if (hit.object.userData && hit.object.userData.isBimRoom) {
        setSelectedBimObject(hit.object.userData);
        return;
      }
    }
    setSelectedBimObject(null);
  };

  const applyCameraPreset = (preset) => {
    setCameraPreset(preset);
    if (!cameraRef.current || !controlsRef.current) return;
    const cam = cameraRef.current;
    const ctrl = controlsRef.current;

    if (preset === 'isometric') {
      if (activeLevel === 'full') {
        cam.position.set(52, 42, 52);
        ctrl.target.set(0, 16, 0);
      } else if (activeLevel === 'podium') {
        cam.position.set(45, 30, 45);
        ctrl.target.set(0, 4.0, 0);
      } else {
        cam.position.set(40, 35, 40);
        ctrl.target.set(0, 0, 0);
      }
    } else if (preset === 'top') {
      cam.position.set(0, activeLevel === 'full' ? 75 : activeLevel === 'podium' ? 55 : 45, 0.1);
      ctrl.target.set(0, activeLevel === 'full' ? 16 : activeLevel === 'podium' ? 4 : 0, 0);
    } else if (preset === 'perspective') {
      if (activeLevel === 'full') {
        cam.position.set(0, 2.5, 44);
        ctrl.target.set(0, 15, 0);
      } else if (activeLevel === 'podium') {
        cam.position.set(0, 2.5, 32);
        ctrl.target.set(0, 4.0, 0);
      } else {
        cam.position.set(0, 2.5, 28);
        ctrl.target.set(0, 2.0, 0);
      }
    } else if (preset === 'courtyard') {
      if (activeLevel === 'full') {
        cam.position.set(0, 42, 0.1);
        ctrl.target.set(0, 0, 0);
      } else if (activeLevel === 'podium') {
        cam.position.set(0, 12, 14);
        ctrl.target.set(0, 2.0, 0);
      } else {
        cam.position.set(0, 7, 10);
        ctrl.target.set(0, 0, 0);
      }
    } else if (preset === 'rooftop') {
      cam.position.set(24, 45, 24);
      ctrl.target.set(0, 34, 0);
    } else if (preset === 'ramp') {
      cam.position.set(-34, 8, -16);
      ctrl.target.set(-14, -1, 0);
    }
    ctrl.update();
  };

  const applyLightingMode = (mode) => {
    setLightingMode(mode);
    if (!dirLightRef.current || !hemiLightRef.current || !rendererRef.current) return;

    if (mode === 'day') {
      dirLightRef.current.color.setHex(0xffffff);
      dirLightRef.current.intensity = 2.2;
      dirLightRef.current.position.set(30, 45, 25);
      hemiLightRef.current.color.setHex(0xffffff);
      hemiLightRef.current.groundColor.setHex(0x1a202c);
      hemiLightRef.current.intensity = 1.0;
      rendererRef.current.setClearColor(0x070a12, 1);
    } else if (mode === 'golden') {
      dirLightRef.current.color.setHex(0xffa726);
      dirLightRef.current.intensity = 2.6;
      dirLightRef.current.position.set(40, 20, 25);
      hemiLightRef.current.color.setHex(0xffb74d);
      hemiLightRef.current.groundColor.setHex(0x271e16);
      hemiLightRef.current.intensity = 0.9;
      rendererRef.current.setClearColor(0x0e0c14, 1);
    } else if (mode === 'night') {
      dirLightRef.current.color.setHex(0x38bdf8);
      dirLightRef.current.intensity = 0.4;
      hemiLightRef.current.color.setHex(0x1e3a8a);
      hemiLightRef.current.groundColor.setHex(0x030712);
      hemiLightRef.current.intensity = 0.4;
      rendererRef.current.setClearColor(0x03050a, 1);
    }
  };

  // Initialize Three.js WebGL Scene with 40x50m plot and 8x8m grid
  useEffect(() => {
    if (!containerRef.current) return;

    const width = containerRef.current.clientWidth;
    const height = containerRef.current.clientHeight || 580;

    const scene = new THREE.Scene();
    sceneRef.current = scene;

    const camera = new THREE.PerspectiveCamera(42, width / height, 0.1, 1000);
    if (activeLevel === 'full') {
      camera.position.set(52, 42, 52);
    } else {
      camera.position.set(40, 35, 40);
    }
    cameraRef.current = camera;

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: false, powerPreference: "high-performance" });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.1;
    renderer.setClearColor(0x070a12, 1);
    rendererRef.current = renderer;

    containerRef.current.replaceChildren(renderer.domElement);

    const controls = new OrbitControls(camera, renderer.domElement);
    controls.enableDamping = true;
    controls.dampingFactor = 0.05;
    controls.maxPolarAngle = Math.PI / 2.05;
    controls.minDistance = 8;
    controls.maxDistance = 160;
    if (activeLevel === 'full') {
      controls.target.set(0, 16, 0);
    } else {
      controls.target.set(0, 0, 0);
    }
    controlsRef.current = controls;

    const hemiLight = new THREE.HemisphereLight(0xffffff, 0x1f2937, 1.0);
    scene.add(hemiLight);
    hemiLightRef.current = hemiLight;

    const dirLight = new THREE.DirectionalLight(0xffffff, 2.2);
    dirLight.position.set(30, 45, 25);
    dirLight.castShadow = true;
    dirLight.shadow.mapSize.width = 2048;
    dirLight.shadow.mapSize.height = 2048;
    dirLight.shadow.camera.near = 0.5;
    dirLight.shadow.camera.far = 140;
    dirLight.shadow.camera.left = -35;
    dirLight.shadow.camera.right = 35;
    dirLight.shadow.camera.top = 35;
    dirLight.shadow.camera.bottom = -35;
    dirLight.shadow.bias = -0.0005;
    scene.add(dirLight);
    dirLightRef.current = dirLight;

    const ambLight = new THREE.AmbientLight(0xffffff, 0.4);
    scene.add(ambLight);
    ambientLightRef.current = ambLight;

    // Ground Plot & Grid System (40m x 50m Plot with 8m x 8m grid)
    const grid = new THREE.GridHelper(80, 40, 0xd4af37, 0x1e293b);
    grid.position.y = -0.2;
    scene.add(grid);

    // Plot Boundary (40,000 mm × 50,000 mm)
    const plotGeom = new THREE.PlaneGeometry(40, 50);
    const plotMat = new THREE.MeshStandardMaterial({ color: 0x0a0f1d, roughness: 0.9 });
    const plotMesh = new THREE.Mesh(plotGeom, plotMat);
    plotMesh.rotation.x = -Math.PI / 2;
    plotMesh.position.y = -0.22;
    plotMesh.receiveShadow = true;
    scene.add(plotMesh);

    const modelGroup = new THREE.Group();
    scene.add(modelGroup);
    modelGroupRef.current = modelGroup;

    initMaterials();
    buildSceneForLevel(activeLevel);

    const animate = () => {
      animationFrameRef.current = requestAnimationFrame(animate);
      if (controlsRef.current) {
        controlsRef.current.autoRotate = autoRotate;
        controlsRef.current.autoRotateSpeed = 1.4;
        controlsRef.current.update();
      }

      const water = scene.getObjectByName("Water_Mirror");
      if (water) {
        water.material.opacity = 0.75 + Math.sin(Date.now() * 0.002) * 0.05;
      }

      renderer.render(scene, camera);
    };
    animate();

    const handleResize = () => {
      if (!containerRef.current || !renderer || !camera) return;
      const newW = containerRef.current.clientWidth;
      const newH = containerRef.current.clientHeight || 580;
      camera.aspect = newW / newH;
      camera.updateProjectionMatrix();
      renderer.setSize(newW, newH);
    };
    window.addEventListener('resize', handleResize);

    return () => {
      window.removeEventListener('resize', handleResize);
      if (animationFrameRef.current) cancelAnimationFrame(animationFrameRef.current);
      renderer.dispose();
    };
  }, [initMaterials, buildSceneForLevel, activeLevel, autoRotate]);

  useEffect(() => {
    buildSceneForLevel(activeLevel);
  }, [activeLevel, wallCutHeight, showFurniture, explodeValue, towerMode, buildSceneForLevel]);

  return (
    <section className="plans-section container">
      <div className="section-header">
        <div className="section-badge">Revit BIM 3D Spatial Model</div>
        <h2 className="section-title">Interactive <span>3D BIM Plans & Spatial Model</span></h2>
        <p className="section-subtitle">
          Engineered on a <strong>40m × 50m plot</strong> with an <strong>8m × 8m structural grid</strong> and a <strong>12m × 15m central landscaped courtyard</strong>. Orbit 360°, inspect room bounding tags, toggle 3D furniture, or explode the entire 11-level B+G+9 tower in real-time.
        </p>
      </div>

      {/* 3D Plan Level Switcher & Individual Floor Navigation */}
      <div className="plan-nav-row glass" style={{ flexDirection: 'column', alignItems: 'stretch', gap: '1rem', padding: '1.2rem' }}>
        
        {/* Top Control Bar: Full Tower vs Individual Level Stepper */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '0.8rem' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', flexWrap: 'wrap' }}>
            <button 
              className={`plan-btn highlight ${activeLevel === 'full' ? 'active' : ''}`}
              onClick={() => handleFloorSelect('full')}
              style={{ fontWeight: '700', padding: '0.6rem 1.2rem', fontSize: '0.85rem', border: activeLevel === 'full' ? '1px solid var(--accent)' : '1px solid rgba(212, 175, 55, 0.4)' }}
            >
              🏢 ALL 11 LEVELS (Full B+G+9 Building 3D)
            </button>

            {/* Elevator Floor Stepper Buttons */}
            <div style={{ display: 'inline-flex', alignItems: 'center', background: 'rgba(255,255,255,0.05)', borderRadius: 'var(--radius-sm)', border: '1px solid rgba(255,255,255,0.1)', padding: '2px' }}>
              <button 
                onClick={() => handleStepFloor(1)}
                title="Go Up One Floor in 3D"
                style={{ background: 'transparent', border: 'none', color: 'var(--accent)', padding: '0.45rem 0.8rem', fontSize: '0.8rem', cursor: 'pointer', fontWeight: 'bold' }}
              >
                ▲ Floor Up
              </button>
              <span style={{ color: 'var(--text-dim)', fontSize: '0.75rem', padding: '0 4px' }}>|</span>
              <button 
                onClick={() => handleStepFloor(-1)}
                title="Go Down One Floor in 3D"
                style={{ background: 'transparent', border: 'none', color: 'var(--accent)', padding: '0.45rem 0.8rem', fontSize: '0.8rem', cursor: 'pointer', fontWeight: 'bold' }}
              >
                ▼ Floor Down
              </button>
            </div>
          </div>

          {/* Viewport Toggles */}
          <div className="plan-toggles" style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
            <button 
              className={`toggle-ctrl-btn ${autoRotate ? 'active' : ''}`}
              onClick={() => setAutoRotate(!autoRotate)}
              title="Continuous 360-degree turntable rotation"
            >
              🔄 360° Orbit: {autoRotate ? 'ON' : 'OFF'}
            </button>
            <button 
              className={`toggle-ctrl-btn ${showFurniture ? 'active' : ''}`}
              onClick={() => setShowFurniture(!showFurniture)}
            >
              3D Furniture: {showFurniture ? 'ON' : 'OFF'}
            </button>
            <button 
              className={`toggle-ctrl-btn highlight ${showWorkflowGuide ? 'active' : ''}`}
              onClick={() => setShowWorkflowGuide(!showWorkflowGuide)}
            >
              📋 Revit Guide: {showWorkflowGuide ? 'HIDE' : 'SHOW'}
            </button>
          </div>
        </div>

        {/* Individual 3D Floor Selector Grid (All 11 Floors) */}
        <div>
          <div style={{ fontSize: '0.74rem', textTransform: 'uppercase', letterSpacing: '0.06em', color: 'var(--cyan)', fontWeight: '700', marginBottom: '0.5rem', display: 'flex', justifyContent: 'space-between' }}>
            <span>Select Any Individual 3D Floor to Inspect Rooms, Structure & Balconies:</span>
            <span style={{ color: 'var(--text-dim)' }}>Click floor chip below to isolate in 3D</span>
          </div>

          <div className="plan-buttons" style={{ display: 'flex', flexWrap: 'wrap', gap: '0.45rem' }}>
            {INDIVIDUAL_FLOORS.filter(f => f.id !== 'full').map((fl) => (
              <button
                key={fl.id}
                className={`plan-btn ${activeLevel === fl.id ? 'active' : ''}`}
                onClick={() => handleFloorSelect(fl.id)}
                style={{
                  fontSize: '0.76rem',
                  padding: '0.4rem 0.75rem',
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '0.35rem',
                  border: activeLevel === fl.id ? '1px solid var(--accent)' : '1px solid rgba(255,255,255,0.08)',
                  background: activeLevel === fl.id ? 'rgba(212, 175, 55, 0.18)' : 'rgba(255,255,255,0.03)'
                }}
              >
                <span>{fl.shortLabel}</span>
                <span style={{ fontSize: '0.68rem', color: activeLevel === fl.id ? '#fff' : 'var(--text-dim)' }}>
                  ({fl.elevation})
                </span>
              </button>
            ))}
          </div>
        </div>

        {/* Live Active Floor Metadata Card */}
        {currentFloorMeta && (
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', background: 'rgba(255, 255, 255, 0.03)', border: '1px solid rgba(255, 255, 255, 0.08)', padding: '0.8rem 1.2rem', borderRadius: 'var(--radius-sm)', flexWrap: 'wrap', gap: '0.8rem' }}>
            <div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.8rem', marginBottom: '0.25rem' }}>
                <span style={{ color: 'var(--accent)', fontWeight: '700', fontSize: '1.05rem' }}>
                  {currentFloorMeta.levelName}
                </span>
                <span className="section-badge" style={{ fontSize: '0.7rem' }}>
                  {currentFloorMeta.category}
                </span>
              </div>
              <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)', margin: 0 }}>
                {currentFloorMeta.desc}
              </p>
            </div>

            <div style={{ display: 'flex', gap: '1.5rem', textAlign: 'right' }}>
              <div>
                <span style={{ display: 'block', fontSize: '0.68rem', textTransform: 'uppercase', color: 'var(--text-dim)' }}>Elevation</span>
                <span style={{ fontFamily: 'Space Grotesk', fontWeight: '700', color: '#fff', fontSize: '0.95rem' }}>{currentFloorMeta.elevation}</span>
              </div>
              <div>
                <span style={{ display: 'block', fontSize: '0.68rem', textTransform: 'uppercase', color: 'var(--text-dim)' }}>Floor Area</span>
                <span style={{ fontFamily: 'Space Grotesk', fontWeight: '700', color: 'var(--cyan)', fontSize: '0.95rem' }}>{currentFloorMeta.area}</span>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Dedicated Full Building 3D Mode Bar when viewing Full Building */}
      {activeLevel === 'full' && (
        <div className="full-tower-mode-bar glass" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '0.8rem 1.4rem', marginBottom: '1.2rem', borderRadius: 'var(--radius-sm)', background: 'rgba(15, 21, 35, 0.75)', border: '1px solid rgba(212, 175, 55, 0.3)', flexWrap: 'wrap', gap: '0.8rem' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', flexWrap: 'wrap' }}>
            <span style={{ fontSize: '0.78rem', textTransform: 'uppercase', letterSpacing: '0.06em', color: 'var(--accent)', fontWeight: '700' }}>
              Full Tower 3D View:
            </span>
            <button 
              className={`plan-btn ${towerMode === 'exterior' ? 'active' : ''}`}
              onClick={() => setTowerMode('exterior')}
              style={{ fontSize: '0.78rem', padding: '0.4rem 0.8rem' }}
            >
              🏢 Architectural Exterior
            </button>
            <button 
              className={`plan-btn ${towerMode === 'structural' ? 'active' : ''}`}
              onClick={() => setTowerMode('structural')}
              style={{ fontSize: '0.78rem', padding: '0.4rem 0.8rem', color: towerMode === 'structural' ? '#fff' : 'var(--cyan)' }}
            >
              🏗️ Structural Skeleton (BIM Frame)
            </button>
            <button 
              className={`plan-btn ${towerMode === 'cutaway' ? 'active' : ''}`}
              onClick={() => setTowerMode('cutaway')}
              style={{ fontSize: '0.78rem', padding: '0.4rem 0.8rem' }}
            >
              🌿 Courtyard Section (Cutaway)
            </button>
            <button 
              className={`plan-btn ${towerMode === 'xray' ? 'active' : ''}`}
              onClick={() => setTowerMode('xray')}
              style={{ fontSize: '0.78rem', padding: '0.4rem 0.8rem' }}
            >
              🔍 X-Ray Glass Hybrid
            </button>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
            <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>
              11 Levels (B1 to L10) • 34,100 mm H • 20 Columns • 12×15m Courtyard
            </span>
          </div>
        </div>
      )}

      {/* Optional Revit Workflow Step-by-Step Guide Panel */}
      {showWorkflowGuide && (
        <div className="workflow-guide-panel glass" style={{ marginBottom: '1.5rem', padding: '1.5rem' }}>
          <div className="workflow-header" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
            <h3 style={{ color: 'var(--accent)', fontSize: '1.2rem' }}>📐 Part 5: Step-by-Step Workflow in Autodesk Revit 2026</h3>
            <span className="section-badge">NBC 2016 Compliant</span>
          </div>
          <div className="workflow-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '1rem' }}>
            {REVIT_WORKFLOW_GUIDE.map((w, idx) => (
              <div key={idx} className="workflow-step-card glass" style={{ padding: '1rem', background: 'rgba(255,255,255,0.02)' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', marginBottom: '0.5rem' }}>
                  <span style={{ background: 'var(--accent)', color: '#000', fontWeight: 'bold', borderRadius: '50%', width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '0.75rem' }}>
                    {w.step}
                  </span>
                  <h4 style={{ fontSize: '0.92rem', color: '#fff' }}>{w.title}</h4>
                </div>
                <ul style={{ listStyle: 'none', paddingLeft: '0', display: 'flex', flexDirection: 'column', gap: '0.35rem' }}>
                  {w.actions.map((act, aIdx) => (
                    <li key={aIdx} style={{ fontSize: '0.78rem', color: 'var(--text-muted)', lineHeight: '1.4' }}>
                      • {act}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* 3D WebGL Canvas Stage */}
      <div className="plan-canvas-wrap glass" style={{ position: 'relative', overflow: 'hidden' }}>
        
        {/* Floating Top Controls Bar (Camera Presets & Lighting) */}
        <div className="canvas-3d-toolbar">
          <div className="toolbar-group">
            <span className="tb-label">Camera Angle:</span>
            <button 
              className={`tb-btn ${cameraPreset === 'isometric' ? 'active' : ''}`}
              onClick={() => applyCameraPreset('isometric')}
            >
              📐 {activeLevel === 'full' ? 'Hero 3D Tower' : '3D Isometric'}
            </button>
            <button 
              className={`tb-btn ${cameraPreset === 'top' ? 'active' : ''}`}
              onClick={() => applyCameraPreset('top')}
            >
              ⬇️ 3D Top-Down Plan
            </button>
            <button 
              className={`tb-btn ${cameraPreset === 'courtyard' ? 'active' : ''}`}
              onClick={() => applyCameraPreset('courtyard')}
            >
              🌿 {activeLevel === 'full' ? 'Courtyard Shaft' : 'Courtyard View'}
            </button>
            <button 
              className={`tb-btn ${cameraPreset === 'perspective' ? 'active' : ''}`}
              onClick={() => applyCameraPreset('perspective')}
            >
              🚶 {activeLevel === 'full' ? 'Street Perspective' : 'Eye-Level Walk'}
            </button>
            {activeLevel === 'full' && (
              <>
                <button 
                  className={`tb-btn ${cameraPreset === 'rooftop' ? 'active' : ''}`}
                  onClick={() => applyCameraPreset('rooftop')}
                >
                  ☀️ Rooftop Crown
                </button>
                <button 
                  className={`tb-btn ${cameraPreset === 'ramp' ? 'active' : ''}`}
                  onClick={() => applyCameraPreset('ramp')}
                >
                  🚗 Ramp & B1
                </button>
              </>
            )}
          </div>

          <div className="toolbar-group">
            <span className="tb-label">Lighting:</span>
            <button 
              className={`tb-btn ${lightingMode === 'day' ? 'active' : ''}`}
              onClick={() => applyLightingMode('day')}
            >
              ☀️ Daylight
            </button>
            <button 
              className={`tb-btn ${lightingMode === 'golden' ? 'active' : ''}`}
              onClick={() => applyLightingMode('golden')}
            >
              🌅 Golden Hour
            </button>
            <button 
              className={`tb-btn ${lightingMode === 'night' ? 'active' : ''}`}
              onClick={() => applyLightingMode('night')}
            >
              🌙 Night Lights
            </button>
          </div>
        </div>

        {/* Dynamic Section Height / Explode Slider Overlay */}
        <div className="canvas-slider-overlay">
          {activeLevel === 'full' ? (
            <div className="slider-pill glass">
              <span className="slider-title">💥 Explode 3D Stack: {Math.round(explodeValue * 100)}%</span>
              <input 
                type="range" 
                min="0" 
                max="1" 
                step="0.05"
                value={explodeValue} 
                onChange={(e) => setExplodeValue(parseFloat(e.target.value))}
                className="range-input"
              />
            </div>
          ) : (
            <div className="slider-pill glass">
              <span className="slider-title">✂️ 3D Section Wall Height: {wallCutHeight} m</span>
              <input 
                type="range" 
                min="0.8" 
                max="3.0" 
                step="0.2"
                value={wallCutHeight} 
                onChange={(e) => setWallCutHeight(parseFloat(e.target.value))}
                className="range-input"
              />
            </div>
          )}
        </div>

        {/* 3D WebGL Canvas Container */}
        <div 
          ref={containerRef} 
          onClick={handleCanvasClick}
          style={{ width: '100%', height: '580px', cursor: 'grab', borderRadius: '12px' }}
        />

        {/* Floating BIM Data Card on Click */}
        {selectedBimObject && (
          <div className="bim-info-popup glass">
            <div className="popup-header">
              <span className="popup-tag">REVIT BIM ROOM TAG</span>
              <button className="popup-close" onClick={() => setSelectedBimObject(null)}>✕</button>
            </div>
            <h4>{selectedBimObject.name}</h4>
            <div className="popup-specs">
              <div><strong>Carpet Area:</strong> {selectedBimObject.area}</div>
              <div><strong>Floor-to-Floor Height:</strong> {activeLevel === 'ground' ? '4,500 mm' : activeLevel === 'level1' ? '4,000 mm' : activeLevel === 'basement' ? '3,500 mm' : '3,200 mm'}</div>
              <div><strong>Dual Balconies:</strong> Inward (Courtyard) + Outward (City Panoramas)</div>
              <div><strong>Life Safety (NBC):</strong> 2× Fire Escape Staircases (1,500 mm) + 2 Lifts</div>
              <div><strong>Floor Finish:</strong> 600×600 mm Vitrified Tile on 50 mm Screed</div>
            </div>
          </div>
        )}

        {/* Navigation Instructions */}
        <div className="canvas-hint-badge">
          🖱️ <strong>Left-Click + Drag:</strong> 360° Orbit • <strong>Right-Click + Drag:</strong> Pan • <strong>Scroll:</strong> Zoom in/out • <strong>Click discs:</strong> Inspect BIM Room
        </div>
      </div>

      {/* 3D Architectural Space Planning Schedule */}
      <div className="area-schedule-wrap" style={{ marginTop: '2rem' }}>
        <h4>Revit 3D Space Planning Metrics & Key Spatial Enclosures (mm Units)</h4>
        <table className="area-schedule-table">
          <thead>
            <tr>
              <th>3D Spatial Component</th>
              <th>Typology</th>
              <th>Floor Height (mm)</th>
              <th>Unit Area (m²)</th>
              <th>Balconies Orientation</th>
              <th>NBC 2016 Compliance</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>3BHK Corner Luxury Suite (4/floor)</strong></td>
              <td>Residential Tower (L2–L9)</td>
              <td>3,200 mm</td>
              <td>135 m²</td>
              <td>Dual: Inward to Courtyard + Outward to City</td>
              <td>Natural Light & Cross-Ventilation (Part 8)</td>
            </tr>
            <tr>
              <td><strong>2BHK Premium Residence (2/floor)</strong></td>
              <td>Residential Tower (L2–L9)</td>
              <td>3,200 mm</td>
              <td>95 m²</td>
              <td>Inward Balcony overlooking Courtyard</td>
              <td>Acoustic Isolation & Direct Daylight</td>
            </tr>
            <tr>
              <td><strong>Central Breathing Courtyard</strong></td>
              <td>Open Sky Atrium</td>
              <td>34,100 mm Open Core</td>
              <td>180 m² (12×15 m)</td>
              <td>Passive Thermal Chimney</td>
              <td>Daylight Autonomy &gt; 80%</td>
            </tr>
            <tr>
              <td><strong>Ground Anchor Retail Stores</strong></td>
              <td>Commercial Podium</td>
              <td>4,500 mm (Double)</td>
              <td>240 m² each</td>
              <td>Glazed Double-Height Facade</td>
              <td>Direct Barrier-Free Pedestrian Access</td>
            </tr>
            <tr>
              <td><strong>Level 1 Co-Working Incubator</strong></td>
              <td>Commercial Podium</td>
              <td>4,000 mm</td>
              <td>260 m²</td>
              <td>Courtyard Skybridge Access</td>
              <td>Acoustic Floating Buffer Slab</td>
            </tr>
            <tr>
              <td><strong>Basement B1 EV & Car Parking</strong></td>
              <td>Substructure Mobility</td>
              <td>3,500 mm</td>
              <td>1,600 m²</td>
              <td>3,600 mm Ramp (1:8 slope)</td>
              <td>55 Car Bays + 12 Fast EV Stations</td>
            </tr>
            <tr>
              <td><strong>Dual Fire-Escape Cores</strong></td>
              <td>Vertical Circulation</td>
              <td>Continuous All Levels</td>
              <td>2 Lifts + 2 Stairs</td>
              <td>1,500 mm Flight Width</td>
              <td>2-Hour Fire-Rated 300 mm Shear Walls</td>
            </tr>
          </tbody>
        </table>
      </div>
    </section>
  );
}
