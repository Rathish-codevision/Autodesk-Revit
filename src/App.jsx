import React, { useState } from 'react';
import Navbar from './components/Navbar';
import HeroSection from './components/HeroSection';
import Plan3DViewer from './components/Plan3DViewer';
import FloorPlansViewer from './components/FloorPlansViewer';
import ClimateCirculationDiagrams from './components/ClimateCirculationDiagrams';
import RenderedGallery from './components/RenderedGallery';
import NbcComplianceViewer from './components/NbcComplianceViewer';
import StructuralDetailingViewer from './components/StructuralDetailingViewer';
import CourtyardViewer from './components/CourtyardViewer';
import FacadeFormaViewer from './components/FacadeFormaViewer';
import ArchitecturalStack from './components/ArchitecturalStack';
import Footer from './components/Footer';
import './index.css';

function App() {
  const [activeTab, setActiveTab] = useState('overview');

  const scrollToSection = (tabId) => {
    setActiveTab(tabId);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="app-root">
      <Navbar 
        activeTab={activeTab} 
        setActiveTab={setActiveTab} 
      />

      <main className="main-content">
        {activeTab === 'overview' && (
          <>
            <HeroSection 
              onExploreStack={() => scrollToSection('podium3d')}
              onExploreStructural={() => scrollToSection('structural')}
              onExplore3DPlans={() => scrollToSection('plans')}
            />

            {/* Quick Navigation Cards across all Challenge Deliverables */}
            <section className="container challenge-hub-section">
              <div className="section-header">
                <div className="section-badge">Revit BIM Commercial Podium</div>
                <h2 className="section-title">Commercial Podium <span>Deliverables Interactive Hub</span></h2>
                <p className="section-subtitle">
                  Basement (-3,500 mm), Ground (0.00 mm), First (+4,500 mm), and Podium Roof (+8,500 mm). Click any deliverable below to inspect 3D models, architectural floor plans, climate simulations, and NBC verification.
                </p>
              </div>

              <div className="hub-cards-grid">
                <div className="hub-card glass highlight-border" onClick={() => scrollToSection('podium3d')}>
                  <div className="hub-card-icon">🏛️</div>
                  <h3>Commercial Podium in 3D</h3>
                  <p>Interactive 4-level BIM model (-3.5m to +8.5m): 8m grid columns, 300x600 beams, 1:8 ramp, EV bays, and layer explosion slider.</p>
                  <span className="hub-link highlight">Launch 3D Model →</span>
                </div>

                <div className="hub-card glass highlight-border" onClick={() => scrollToSection('plans')}>
                  <div className="hub-card-icon">📐</div>
                  <h3>Architectural Floor Plans</h3>
                  <p>Revit working drawings in mm: Basement parking, Ground retail & cafe, First floor community/gym, and Roof garden.</p>
                  <span className="hub-link highlight">View Floor Plans →</span>
                </div>

                <div className="hub-card glass highlight-border" onClick={() => scrollToSection('diagrams')}>
                  <div className="hub-card-icon">☀️</div>
                  <h3>Sun, Vent & Circulation Diagrams</h3>
                  <p>Interactive vector diagrams: Sun path solar shading, central courtyard chimney stack draft, and multi-tier traffic segregation.</p>
                  <span className="hub-link highlight">Inspect Diagrams →</span>
                </div>

                <div className="hub-card glass highlight-border" onClick={() => scrollToSection('renders')}>
                  <div className="hub-card-icon">🎨</div>
                  <h3>Commercial Activation & Renders</h3>
                  <p>High-resolution rendered views: Exterior street perspective & active retail frontage, central breathing courtyard, double-height cafe interior, and exploded axonometric layers.</p>
                  <span className="hub-link highlight">Inspect Visuals →</span>
                </div>

                <div className="hub-card glass highlight-border" onClick={() => scrollToSection('nbc')}>
                  <div className="hub-card-icon">📋</div>
                  <h3>NBC 2016 Statutory Audit</h3>
                  <p>Rigorous verification matrix checking travel distance (26.5m), 1,500mm stair flights (150/300mm), 21.8% EV, and 1:8 ramp slope.</p>
                  <span className="hub-link highlight">Verify NBC Rules →</span>
                </div>

                <div className="hub-card glass" onClick={() => scrollToSection('structural')}>
                  <div className="hub-card-icon">🏗️</div>
                  <h3>2D Structural Detailing</h3>
                  <p>Column C1 ductile ties (IS 13920), Beam B1 stirrups, Slab S1 rebar, multi-layer tile flooring finishes, and Bar Bending Schedule.</p>
                  <span className="hub-link">Inspect Rebar CAD →</span>
                </div>

                <div className="hub-card glass" onClick={() => scrollToSection('courtyard')}>
                  <div className="hub-card-icon">🌿</div>
                  <h3>Breathing Courtyard (12×15m)</h3>
                  <p>The defining architectural heart: open-to-sky lightwell, water mirror (-3.2°C cooling), native shade trees, and alfresco dining.</p>
                  <span className="hub-link">Explore Courtyard →</span>
                </div>

                <div className="hub-card glass" onClick={() => scrollToSection('facade')}>
                  <div className="hub-card-icon">🧱</div>
                  <h3>Facade & Forma Studies</h3>
                  <p>Orientation logic: 40% dense terracotta Jaali on West, 32° vertical aerofoil fins, green planter boxes, and solar heat reduction.</p>
                  <span className="hub-link">Simulate Shading →</span>
                </div>
              </div>
            </section>

            <Plan3DViewer />
            <FloorPlansViewer />
            <ClimateCirculationDiagrams />
            <RenderedGallery />
            <NbcComplianceViewer />
            <StructuralDetailingViewer />
            <CourtyardViewer />
            <FacadeFormaViewer />
            <ArchitecturalStack />
          </>
        )}

        {activeTab === 'podium3d' && <Plan3DViewer />}
        {activeTab === 'plans' && <FloorPlansViewer />}
        {activeTab === 'diagrams' && <ClimateCirculationDiagrams />}
        {activeTab === 'renders' && <RenderedGallery />}
        {activeTab === 'nbc' && <NbcComplianceViewer />}
        {activeTab === 'structural' && <StructuralDetailingViewer />}
        {activeTab === 'courtyard' && <CourtyardViewer />}
        {activeTab === 'facade' && <FacadeFormaViewer />}
      </main>

      <Footer onNavigate={scrollToSection} />
    </div>
  );
}

export default App;
