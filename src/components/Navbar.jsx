function Navbar({
  cartCount = 0,
  searchQuery = "",
  onSearchChange,
  onOpenCart,
  activeNav = "Home",
  onSelectNav,
  lang = "en",
  onToggleLang,
  darkMode = false,
  onToggleDarkMode
}) {
  const navItems = [
    { key: "Home", en: "Home", ar: "الرئيسية" },
    { key: "Shop All", en: "Shop All", ar: "المتجر" },
    { key: "Budget Planner", en: "Budget Planner", ar: "مخطط الميزانية" },
    { key: "The Compass Academy", en: "The Compass Academy", ar: "اكاديمية الكشافة" },
    { key: "Mangement", en: "Mangement", ar: "ادارة الفريق" }
  ];

  return (
    <header className="wcf-header">
      <nav className="wcf-green-bar" aria-label="Main Navigation">
        <span className="wcf-menu-bars" aria-hidden="true">
          ☰
        </span>
        <div className="wcf-nav-list">
          {navItems.map((item) => (
            <button
              key={item.key}
              type="button"
              className={`wcf-nav-btn ${activeNav === item.key ? "active" : ""}`}
              onClick={() => onSelectNav && onSelectNav(item.key)}
            >
              {lang === "ar" ? item.ar : item.en}
            </button>
          ))}
        </div>
      </nav>

      <div className="wcf-top-row">
        <div className="wcf-brand">
          <img
            src="/brand-logo/logo.svg"
            alt="WildCompass"
            className="wcf-logo"
          />
          <span className="wcf-brand-name">WildCompass</span>
        </div>

        <div className="wcf-search-box">
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            placeholder={
              lang === "ar"
                ? "ابحث عن خيام، أدوات..."
                : "Search for tents, tools..."
            }
          />
          <span className="wcf-search-icon" aria-hidden="true">
            <img src="/icons/search.png" alt="Search" className="wcf-icon-img" />
          </span>
        </div>

        <div className="wcf-top-actions">
          <button
            type="button"
            className="wcf-mini-btn"
            onClick={onToggleLang}
            title="Switch Language"
          >
            {lang === "en" ? "عربي" : "EN"}
          </button>

          <button
            type="button"
            className="wcf-mini-btn"
            onClick={onToggleDarkMode}
            title="Toggle Dark Mode"
          >
            {darkMode ? " ☀️" : "🌙"}
          </button>

          <button
            type="button"
            className="wcf-icon-btn"
            aria-label="Shopping Cart"
            onClick={onOpenCart}
          >
            <img src="/icons/cart.png" alt="Cart" className="wcf-icon-img" />
            {cartCount > 0 && <span className="wcf-cart-badge">{cartCount}</span>}
          </button>

          <button
            type="button"
            className="wcf-icon-btn"
            aria-label="User Profile"
          >
            <img src="/icons/user.png" alt="Profile" className="wcf-icon-img" />
          </button>
        </div>
      </div>
    </header>
  );
}

export default Navbar;