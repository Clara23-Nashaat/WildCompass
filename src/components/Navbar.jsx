 marina1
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

function Navbar({
  cartCount = 0,
  searchQuery = "",
  onSearchChange,
  onOpenCart,
  activeNav = "Home",
  onSelectNav,
  lang = "en",
  onToggleLang,
  darkMode = false,
  onToggleDarkMode
}) {
  const navItems = [
    { key: "Home", en: "Home", ar: "الرئيسية" },
    { key: "Shop All", en: "Shop All", ar: "المتجر" },
    { key: "Budget Planner", en: "Budget Planner", ar: "مخطط الميزانية" },
    { key: "The Compass Academy", en: "The Compass Academy", ar: "اكاديمية الكشافة" },
    { key: "Mangement", en: "Mangement", ar: "ادارة الفريق" }
  ];

  return (
    <header className="wcf-header">
      <nav className="wcf-green-bar" aria-label="Main Navigation">
        <span className="wcf-menu-bars" aria-hidden="true">
          ☰
        </span>
        <div className="wcf-nav-list">
          {navItems.map((item) => (
            <button
              key={item.key}
              type="button"
              className={`wcf-nav-btn ${activeNav === item.key ? "active" : ""}`}
              onClick={() => onSelectNav && onSelectNav(item.key)}
            >
              {lang === "ar" ? item.ar : item.en}
            </button>
          ))}
        </div>
      </nav>

      <div className="wcf-top-row">
        <div className="wcf-brand">
          <img
            src="/brand-logo/logo.svg"
            alt="WildCompass"
            className="wcf-logo"
          />
          <span className="wcf-brand-name">WildCompass</span>
        </div>

        <div className="wcf-search-box">
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            placeholder={
              lang === "ar"
                ? "ابحث عن خيام، أدوات..."
                : "Search for tents, tools..."
            }
          />
          <span className="wcf-search-icon" aria-hidden="true">
            <img src="/icons/search.png" alt="Search" className="wcf-icon-img" />
          </span>
        </div>

        <div className="wcf-top-actions">
          <button
            type="button"
            className="wcf-mini-btn"
            onClick={onToggleLang}
            title="Switch Language"
          >
            {lang === "en" ? "عربي" : "EN"}
          </button>

          <button
            type="button"
            className="wcf-mini-btn"
            onClick={onToggleDarkMode}
            title="Toggle Dark Mode"
          >
            {darkMode ? " ☀️" : "🌙"}
          </button>

          <button
            type="button"
            className="wcf-icon-btn"
            aria-label="Shopping Cart"
            onClick={onOpenCart}
          >
            <img src="/icons/cart.png" alt="Cart" className="wcf-icon-img" />
            {cartCount > 0 && <span className="wcf-cart-badge">{cartCount}</span>}
          </button>
          
          <button
            type="button"
            className="wcf-icon-btn"
            aria-label="User Profile"
          >
            <img src="/icons/user.png" alt="Profile" className="wcf-icon-img" />
          </button>
        </div>
      </div>
    </header>
 main
  );
}

export default Navbar;