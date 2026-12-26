import * as THREE from 'three';

// 8,000 × 8,000 mm Column Coordinates (5 bays × 4 bays on 32m × 40m footprint)
export const PODIUM_COL_COORDS = [
  // South Facade (Grid 1, Z = -19.4m)
  { x: -15.4, z: -19.4, grid: 'A-1' },
  { x: -8.0, z: -19.4, grid: 'B-1' },
  { x: 0, z: -19.4, grid: 'C-1' },
  { x: 8.0, z: -19.4, grid: 'D-1' },
  { x: 15.4, z: -19.4, grid: 'E-1' },

  // North Facade (Grid 6, Z = 19.4m)
  { x: -15.4, z: 19.4, grid: 'A-6' },
  { x: -8.0, z: 19.4, grid: 'B-6' },
  { x: 0, z: 19.4, grid: 'C-6' },
  { x: 8.0, z: 19.4, grid: 'D-6' },
  { x: 15.4, z: 19.4, grid: 'E-6' },

  // West Facade intermediate (Grid A, X = -15.4m)
  { x: -15.4, z: -9.5, grid: 'A-2' },
  { x: -15.4, z: 0, grid: 'A-3' },
  { x: -15.4, z: 9.5, grid: 'A-4' },

  // East Facade intermediate (Grid E, X = 15.4m)
  { x: 15.4, z: -9.5, grid: 'E-2' },
  { x: 15.4, z: 0, grid: 'E-3' },
  { x: 15.4, z: 9.5, grid: 'E-4' },

  // Central Courtyard Perimeter Columns (12m × 15m lightwell void at X = ±6.0m, Z = ±7.5m)
  { x: -6.0, z: -7.5, grid: 'B-3' },
  { x: 0, z: -7.5, grid: 'C-3' },
  { x: 6.0, z: -7.5, grid: 'D-3' },
  { x: -6.0, z: 7.5, grid: 'B-4' },
  { x: 0, z: 7.5, grid: 'C-4' },
  { x: 6.0, z: 7.5, grid: 'D-4' }
];

export const PODIUM_LAYERS = [
  { name: "Basement Parking & EV (-3,500 mm)", h: 3.5, yBase: -3.5, type: 'basement', idx: 0, elevation: '-3,500 mm' },
  { name: "Ground Floor Retail Galleria (0.00 mm)", h: 4.5, yBase: 0, type: 'ground', idx: 1, elevation: '0.00 mm' },
  { name: "First Floor Community, Coworking & Gym (+4,500 mm)", h: 4.0, yBase: 4.5, type: 'first', idx: 2, elevation: '+4,500 mm' },
  { name: "Podium Roof Terrace Garden (+8,500 mm)", h: 3.0, yBase: 8.5, type: 'terrace', idx: 3, elevation: '+8,500 mm' }
];

// Helper: Create Box Geometry Mesh with shadows and name
export function createBox(w, h, d, mat, x = 0, y = 0, z = 0, name = '') {
  const geom = new THREE.BoxGeometry(w, h, d);
  const mesh = new THREE.Mesh(geom, mat);
  mesh.position.set(x, y, z);
  mesh.castShadow = true;
  mesh.receiveShadow = true;
  if (name) mesh.name = name;
  return mesh;
}

