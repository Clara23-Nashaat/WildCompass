import arrowIcon from '../assets/arrow-right-green.svg';
import './CompassAcademyCard.css';

const DEFAULT_MODULES = [
  { name: 'Fire Builder', progress: 50 },
  { name: 'Knot Guide', progress: 100 },
  { name: 'Site Inspection', progress: 100 },
];

export default function CompassAcademyCard({
  modules = DEFAULT_MODULES,
  continueLabel = 'Continue : Fire Builder',
  onContinue,
}) {
  return (
    <div className="academy-card">
      <h3 className="card-title">Compass Academy</h3>

      <div className="academy-list">
        {modules.map((mod) => (
          <div className="academy-item" key={mod.name}>
            <span className="academy-name">{mod.name}</span>
            <div className="academy-bar-bg">
              <div
                className="academy-bar-fill"
                style={{ width: `${mod.progress}%` }}
              />
            </div>
            <span className="academy-percent">{mod.progress}%</span>
          </div>
        ))}
      </div>

      <button
        className="academy-continue-btn"
        type="button"
        onClick={onContinue}
      >
        {continueLabel}
        <img src={arrowIcon} alt="" className="academy-arrow-icon" />
      </button>
    </div>
  );
}