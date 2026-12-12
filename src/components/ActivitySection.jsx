import React from 'react';
import flameIcon from '../assets/flame-icon.svg';
import listIcon from '../assets/list-icon.svg';
import leafIcon from '../assets/leaf-icon.svg';
import './ActivitySection.css';

const monthlyStats = [
  { id: 'may', month: 'May', height: 24, color: 'rgba(153, 153, 153, 0.3)' },
  { id: 'jun', month: 'Jun', height: 45, color: '#CBF0B8' },
  { id: 'jul', month: 'Jul', height: 60, color: '#86E67D' },
  { id: 'aug', month: 'Aug', height: 80, color: '#69C373' },
  { id: 'sep', month: 'Sep', height: 110, color: '#3CA750' },
  { id: 'oct', month: 'Oct', height: 135, color: '#157E31' },
];

const activities = [
  {
    id: 1,
    icon: flameIcon,
    iconClass: 'activity-icon-flame',
    title: 'Completed Knot Guide: Bowline Knot',
    time: 'Today, 9:12 AM',
  },
  {
    id: 2,
    icon: listIcon,
    iconClass: 'activity-icon-list',
    title: 'Updated My Equipment Inventory - added 5 items',
    time: 'Yesterday, 4:10 BM',
  },
  {
    id: 3,
    icon: leafIcon,
    iconClass: 'activity-icon-leaf',
    title: 'Finished Fire Builder tutorial',
    time: 'Oct 10, 2026',
  },
];

function ActivitySection() {
  return (
    <section className="activity-section">
      <div className="camping-stats-card">
        <div className="camping-stats-header">
          <h2 className="camping-stats-title">Camping Stats</h2>
          <p className="camping-stats-subtitle">Last 6 months activity</p>
          <div className="camping-legend">
            <span className="legend-dot" />
            <span className="legend-text">Nights camped</span>
          </div>
        </div>

        <div className="camping-chart">
          {monthlyStats.map((item) => (
            <div key={item.id} className="chart-column">
              <div className="chart-bar-area">
                <div
                  className="chart-bar"
                  style={{
                    height: `${item.height}px`,
                    backgroundColor: item.color,
                  }}
                />
              </div>
              <span className="chart-month">{item.month}</span>
            </div>
          ))}
        </div>
      </div>

      <div className="recent-activity-card">
        <h2 className="recent-activity-title">Recent Activity</h2>
        <div className="activity-list">
          {activities.map((act) => (
            <div key={act.id} className="activity-item">
              <div className="activity-icon-box">
                <img
                  src={act.icon}
                  alt={act.title}
                  className={`activity-icon ${act.iconClass}`}
                />
              </div>
              <div className="activity-details">
                <p className="activity-text">{act.title}</p>
                <span className="activity-time">{act.time}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default ActivitySection;