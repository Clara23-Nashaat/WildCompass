import React from 'react';
import './Navbar.css';
import logoImg from '../assets/logo.png';
import bellIcon from '../assets/bell.svg';
import userIcon from '../assets/user.svg';

function Navbar({
  activePage,
  onOpenNotifications,
  onOpenProfile,
  onOpenManagement,
  onGoHome,
}) {
  const isHomeActive =
    activePage === 'home' ||
    (!activePage &&
      activePage !== 'notifications' &&
      activePage !== 'profile' &&
      activePage !== 'management');

  return (
    <nav className="navbar">
      <div
        className="nav-brand"
        onClick={onGoHome}
        style={{ cursor: 'pointer' }}
      >
        <img src={logoImg} alt="WildCompass Logo" className="nav-logo" />
        <span className="nav-title">WildCompass</span>
      </div>

      <ul className="nav-links">
        <li>
          <a
            href="#home"
            className={isHomeActive ? 'active' : ''}
            onClick={(e) => {
              e.preventDefault();
              if (onGoHome) onGoHome();
            }}
          >
            Home
          </a>
        </li>
        <li>
          <a href="#shop">Shop All</a>
        </li>
        <li>
          <a href="#budget">Budget Planner</a>
        </li>
        <li>
          <a href="#academy">The Compass Academy</a>
        </li>
        <li>
          <a
            href="#management"
            className={activePage === 'management' ? 'active' : ''}
            onClick={(e) => {
              e.preventDefault();
              if (onOpenManagement) onOpenManagement();
            }}
          >
            Management
          </a>
        </li>
      </ul>

      <div className="nav-actions">
        <button
          type="button"
          className={`icon-btn bell-btn ${
            activePage === 'notifications' ? 'active' : ''
          }`}
          aria-label="Notifications"
          onClick={onOpenNotifications}
        >
          <img src={bellIcon} alt="Notifications" className="bell-icon" />
        </button>
        <button
          type="button"
          className={`icon-btn profile-btn ${
            activePage === 'profile' ? 'active' : ''
          }`}
          aria-label="Profile"
          onClick={onOpenProfile}
        >
          <img src={userIcon} alt="User Profile" className="user-icon" />
        </button>
      </div>
    </nav>
  );
}

export default Navbar;