// Helper: Create Realistic Car with Wheels and Glowing Headlights
export function createCar(x, z, rot = 0, colorMat, materials) {
  const group = new THREE.Group();
  const bodyLower = createBox(2.0, 0.5, 4.2, colorMat, 0, 0.4, 0);
  const cabin = createBox(1.7, 0.45, 2.3, materials.glassCurtain, 0, 0.8, -0.2);
  const roof = createBox(1.65, 0.05, 2.1, colorMat, 0, 1.05, -0.2);
  const wheelMat = materials.furnitureDark;
  const w1 = createBox(0.2, 0.4, 0.4, wheelMat, -1.0, 0.2, 1.2);
  const w2 = createBox(0.2, 0.4, 0.4, wheelMat, 1.0, 0.2, 1.2);
  const w3 = createBox(0.2, 0.4, 0.4, wheelMat, -1.0, 0.2, -1.2);
  const w4 = createBox(0.2, 0.4, 0.4, wheelMat, 1.0, 0.2, -1.2);
  const h1 = createBox(0.3, 0.15, 0.1, materials.evStationGlow, -0.7, 0.45, 2.1);
  const h2 = createBox(0.3, 0.15, 0.1, materials.evStationGlow, 0.7, 0.45, 2.1);
  group.add(bodyLower, cabin, roof, w1, w2, w3, w4, h1, h2);
  group.position.set(x, 0, z);
  group.rotation.y = rot;
  return group;
}

// Helper: Create Biophilic Shade Tree with Organic Dual Dodecahedron Foliage
export function createTree(x, z, materials) {
  const group = new THREE.Group();
  const trunkGeom = new THREE.CylinderGeometry(0.25, 0.35, 3.5, 8);
  const trunk = new THREE.Mesh(trunkGeom, materials.treeTrunk);
  trunk.position.y = 1.75;
  trunk.castShadow = true;
  const f1Geom = new THREE.DodecahedronGeometry(1.6, 1);
  const f1 = new THREE.Mesh(f1Geom, materials.treeCanopy);
  f1.position.y = 4.0;
  f1.castShadow = true;
  const f2Geom = new THREE.DodecahedronGeometry(1.2, 1);
  const f2 = new THREE.Mesh(f2Geom, materials.treeCanopy);
  f2.position.set(0.5, 4.8, 0.3);
  f2.castShadow = true;
  group.add(trunk, f1, f2);
  group.position.set(x, 0, z);
  return group;
}

// Helper: Create Alfresco Dining Table with 4 Chairs and Backrests
export function createDiningTable(x, z, materials) {
  const group = new THREE.Group();
  const top = createBox(2.0, 0.08, 1.1, materials.furnitureWood, 0, 0.75, 0);
  const leg1 = createBox(0.08, 0.75, 0.08, materials.furnitureDark, -0.9, 0.375, -0.45);
  const leg2 = createBox(0.08, 0.75, 0.08, materials.furnitureDark, 0.9, 0.375, -0.45);
  const leg3 = createBox(0.08, 0.75, 0.08, materials.furnitureDark, -0.9, 0.375, 0.45);
  const leg4 = createBox(0.08, 0.75, 0.08, materials.furnitureDark, 0.9, 0.375, 0.45);
  const chairOffsets = [
    { x: -0.5, z: -0.8, r: 0 }, { x: 0.5, z: -0.8, r: 0 },
    { x: -0.5, z: 0.8, r: Math.PI }, { x: 0.5, z: 0.8, r: Math.PI }
  ];
  chairOffsets.forEach(pos => {
    const seat = createBox(0.4, 0.05, 0.4, materials.furnitureDark, pos.x, 0.45, pos.z);
    const back = createBox(0.4, 0.45, 0.05, materials.furnitureDark, pos.x, 0.65, pos.z + (pos.r === 0 ? -0.18 : 0.18));
    group.add(seat, back);
  });
  group.add(top, leg1, leg2, leg3, leg4);
  group.position.set(x, 0, z);
  return group;
}

// Helper: Create Dual Vertical Shear Core with Lift Doors & Dog-Legged Fire Stairs
export function createVerticalCore(x, z, h, materials) {
  const group = new THREE.Group();
  const coreWalls = createBox(4.0, h, 6.0, materials.wallCore, 0, h / 2, 0);
  const liftDoor = createBox(1.6, 2.4, 0.1, materials.wallCut, 0, 1.2, 3.01);
  const stairSlab = createBox(1.5, 0.2, 4.0, materials.flooringTile, -1.0, 0.1, 0);
  group.add(coreWalls, liftDoor, stairSlab);
  group.position.set(x, 0, z);
  return group;
}

