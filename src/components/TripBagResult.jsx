import { useMemo } from "react";

function getPriceNum(priceText) {
  return Number(String(priceText || "0").replace(/[^0-9.]/g, "")) || 0;
}

function buildRecommendedKit(allProducts, budget, tripType) {
  const numericBudget = Number(budget) || 1500;

  const tripPriorityMap = {
    Desert: [25, 31, 18, 24, 13, 2, 8, 20, 15],
    Mountain: [10, 20, 28, 24, 14, 12, 8, 30, 32],
    Beach: [1, 19, 16, 13, 23, 8, 31, 27, 5]
  };

  const priorityIds = tripPriorityMap[tripType] || tripPriorityMap.Desert;

  const sorted = [...allProducts].sort((a, b) => {
    const idxA = priorityIds.indexOf(a.id);
    const idxB = priorityIds.indexOf(b.id);
    const rankA = idxA === -1 ? 999 : idxA;
    const rankB = idxB === -1 ? 999 : idxB;
    return rankA - rankB;
  });

  const picked = [];
  let runningTotal = 0;

  for (const item of sorted) {
    const cost = getPriceNum(item.price);
    if (runningTotal + cost <= numericBudget) {
      picked.push(item);
      runningTotal += cost;
    }
  }

  if (picked.length === 0 && sorted.length > 0) {
    picked.push(sorted[0]);
  }

  return picked;
}

function TripBagResult({
  allProducts = [],
  planData = { budget: 1500, tripType: "Desert" },
  lang = "en",
  onBackToPlanner,
  onAddKitToCart,
  onSeeHowToPack
}) {
  const { budget = 1500, tripType = "Desert" } = planData;

  const kitItems = useMemo(
    () => buildRecommendedKit(allProducts, budget, tripType),
    [allProducts, budget, tripType]
  );

  const totalCost = useMemo(
    () => kitItems.reduce((sum, item) => sum + getPriceNum(item.price), 0),
    [kitItems]
  );

  const isOnBudget = totalCost <= Number(budget);

  const tripLabels = {
    Desert: { en: "Desert", ar: "صحراء" },
    Mountain: { en: "Mountain", ar: "جبل" },
    Beach: { en: "Beach", ar: "شاطئ" }
  };

  const displayTrip = tripLabels[tripType]
    ? lang === "ar"
      ? tripLabels[tripType].ar
      : tripLabels[tripType].en
    : tripType;

  return (
    <section className="wcf-bag-section">
      <div className="wcf-bag-layout">
        <div className="wcf-bag-main">
          <div className="wcf-bag-header-row">
            <h1 className="wcf-bag-title">
              {lang === "ar" ? (
                <>
                  ماذا في حقيبتك؟ <span>{kitItems.length} منتجات</span>
                </>
              ) : (
                <>
                  What&apos;s in your bag? <span>{kitItems.length} items</span>
                </>
              )}
            </h1>

            <button
              type="button"
              className="wcf-bag-edit-btn"
              onClick={onBackToPlanner}
            >
              {lang === "ar" ? "تعديل الميزانية" : "Edit Budget"}
            </button>
          </div>

          <div className="wcf-bag-badges">
            <span className="wcf-bag-badge budget">
              {lang === "ar" ? `ميزانية ${budget} جنيه` : `Budget ${budget} LE`}
            </span>
            <span className="wcf-bag-badge trip">{displayTrip}</span>
          </div>

          <div className="wcf-bag-grid">
            {kitItems.map((item) => {
              const name = lang === "ar" && item.nameAr ? item.nameAr : item.name;
              const subtitle =
                lang === "ar" && item.subtitleAr
                  ? item.subtitleAr
                  : item.subtitle || item.category;

              return (
                <div className="wcf-bag-card" key={item.id}>
                  <span className="wcf-bag-card-check">✓</span>

                  <div className="wcf-bag-card-img-box">
                    {item.image && (
                      <img src={item.image} alt={name} className="wcf-bag-card-img" />
                    )}
                  </div>

                  <h3 className="wcf-bag-card-title">{name}</h3>
                  <p className="wcf-bag-card-sub">{subtitle}</p>
                  <p className="wcf-bag-card-price">{item.price}</p>
                </div>
              );
            })}
          </div>
        </div>

        <aside className="wcf-kit-summary-card">
          <h2 className="wcf-kit-summary-title">
            ☰ {lang === "ar" ? "ملخص الحقيبة" : "Kit Summary"}
          </h2>

          <div className="wcf-kit-summary-list">
            {kitItems.map((item) => {
              const name = lang === "ar" && item.nameAr ? item.nameAr : item.name;
              return (
                <div className="wcf-kit-summary-row" key={item.id}>
                  <div className="wcf-kit-row-left">
                    {item.image && (
                      <img
                        src={item.image}
                        alt={name}
                        className="wcf-kit-row-thumb"
                      />
                    )}
                    <span className="wcf-kit-row-name">{name}</span>
                  </div>
                  <span className="wcf-kit-row-dots" aria-hidden="true" />
                  <span className="wcf-kit-row-price">{item.price}</span>
                </div>
              );
            })}
          </div>

          <div className="wcf-kit-total-box">
            <div className="wcf-kit-total-line">
              <strong>{lang === "ar" ? "الإجمالي" : "Total"}</strong>
              <strong>
                {totalCost} {lang === "ar" ? "جنيه" : "LE"}
              </strong>
            </div>

            <span
              className={`wcf-budget-status-pill ${
                isOnBudget ? "on-budget" : "over-budget"
              }`}
            >
              {isOnBudget
                ? lang === "ar"
                  ? "✓ ضمن الميزانية"
                  : "✓ On budget"
                : lang === "ar"
                ? "! أعلى من الميزانية"
                : "! Over budget"}
            </span>
          </div>

          <button
            type="button"
            className="wcf-kit-secondary-btn"
            onClick={() => onSeeHowToPack && onSeeHowToPack(kitItems)}
          >
            {lang === "ar" ? "كيف تحزم حقيبتك" : "See how to pack"}
          </button>

          <button
            type="button"
            className="wcf-kit-checkout-btn"
            onClick={() => onAddKitToCart && onAddKitToCart(kitItems)}
          >
            {lang === "ar" ? "إتمام الشراء" : "Checkout"}
          </button>
        </aside>
      </div>
    </section>
  );
}

export default TripBagResult;