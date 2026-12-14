import './AcademyHome.css';

function AcademyHome({ onSelectPath, onNavigate }) {
  const paths = [
  {
    id: 'fire-builder',
    title: 'Fire Builder',
    description: 'Master fire Starting safely',
    icon: <img src="/fire.png" alt="Fire Builder" className="academy-card-icon-img" />,
  },
  {
    id: 'knot-guide',
    title: 'Knot Guide',
    description: 'Learn essential camping knot',
    icon: <img src="/knot.png" alt="Knot Guide" className="academy-card-icon-img" />,
  },
  {
    id: 'site-inspection',
    title: 'Site Inspection',
    description: 'Choose the perfect campsite',
    icon: <img src="/location.png" alt="Site Inspection" className="academy-card-icon-img" />,
  },
];
  return (
    <div className="academy-wrapper">
      {/* الشريط العلوي (Navbar) */}
      <header className="academy-navbar">
        <div className="academy-nav-container">
          {/* الشعار */}
          <div
            className="academy-logo"
            onClick={() => onNavigate && onNavigate('home')}
          >
            <svg className="academy-compass-svg" viewBox="0 0 44 44" fill="none">
              <circle cx="22" cy="22" r="16" stroke="#11521d" strokeWidth="2.5" />
              <circle cx="22" cy="22" r="19" stroke="#11521d" strokeWidth="1.2" strokeDasharray="3 3" />
              <polygon points="22,6 25,18 22,15" fill="#11521d" />
              <polygon points="22,6 19,18 22,15" fill="#2e7d32" />
              <polygon points="22,38 25,26 22,29" fill="#2e7d32" />
              <polygon points="22,38 19,26 22,29" fill="#11521d" />
              <polygon points="38,22 26,25 29,22" fill="#11521d" />
              <polygon points="38,22 26,19 29,22" fill="#2e7d32" />
              <polygon points="6,22 18,25 15,22" fill="#2e7d32" />
              <polygon points="6,22 18,19 15,22" fill="#11521d" />
              <circle cx="22" cy="22" r="2.5" fill="#ffffff" stroke="#11521d" strokeWidth="1.5" />
            </svg>
            <span className="academy-logo-text">WildCompass</span>
          </div>

          {/* روابط المنتصف */}
          <nav className="academy-nav-links">
            <button type="button" onClick={() => onNavigate && onNavigate('home')}>
              Home
            </button>
            <button type="button" onClick={() => onNavigate && onNavigate('shop')}>
              Shop All
            </button>
            <button type="button" onClick={() => onNavigate && onNavigate('budget')}>
              Budget planner
            </button>
            <button type="button" className="active">
              The Compass Academy
            </button>
          </nav>

          {/* أزرار اليمين */}
          <div className="academy-nav-actions">
            <button
              type="button"
              className="academy-mgmt-btn"
              onClick={() => onNavigate && onNavigate('management')}
            >
              Management
            </button>
            <button
              type="button"
              className="academy-profile-btn"
              aria-label="User Profile"
              onClick={() => onNavigate && onNavigate('login')}
            >
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#11521d" strokeWidth="1.8">
                <circle cx="12" cy="12" r="10" />
                <circle cx="12" cy="9" r="3" />
                <path d="M6.5 18.5c1.2-2.2 3.2-3.5 5.5-3.5s4.3 1.3 5.5 3.5" />
              </svg>
            </button>
          </div>
        </div>
      </header>

      {/* البنر الرئيسي (Hero Section) */}
      <section className="academy-hero">
        <img
          src="./public/academy-hero.png.png"
          alt="Scouts camping in the desert"
          className="academy-hero-img"
        />
        <div className="academy-hero-overlay">
          <div className="academy-hero-content">
            <h1>The Compass Academy</h1>
            <p>Let&apos;s Learn, Explore &amp; Camp Together!</p>
          </div>
        </div>
      </section>

      {/* قسم اختيار المسار (Choose Your Path) */}
      <main className="academy-main">
        <div className="academy-section-header">
          <h2>Choose Your Path</h2>
          <p>How do you want to explore</p>
        </div>

        <div className="academy-cards-grid">
          {paths.map((path) => (
            <div key={path.id} className="academy-path-card">
              <div className="academy-icon-circle">{path.icon}</div>
              <h3>{path.title}</h3>
              <p>{path.description}</p>
              <button
                type="button"
                className="academy-start-btn"
                onClick={() => {
                  if (onSelectPath) {
                    onSelectPath(path.id);
                  } else {
                    alert(`Opening ${path.title}...`);
                  }
                }}
              >
                <span>Start Learning</span>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                  <line x1="5" y1="12" x2="19" y2="12" />
                  <polyline points="12 5 19 12 12 19" />
                </svg>
              </button>
            </div>
          ))}
        </div>
      </main>
    </div>
  );
}

export default AcademyHome;