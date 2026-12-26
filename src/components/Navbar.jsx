import React from 'react';

export default function Navbar({ activeTab, setActiveTab }) {
  const navItems = [
    { id: 'overview', label: 'Overview' },
    { id: 'podium3d', label: 'Commercial Podium 3D' },
    { id: 'plans', label: 'Floor Plans & Schedules' },
    { id: 'diagrams', label: 'Sun, Vent & Circulation' },
    { id: 'renders', label: 'Architectural Visuals' },
    { id: 'nbc', label: 'NBC Code Verification' },
    { id: 'structural', label: 'Structural Detailing' },
    { id: 'courtyard', label: 'Breathing Courtyard' },
    { id: 'facade', label: 'Facade System' },
  ];

  return (
    <header className="site-header">
      <div className="header-inner container">
        <div className="brand" onClick={() => setActiveTab('overview')}>
          <div className="brand-logo-mark">
            <svg width="28" height="28" viewBox="0 0 40 40" fill="none">
              <path d="M20 4L4 14V36L20 28L36 36V14L20 4Z" stroke="var(--accent)" strokeWidth="2.5" strokeLinejoin="round"/>
              <path d="M20 18L10 23V31L20 26L30 31V23L20 18Z" fill="var(--accent)" fillOpacity="0.25" stroke="var(--cyan)" strokeWidth="1.5"/>
              <path d="M20 4V28" stroke="var(--accent)" strokeWidth="2" strokeDasharray="2 2"/>
            </svg>
          </div>
          <div className="brand-text">
            <span className="brand-title">LUMINA VERTEX</span>
            <span className="brand-subtitle">Commercial Podium • Revit 3D BIM & NBC Hub</span>
          </div>
        </div>

        <nav className="main-nav">
          {navItems.map(item => (
            <button
              key={item.id}
              className={`nav-btn ${activeTab === item.id ? 'active' : ''}`}
              onClick={() => setActiveTab(item.id)}
            >
              {item.label}
            </button>
          ))}
        </nav>
      </div>
    </header>
  );
}
