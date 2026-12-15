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