import './KnotGuide.css';
function KnotGuide({ onBackToAcademy, onNavigate }) {
  const knots = [
    {
      id: 'overhand',
      title: 'Overhand Knot',
      steps: [
        { label: 'Step 1', image: '/step 1.svg' },
        { label: 'Step 2', image: '/step 2.svg' },
      ],
      description: 'Used to whip the end of a rope to prevent it from unravelling',
    },
    {
      id: 'double-overhand',
      title: 'Double Overhand Knot',
      steps: [
        { label: '', image: '/double overhand knot.svg' },
      ],
      description: 'Used to join two ropes of equal thickness',
    },
    {
      id: 'figure-eight',
      title: 'Finger-Eight Knot',
      steps: [
        { label: 'Step 1', image: '/f-step 1.svg' },
        { label: 'Step 2', image: '/f-step 2.svg' },
      ],
      description: "More secure than the Overhand Knot; named for it's figure-eight shape",
    },
    {
      id: 'bull-hitch',
      title: 'Bull Hitch Knot',
      steps: [
        { label: '', image: '/B1.svg' },
        { label: '', image: '/B2.svg' },
        { label: '', image: '/B3.svg' },
      ],
      description: 'Used to tie a rope to a post or pole, holds tight undet load',
    },
    {
      id: 'single-sliding',
      title: 'Single Sliding Knot',
      steps: [
        { label: '', image: '/SINGLE.svg' },
      ],
      description: 'Like the previous one, but easy and quick to untie',
    },
    {
      id: 'whipping',
      title: 'Whipping Knot',
      steps: [
        { label: 'Step 1', image: '/W1.svg' },
        { label: 'Step 2', image: '/W2.svg' },
      ],
      description: 'Used to whip the ends of a rope with twine or thread',
    },
    {
      id: 'fishermans',
      title: "Fisherman's Knot",
      steps: [
        { label: 'Step 1', image: '/F1.svg' },
        { label: 'Step 2', image: '/F2.svg' },
        { label: 'Step 3', image: '/F3.svg' },
      ],
      description:
        'Used to join two ropes under opposite pull, Fishermen use it because it is strong and easy to untie ewven when wet',
    },
    {
      id: 'double-single',
      title: 'Double Single Knot',
      steps: [
        { label: '', image: '/DOUBLE.svg' },
      ],
      description: 'Used to join two ropes of the same thickness',
    },
    {
      id: 'flat-knot',
      title: 'Flat Knot',
      layout: 'two-by-two',
      steps: [
        { label: 'Step 1', image: '/FLAT1.svg' },
        { label: 'Step 2', image: '/FLAT2.svg' },
        { label: 'Step 3', image: '/FLAT3.svg' },
        { label: 'Step 4', image: '/FLAT4.svg' },
      ],
      description:
        'Used to join two ropes of the same thickness, especially if you want to press a body under the knot',
    },
  ];
  return (
    <div className="kg-wrapper">
      <header className="kg-navbar">
        <div className="kg-nav-container">
          <div
            className="kg-logo"
            onClick={() =>
              onBackToAcademy ? onBackToAcademy() : onNavigate && onNavigate('academy')
            }
          >
            <svg className="kg-compass-svg" viewBox="0 0 44 44" fill="none">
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
            <span className="kg-logo-text">WildCompass</span>
          </div>
          <div className="kg-nav-actions">
            <button
              type="button"
              className="kg-profile-btn"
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
      <main className="kg-main">
        {onBackToAcademy && (
          <div className="kg-top-bar">
            <button
              type="button"
              className="kg-back-btn"
              onClick={onBackToAcademy}
            >
              ← The Compass Academy
            </button>
          </div>
        )}
        <h1 className="kg-title">Knot Guide</h1>
        <div className="kg-grid">
          {knots.map((knot) => (
            <div key={knot.id} className="kg-card">
              <h2 className="kg-card-title">{knot.title}</h2>
              <div
                className={`kg-steps-area ${
                  knot.layout === 'two-by-two' ? 'kg-steps-two-by-two' : ''
                }`}
              >
                {knot.steps.map((step, index) => (
                  <div key={index} className="kg-step-item">
                    <img
                      src={step.image}
                      alt={`${knot.title} ${step.label || `diagram ${index + 1}`}`}
                      className="kg-rope-img"
                    />
                    {step.label && (
                      <span className="kg-step-label">{step.label}</span>
                    )}
                  </div>
                ))}
              </div>
              <p className="kg-card-desc">{knot.description}</p>
            </div>
          ))}
        </div>
      </main>
    </div>
  );
}
export default KnotGuide;