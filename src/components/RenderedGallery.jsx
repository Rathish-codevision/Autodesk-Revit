import React, { useState, useEffect, useRef, useCallback } from 'react';
import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import {
  buildCommercialPodiumGroup,
  createPodiumMaterials,
  createGroundPlotAndGrid,
  createGridExtensionLines
} from '../utils/commercialPodiumModel';

// The 6 Key Architectural Systems specified by the user
const BIM_SYSTEMS = [
  {
    id: 'exploded',
    title: 'Exploded 3D Axonometric Layer View (B + G + 1 + Terrace)',
    category: 'BIM Anatomy Diagram',
    badge: 'Exploded BIM Layers',
    image: '/exploded_axonometric_layers.jpg',
    dimensions: 'Basement (-3.5m) to Roof Terrace (+8.5m)',
    desc: 'Comprehensive architectural 3D exploded diagram showcasing the vertical separation of the commercial podium: Basement (-3,500 mm) parking with EV stalls and 1:8 ramp; Ground Floor (0.00 mm) retail galleria and 12×15m central courtyard; First Floor (+4,500 mm) community hall, co-working, and gym; and Podium Roof Terrace (+8,500 mm) landscaped garden, pergolas, and roof pavers along an 8,000 × 8,000 mm structural grid.',
    revitSpecs: 'Revit 3D View with Displacement Sets (Z-offsets: +12m, +24m, +36m), Category Graphic Overrides, and Structural Grid annotation lines.',
    camPreset: { pos: [42, 36, 42], target: [0, 9, 0], explode: 0.85 },
    callouts: [
      { name: 'ROOF TERRACE (+8.5m)', desc: 'Timber Pergolas & Sedum Green Roof', level: '+8,500 mm', pos: [-4, 11.5, -10] },
      { name: '1ST FLOOR COMMUNITY (+4.5m)', desc: 'Coworking Hub, Gym & Courtyard Viewing Deck', level: '+4,500 mm', pos: [-10, 7.5, -5] },
      { name: 'GROUND FLOOR RETAIL (0.0m)', desc: '12×15m Courtyard Hearth & Cafe Luna', level: '0.00 mm', pos: [8, 3.5, -12] },
      { name: 'BASEMENT MOBILITY (-3.5m)', desc: '55 Car Bays, 12 EV Chargers & 1:8 Ramp', level: '-3,500 mm', pos: [-12, -2.5, 12] }
    ]
  },
  {
    id: 'facade',
    title: 'Facade System: Climate-Responsive Jaali Screen & Balcony Planters',
    category: 'Facade System',
    badge: 'Solar Shading Innovation',
    image: '/jaali_facade_render.jpg',
    dimensions: '450 mm Overhangs • 32° Aerofoil Fins',
    desc: 'Orientation-driven facade detailing: 40% porosity terracotta Jaali screen on the harsh West elevation, integrated precast GFRC planter boxes overflowing with native greenery, and 450 mm deep horizontal brise-soleil shielding first-floor co-working spaces from solar heat gain.',
    revitSpecs: 'Curtain Wall Panel Pattern family with parametric porosity parameter (porosity: 40% West, 60% North).',
    camPreset: { pos: [-28, 7.0, -4], target: [-14, 5.5, 0], explode: 0 },
    callouts: [
      { name: 'TERRACOTTA JAALI SCREEN', desc: '40% Porosity Blocks 54% Afternoon Glare', level: '+4,500 mm', pos: [-16.5, 6.5, 0] },
      { name: 'VERTICAL AEROFOIL FINS', desc: '32° Tilt Deflects Low-Angle West Sun', level: '+4,500 mm', pos: [-16.5, 6.5, -12] },
      { name: 'CANTILEVERED PLANTER BOXES', desc: '400 mm GFRC Troughs with Native Ferns', level: '+4,500 mm', pos: [-16.5, 4.8, 10] },
      { name: '450 mm HORIZONTAL OVERHANGS', desc: 'Blocks 78° High Summer Solstice Sun', level: '0.00 mm', pos: [-16.5, 4.2, -18] }
    ]
  },
  {
    id: 'basement',
    title: 'Basement Mobility: Substructure Basement (Car Parking & EV Fast Charging)',
    category: 'Basement Mobility',
    badge: 'EV Mobility Hub',
    image: '/basement.jpg',
    dimensions: '-3,500 mm Level • 2,500 × 5,000 mm Bays',
    desc: 'Intelligent subterranean parking floor on an 8m × 8m column grid: 55 car parking stalls, 12 dedicated DC fast EV charging docks, 6,000 mm central two-way drive aisle, 3,600 mm wide vehicular ramp (1:8 slope), mechanical jet fan ventilation, and 50 kL rainwater harvesting sump.',
    revitSpecs: 'Revit Structural Foundation raft, 300 mm RCC retaining walls, M40 columns (600×600 mm), epoxy floor finish, MEP fixture families.',
    camPreset: { pos: [-24, 1.2, 6], target: [-12, -2.5, 10], explode: 0 },
    callouts: [
      { name: '3,600 mm VEHICULAR RAMP', desc: '1:8 Gradient with 1:12 Transition Slopes', level: '-3,500 mm', pos: [-17.5, -1.2, 0] },
      { name: '12× DC FAST EV CHARGERS', desc: '21.8% EV Allocation (Surpasses 20% MBBL)', level: '-3,500 mm', pos: [-8, -2.5, 16] },
      { name: '6,000 mm DRIVE AISLE', desc: 'Unobstructed 2-Way Circulation Loop', level: '-3,500 mm', pos: [0, -3.2, 0] },
      { name: '300 mm RCC RETAINING WALLS', desc: 'Engineered for 3.5m Earth & Hydrostatic Head', level: '-3,500 mm', pos: [16, -2.5, 0] }
    ]
  },
  {
    id: 'interior',
    title: 'Interior Architecture: Cafe & Retail Interior Looking into Central Courtyard',
    category: 'Interior Architecture',
    badge: 'Curtain Wall Glazing',
    image: '/cafe_retail_interior.jpg',
    dimensions: '4,500 mm Ceiling • 240 m² Storefront',
    desc: 'Interior view from within the Ground Floor cafe and boutique retail galleria: double-height 4,500 mm ceilings with exposed concrete soffits, linear LED track lighting, Scandinavian oak tables and chairs, barista espresso counter, polished aggregate terrazzo floor tiles, and floor-to-ceiling glass curtain walls offering panoramic views of the sunlit central water court outside.',
    revitSpecs: 'Revit Curtain Wall family with 65×150 mm aluminum mullions, multi-layer floor finish (200 mm RCC slab + 50 mm screed + 15 mm terrazzo tiles), custom casework families.',
    camPreset: { pos: [0, 2.2, 13.5], target: [0, 2.0, 0], explode: 0 },
    callouts: [
      { name: '4,500 mm DOUBLE-HEIGHT VOLUME', desc: 'Exposed Concrete Soffits & Track Lighting', level: '0.00 mm', pos: [0, 3.8, 10] },
      { name: 'CURTAIN WALL STOREFRONT', desc: 'Floor-to-Ceiling Low-E Glazing (U: 1.4)', level: '0.00 mm', pos: [0, 2.2, 7.5] },
      { name: 'POLISHED TERRAZZO TILES', desc: '600×600 mm Aggregate Tiles with Brass Strips', level: '0.00 mm', pos: [0, 0.2, 11] },
      { name: 'COURTYARD WATER VISTA', desc: 'Panoramic Sightlines to Central Fountain', level: '0.00 mm', pos: [0, 1.5, 2] }
    ]
  },
  {
    id: 'commercial',
    title: 'Commercial Activation: Exterior Street Perspective & Active Retail Frontage',
    category: 'Commercial Activation',
    badge: 'Primary Street View',
    image: '/exterior_street_view.jpg',
    dimensions: '32m Frontage • 4,500 mm Double-Height Retail',
    desc: 'High-realism architectural street view: 4,500 mm double-height glazed retail storefronts with prominent steel entrance canopies, illuminated signage ("CAFE LUNA", "THE BOOK NOOK", "CITY APOTHECARY"), the 3,600 mm basement parking ramp with safety balustrade, 500x500 mm structural grid columns, and first-floor cantilevered planter terraces sheltered by contemporary terracotta Jaali screens and vertical louvers.',
    revitSpecs: 'Revit Camera: 35mm wide angle at 1,700 mm human eye-level, Revit Enscape photorealistic materials, PBR low-iron glass, exposed architectural concrete.',
    camPreset: { pos: [-22, 2.8, -26], target: [0, 3.5, -8], explode: 0 },
    callouts: [
      { name: 'ANCHOR STOREFRONT GLAZING', desc: '4,500 mm Double-Height Curtain Walls', level: '0.00 mm', pos: [-10, 2.5, -19.5] },
      { name: 'STEEL ENTRANCE CANOPIES', desc: '3,800 mm High Cantilevers with Downlights', level: '0.00 mm', pos: [0, 4.0, -22] },
      { name: 'RAMP ENTRANCE BALUSTRADE', desc: 'Safety Glazed Barrier to Basement Mobility', level: '0.00 mm', pos: [-18, 1.5, -12] },
      { name: '500×500 mm GRID COLUMNS', desc: 'Continuous M40 RCC Frame on 8m Grid', level: '0.00 mm', pos: [8, 2.5, -19.5] }
    ]
  },
  {
    id: 'courtyard',
    title: 'Defining Feature: Central Landscaped Courtyard (12,000 × 15,000 mm)',
    category: 'Defining Feature',
    badge: 'Biophilic Stack Lung',
    image: '/courtyard_podium_view.jpg',
    dimensions: '12m × 15m Open-to-Sky Atrium (180 m²)',
    desc: 'The defining focal point of the commercial podium: a 12m × 15m central lightwell open to the sky. Features an evaporative reflective water mirror with aerating fountains and stepping stones (-3.2°C ambient cooling), native shade trees in built-in planter troughs, alfresco cafe seating under parasols, and the First Floor cantilevered skybridge viewing deck overlooking the tranquil water court.',
    revitSpecs: 'Revit Solar Study: 12:30 PM June Solstice, water surface displacement shader, RPC native plantings, frameless structural glass balustrades.',
    camPreset: { pos: [0, 4.5, 9.5], target: [0, 1.8, 0], explode: 0 },
    callouts: [
      { name: '12m × 15m OPEN ATRIUM', desc: 'Exceeds NBC Inner Courtyard by 400%', level: '0.00 mm', pos: [0, 6.0, 0] },
      { name: 'REFLECTIVE WATER MIRROR', desc: '-3.2°C Ambient Evaporative Cooling', level: '0.00 mm', pos: [0, 0.3, 0] },
      { name: 'VIEWING BRIDGE & PLANTERS', desc: 'First-Floor Cantilevered Observation Deck', level: '+4,500 mm', pos: [0, 4.8, -7.5] },
      { name: 'NATIVE SHADE TREES', desc: 'Champa & Neem Planting in Built-In Troughs', level: '0.00 mm', pos: [4.5, 2.5, 5.5] }
    ]
  }
];

