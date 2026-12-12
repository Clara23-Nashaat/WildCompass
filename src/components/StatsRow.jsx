import React from 'react';
import './StatsRow.css';
import tentIcon from '../assets/tent.svg';
import bootIcon from '../assets/boot.svg';
import walletIcon from '../assets/wallet.svg';

function StatsRow() {
  const stats = [
    {
      id: 1,
      icon: tentIcon,
      title: 'Total Trips',
      value: '12',
      subtext: '+2 This year',
    },
    {
      id: 2,
      icon: bootIcon,
      title: 'Days Camped',
      value: '34',
      subtext: '+3 This month',
    },
    {
      id: 3,
      icon: walletIcon,
      title: 'Budget Remaining',
      value: 'EGP 2,250',
      subtext: '',
    },
  ];

  return (
    <section className="stats-section">
      {stats.map((item, index) => (
        <div key={item.id} className={`stat-card stat-card-${index + 1}`}>
          <img src={item.icon} alt={item.title} className="stat-icon" />
          <h3 className="stat-title">{item.title}</h3>
          <p className="stat-value">{item.value}</p>
          {item.subtext && <span className="stat-subtext">{item.subtext}</span>}
        </div>
      ))}
    </section>
  );
}

export default StatsRow;