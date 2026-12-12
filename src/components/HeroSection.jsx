import React from 'react';
import './HeroSection.css';
import starIcon from '../assets/star.svg';
import bannerBg from '../assets/banner-bg.png';

function HeroSection() {
  return (
    <section className="hero-section">
      <div className="greeting-row">
        <h1 className="greeting-title">Hello, Alex</h1>

        <div className="rating-badge">
          <img src={starIcon} alt="Star" className="rating-star" />
          <span className="rating-score">4.8</span>
          <span className="rating-reviews">120 Reviews</span>
        </div>
      </div>

      <p className="greeting-subtitle">
        Welcome back, Alex! Here&apos;s your camping overview for this week.
      </p>

      <div
        className="trip-banner"
        style={{ backgroundImage: `url(${bannerBg})` }}
      >
        <div className="banner-content">
          <h2 className="banner-title">Ready for your next adventure?</h2>
          <p className="banner-subtitle">
            You have an upcoming trip to Fayoum in 3 days
          </p>
          <span className="banner-date-tag">Upcoming trip: Oct 15, 2026</span>
        </div>

        <div className="banner-actions">
          <button type="button" className="btn-primary">
            View Trip Details
          </button>
          <button type="button" className="btn-secondary">
            Checklist
          </button>
        </div>
      </div>
    </section>
  );
}

export default HeroSection;