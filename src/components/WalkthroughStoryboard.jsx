import React, { useState, useEffect } from 'react';
import { WALKTHROUGH_STORYBOARD } from '../data/projectData';

export default function WalkthroughStoryboard() {
  const [activeShot, setActiveShot] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [seconds, setSeconds] = useState(0);

  useEffect(() => {
    let interval = null;
    if (isPlaying) {
      interval = setInterval(() => {
        setSeconds((prev) => {
          if (prev >= 30) {
            setIsPlaying(false);
            return 0;
          }
          const nextSec = prev + 1;
          const shotIndex = Math.min(Math.floor(nextSec / 6), 4);
          setActiveShot(shotIndex);
          return nextSec;
        });
      }, 1000);
    } else {
      clearInterval(interval);
    }
    return () => clearInterval(interval);
  }, [isPlaying]);

  const selectShot = (idx) => {
    setActiveShot(idx);
    setSeconds(idx * 6);
  };

  const currentShot = WALKTHROUGH_STORYBOARD[activeShot];

  return (
    <section className="walkthrough-section container">
      <div className="section-header">
        <div className="section-badge">Visual Storytelling Deliverable</div>
        <h2 className="section-title">30-Second Walkthrough <span>Animation Storyboard</span></h2>
        <p className="section-subtitle">
          Cinematic camera path choreography planned for Autodesk Revit walkthrough generation. Showcases the pedestrian activation, central breathing lung, luxury residences, and solar crown.
        </p>
      </div>

      {/* Interactive Video Player Simulation */}
      <div className="video-player-card glass">
        <div className="player-viewport">
          <div className="player-bg-overlay"></div>
          
          {/* Dynamic Scene Visualizer */}
          <div className="scene-visual-frame">
            <div className="scene-shot-badge">SHOT {currentShot.shot} / 05 • {currentShot.timestamp}</div>
            <h3 className="scene-title-overlay">{currentShot.title}</h3>
            
            {/* Visual Schematic Diagram for the current shot */}
            <div className="scene-illustration">
              <svg viewBox="0 0 600 240" className="scene-svg">
                {activeShot === 0 && (
                  <g>
                    {/* Street shot */}
                    <rect width="600" height="240" fill="#080e1c" />
                    <line x1="0" y1="200" x2="600" y2="200" stroke="var(--cyan)" strokeWidth="3" />
                    {/* Building facade */}
                    <rect x="180" y="20" width="380" height="180" fill="rgba(212,175,55,0.15)" stroke="var(--accent)" strokeWidth="2" />
                    {/* Double height retail */}
                    <rect x="200" y="100" width="160" height="100" fill="rgba(0,229,255,0.2)" stroke="var(--cyan)" strokeWidth="1.5" />
                    {/* Pedestrians */}
                    <circle cx="80" cy="185" r="8" fill="#fff" />
                    <circle cx="120" cy="182" r="8" fill="#fff" />
                    {/* Camera icon */}
                    <path d="M 40 180 L 100 130" stroke="var(--cyan)" strokeWidth="2" strokeDasharray="4 2" />
                    <circle cx="40" cy="180" r="10" fill="var(--cyan)" />
                    <text x="40" y="155" fill="var(--cyan)" fontSize="10">Revit Camera Pos 1</text>
                  </g>
                )}

                {activeShot === 1 && (
                  <g>
                    {/* Courtyard entry */}
                    <rect width="600" height="240" fill="#061214" />
                    <ellipse cx="300" cy="160" rx="140" ry="40" fill="#00e5ff" opacity="0.3" stroke="#00e5ff" strokeWidth="2" />
                    <text x="300" y="165" textAnchor="middle" fill="#fff" fontSize="12" fontWeight="bold">REFLECTIVE WATER MIRROR</text>
                    {/* Sunlight beams */}
                    <polygon points="200,0 400,0 460,200 140,200" fill="rgba(255, 215, 0, 0.15)" />
                    {/* Green walls */}
                    <rect x="60" y="20" width="40" height="180" fill="#27ae60" opacity="0.7" />
                    <rect x="500" y="20" width="40" height="180" fill="#27ae60" opacity="0.7" />
                  </g>
                )}

                {activeShot === 2 && (
                  <g>
                    {/* Vertical Crane */}
                    <rect width="600" height="240" fill="#070a14" />
                    <line x1="300" y1="220" x2="300" y2="20" stroke="var(--cyan)" strokeWidth="3" strokeDasharray="6 3" />
                    {/* Stepped balconies */}
                    {[...Array(6)].map((_, i) => (
                      <g key={i}>
                        <rect x="100" y={30 + i * 30} width="80" height="20" fill="#1b382b" stroke="#2ecc71" strokeWidth="1" />
                        <rect x="420" y={30 + i * 30} width="80" height="20" fill="#1b382b" stroke="#2ecc71" strokeWidth="1" />
                      </g>
                    ))}
                    <text x="300" y="120" textAnchor="middle" fill="var(--accent)" fontSize="13" fontWeight="bold">VERTICAL ASCENT THROUGH STACK CHIMNEY</text>
                  </g>
                )}

                {activeShot === 3 && (
                  <g>
                    {/* 3BHK Interior */}
                    <rect width="600" height="240" fill="#0e111a" />
                    {/* Living Room */}
                    <rect x="80" y="40" width="320" height="160" fill="rgba(255,255,255,0.05)" stroke="var(--accent)" strokeWidth="1.5" />
                    {/* Sliding glass door */}
                    <line x1="400" y1="40" x2="400" y2="200" stroke="var(--cyan)" strokeWidth="3" />
                    {/* Balcony deck */}
                    <rect x="400" y="40" width="140" height="160" fill="rgba(46,204,113,0.2)" stroke="#2ecc71" strokeWidth="1.5" />
                    <text x="470" y="125" textAnchor="middle" fill="#2ecc71" fontSize="11" fontWeight="bold">1,800 mm Balcony</text>
                    <text x="240" y="125" textAnchor="middle" fill="#fff" fontSize="11">Open Concept 3BHK Living</text>
                  </g>
                )}

                {activeShot === 4 && (
                  <g>
                    {/* Rooftop Axonometric */}
                    <rect width="600" height="240" fill="#090d18" />
                    {/* Isometric tower outline */}
                    <polygon points="300,20 480,80 300,140 120,80" fill="rgba(212,175,55,0.2)" stroke="var(--accent)" strokeWidth="2" />
                    <polygon points="120,80 300,140 300,220 120,160" fill="rgba(0,229,255,0.15)" stroke="var(--cyan)" strokeWidth="1.5" />
                    <polygon points="480,80 300,140 300,220 480,160" fill="rgba(0,229,255,0.08)" stroke="var(--cyan)" strokeWidth="1.5" />
                    <text x="300" y="75" textAnchor="middle" fill="#fff" fontSize="11" fontWeight="bold">35 kWp SOLAR CANOPY</text>
                    <text x="300" y="190" textAnchor="middle" fill="var(--accent)" fontSize="12" fontWeight="bold">TOTAL B+G+9 COMPLETED REVIT BIM MODEL</text>
                  </g>
                )}
              </svg>
            </div>

            <div className="scene-tech-specs">
              <div className="spec-col">
                <span className="spec-lbl">Camera Trajectory:</span>
                <span className="spec-val">{currentShot.camera}</span>
              </div>
              <div className="spec-col">
                <span className="spec-lbl">Visual Focus:</span>
                <span className="spec-val">{currentShot.visuals}</span>
              </div>
              <div className="spec-col">
                <span className="spec-lbl">Revit BIM Source:</span>
                <span className="spec-val highlight">{currentShot.revitElement}</span>
              </div>
            </div>
          </div>

          {/* Timeline Scrubber Bar */}
          <div className="player-timeline-bar">
            <button 
              className="play-pause-btn"
              onClick={() => setIsPlaying(!isPlaying)}
            >
              {isPlaying ? '⏸ Pause' : '▶ Play Walkthrough'}
            </button>

            <div className="timeline-track-wrap">
              <div className="timeline-track">
                <div 
                  className="timeline-progress" 
                  style={{ width: `${(seconds / 30) * 100}%` }}
                ></div>
                {/* 5 Shot markers */}
                {[0, 6, 12, 18, 24].map((sec, i) => (
                  <div 
                    key={i} 
                    className={`shot-marker ${activeShot === i ? 'active' : ''}`}
                    style={{ left: `${(sec / 30) * 100}%` }}
                    onClick={() => selectShot(i)}
                  >
                    <span>Shot {i + 1}</span>
                  </div>
                ))}
              </div>
              <div className="timeline-timer">
                {String(Math.floor(seconds / 60)).padStart(2, '0')}:
                {String(seconds % 60).padStart(2, '0')} / 00:30 SEC
              </div>
            </div>
          </div>
        </div>

        {/* Shot Selection Cards */}
        <div className="shots-list-grid">
          {WALKTHROUGH_STORYBOARD.map((shot, idx) => (
            <div 
              key={idx}
              className={`shot-card glass ${activeShot === idx ? 'active' : ''}`}
              onClick={() => selectShot(idx)}
            >
              <div className="shot-card-header">
                <span className="shot-num">SHOT {shot.shot}</span>
                <span className="shot-time">{shot.timestamp}</span>
              </div>
              <h4>{shot.title}</h4>
              <p>{shot.visuals.slice(0, 85)}...</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
