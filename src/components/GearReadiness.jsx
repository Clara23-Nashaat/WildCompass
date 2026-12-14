import React from 'react';
import './GearReadiness.css';

function GearReadiness() {
  return (
    <section className="gear-readiness-section">
      <div className="gear-readiness-card">
        <h2 className="gear-readiness-title">Gear Readliness</h2>

        <p className="gear-readiness-status">
          Equipment inventory is 92% ready
        </p>

        <div className="gear-progress-row">
          <div className="gear-progress-track">
            <div className="gear-progress-fill" />
          </div>
          <span className="gear-progress-percent">92%</span>
        </div>

        <p className="gear-readiness-missing">
          Only missing: Portable Stove Fuel . First Aid Kit Restock
        </p>
      </div>
    </section>
  );
}

export default GearReadiness;