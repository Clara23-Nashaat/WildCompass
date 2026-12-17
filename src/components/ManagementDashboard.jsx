import React from 'react';
import './ManagementDashboard.css';
import managementBanner from '../assets/management-banner.png';
import eventIcon from '../assets/mgmt-event-icon.svg';
import memberIcon from '../assets/mgmt-member-icon.svg';
import attendanceIcon from '../assets/mgmt-attendance-icon.svg';
import arrowRightIcon from '../assets/arrow-right-white.svg';

const managementCards = [
  {
    id: 'create-event',
    title: 'Create Event',
    description: 'Schedule new camps and trips',
    buttonText: 'Create Event',
    icon: eventIcon,
    iconWidth: 47,
    iconHeight: 50,
  },
  {
    id: 'add-member',
    title: 'Add Member',
    description: 'Register new scouts to troops',
    buttonText: 'Add Member',
    icon: memberIcon,
    iconWidth: 60,
    iconHeight: 60,
  },
  {
    id: 'alex-attendance',
    title: 'Alex Attendance',
    description: 'Track event participation',
    buttonText: 'Alex Attendance',
    icon: attendanceIcon,
    iconWidth: 63,
    iconHeight: 63,
  },
];

function ManagementDashboard({ onActionClick }) {
  return (
    <section className="mgmt-page">
      <div
        className="mgmt-hero"
        style={{ backgroundImage: `url(${managementBanner})` }}
      >
        <div className="mgmt-hero-content">
          <h1 className="mgmt-hero-title">Management Dashboard</h1>
          <p className="mgmt-hero-subtitle">Plan, Organize &amp; Lead</p>
        </div>
      </div>

      <div className="mgmt-body">
        <h2 className="mgmt-section-title">Management Dashboard</h2>
        <p className="mgmt-section-subtitle">Choose an administrative action</p>

        <div className="mgmt-cards-grid">
          {managementCards.map((card) => {
            const isCenteredBtn =
              card.id === 'create-event' || card.id === 'add-member';

            return (
              <div key={card.id} className="mgmt-card">
                <div className="mgmt-card-icon-circle">
                  <img
                    src={card.icon}
                    alt={card.title}
                    width={card.iconWidth}
                    height={card.iconHeight}
                    className="mgmt-card-icon"
                  />
                </div>

                <h3 className="mgmt-card-title">{card.title}</h3>
                <p className="mgmt-card-desc">{card.description}</p>

                <button
                  type="button"
                  className="mgmt-card-btn"
                  style={
                    isCenteredBtn
                      ? {
                          position: 'relative',
                          display: 'block',
                          padding: 0,
                        }
                      : undefined
                  }
                  onClick={() => {
                    if (onActionClick) onActionClick(card.id);
                  }}
                >
                  <span
                    className="mgmt-card-btn-text"
                    style={
                      isCenteredBtn
                        ? {
                            position: 'absolute',
                            left: '50%',
                            top: '50%',
                            transform: 'translate(-58%, -50%)',
                          }
                        : undefined
                    }
                  >
                    {card.buttonText}
                  </span>
                  <img
                    src={arrowRightIcon}
                    alt=""
                    width={42}
                    height={42}
                    className="mgmt-card-btn-arrow"
                    style={
                      isCenteredBtn
                        ? {
                            position: 'absolute',
                            right: '8px',
                            top: '50%',
                            transform: 'translateY(-50%)',
                          }
                        : undefined
                    }
                  />
                </button>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export default ManagementDashboard;