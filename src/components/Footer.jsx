import React from 'react';

export default function Footer({ onNavigate }) {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleItemClick = (target) => {
    if (onNavigate) {
      onNavigate(target);
    }
  };

  return (
    <footer className="site-footer">
      <div className="container footer-inner">
        <div className="footer-top">
          <div className="footer-brand-col">
            <div className="footer-brand">
              <span className="footer-logo">LUMINA VERTEX</span>
              <span className="footer-tagline">Urban Mixed-Use Design Challenge • Autodesk Revit</span>
            </div>
            <p className="footer-desc">
              A nature-integrated, climate-responsive B+G+9 development centered around a 12m × 15m landscaped courtyard. Fully documented with BIM architectural 3D models and structural drawings in millimeter precision.
            </p>
          </div>

          <div className="footer-checklist-col">
            <h4>BIM Deliverables Checklist</h4>
            <div className="checklist-grid">
              <div className="chk-item clickable" onClick={() => handleItemClick('podium3d')} title="View 3D Architecture">
                <span className="chk-mark">✓</span> B+G+9 Total 11 Levels Architecture (34.1m H)
              </div>
              <div className="chk-item clickable" onClick={() => handleItemClick('podium3d')} title="View B1 Parking">
                <span className="chk-mark">✓</span> B1 Parking (55 Bays + 12 Fast EV Chargers)
              </div>
              <div className="chk-item clickable" onClick={() => handleItemClick('nbc')} title="View NBC Compliance Audit">
                <span className="chk-mark">✓</span> 3,600 mm Ramp (1:8 Slope, NBC Compliant)
              </div>
              <div className="chk-item clickable highlight-chk" onClick={() => handleItemClick('renders')} title="Inspect Commercial Activation Visuals">
                <span className="chk-mark">✓</span> Commercial Activation: Exterior Street Perspective & Active Retail Frontage
              </div>
              <div className="chk-item clickable" onClick={() => handleItemClick('renders')} title="View Commercial Atrium & Co-Working">
                <span className="chk-mark">✓</span> G+1 Commercial Atrium & Co-Working Hub
              </div>
              <div className="chk-item clickable" onClick={() => handleItemClick('plans')} title="View Residential Plans">
                <span className="chk-mark">✓</span> L2-L9 Residential (6 Units/Floor, Dual Balconies)
              </div>
              <div className="chk-item clickable" onClick={() => handleItemClick('courtyard')} title="View Central Courtyard">
                <span className="chk-mark">✓</span> 12m × 15m Central Stack Courtyard
              </div>
              <div className="chk-item clickable" onClick={() => handleItemClick('facade')} title="View Climate Facade & Jaali">
                <span className="chk-mark">✓</span> Climate-Responsive Jaali Facade & Planters
              </div>
              <div className="chk-item clickable" onClick={() => handleItemClick('nbc')} title="View NBC Dual Cores">
                <span className="chk-mark">✓</span> 2 Lifts + 2 Fire Escape Staircases (NBC Cores)
              </div>
              <div className="chk-item clickable" onClick={() => handleItemClick('structural')} title="View 2D Structural Detailing">
                <span className="chk-mark">✓</span> 2D Structural Detailing (Columns, Beams, Slabs, BBS)
              </div>
              <div className="chk-item clickable" onClick={() => handleItemClick('walkthrough')} title="View 30s Video Storyboard">
                <span className="chk-mark">✓</span> 30-Second Walkthrough Video Storyboard
              </div>
            </div>
          </div>
        </div>

        <div className="footer-bottom">
          <div className="footer-copy">
            © 2026 Mixed-Use Design Challenge Team • Developed exclusively in Autodesk Revit & Forma • No AI Generated Model Content.
          </div>
          <div className="footer-actions">
            <button className="scroll-top-btn" onClick={scrollToTop}>
              ↑ Back to Top
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