export default function RenderedGallery() {
  const [activeSystemId, setActiveSystemId] = useState('exploded');
  const [bimVisualMode, setBimVisualMode] = useState('diagram'); // 'diagram' (BIM Anatomy), 'realistic', 'structural'
  const [lightingMode, setLightingMode] = useState('day');
  const [explodeSlider, setExplodeSlider] = useState(0.85); // Default exploded for BIM Anatomy Diagram!
  const [autoRotate, setAutoRotate] = useState(false);
  const [selectedRender, setSelectedRender] = useState(null);
  const [screenCallouts, setScreenCallouts] = useState([]);

  // Active System Metadata
  const currentSystem = BIM_SYSTEMS.find(s => s.id === activeSystemId) || BIM_SYSTEMS[0];

  // 3D Canvas Refs
  const canvasContainerRef = useRef(null);
  const canvasMountRef = useRef(null);
  const sceneRef = useRef(null);
  const rendererRef = useRef(null);
  const cameraRef = useRef(null);
  const controlsRef = useRef(null);
  const modelGroupRef = useRef(null);
  const gridLinesGroupRef = useRef(null);
  const animationFrameRef = useRef(null);
  const targetCamRef = useRef(null);
  const waterMeshRef = useRef(null);
  const dirLightRef = useRef(null);
  const hemiLightRef = useRef(null);

  // Synchronized Refs for WebGL animation loop & callout projection
  const explodeSliderRef = useRef(explodeSlider);
  useEffect(() => {
    explodeSliderRef.current = explodeSlider;
  }, [explodeSlider]);

  const currentSystemRef = useRef(currentSystem);
  useEffect(() => {
    currentSystemRef.current = currentSystem;
  }, [currentSystem]);

  const autoRotateRef = useRef(autoRotate);
  useEffect(() => {
    autoRotateRef.current = autoRotate;
  }, [autoRotate]);

  const [showFurniture, setShowFurniture] = useState(true);

  // Materials Cache
  const materialsRef = useRef({});

  const initMaterials = useCallback(() => {
    materialsRef.current = createPodiumMaterials(THREE, bimVisualMode);
  }, [bimVisualMode]);


  // Build the 4-level Commercial Podium 3D BIM Model using the exact shared Commercial Podium generator
  const buildCommercialPodiumBimModel = useCallback(() => {
    if (!modelGroupRef.current || !gridLinesGroupRef.current || !materialsRef.current.concreteSlab) return;
    const group = modelGroupRef.current;
    const gridGroup = gridLinesGroupRef.current;

    while (group.children.length > 0) group.remove(group.children[0]);

    const podium = buildCommercialPodiumGroup({
      THREE,
      materials: materialsRef.current,
      explodeValue: explodeSlider,
      towerMode: bimVisualMode,
      showFurniture: showFurniture,
      waterMeshRef
    });
    group.add(podium);

    createGridExtensionLines(THREE, gridGroup, materialsRef.current, explodeSlider);
  }, [explodeSlider, bimVisualMode, showFurniture]);

  // Camera glide function
  const flyCameraToPreset = (camPreset, systemId) => {
    setActiveSystemId(systemId);
    if (!camPreset) return;
    if (camPreset.explode !== undefined) {
      setExplodeSlider(camPreset.explode);
    }
    targetCamRef.current = {
      pos: new THREE.Vector3(...camPreset.pos),
      target: new THREE.Vector3(...camPreset.target)
    };
  };

  const applyLightingMode = (mode) => {
    setLightingMode(mode);
    if (!dirLightRef.current || !hemiLightRef.current || !rendererRef.current) return;

    if (mode === 'day') {
      dirLightRef.current.color.setHex(0xffffff);
      dirLightRef.current.intensity = 2.4;
      dirLightRef.current.position.set(30, 45, 25);
      hemiLightRef.current.color.setHex(0xffffff);
      hemiLightRef.current.groundColor.setHex(0x1a202c);
      hemiLightRef.current.intensity = 1.1;
      rendererRef.current.setClearColor(0x070c18, 1);
    } else if (mode === 'golden') {
      dirLightRef.current.color.setHex(0xffa726);
      dirLightRef.current.intensity = 2.8;
      dirLightRef.current.position.set(45, 20, 25);
      hemiLightRef.current.color.setHex(0xffb74d);
      hemiLightRef.current.groundColor.setHex(0x271e16);
      hemiLightRef.current.intensity = 1.0;
      rendererRef.current.setClearColor(0x120e18, 1);
    } else if (mode === 'night') {
      dirLightRef.current.color.setHex(0x38bdf8);
      dirLightRef.current.intensity = 0.5;
      hemiLightRef.current.color.setHex(0x1e3a8a);
      hemiLightRef.current.groundColor.setHex(0x030712);
      hemiLightRef.current.intensity = 0.5;
      rendererRef.current.setClearColor(0x040710, 1);
    }
  };

  // Calculate 2D Screen Projections for BIM Anatomy Callout Pins
  const updateScreenCallouts = useCallback(() => {
    if (!cameraRef.current || !canvasContainerRef.current) return;
    const w = canvasContainerRef.current.clientWidth;
    const h = canvasContainerRef.current.clientHeight || 560;
    const currentSys = currentSystemRef.current;
    const curExplode = explodeSliderRef.current;

    const projected = (currentSys?.callouts || []).map((co, idx) => {
      let yAdjust = co.pos[1];
      if (curExplode > 0) {
        if (co.level === '+8,500 mm') yAdjust += 3 * curExplode * 12.0;
        else if (co.level === '+4,500 mm') yAdjust += 2 * curExplode * 12.0;
        else if (co.level === '0.00 mm') yAdjust += 1 * curExplode * 12.0;
      }
      const v = new THREE.Vector3(co.pos[0], yAdjust, co.pos[2]);
      v.project(cameraRef.current);
      const isVisible = v.z < 1.0;
      const x = (v.x * 0.5 + 0.5) * w;
      const y = (-(v.y * 0.5) + 0.5) * h;
      return { ...co, x, y, isVisible, idx };
    });
    setScreenCallouts(projected);
  }, []);

  // Initialize Three.js WebGL Scene (runs once on mount)
  useEffect(() => {
    if (!canvasContainerRef.current || !canvasMountRef.current) return;
    const width = canvasContainerRef.current.clientWidth;
    const height = canvasContainerRef.current.clientHeight || 560;

    const scene = new THREE.Scene();
    sceneRef.current = scene;

    const camera = new THREE.PerspectiveCamera(40, width / height, 0.1, 1000);
    camera.position.set(42, 36, 42);
    cameraRef.current = camera;

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: false, powerPreference: "high-performance" });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFShadowMap;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.15;
    renderer.setClearColor(0x070c18, 1);
    rendererRef.current = renderer;

    canvasMountRef.current.replaceChildren(renderer.domElement);

    const controls = new OrbitControls(camera, renderer.domElement);
    controls.enableDamping = true;
    controls.dampingFactor = 0.05;
    controls.maxPolarAngle = Math.PI / 2.05;
    controls.minDistance = 6;
    controls.maxDistance = 140;
    controls.target.set(0, 9.0, 0);
    controlsRef.current = controls;

    const hemiLight = new THREE.HemisphereLight(0xffffff, 0x1f2937, 1.1);
    scene.add(hemiLight);
    hemiLightRef.current = hemiLight;

    const dirLight = new THREE.DirectionalLight(0xffffff, 2.4);
    dirLight.position.set(30, 45, 25);
    dirLight.castShadow = true;
    dirLight.shadow.mapSize.width = 2048;
    dirLight.shadow.mapSize.height = 2048;
    scene.add(dirLight);
    dirLightRef.current = dirLight;

    initMaterials();

    createGroundPlotAndGrid(THREE, scene);

    const modelGroup = new THREE.Group();
    scene.add(modelGroup);
    modelGroupRef.current = modelGroup;

    const gridLinesGroup = new THREE.Group();
    scene.add(gridLinesGroup);
    gridLinesGroupRef.current = gridLinesGroup;

    buildCommercialPodiumBimModel();
    updateScreenCallouts();

    const onControlsChange = () => {
      updateScreenCallouts();
    };
    controls.addEventListener('change', onControlsChange);

    const startTime = performance.now();
    const animate = () => {
      animationFrameRef.current = requestAnimationFrame(animate);

      let needsCalloutUpdate = false;

      // Smooth camera interpolation
      if (targetCamRef.current && cameraRef.current && controlsRef.current) {
        cameraRef.current.position.lerp(targetCamRef.current.pos, 0.08);
        controlsRef.current.target.lerp(targetCamRef.current.target, 0.08);
        controlsRef.current.update();
        needsCalloutUpdate = true;
        if (cameraRef.current.position.distanceTo(targetCamRef.current.pos) < 0.1) {
          targetCamRef.current = null;
        }
      } else if (controlsRef.current) {
        controlsRef.current.update();
      }

      if (autoRotateRef.current && controlsRef.current) {
        controlsRef.current.autoRotate = true;
        controlsRef.current.autoRotateSpeed = 1.2;
        needsCalloutUpdate = true;
      } else if (controlsRef.current) {
        controlsRef.current.autoRotate = false;
      }

      // Water ripple pulse
      if (waterMeshRef.current) {
        const t = (performance.now() - startTime) * 0.001;
        waterMeshRef.current.position.y = 0.2 + Math.sin(t * 2.0) * 0.015;
      }

      if (needsCalloutUpdate) {
        updateScreenCallouts();
      }

      renderer.render(scene, camera);
    };

    animate();

    const handleResize = () => {
      if (!canvasContainerRef.current || !rendererRef.current || !cameraRef.current) return;
      const w = canvasContainerRef.current.clientWidth;
      const h = canvasContainerRef.current.clientHeight || 560;
      cameraRef.current.aspect = w / h;
      cameraRef.current.updateProjectionMatrix();
      rendererRef.current.setSize(w, h);
      updateScreenCallouts();
    };

    window.addEventListener('resize', handleResize);

    return () => {
      window.removeEventListener('resize', handleResize);
      controls.removeEventListener('change', onControlsChange);
      if (animationFrameRef.current) cancelAnimationFrame(animationFrameRef.current);
      if (canvasMountRef.current) canvasMountRef.current.replaceChildren();
      renderer.dispose();
    };
  }, [initMaterials, buildCommercialPodiumBimModel, updateScreenCallouts]);

  // Rebuild model when explode slider or materials/visual mode update
  useEffect(() => {
    initMaterials();
    buildCommercialPodiumBimModel();
    updateScreenCallouts();
  }, [initMaterials, buildCommercialPodiumBimModel, updateScreenCallouts, explodeSlider, bimVisualMode, showFurniture]);

  // Update callout projections when active system changes
  useEffect(() => {
    updateScreenCallouts();
  }, [activeSystemId, updateScreenCallouts]);

  return (
    <section className="gallery-section container">
      <div className="section-header">
        <div className="section-badge">BIM Anatomy & Photorealistic Presentation</div>
        <h2 className="section-title">
          Commercial Podium <span>3D BIM Anatomy & Visuals Studio</span>
        </h2>
        <p className="section-subtitle">
          Real-time 3D building visualizer engineered as an authentic BIM Anatomy Diagram with displacement sets, vertical grid lines, interactive callout pins, and photorealistic perspective renders.
        </p>
      </div>

      {/* ======================================================== */}
      {/* 1. INTERACTIVE 6-SYSTEM ANATOMY SELECTOR BAR */}
      {/* ======================================================== */}
      <div className="bim-systems-selector-bar glass">
        <span className="selector-title">Select BIM Subsystem:</span>
        <div className="systems-pills-row">
          {BIM_SYSTEMS.map(sys => (
            <button
              key={sys.id}
              className={`system-pill-btn ${activeSystemId === sys.id ? 'active' : ''}`}
              onClick={() => flyCameraToPreset(sys.camPreset, sys.id)}
            >
              {sys.id === 'exploded' && '📐 Exploded 3D Axonometric'}
              {sys.id === 'facade' && '🧱 Facade System (Jaali & Fins)'}
              {sys.id === 'basement' && '🚗 Basement Mobility & EV'}
              {sys.id === 'interior' && '☕ Cafe & Retail Interior'}
              {sys.id === 'commercial' && '🏙️ Commercial Street Frontage'}
              {sys.id === 'courtyard' && '🌿 Central Courtyard (12×15m)'}
            </button>
          ))}
        </div>
      </div>

      {/* ======================================================== */}
      {/* 2. REAL-TIME 3D BIM ANATOMY DIAGRAM VIEWPORT */}
      {/* ======================================================== */}
      <div className="real3d-studio-card glass highlight-border">
        {/* Studio Top Control Bar */}
        <div className="real3d-toolbar">
          <div className="toolbar-left">
            <span className="live-pill">● BIM ANATOMY DIAGRAM 3D</span>
            <span className="cam-view-tag">Subsystem: <strong>{currentSystem.title}</strong></span>
          </div>

          <div className="toolbar-right">
            {/* Diagram vs Realistic Shader Mode */}
            <div className="visual-mode-toggle">
              <button
                className={`mode-btn ${bimVisualMode === 'diagram' ? 'active' : ''}`}
                onClick={() => setBimVisualMode('diagram')}
                title="BIM Anatomy Diagram mode with high-contrast lines and callouts"
              >
                📐 Diagram
              </button>
              <button
                className={`mode-btn ${bimVisualMode === 'realistic' ? 'active' : ''}`}
                onClick={() => setBimVisualMode('realistic')}
                title="Photorealistic materials mode"
              >
                🎨 Realistic
              </button>
              <button
                className={`mode-btn ${bimVisualMode === 'structural' ? 'active' : ''}`}
                onClick={() => setBimVisualMode('structural')}
                title="Structural framing skeleton mode"
              >
                🦴 Skeleton
              </button>
              <button
                className={`mode-btn ${bimVisualMode === 'cutaway' ? 'active' : ''}`}
                onClick={() => setBimVisualMode('cutaway')}
                title="Translucent cutaway view exposing cores and interiors"
              >
                ✂️ Cutaway
              </button>
              <button
                className={`mode-btn ${bimVisualMode === 'xray' ? 'active' : ''}`}
                onClick={() => setBimVisualMode('xray')}
                title="X-Ray wireframe mode"
              >
                ⚡ X-Ray
              </button>
            </div>

            {/* Furniture & Interior Toggle */}
            <button
              className={`mode-btn ${showFurniture ? 'active' : ''}`}
              onClick={() => setShowFurniture(!showFurniture)}
              title="Toggle cars, dining sets, biophilic trees, and courtyard furniture"
            >
              {showFurniture ? '🪑 Furniture ON' : '🪑 Furniture OFF'}
            </button>

            {/* Lighting Studio */}
            <div className="lighting-toggle-group">
              <button 
                className={`light-btn ${lightingMode === 'day' ? 'active' : ''}`}
                onClick={() => applyLightingMode('day')}
                title="Crisp architectural noon daylight"
              >
                ☀️ Noon
              </button>
              <button 
                className={`light-btn ${lightingMode === 'golden' ? 'active' : ''}`}
                onClick={() => applyLightingMode('golden')}
                title="Warm 28° sunset grazing jaali facade"
              >
                🌅 Golden
              </button>
              <button 
                className={`light-btn ${lightingMode === 'night' ? 'active' : ''}`}
                onClick={() => applyLightingMode('night')}
                title="Evening glow with illuminated storefronts & EV docks"
              >
                🌙 Night
              </button>
            </div>

            {/* Turntable Auto-Rotate */}
            <button 
              className={`turntable-btn ${autoRotate ? 'active' : ''}`}
              onClick={() => setAutoRotate(!autoRotate)}
            >
              🔄 {autoRotate ? 'Stop' : '360°'}
            </button>
          </div>
        </div>

        {/* WebGL Canvas Viewport with Pinned 3D Callout Overlays */}
        <div className="real3d-canvas-wrap" ref={canvasContainerRef}>
          {/* Dedicated Mount Container for Three.js Canvas - isolated from React children */}
          <div 
            ref={canvasMountRef} 
            className="three-mount-canvas" 
            style={{ width: '100%', height: '100%', position: 'absolute', inset: 0, zIndex: 1 }} 
          />

          {/* Elevation Level Benchmark Markers (Left side) */}
          <div className="elevation-markers-overlay">
            <div className="elev-tag">
              <span className="elev-arrow">▼</span>
              <strong>+8,500 mm</strong>
              <small>Roof Terrace Garden</small>
            </div>
            <div className="elev-tag">
              <span className="elev-arrow">▼</span>
              <strong>+4,500 mm</strong>
              <small>First Floor Community & Gym</small>
            </div>
            <div className="elev-tag">
              <span className="elev-arrow">▼</span>
              <strong>±0.00 mm</strong>
              <small>Ground Retail & Courtyard</small>
            </div>
            <div className="elev-tag">
              <span className="elev-arrow">▼</span>
              <strong>-3,500 mm</strong>
              <small>Basement Parking & EV Hub</small>
            </div>
          </div>

          {/* 3D Pinned Anatomical Callouts (Calculated via Vector3.project) */}
          {screenCallouts.map((co) => {
            if (!co.isVisible) return null;
            return (
              <div 
                key={`co-${co.name}-${co.idx}`}
                className="pinned-3d-callout"
                style={{
                  left: `${co.x}px`,
                  top: `${co.y}px`
                }}
              >
                <div className="callout-dot"></div>
                <div className="callout-card-bubble">
                  <span className="co-badge">{co.level}</span>
                  <strong className="co-title">{co.name}</strong>
                  <span className="co-desc">{co.desc}</span>
                </div>
              </div>
            );
          })}

          {/* 3D Explosion Slider Overlay */}
          <div className="explosion-control-overlay">
            <label className="explosion-label">
              <span>BIM Layer Explosion:</span>
              <strong>{Math.round(explodeSlider * 100)}%</strong>
            </label>
            <input 
              type="range"
              min="0"
              max="1"
              step="0.01"
              value={explodeSlider}
              onChange={(e) => setExplodeSlider(parseFloat(e.target.value))}
              className="explosion-range"
            />
          </div>
        </div>

        {/* Viewport Footer Bar */}
        <div className="real3d-footer-bar">
          <div className="nav-hint">
            <span>🖱️ Left-Click: <strong>Orbit 360°</strong></span>
            <span>Right-Click: <strong>Pan</strong></span>
            <span>Scroll Wheel: <strong>Zoom In / Out</strong></span>
          </div>
          <div className="podium-specs-hint">
            <span>Grid: <strong>8,000 × 8,000 mm (A-E, 1-6)</strong> • Courtyard: <strong>12,000 × 15,000 mm</strong></span>
          </div>
        </div>
      </div>

      {/* ======================================================== */}
      {/* 3. PERSPECTIVES SHOWCASE WITH ONE-CLICK 3D FLY-TO */}
      {/* ======================================================== */}
      <div className="gallery-sub-header">
        <h3 className="sub-title">Photorealistic Perspectives & <span>Revit Render Sheets</span></h3>
        <p className="sub-desc">
          Click <strong>"🎮 Fly 3D Camera Here"</strong> on any perspective to smoothly animate the live 3D BIM Anatomy Diagram above to that exact vantage point.
        </p>
      </div>

      <div className="renders-grid">
        {BIM_SYSTEMS.map((system) => (
          <div 
            key={system.id} 
            className="render-card glass"
          >
            <div className="render-image-wrap" onClick={() => setSelectedRender(system)}>
              <img 
                src={system.image} 
                alt={system.title} 
                className="render-thumb-img"
                loading="lazy"
              />
              <div className="render-overlay">
                <span className="expand-hint">🔍 Inspect Revit Parameters</span>
              </div>
              <span className="render-badge">{system.badge}</span>
            </div>

            <div className="render-content">
              <span className="render-category">{system.category}</span>
              <h3 className="render-title">{system.title}</h3>
              <p className="render-desc">{system.desc}</p>
              
              <div className="render-meta-footer">
                <span className="meta-dim">📐 {system.dimensions}</span>
              </div>

              {/* Action Buttons */}
              <div className="card-actions-row">
                <button 
                  className="fly-cam-btn"
                  onClick={(e) => {
                    e.stopPropagation();
                    flyCameraToPreset(system.camPreset, system.id);
                    if (canvasContainerRef.current) {
                      canvasContainerRef.current.scrollIntoView({ behavior: 'smooth', block: 'center' });
                    }
                  }}
                >
                  🎮 Fly 3D Camera Here
                </button>
                <button 
                  className="inspect-render-btn"
                  onClick={() => setSelectedRender(system)}
                >
                  🔍 Inspect Details
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Fullscreen Modal Inspection */}
      {selectedRender && (
        <div className="modal-backdrop" onClick={() => setSelectedRender(null)}>
          <div className="render-modal glass" onClick={(e) => e.stopPropagation()}>
            <button className="modal-close-btn" onClick={() => setSelectedRender(null)}>✕</button>
            <div className="modal-image-col">
              <img src={selectedRender.image} alt={selectedRender.title} className="modal-big-img" />
            </div>
            <div className="modal-info-col">
              <span className="section-badge">{selectedRender.category}</span>
              <h2>{selectedRender.title}</h2>
              <div className="meta-spec-bar">
                <strong>Dimensions:</strong> {selectedRender.dimensions}
              </div>
              <p className="modal-desc-text">{selectedRender.desc}</p>
              
              <div className="modal-revit-box">
                <h4>Revit BIM Modeling & Rendering Parameters</h4>
                <p>{selectedRender.revitSpecs}</p>
              </div>

              <div className="modal-nbc-note">
                <strong>NBC 2016 Verification:</strong> Fully buildable specifications verified against NBC Part 3 (Development Control) and Part 4 (Life Safety).
              </div>

              <button 
                className="fly-cam-modal-btn"
                onClick={() => {
                  flyCameraToPreset(selectedRender.camPreset, selectedRender.id);
                  setSelectedRender(null);
                  if (canvasContainerRef.current) {
                    canvasContainerRef.current.scrollIntoView({ behavior: 'smooth', block: 'center' });
                  }
                }}
              >
                🎮 Launch in 3D BIM Anatomy Diagram
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
