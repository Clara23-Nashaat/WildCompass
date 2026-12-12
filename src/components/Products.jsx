import { useState } from "react";
import { HeartIcon } from "./Icons";

function Products({
  products,
  allProducts = [],
  onSelectProduct,
  onAddToCart,
  favorites = [],
  onToggleFavorite,
  userRatings = {},
  onRateProduct,
  lang = "en",
  selectedCategory = "All",
  onSelectCategory,
  sortBy = "Most Popular",
  onSortChange,
  sectionRef
}) {
  const [quantities, setQuantities] = useState({});

  const sourceList = allProducts.length ? allProducts : products;
  const visibleCategories = [
    "All",
    "Tents",
    "First Aid Kits",
    "Fire & Cooking",
    "Lighting",
    "Tools"
  ];

  const categoryLabels = {
    All: { en: "All", ar: "الكل" },
    Tents: { en: "Tents", ar: "خيام" },
    "First Aid Kits": { en: "First Aid Kits", ar: "حقائب إسعافات أولية" },
    "Fire & Cooking": { en: "Fire & Cooking", ar: "إشعال وطبخ" },
    Lighting: { en: "Lighting", ar: "إضاءة" },
    Tools: { en: "Tools", ar: "أدوات" }
  };

  const getQty = (productId) => quantities[productId] || 1;

  const updateQty = (productId, delta) => {
    setQuantities((prev) => {
      const current = prev[productId] || 1;
      const next = Math.max(1, current + delta);
      return { ...prev, [productId]: next };
    });
  };

  const renderCard = (product) => {
    const isFav = favorites.includes(product.id);
    const baseRating = Number(product.rating || 4.7);
    const baseCount = Number(product.reviewsCount || 50);
    const myRating = userRatings[product.id] || 0;
    const qty = getQty(product.id);

    const totalReviews = myRating > 0 ? baseCount + 1 : baseCount;
    const activeStars = myRating || Math.round(baseRating);

    const displayName =
      lang === "ar" && product.nameAr ? product.nameAr : product.name;

    const displaySubtitle =
      lang === "ar" && product.subtitleAr
        ? product.subtitleAr
        : product.subtitle;

    return (
      <div
        className="wcf-card"
        key={product.id}
        role="button"
        tabIndex={0}
        onClick={() => onSelectProduct && onSelectProduct(product)}
        onKeyDown={(e) => {
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            onSelectProduct && onSelectProduct(product);
          }
        }}
      >
        <button
          type="button"
          className={`wcf-heart-btn ${isFav ? "active" : ""}`}
          aria-label={lang === "ar" ? "إضافة للمفضلة" : "Add to Favorites"}
          onClick={(e) => {
            e.stopPropagation();
            onToggleFavorite && onToggleFavorite(product.id);
          }}
        >
          <HeartIcon filled={isFav} size={18} />
        </button>

        <div className="wcf-card-img-box">
          {product.image ? (
            <img
              src={product.image}
              alt={displayName}
              className="wcf-card-img"
            />
          ) : (
            <span>{lang === "ar" ? "صورة" : "Image"}</span>
          )}
        </div>

        <h3 className="wcf-card-title">{displayName}</h3>

        <div
          className="wcf-card-rating"
          onClick={(e) => e.stopPropagation()}
        >
          <div className="wcf-stars">
            {[1, 2, 3, 4, 5].map((star) => (
              <button
                key={star}
                type="button"
                className={`wcf-star ${star <= activeStars ? "filled" : ""}`}
                onClick={() => onRateProduct && onRateProduct(product.id, star)}
                title={
                  lang === "ar" ? `قيّم بـ ${star} من 5` : `Rate ${star} out of 5`
                }
              >
                ★
              </button>
            ))}
          </div>
          <span className="wcf-review-count">({totalReviews})</span>
        </div>

        <p className="wcf-card-price">{product.price}</p>

        {displaySubtitle && (
          <p className="wcf-card-desc">{displaySubtitle}</p>
        )}

        <span
          style={{
            display: "inline-block",
            fontSize: "12px",
            fontWeight: 600,
            color: "#3A9E53",
            marginTop: "6px",
            marginBottom: "10px",
            textDecoration: "underline",
            opacity: 0.85
          }}
        >
          {lang === "ar" ? "اضغط لعرض الوصف" : "Click to see description"}
        </span>

        <div
          onClick={(e) => e.stopPropagation()}
          style={{
            display: "flex",
            alignItems: "center",
            gap: "8px",
            marginTop: "auto",
            paddingTop: "8px",
            width: "100%"
          }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
              border: "1px solid rgba(128, 128, 128, 0.35)",
              borderRadius: "10px",
              overflow: "hidden",
              height: "36px",
              flexShrink: 0
            }}
          >
            <button
              type="button"
              onClick={() => updateQty(product.id, -1)}
              aria-label={lang === "ar" ? "تقليل الكمية" : "Decrease quantity"}
              style={{
                width: "28px",
                height: "100%",
                border: "none",
                background: "transparent",
                color: "inherit",
                fontWeight: 700,
                fontSize: "15px",
                cursor: "pointer"
              }}
            >
              -
            </button>

            <span
              style={{
                minWidth: "24px",
                textAlign: "center",
                fontSize: "13px",
                fontWeight: 700
              }}
            >
              {qty}
            </span>

            <button
              type="button"
              onClick={() => updateQty(product.id, 1)}
              aria-label={lang === "ar" ? "زيادة الكمية" : "Increase quantity"}
              style={{
                width: "28px",
                height: "100%",
                border: "none",
                background: "transparent",
                color: "inherit",
                fontWeight: 700,
                fontSize: "15px",
                cursor: "pointer"
              }}
            >
              +
            </button>
          </div>

          <button
            type="button"
            onClick={() => {
              onAddToCart && onAddToCart(product, qty);
              setQuantities((prev) => ({ ...prev, [product.id]: 1 }));
            }}
            style={{
              flex: 1,
              height: "36px",
              padding: "0 10px",
              borderRadius: "10px",
              border: "none",
              background: "#3A9E53",
              color: "#ffffff",
              fontSize: "12.5px",
              fontWeight: 700,
              cursor: "pointer",
              whiteSpace: "nowrap"
            }}
          >
            {lang === "ar" ? "أضف للسلة" : "Add to Cart"}
          </button>
        </div>
      </div>
    );
  };

  return (
    <section className="wcf-shop-section" ref={sectionRef} id="shop-collection">
      <div className="wcf-shop-head">
        <h1 className="wcf-shop-title">
          {lang === "ar" ? (
            <>
              تسوق <span>كل المنتجات</span>
            </>
          ) : (
            <>
              Shop <span>All Products</span>
            </>
          )}
        </h1>

        <div className="wcf-sort-box">
          <label htmlFor="wcf-sort-select">
            {lang === "ar" ? "ترتيب حسب:" : "Sort By:"}
          </label>
          <select
            id="wcf-sort-select"
            value={sortBy}
            onChange={(e) => onSortChange && onSortChange(e.target.value)}
          >
            <option value="Most Popular">
              {lang === "ar" ? "الأكثر شيوعًا" : "Most Popular"}
            </option>
            <option value="Price: Low to High">
              {lang === "ar"
                ? "السعر: من الأقل للأعلى"
                : "Price: Low to High"}
            </option>
            <option value="Price: High to Low">
              {lang === "ar"
                ? "السعر: من الأعلى للأقل"
                : "Price: High to Low"}
            </option>
          </select>
        </div>
      </div>

      <div className="wcf-pills-row">
        {visibleCategories.map((cat) => {
          const isSelected = selectedCategory === cat;
          const label = categoryLabels[cat]
            ? lang === "ar"
              ? categoryLabels[cat].ar
              : categoryLabels[cat].en
            : cat;

          return (
            <button
              key={cat}
              type="button"
              className={`wcf-cat-pill ${isSelected ? "active" : ""}`}
              onClick={() => onSelectCategory && onSelectCategory(cat)}
            >
              {label}
            </button>
          );
        })}
      </div>

      <div className="wcf-grid-4">{products.map(renderCard)}</div>

      {sourceList.length > 0 && products.length === 0 && (
        <p className="wcf-empty-msg">
          {lang === "ar"
            ? "لا توجد منتجات مطابقة للبحث أو الفئة."
            : "No products match your search or category."}
        </p>
      )}

      <div className="wcf-adventure-banner">
        <img
          src="/images/back.jpeg"
          alt="Gear Up for Your Next Adventure"
          className="wcf-adventure-bg"
        />
        <div className="wcf-adventure-overlay">
          <h2>
            {lang === "ar" ? (
              <>
                استعد لـ
                <br />
                مغامرتك القادمة
              </>
            ) : (
              <>
                Gear Up for
                <br />
                Your Next Adventure
              </>
            )}
          </h2>
          <p>
            {lang === "ar"
              ? "جودة. متانة. مغامرة."
              : "Quality. Durability. Adventure."}
          </p>
          <button
            type="button"
            className="wcf-back-home-banner-btn"
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          >
            {lang === "ar" ? "↑ ارجع للرئيسية" : "↑ Back to Home"}
          </button>
        </div>
      </div>

      <div className="wcf-features-bar">
        <div className="wcf-feature-item">
          <span className="wcf-feature-icon">🚚</span>
          <div>
            <strong>
              {lang === "ar" ? "شحن مجاني" : "Free Shipping"}
            </strong>
            <p>
              {lang === "ar"
                ? "للطلبات فوق 500 جنيه"
                : "On orders over 500 LE"}
            </p>
          </div>
        </div>

        <div className="wcf-feature-item">
          <span className="wcf-feature-icon">🛡</span>
          <div>
            <strong>
              {lang === "ar" ? "دفع آمن" : "Secure Payments"}
            </strong>
            <p>
              {lang === "ar" ? "بياناتك محمية" : "Your data is safe"}
            </p>
          </div>
        </div>

        <div className="wcf-feature-item">
          <span className="wcf-feature-icon">🎧</span>
          <div>
            <strong>
              {lang === "ar" ? "دعم 24/7" : "24/7 Support"}
            </strong>
            <p>
              {lang === "ar" ? "نحن هنا لمساعدتك" : "We're here to help"}
            </p>
          </div>
        </div>

        <div className="wcf-feature-item">
          <span className="wcf-feature-icon">↻</span>
          <div>
            <strong>
              {lang === "ar" ? "استرجاع سهل" : "Easy Returns"}
            </strong>
            <p>
              {lang === "ar" ? "بدون تعقيد" : "Hassle-free"}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Products;