// Material Palette Factory supporting Diagram, Realistic, Structural, Cutaway, X-Ray
export function createPodiumMaterials(THREE, mode = 'diagram') {
  const isDiagram = mode === 'diagram';
  const isStructural = mode === 'structural';

  return {
    concreteSlab: new THREE.MeshStandardMaterial({
      color: isDiagram ? 0x1a2333 : 0x1e2430,
      roughness: 0.8,
      metalness: isDiagram ? 0.25 : 0.1
    }),
    rccColumn: new THREE.MeshStandardMaterial({
      color: isStructural ? 0x6366f1 : isDiagram ? 0x818cf8 : 0x818cf8,
      roughness: 0.5,
      metalness: isDiagram ? 0.35 : 0.2
    }),
    rccBeam: new THREE.MeshStandardMaterial({
      color: isStructural ? 0x4f46e5 : isDiagram ? 0xd4af37 : 0x475569,
      roughness: 0.6,
      metalness: isDiagram ? 0.4 : 0.2
    }),
    flooringWood: new THREE.MeshStandardMaterial({
      color: isDiagram ? 0xb58a57 : 0x9a6a3b,
      roughness: 0.5,
      metalness: 0.05
    }),
    flooringTile: new THREE.MeshStandardMaterial({
      color: isDiagram ? 0x1e293b : 0x242d3d,
      roughness: 0.3,
      metalness: 0.2
    }),
    flooringBasement: new THREE.MeshStandardMaterial({
      color: 0x0a0f1d,
      roughness: 0.9,
      metalness: 0.1
    }),
    flooringGrass: new THREE.MeshStandardMaterial({
      color: 0x16a34a,
      roughness: 0.8,
      metalness: 0.0
    }),
    wallCut: new THREE.MeshStandardMaterial({
      color: 0xd4af37,
      roughness: 0.4,
      metalness: 0.3
    }),
    wallCore: new THREE.MeshStandardMaterial({
      color: isDiagram ? 0x334155 : 0x273549,
      roughness: 0.7,
      metalness: 0.1
    }),
    facadeBronze: new THREE.MeshStandardMaterial({
      color: 0xa87132,
      roughness: 0.4,
      metalness: 0.5
    }),
    jaaliScreen: new THREE.MeshStandardMaterial({
      color: 0xc87d55, // Terracotta Jaali
      roughness: 0.5,
      metalness: 0.15
    }),
    glassCurtain: new THREE.MeshPhysicalMaterial({
      color: 0x00e5ff,
      transparent: true,
      opacity: isDiagram ? 0.35 : 0.45,
      roughness: 0.1,
      transmission: 0.7,
      thickness: 0.5
    }),
    glassBalcony: new THREE.MeshPhysicalMaterial({
      color: 0x2ecc71,
      transparent: true,
      opacity: 0.55,
      roughness: 0.1
    }),
    waterMirror: new THREE.MeshPhysicalMaterial({
      color: 0x00b4d8,
      transparent: true,
      opacity: 0.85,
      roughness: 0.05,
      metalness: 0.75,
      transmission: 0.4
    }),
    furnitureDark: new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.6 }),
    furnitureWood: new THREE.MeshStandardMaterial({ color: 0x8b5a2b, roughness: 0.5 }),
    evStationGlow: new THREE.MeshStandardMaterial({ color: 0x00e5ff, emissive: 0x00e5ff, emissiveIntensity: 2.0 }),
    carPaintRed: new THREE.MeshStandardMaterial({ color: 0xe74c3c, roughness: 0.2, metalness: 0.8 }),
    carPaintSilver: new THREE.MeshStandardMaterial({ color: 0xd1d5db, roughness: 0.2, metalness: 0.9 }),
    carPaintCyan: new THREE.MeshStandardMaterial({ color: 0x0ea5e9, roughness: 0.2, metalness: 0.8 }),
    treeCanopy: new THREE.MeshStandardMaterial({ color: 0x16a34a, roughness: 0.9 }),
    treeTrunk: new THREE.MeshStandardMaterial({ color: 0x5c4033, roughness: 0.9 }),
    canopySteel: new THREE.MeshStandardMaterial({ color: 0x475569, metalness: 0.8, roughness: 0.3 }),
    rampAsphalt: new THREE.MeshStandardMaterial({ color: 0x0f172a, roughness: 0.9 }),
    gridDashedLine: new THREE.LineDashedMaterial({ color: 0xd4af37, dashSize: 0.8, gapSize: 0.5, opacity: 0.75, transparent: true })
  };
}

