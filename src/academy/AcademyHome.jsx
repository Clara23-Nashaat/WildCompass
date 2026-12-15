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
      <section className="academy-hero">
        <img
          src="/academy-hero.png.png"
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