import { useState } from "react";

function BudgetPlanner({ lang = "en", onNext }) {
  const [budget, setBudget] = useState(1500);
  const [tripType, setTripType] = useState("Desert");

  const tripOptions = [
    {
      key: "Mountain",
      en: "Mountain",
      ar: "جبل",
      image: "/images/mo.png"
    },
    {
      key: "Desert",
      en: "Desert",
      ar: "صحراء",
      image: "/images/des.png"
    },
    {
      key: "Beach",
      en: "Beach",
      ar: "شاطئ",
      image: "/images/bea.png"
    }
  ];

  const sliderPercent = ((budget - 500) / (3000 - 500)) * 100;

  return (
    <section className="wcf-budget-section">
      <h1 className="wcf-budget-page-title">
        {lang === "ar" ? "مخطط الميزانية" : "Budget Planner"}
      </h1>

      <div className="wcf-budget-hero">
        <img
          src="/images/banner.png"
          alt="Build Your Trip"
          className="wcf-budget-hero-bg"
        />
        <div className="wcf-budget-hero-overlay">
          <span className="wcf-budget-pill">
            <img
              src="/icons/compass.png"
              alt="Compass"
              className="wcf-budget-pill-icon"
            />
            {lang === "ar" ? "رحلة مغامرة" : "Adventure Trip"}
          </span>
          <h2>{lang === "ar" ? "صمم رحلتك" : "Build Your Trip"}</h2>
          <p>
            {lang === "ar"
              ? "صمم مغامرتك المثالية بما يناسب ميزانيتك وأسلوبك ومستوى خبرتك"
              : "Design your perfect adventure tailored to your budget, style, and experience level"}
          </p>
        </div>
      </div>

      <div className="wcf-budget-cards-grid">
        <div className="wcf-budget-card">
          <div className="wcf-budget-icon-circle">
            <img
              src="/icons/budget.png"
              alt="Budget"
              className="wcf-budget-card-icon"
            />
          </div>
          <h3>{lang === "ar" ? "الميزانية" : "Budget"}</h3>
          <div className="wcf-budget-value">
            {budget} {lang === "ar" ? "جنيه / يوم" : "LE / day"}
          </div>

          <div className="wcf-slider-wrap">
            <input
              type="range"
              min="500"
              max="3000"
              step="50"
              value={budget}
              onChange={(e) => setBudget(Number(e.target.value))}
              className="wcf-budget-slider"
              style={{
                background: `linear-gradient(to ${
                  lang === "ar" ? "left" : "right"
                }, #2e7d32 0%, #2e7d32 ${sliderPercent}%, #d9e5dc ${sliderPercent}%, #d9e5dc 100%)`
              }}
            />
            <div className="wcf-slider-limits">
              <span>{lang === "ar" ? "500 جنيه" : "500 LE"}</span>
              <span>{lang === "ar" ? "3000 جنيه" : "3000 LE"}</span>
            </div>
          </div>

          <p className="wcf-budget-card-hint">
            {lang === "ar" ? "اضبط ميزانيتك اليومية" : "Adjust your daily budget"}
          </p>
        </div>

        <div className="wcf-budget-card">
          <div className="wcf-budget-icon-circle">
            <img
              src="/icons/loc.png"
              alt="Trip Type"
              className="wcf-budget-card-icon"
            />
          </div>
          <h3>{lang === "ar" ? "نوع الرحلة" : "Trip Type"}</h3>

          <div className="wcf-trip-types-row">
            {tripOptions.map((option) => {
              const isSelected = tripType === option.key;
              return (
                <button
                  key={option.key}
                  type="button"
                  className={`wcf-trip-option ${isSelected ? "selected" : ""}`}
                  onClick={() => setTripType(option.key)}
                >
                  <div className="wcf-trip-img-wrap">
                    <img
                      src={option.image}
                      alt={lang === "ar" ? option.ar : option.en}
                    />
                    {isSelected && <span className="wcf-trip-check">✓</span>}
                  </div>
                  <span className="wcf-trip-label">
                    {lang === "ar" ? option.ar : option.en}
                  </span>
                  {isSelected && (
                    <span className="wcf-trip-selected-tag">
                      {lang === "ar" ? "مختار" : "Selected"}
                    </span>
                  )}
                </button>
              );
            })}
          </div>

          <p className="wcf-budget-card-hint">
            {lang === "ar" ? "اختر بيئة رحلتك" : "Select your trip environment"}
          </p>
        </div>
      </div>

      <div className="wcf-budget-actions">
        <button
          type="button"
          className="wcf-budget-next-btn"
          onClick={() => onNext && onNext({ budget, tripType })}
        >
          {lang === "ar" ? "التالي" : "Next"}
        </button>
      </div>
    </section>
  );
}

export default BudgetPlanner;