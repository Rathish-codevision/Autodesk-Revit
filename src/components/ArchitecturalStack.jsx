import React, { useState } from 'react';
import { FLOORS_DATA } from '../data/projectData';

export default function ArchitecturalStack() {
  const [selectedFloor, setSelectedFloor] = useState(FLOORS_DATA[3]); // default to residential

  return (
    <section className="stack-section container">
      <div className="section-header">
        <div className="section-badge">Building Anatomy</div>
        <h2 className="section-title">Architectural <span>Stack & Level Breakdown</span></h2>
        <p className="section-subtitle">
          Explore the vertical programmatic hierarchy of LUMINA VERTEX. Each level is precision-modeled in Autodesk Revit with distinct structural grids, floor-to-floor heights, and functional allocations.
        </p>
      </div>

      <div className="stack-explorer-layout">
        {/* Vertical Tower Stack Selector (Interactive Elevator Spine) */}
        <div className="stack-spine glass">
          <div className="spine-title">B+G+9 ELEVATION SPINE</div>

          <div className="spine-floors-list">
            {/* Display from top to bottom (Roof down to B1) */}
            {[...FLOORS_DATA].reverse().map((floor) => {
              const isSelected = selectedFloor.id === floor.id;
              return (
                <div
                  key={floor.id}
                  className={`spine-card ${isSelected ? 'active' : ''}`}
                  onClick={() => setSelectedFloor(floor)}
                >
                  <div className="spine-level-badge">{floor.level}</div>
                  <div className="spine-floor-info">
                    <div className="spine-floor-title">{floor.title}</div>
                    <div className="spine-floor-category">{floor.category} • {floor.height}</div>
                  </div>
                  <div className="spine-arrow">→</div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Selected Floor Technical Detail Panel */}
        <div className="stack-detail-panel glass">
          <div className="detail-media-wrap">
            <div 
              className="detail-hero-banner"
              style={{ backgroundImage: `url(${selectedFloor.image})` }}
            >
              <div className="detail-hero-grad"></div>
              <div className="detail-hero-meta">
                <span className="detail-level-tag">{selectedFloor.level}</span>
                <h3>{selectedFloor.title}</h3>
                <span className="detail-cat-badge">{selectedFloor.category}</span>
              </div>
            </div>
          </div>

          <div className="detail-specs-content">
            <p className="detail-desc-text">{selectedFloor.desc}</p>

            <div className="detail-params-grid">
              <div className="param-card">
                <span className="p-lbl">Floor-to-Floor Height</span>
                <span className="p-val highlight">{selectedFloor.height}</span>
              </div>
              <div className="param-card">
                <span className="p-lbl">Built-Up Floor Area</span>
                <span className="p-val">{selectedFloor.area}</span>
              </div>
            </div>

            <h4 className="specs-subheading">Core Functional Specifications</h4>
            <div className="specs-list">
              {selectedFloor.specs.map((s, idx) => (
                <div key={idx} className="spec-row">
                  <span className="spec-name">{s.label}:</span>
                  <span className="spec-detail">{s.value}</span>
                </div>
              ))}
            </div>

            {/* Revit BIM Modeling Notes */}
            <div className="revit-modeling-box glass">
              <div className="rm-header">
                <span className="rm-icon">📐</span>
                <strong>Autodesk Revit Modeling Execution:</strong>
              </div>
              <p>{selectedFloor.revitDetails}</p>
            </div>

            {/* Floor Tags */}
            <div className="tags-row">
              {selectedFloor.tags.map((tag) => (
                <span key={tag} className="tag-pill">{tag}</span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