// Ground Plot Boundary (40,000 × 50,000 mm) & 80m Grid Helper
export function createGroundPlotAndGrid(THREE, parentGroup) {
  const plotGroup = new THREE.Group();
  plotGroup.name = "Site_Plot_Boundary_And_Grid";

  // 80m x 80m Grid Helper with gold major lines and slate minor lines
  const gridHelper = new THREE.GridHelper(80, 40, 0xd4af37, 0x1e293b);
  gridHelper.position.y = -0.05;
  plotGroup.add(gridHelper);

  // 40,000 × 50,000 mm Plot Boundary Plane
  const plotGeom = new THREE.PlaneGeometry(40, 50);
  const plotMat = new THREE.MeshStandardMaterial({ color: 0x090e1a, roughness: 0.9, metalness: 0.1 });
  const plotMesh = new THREE.Mesh(plotGeom, plotMat);
  plotMesh.rotation.x = -Math.PI / 2;
  plotMesh.position.y = -0.06;
  plotMesh.receiveShadow = true;
  plotGroup.add(plotMesh);

  parentGroup.add(plotGroup);
  return plotGroup;
}

// Main 3D Model Generator: Commercial Podium (Basement + Ground + First + Terrace at +8,500 mm)
export function buildCommercialPodiumGroup({
  THREE,
  materials,
  explodeValue = 0,
  towerMode = 'diagram', // 'diagram', 'realistic', 'structural', 'cutaway', 'xray'
  showFurniture = true,
  waterMeshRef = null
}) {
  const podiumGroup = new THREE.Group();
  podiumGroup.name = "Commercial_Podium_3D_Model";

  const isStructural = towerMode === 'structural';
  const isCutaway = towerMode === 'cutaway';
  const isXray = towerMode === 'xray';

  PODIUM_LAYERS.forEach((fl) => {
    const floorGroup = new THREE.Group();
    floorGroup.name = fl.name;

    // Explode offset based on slider (smooth vertical displacement)
    const explodeOffset = fl.idx * explodeValue * 12.0;
    floorGroup.position.y = fl.yBase + explodeOffset;

    const colSize = fl.type === 'basement' ? 0.6 : 0.5;

    // 1. Structural Columns (500×500 to 600×600 mm on 8m Grid)
    PODIUM_COL_COORDS.forEach((col, cIdx) => {
      const colMesh = createBox(
        colSize,
        fl.h,
        colSize,
        materials.rccColumn,
        col.x,
        fl.h / 2,
        col.z,
        `Podium_Col_${fl.idx}_${cIdx}`
      );
      floorGroup.add(colMesh);
    });

    // 2. Primary Structural Framing Beams (300 × 600 mm)
    const beamY = fl.h - 0.3;
    const bSouth = createBox(31.6, 0.6, 0.3, materials.rccBeam, 0, beamY, -19.4);
    const bNorth = createBox(31.6, 0.6, 0.3, materials.rccBeam, 0, beamY, 19.4);
    const bWest = createBox(0.3, 0.6, 39.2, materials.rccBeam, -15.4, beamY, 0);
    const bEast = createBox(0.3, 0.6, 39.2, materials.rccBeam, 15.4, beamY, 0);
    const bCourtyardS = createBox(12.4, 0.6, 0.3, materials.rccBeam, 0, beamY, -7.5);
    const bCourtyardN = createBox(12.4, 0.6, 0.3, materials.rccBeam, 0, beamY, 7.5);
    const bCourtyardW = createBox(0.3, 0.6, 15.4, materials.rccBeam, -6.0, beamY, 0);
    const bCourtyardE = createBox(0.3, 0.6, 15.4, materials.rccBeam, 6.0, beamY, 0);
    floorGroup.add(bSouth, bNorth, bWest, bEast, bCourtyardS, bCourtyardN, bCourtyardW, bCourtyardE);

    // 3. Dual Vertical Shear Cores (2 Lifts + 2 Fire Escape Stairs)
    const coreNE = createVerticalCore(10.5, 13.5, fl.h, materials);
    const coreSW = createVerticalCore(-10.5, -13.5, fl.h, materials);
    floorGroup.add(coreNE, coreSW);

    // 4. Floor Slabs (200 mm RCC with specific finishes & 12x15m central courtyard opening)
    const slabMat = fl.type === 'basement' ? materials.flooringBasement :
                    fl.type === 'ground' ? materials.flooringTile :
                    fl.type === 'first' ? materials.flooringWood : materials.flooringGrass;

    const slabS = createBox(32, 0.2, 12.5, slabMat, 0, 0.1, -13.75);
    const slabN = createBox(32, 0.2, 12.5, slabMat, 0, 0.1, 13.75);
    const slabW = createBox(10, 0.2, 15.0, slabMat, -11, 0.1, 0);
    const slabE = createBox(10, 0.2, 15.0, slabMat, 11, 0.1, 0);
    floorGroup.add(slabS, slabN, slabW, slabE);

    // 5. Level Specific Architectural & MEP Detailing:
    if (fl.type === 'basement') {
      // 300 mm RCC Retaining Walls
      const retS = createBox(32.8, fl.h, 0.3, materials.wallCore, 0, fl.h / 2, -20.15);
      const retN = createBox(32.8, fl.h, 0.3, materials.wallCore, 0, fl.h / 2, 20.15);
      const retE = createBox(0.3, fl.h, 40.8, materials.wallCore, 16.15, fl.h / 2, 0);
      floorGroup.add(retS, retN, retE);

      // 3,600 mm Vehicular Ramp at 1:8 slope
      const rampGeom = new THREE.BoxGeometry(3.6, 0.25, 24);
      const rampMesh = new THREE.Mesh(rampGeom, materials.rampAsphalt);
      rampMesh.position.set(-17.5, fl.h / 2, 0);
      rampMesh.rotation.x = -Math.atan(fl.h / 24);
      floorGroup.add(rampMesh);

      // 12 DC Fast EV Charging Stations with glowing touchscreens
      for (let ev = 0; ev < 6; ev++) {
        const ev1 = createBox(0.5, 1.4, 0.4, materials.furnitureDark, -14.5, 0.7, -15 + ev * 5);
        const scr1 = createBox(0.3, 0.3, 0.05, materials.evStationGlow, -14.25, 1.0, -15 + ev * 5);
        const ev2 = createBox(0.5, 1.4, 0.4, materials.furnitureDark, 14.5, 0.7, -15 + ev * 5);
        const scr2 = createBox(0.3, 0.3, 0.05, materials.evStationGlow, 14.25, 1.0, -15 + ev * 5);
        floorGroup.add(ev1, scr1, ev2, scr2);
      }

      if (showFurniture) {
        floorGroup.add(
          createCar(-10, -14, 0, materials.carPaintCyan, materials),
          createCar(-10, -6, 0, materials.carPaintRed, materials),
          createCar(10, 8, Math.PI, materials.carPaintSilver, materials)
        );
      }

      // Plant Room, 50 kL Rainwater Harvesting Tank & MEP equipment
      const mep = createBox(10, fl.h * 0.75, 12, materials.wallCore, 0, (fl.h * 0.75) / 2, 0);
      floorGroup.add(mep);
    }

    else if (fl.type === 'ground') {
      // Central 12m × 15m Courtyard Hearth with Reflective Water Mirror & Native Trees
      const pool = createBox(8, 0.1, 10, materials.waterMirror, 0, 0.2, 0, "Water_Mirror");
      if (waterMeshRef) waterMeshRef.current = pool;
      const deckN = createBox(10, 0.12, 1.8, materials.furnitureWood, 0, 0.18, 5.9);
      const deckS = createBox(10, 0.12, 1.8, materials.furnitureWood, 0, 0.18, -5.9);
      floorGroup.add(pool, deckN, deckS);

      floorGroup.add(
        createTree(-4.5, -5.5, materials),
        createTree(4.5, -5.5, materials),
        createTree(-4.5, 5.5, materials),
        createTree(4.5, 5.5, materials)
      );

      // Outdoor Cafe Dining Tables with 4 Chairs and Backrests
      if (showFurniture) {
        for (let i = -3.5; i <= 3.5; i += 2.5) {
          floorGroup.add(createDiningTable(i, 8.5, materials));
        }
      }

      if (!isStructural) {
        const curMat = isXray ? materials.glassCurtain :
                       new THREE.MeshPhysicalMaterial({ color: 0x00e5ff, transparent: true, opacity: 0.4, roughness: 0.1, transmission: 0.7 });
        const glassW = createBox(0.2, fl.h - 0.2, 39.0, curMat, -15.9, fl.h / 2, 0);
        const glassE = createBox(0.2, fl.h - 0.2, 39.0, curMat, 15.9, fl.h / 2, 0);
        const glassN = createBox(31.8, fl.h - 0.2, 0.2, curMat, 0, fl.h / 2, 19.9);
        floorGroup.add(glassW, glassE, glassN);

        if (!isCutaway) {
          const glassS = createBox(31.8, fl.h - 0.2, 0.2, curMat, 0, fl.h / 2, -19.9);
          floorGroup.add(glassS);
        }

        // Grand South Steel Entrance Canopy with Cantilever Posts
        const canopySlab = createBox(8.0, 0.25, 4.0, materials.canopySteel, 0, 4.0, -21.8);
        const cPost1 = createBox(0.2, 4.0, 0.2, materials.canopySteel, -3.8, 2.0, -23.6);
        const cPost2 = createBox(0.2, 4.0, 0.2, materials.canopySteel, 3.8, 2.0, -23.6);
        floorGroup.add(canopySlab, cPost1, cPost2);
      }
    }

    else if (fl.type === 'first') {
      // Inward Viewing Terraces overlooking Courtyard
      const balInS = createBox(12.0, 0.2, 1.5, materials.wallCut, 0, 0.1, -7.5);
      const balInN = createBox(12.0, 0.2, 1.5, materials.wallCut, 0, 0.1, 7.5);
      const railInS = createBox(12.0, 1.0, 0.08, materials.glassBalcony, 0, 0.6, -8.2);
      const railInN = createBox(12.0, 1.0, 0.08, materials.glassBalcony, 0, 0.6, 8.2);
      const planterInS = createBox(11.6, 0.35, 0.3, materials.treeCanopy, 0, 0.3, -8.0);
      floorGroup.add(balInS, balInN, railInS, railInN, planterInS);

      // Glazed Skybridge Spanning Across Courtyard
      const skybridgeSlab = createBox(12.0, 0.25, 2.4, materials.concreteSlab, 0, 0.125, 0);
      const sbRailing1 = createBox(12.0, 1.1, 0.1, materials.glassCurtain, 0, 0.7, -1.15);
      const sbRailing2 = createBox(12.0, 1.1, 0.1, materials.glassCurtain, 0, 0.7, 1.15);
      floorGroup.add(skybridgeSlab, sbRailing1, sbRailing2);

      if (!isStructural) {
        // West Terracotta Jaali Screen (40% porosity)
        const jaaliW = createBox(0.2, fl.h - 0.4, 38.0, materials.jaaliScreen, -16.2, fl.h / 2, 0);
        floorGroup.add(jaaliW);

        // Vertical Aerofoil Louver Fins (32° tilt)
        for (let fz = -16; fz <= 16; fz += 4) {
          const finW = createBox(0.35, fl.h - 0.4, 0.08, materials.facadeBronze, -16.4, fl.h / 2, fz);
          finW.rotation.y = 0.55;
          floorGroup.add(finW);
        }

        const glassN = createBox(31.8, fl.h - 0.2, 0.2, materials.glassCurtain, 0, fl.h / 2, 19.9);
        floorGroup.add(glassN);

        if (!isCutaway) {
          const glassS = createBox(31.8, fl.h - 0.2, 0.2, materials.glassCurtain, 0, fl.h / 2, -19.9);
          floorGroup.add(glassS);
        }
      }
    }

    else if (fl.type === 'terrace') {
      // Sky Rim Glass Balustrade surrounding Central Lightwell
      const skyRim = createBox(12.0, 1.1, 15.0, materials.glassCurtain, 0, 0.55, 0);
      floorGroup.add(skyRim);

      // Timber Pergola Framework with Rafters & 4 Posts
      for (let rx = -6; rx <= 6; rx += 1.2) {
        const rafter = createBox(0.12, 0.25, 8.0, materials.furnitureWood, rx, 3.1, -12);
        floorGroup.add(rafter);
      }
      const p1 = createBox(0.2, 3.0, 0.2, materials.wallCut, -6, 1.5, -16);
      const p2 = createBox(0.2, 3.0, 0.2, materials.wallCut, 6, 1.5, -16);
      const p3 = createBox(0.2, 3.0, 0.2, materials.wallCut, -6, 1.5, -8);
      const p4 = createBox(0.2, 3.0, 0.2, materials.wallCut, 6, 1.5, -8);
      floorGroup.add(p1, p2, p3, p4);

      // West Sedum Green Roof Garden & Solar Ready Deck
      const gardenWest = createBox(8, 0.4, 36, materials.treeCanopy, -11, 0.2, 0);
      floorGroup.add(gardenWest);
    }

    podiumGroup.add(floorGroup);
  });

  return podiumGroup;
}

