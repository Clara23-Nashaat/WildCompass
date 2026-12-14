import './SafeFireGuide.css';

function SafeFireGuide({ onBackToFireBuilder, onBackToAcademy, onNavigate }) {
  const steps = [
    {
      id: 1,
      title: '1- Collect Dry Firewood',
      image: '/wood.svg',
    },
    {
      id: 2,
      title: '2- Prepare a Safe Location',
      image: '/safe location.svg',
    },
    {
      id: 3,
      title: '3- Build the Fire Structure',
      image: '/fire structure.svg',
    },
    {
      id: 4,
      title: '4- Light the Fire Safely',
      image: '/light the fire.svg',
    },
  ];

  const tips = [
    {
      number: 1,
      text: "Choose dry, wood. Avoid green branches as they create smoke and don't catch well.",
    },
    {
      number: 2,
      text: 'Clear the area 3 meters around. Remove leaves and debris to create safe perimeter.',
    },
    {
      number: 3,
      text: 'Build a small teepee structure with kindling in the center for airflow.',
    },
  ];

  return (
    <div className="sfg-wrapper">
      <header className="sfg-navbar">
        <div className="sfg-nav-container">
          <div
            className="sfg-logo"
            onClick={() =>
              onBackToAcademy ? onBackToAcademy() : onNavigate && onNavigate('academy')
            }
          >
            <svg className="sfg-compass-svg" viewBox="0 0 44 44" fill="none">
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
            <span className="sfg-logo-text">WildCompass</span>
          </div>

          <div className="sfg-nav-actions">
            <button
              type="button"
              className="sfg-profile-btn"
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

      <main className="sfg-main">
        {onBackToFireBuilder && (
          <div className="sfg-top-bar">
            <button
              type="button"
              className="sfg-back-btn"
              onClick={onBackToFireBuilder}
            >
              ← Types Of Campfires
            </button>
          </div>
        )}

        <h1 className="sfg-title">How to Build Safe Fire</h1>

        <div className="sfg-banner-box">
          <img
            src="/fire pic.png"
            alt="Campfire in the desert at night"
            className="sfg-banner-img"
          />
        </div>

        <div className="sfg-steps-grid">
          {steps.map((step) => (
            <button
              key={step.id}
              type="button"
              className="sfg-step-card"
            >
              <div className="sfg-step-icon-ring">
                <img src={step.image} alt={step.title} className="sfg-step-icon-img" />
              </div>
              <span className="sfg-step-title">{step.title}</span>
            </button>
          ))}
        </div>

        <div className="sfg-tips-list">
          {tips.map((tip) => (
            <div key={tip.number} className="sfg-tip-row">
              <span className="sfg-tip-num">{tip.number}</span>
              <p className="sfg-tip-text">{tip.text}</p>
            </div>
          ))}
        </div>
      </main>
    </div>
  );
}

export default SafeFireGuide;