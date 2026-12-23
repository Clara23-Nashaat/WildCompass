import sunIcon from '../assets/icon-sun.svg';
import moonIcon from '../assets/icon-moon.svg';
import windIcon from '../assets/icon-wind.svg';
import rainIcon from '../assets/icon-rain.svg';
import './Weather.css';

export default function Weather({
  location = 'Fayoum',
  dayTemp = '27',
  nightTemp = '14',
  wind = '18 km/h',
  rain = '0 %',
  tip = 'Pack a thermal layer for night',
}) {
  return (
    <div className="weather-card">
      <h3 className="card-title">{location} Weather</h3>

      <div className="weather-metrics">
        <div className="weather-item">
          <img src={sunIcon} alt="Day" className="weather-icon weather-icon--sun" />
          <span className="weather-value">
            {dayTemp} <span className="weather-unit">C</span>
          </span>
          <span className="weather-label">Day</span>
        </div>

        <div className="weather-item">
          <img src={moonIcon} alt="Night" className="weather-icon weather-icon--moon" />
          <span className="weather-value">
            {nightTemp} <span className="weather-unit">C</span>
          </span>
          <span className="weather-label">Night</span>
        </div>

        <div className="weather-item">
          <img src={windIcon} alt="Wind" className="weather-icon weather-icon--wind" />
          <span className="weather-value">{wind}</span>
        </div>

        <div className="weather-item">
          <img src={rainIcon} alt="Rain" className="weather-icon weather-icon--rain" />
          <span className="weather-value">{rain}</span>
          <span className="weather-label">Rain</span>
        </div>
      </div>

      {tip && <div className="weather-tip">{tip}</div>}
    </div>
  );
}