// Vertical Dashed Structural Grid Lines for BIM Anatomy Displacement Diagram
export function createGridExtensionLines(THREE, gridGroup, materials, explodeValue) {
  while (gridGroup.children.length > 0) {
    gridGroup.remove(gridGroup.children[0]);
  }

  if (explodeValue <= 0.05) return;

  const topY = 8.5 + 3 * explodeValue * 12.0 + 3.0;
  const btmY = -3.5;

  const mainGridIntersections = [
    { x: -15.4, z: -19.4, id: 'A-1' },
    { x: 15.4, z: -19.4, id: 'E-1' },
    { x: -15.4, z: 19.4, id: 'A-6' },
    { x: 15.4, z: 19.4, id: 'E-6' },
    { x: -6.0, z: -7.5, id: 'C-3' },
    { x: 6.0, z: 7.5, id: 'D-4' }
  ];

  mainGridIntersections.forEach((pt) => {
    const lineGeom = new THREE.BufferGeometry().setFromPoints([
      new THREE.Vector3(pt.x, btmY, pt.z),
      new THREE.Vector3(pt.x, topY, pt.z)
    ]);
    const lineMesh = new THREE.Line(lineGeom, materials.gridDashedLine);
    lineMesh.computeLineDistances();
    gridGroup.add(lineMesh);

    // Circular Gold Grid Bubble at Top
    const bubbleGeom = new THREE.SphereGeometry(0.7, 16, 16);
    const bubbleMat = new THREE.MeshBasicMaterial({ color: 0xd4af37 });
    const bubbleMesh = new THREE.Mesh(bubbleGeom, bubbleMat);
    bubbleMesh.position.set(pt.x, topY + 0.8, pt.z);
    gridGroup.add(bubbleMesh);
  });
}
