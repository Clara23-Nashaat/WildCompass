import React from 'react';
import './Navbar.css';
import logoImg from '../assets/logo.png';
import bellIcon from '../assets/bell.svg';
import userIcon from '../assets/user.svg';

function Navbar({
  activePage = 'home',
  onSelectNav,
  onNavigate,
  onOpenNotifications,
  onOpenProfile,
  onOpenManagement,
  onGoHome,
  cartCount = 0,
  searchQuery = '',
  onSearchChange,
  onOpenCart,
  lang = 'en',
  onToggleLang,
  darkMode = false,
  onToggleDarkMode
}) {
  const navItems = [
    { key: 'home', en: 'Home', ar: 'الرئيسية' },
    { key: 'shop', en: 'Shop All', ar: 'المتجر' },
    { key: 'budget', en: 'Budget Planner', ar: 'مخطط الميزانية' },
    { key: 'inspection', en: 'Site Inspection', ar: 'معاينة الموقع' },
    { key: 'academy', en: 'The Compass Academy', ar: 'أكاديمية الكشافة' },
    { key: 'management', en: 'Management', ar: 'إدارة الفريق' }
  ];

  const handleNavClick = (e, key) => {
    e.preventDefault();
    if (onNavigate) onNavigate(key);
    else if (onSelectNav) onSelectNav(key);
    if (key === 'home' && onGoHome) onGoHome();
    if (key === 'management' && onOpenManagement) onOpenManagement();
  };

  return (
    <nav
      className="navbar"
      style={{
        backgroundColor: darkMode ? '#161b18' : '#FFFFFF',
        borderBottomColor: darkMode ? '#2b332e' : '#E5E7EB'
      }}
    >
      <div
        className="nav-brand"
        onClick={(e) => handleNavClick(e, 'home')}
        style={{ cursor: 'pointer' }}
      >
        <img src={logoImg} alt="WildCompass Logo" className="nav-logo" />
        <span
          className="nav-title"
          style={{ color: darkMode ? '#6fd689' : '#285024' }}
        >
          WildCompass
        </span>
      </div>

      <ul className="nav-links">
        {navItems.map((item) => (
          <li key={item.key}>
            <a
              href={`#${item.key}`}
              className={activePage === item.key ? 'active' : ''}
              style={{
                color:
                  activePage === item.key
                    ? '#3A9E53'
                    : darkMode
                    ? '#f1f5f9'
                    : '#000000'
              }}
              onClick={(e) => handleNavClick(e, item.key)}
            >
              {lang === 'ar' ? item.ar : item.en}
            </a>
          </li>
        ))}
      </ul>

    <div className="nav-actions">
        {activePage === 'shop' && (
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => onSearchChange && onSearchChange(e.target.value)}
            placeholder={lang === 'ar' ? 'ابحث...' : 'Search...'}
            style={{
              padding: '8px 16px',
              borderRadius: '20px',
              border: '1px solid #d1d5db',
              fontSize: '14px',
              width: '360px',
              maxWidth: '100%'
            }}
          />
        )}
        <button
          type="button"
          className="icon-btn"
          onClick={onToggleLang}
          title="Switch Language"
          style={{
            fontWeight: 700,
            fontSize: '13px',
            padding: '5px 9px',
            borderRadius: '8px',
            border: '1px solid #d1d5db',
            color: darkMode ? '#fff' : '#1f2937'
          }}
        >
          {lang === 'en' ? 'عربي' : 'EN'}
        </button>

        <button
          type="button"
          className="icon-btn"
          onClick={onToggleDarkMode}
          title="Toggle Dark Mode"
          style={{ fontSize: '18px', padding: '4px' }}
        >
          {darkMode ? '☀️' : '🌙'}
        </button>

        <button
          type="button"
          className="icon-btn"
          aria-label="Shopping Cart"
          onClick={onOpenCart}
          style={{ position: 'relative', fontSize: '20px', padding: '4px' }}
        >
          🛒
          {cartCount > 0 && (
            <span
              style={{
                position: 'absolute',
                top: '-4px',
                right: '-6px',
                background: '#3A9E53',
                color: '#fff',
                fontSize: '11px',
                fontWeight: 700,
                borderRadius: '999px',
                padding: '1px 6px'
              }}
            >
              {cartCount}
            </span>
          )}
        </button>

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