import './FireBuilder.css';

function FireBuilder({ onSelectFire, onBackToAcademy, onNavigate }) {
  const campfireTypes = [
    {
      id: 'log-cabin',
      title: 'Log cabin fire / Council Fire',
      image: '/Rectangle 1.svg',
    },
    {
      id: 'pyramid',
      title: 'Pyramid fire',
      image: '/Rectangle 2.svg',
    },
    {
      id: 'reflector',
      title: 'Reflector fire',
      image: '/Rectangle 3.svg',
    },
    {
      id: 'hunters',
      title: "Hunter's fire",
      image: '/Rectangle 4.svg',
    },
    {
      id: 'star',
      title: 'Star fire',
      image: '/Rectangle 5.svg',
    },
    {
      id: 'cross',
      title: 'Cross fire',
      image: '/Rectangle 6.svg',
    },
    {
      id: 'trench',
      title: 'Trench fire',
      image: '/Rectangle 7.svg',
    },
    {
      id: 'tripod',
      title: 'Tripod fire',
      image: '/Rectangle 8.svg',
    },
    {
      id: 'hanging',
      title: 'Hanging by rope and two sticks',
      image: '/Rectangle 9.svg',
    },
  ];

  return (
    <div className="fb-wrapper">
      <header className="fb-navbar">
        <div className="fb-nav-container">
          <div
            className="fb-logo"
            onClick={() =>
              onBackToAcademy ? onBackToAcademy() : onNavigate && onNavigate('academy')
            }
          >
            <svg className="fb-compass-svg" viewBox="0 0 44 44" fill="none">
              <circle cx="22" cy="22" r="16" stroke="#11521d" strokeWidth="2.5" />
              <circle
                cx="22"
                cy="22"
                r="19"
                stroke="#11521d"
                strokeWidth="1.2"
                strokeDasharray="3 3"
              />
              <polygon points="22,6 25,18 22,15" fill="#11521d" />
              <polygon points="22,6 19,18 22,15" fill="#2e7d32" />
              <polygon points="22,38 25,26 22,29" fill="#2e7d32" />
              <polygon points="22,38 19,26 22,29" fill="#11521d" />
              <polygon points="38,22 26,25 29,22" fill="#11521d" />
              <polygon points="38,22 26,19 29,22" fill="#2e7d32" />
              <polygon points="6,22 18,25 15,22" fill="#2e7d32" />
              <polygon points="6,22 18,19 15,22" fill="#11521d" />
              <circle
                cx="22"
                cy="22"
                r="2.5"
                fill="#ffffff"
                stroke="#11521d"
                strokeWidth="1.5"
              />
            </svg>
            <span className="fb-logo-text">WildCompass</span>
          </div>

          <nav className="fb-nav-links">
            <button type="button" onClick={() => onNavigate && onNavigate('home')}>
              Home
            </button>
            <button type="button" onClick={() => onNavigate && onNavigate('shop')}>
              Shop All
            </button>
            <button type="button" onClick={() => onNavigate && onNavigate('budget')}>
              Budget planner
            </button>
            <button
              type="button"
              className="active"
              onClick={() =>
                onBackToAcademy ? onBackToAcademy() : onNavigate && onNavigate('academy')
              }
            >
              The Compass Academy
            </button>
          </nav>

          <div className="fb-nav-actions">
            <button
              type="button"
              className="fb-mgmt-btn"
              onClick={() => onNavigate && onNavigate('management')}
            >
              Management
            </button>
            <button
              type="button"
              className="fb-profile-btn"
              aria-label="User Profile"
              onClick={() => onNavigate && onNavigate('login')}
            >
              <svg
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
                stroke="#11521d"
                strokeWidth="1.8"
              >
                <circle cx="12" cy="12" r="10" />
                <circle cx="12" cy="9" r="3" />
                <path d="M6.5 18.5c1.2-2.2 3.2-3.5 5.5-3.5s4.3 1.3 5.5 3.5" />
              </svg>
            </button>
          </div>
        </div>
      </header>

      <main className="fb-main">
        <h1 className="fb-title">Fire Builder</h1>
        <h2 className="fb-subtitle">Types Of Campfires</h2>

        <div className="fb-grid">
          {campfireTypes.map((item) => (
            <button
              key={item.id}
              type="button"
              className="fb-card"
              onClick={() => {
                if (onSelectFire) {
                  onSelectFire(item);
                } else {
                  alert(`Selected: ${item.title}`);
                }
              }}
            >
              <div className="fb-card-img-box">
                <img src={item.image} alt={item.title} className="fb-card-img" />
              </div>
              <span className="fb-card-label">{item.title}</span>
            </button>
          ))}
        </div>
      </main>
    </div>
  );
}

export default FireBuilder;