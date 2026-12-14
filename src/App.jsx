 academy-screens
import SafeFireGuide from './academy/SafeFireGuide';
import FireBuilder from './academy/FireBuilder';
import AcademyHome from './academy/academyHome';

 marina1
 main
import { useState } from 'react';
import Navbar from './components/Navbar';
import HeroSection from './components/HeroSection';
import StatsRow from './components/StatsRow';
import ActivitySection from './components/ActivitySection';
import GearReadiness from './components/GearReadiness';
import Notifications from './components/Notifications';
import Profile from './components/Profile';
import ManagementDashboard from './components/ManagementDashboard';
import CreateEvent from './components/CreateEvent';
import AddMember from './components/AddMember';
import AlexAttendance from './components/AlexAttendance';
import './App.css';

function App() {
 academy-screens
  const [screen, setScreen] = useState('academy');
  const [email, setEmail] = useState('');
  const [registeredUser, setRegisteredUser] = useState(null);
  const [selectedFire, setSelectedFire] = useState(null);
  if (screen === 'academy') {
    return (
      <AcademyHome
        onSelectPath={(pathId) => {
          if (pathId === 'fire-builder') {
            setScreen('fire-builder');
          } else {
            alert(`Selected path: ${pathId}`);
          }
        }}
        onNavigate={(target) => {
          if (target === 'login') setScreen('login');
        }}
      />
    );
  }
  if (screen === 'fire-builder') {
    return (
      <FireBuilder
        onBackToAcademy={() => setScreen('academy')}
        onSelectFire={(fireItem) => {
          setSelectedFire(fireItem);
          setScreen('safe-fire');
        }}
        onNavigate={(target) => {
          if (target === 'academy') setScreen('academy');
          if (target === 'login') setScreen('login');
        }}
      />
    );
  }
  if (screen === 'safe-fire') {
    return (
      <SafeFireGuide
        selectedFire={selectedFire}
        onBackToFireBuilder={() => setScreen('fire-builder')}
        onBackToAcademy={() => setScreen('academy')}
        onNavigate={(target) => {
          if (target === 'login') setScreen('login');
        }}
      />
    );
  }
  if (screen === 'signup') {
    return (
      <SignUpScreen
        onSwitchToLogin={() => setScreen('login')}
        onAccountCreated={(userData) => {
          setRegisteredUser(userData);
          setEmail(userData.email);
          setScreen('login');
        }}

  const [activePage, setActivePage] = useState('home');
  const [previousPage, setPreviousPage] = useState('management');

  const openCreateEventFrom = (sourcePage) => {
    setPreviousPage(sourcePage);
    setActivePage('create-event');
  };

  const openAddMemberFrom = (sourcePage) => {
    setPreviousPage(sourcePage);
    setActivePage('add-member');
  };

  const openAlexAttendanceFrom = (sourcePage) => {
    setPreviousPage(sourcePage);
    setActivePage('alex-attendance');
  };

  const handleManagementAction = (actionId) => {
    if (actionId === 'create-event') {
      openCreateEventFrom('management');
    } else if (actionId === 'add-member' || actionId === 'addMember') {
      openAddMemberFrom('management');
    } else if (actionId === 'alex-attendance' || actionId === 'alexAttendance') {
      openAlexAttendanceFrom('management');
    } else {
      console.log('Selected management action:', actionId);
    }
  };

  return (
    <div className="app-container">
      <Navbar
        activePage={activePage}
        onOpenNotifications={() => setActivePage('notifications')}
        onOpenProfile={() => setActivePage('profile')}
        onOpenManagement={() => setActivePage('management')}
        onGoHome={() => setActivePage('home')}
 main
      />

      {activePage === 'notifications' ? (
        <Notifications />
      ) : activePage === 'profile' ? (
        <Profile
          onLogout={() => setActivePage('home')}
          onCreateEvent={() => openCreateEventFrom('profile')}
          onAddMember={() => openAddMemberFrom('profile')}
          onTakeAttendance={() => openAlexAttendanceFrom('profile')}
        />
      ) : activePage === 'management' ? (
        <ManagementDashboard onActionClick={handleManagementAction} />
      ) : activePage === 'create-event' ? (
        <CreateEvent
          onBack={() => setActivePage(previousPage)}
        />
      ) : activePage === 'add-member' ? (
        <AddMember
          onBack={() => setActivePage(previousPage)}
        />
      ) : activePage === 'alex-attendance' ? (
        <AlexAttendance
          onBack={() => setActivePage(previousPage)}
        />
      ) : (
        <>
          <HeroSection />
          <main className="dashboard-content">
            <StatsRow />
            <ActivitySection />
            <GearReadiness />
          </main>
        </>
import { useState, useRef } from "react";
import "./App.css";
import Navbar from "./components/Navbar";
import Products from "./components/Products";
import CartDrawer from "./components/CartDrawer";
import BudgetPlanner from "./components/BudgetPlanner";
import TripBagResult from "./components/TripBagResult";
const initialProducts = [
  {
    id: 1,
    name: "Family Dome Tent 10_Person",
    nameAr: "خيمة عائلية قبة لـ 10 أشخاص",
    category: "Tents",
    price: "1250 LE",
    image: "/images/1.png",
    rating: 4.9,
    reviewsCount: 45
  },
  {
    id: 2,
    name: "Firewood Bundle + FireLighters",
    nameAr: "حزمة حطب + مكعبات إشعال",
    category: "Fire & Cooking",
    price: "140 LE",
    image: "/images/2.png",
    rating: 4.7,
    reviewsCount: 28
  },
  {
    id: 3,
    name: "Heavy Duty Camping Mallet",
    nameAr: "مطرقة تخييم شديدة التحمل",
    category: "Tools",
    price: "150 LE",
    image: "/images/3.png",
    rating: 4.8,
    reviewsCount: 33
  },
  {
    id: 4,
    name: "Tent Pegs Set 12 Pcs",
    nameAr: "طقم أوتاد خيمة 12 قطعة",
    category: "Tools",
    price: "150 LE",
    image: "/images/4.png",
    rating: 4.6,
    reviewsCount: 19
  },
  {
    id: 5,
    name: "Small First Aid Kit Bag",
    nameAr: "حقيبة إسعافات أولية صغيرة",
    category: "First Aid Kits",
    price: "150 LE",
    image: "/images/5.png",
    rating: 4.8,
    reviewsCount: 41
  },
  {
    id: 6,
    name: "Medium First Aid Kit Bag",
    nameAr: "حقيبة إسعافات أولية متوسطة",
    category: "First Aid Kits",
    price: "300 LE",
    image: "/images/6.png",
    rating: 4.9,
    reviewsCount: 52
  },
  {
    id: 7,
    name: "Large Family First Aid Kit Bag",
    nameAr: "حقيبة إسعافات أولية عائلية كبيرة",
    category: "First Aid Kits",
    price: "500 LE",
    image: "/images/7.png",
    rating: 5.0,
    reviewsCount: 64
  },
  {
    id: 8,
    name: "Camping Lantern",
    nameAr: "فانوس تخييم LED",
    category: "Lighting",
    price: "130 LE",
    image: "/images/8.png",
    rating: 4.7,
    reviewsCount: 36
  },
  {
    id: 9,
    name: "Trap Poles Set 2 Pcs",
    nameAr: "طقم أعمدة تلسكوبية 2 قطعة",
    category: "Tools",
    price: "250 LE",
    image: "/images/9.png",
    rating: 4.6,
    reviewsCount: 17
  },
  {
    id: 10,
    name: "Family Dome Tent 5-Person",
    nameAr: "خيمة عائلية قبة لـ 5 أشخاص",
    category: "Tents",
    price: "850 LE",
    image: "/images/10.png",
    rating: 4.8,
    reviewsCount: 39
  },
  {
    id: 11,
    name: "Reflective Guy Lines",
    nameAr: "حبال تثبيت عاكسة للضوء",
    category: "Tools",
    price: "95 LE",
    image: "/images/11.png",
    rating: 4.5,
    reviewsCount: 14
  },
  {
    id: 12,
    name: "Natural Firewood Bundle",
    nameAr: "حزمة حطب طبيعي",
    category: "Fire & Cooking",
    price: "80 LE",
    image: "/images/12.png",
    rating: 4.7,
    reviewsCount: 23
  },
  {
    id: 13,
    name: "Cooking Pot Set",
    nameAr: "طقم أواني طهي",
    category: "Fire & Cooking",
    price: "180 LE",
    image: "/images/13.png",
    rating: 4.6,
    reviewsCount: 21
  },
  {
    id: 14,
    name: "Non_Stick Cookset",
    nameAr: "طقم طهي غير لاصق",
    category: "Fire & Cooking",
    price: "550 LE",
    image: "/images/14.png",
    rating: 4.9,
    reviewsCount: 48
  },
  {
    id: 15,
    name: "Ground Sheet",
    nameAr: "مفرش أرضي",
    category: "Tools",
    price: "100 LE",
    image: "/images/15.png",
    rating: 4.6,
    reviewsCount: 26
  },
  {
    id: 16,
    name: "Ground Sheet Large",
    nameAr: "مفرش أرضي كبير",
    category: "Tools",
    price: "200 LE",
    image: "/images/16.png",
    rating: 4.8,
    reviewsCount: 30
  },
  {
    id: 17,
    name: "Round Wooden Pole",
    nameAr: "عمود خشبي دائري",
    category: "Tools",
    price: "130 LE",
    image: "/images/17.png",
    rating: 4.6,
    reviewsCount: 18
  },
  {
    id: 18,
    name: "Ground Trap Sheet",
    nameAr: "مشمع أرضي مقاوم للماء",
    category: "Tents",
    price: "180 LE",
    image: "/images/18.png",
    rating: 4.8,
    reviewsCount: 31
  },
  {
    id: 19,
    name: "Summer Sleeping Bag",
    nameAr: "حقيبة نوم صيفية",
    category: "Sleeping",
    price: "450 LE",
    image: "/images/19.png",
    rating: 4.7,
    reviewsCount: 24
  },
  {
    id: 20,
    name: "Winter Sleeping Bag",
    nameAr: "حقيبة نوم شتوية",
    category: "Sleeping",
    price: "750 LE",
    image: "/images/20.png",
    rating: 4.9,
    reviewsCount: 42
  },
  {
    id: 21,
    name: "Wood Nails 4cm",
    nameAr: "مسامير خشب 4 سم",
    category: "Tools",
    price: "45 LE",
    image: "/images/21.png",
    rating: 4.5,
    reviewsCount: 12
  },
  {
    id: 22,
    name: "Heavy Nails 6cm",
    nameAr: "مسامير ثقيلة 6 سم",
    category: "Tools",
    price: "65 LE",
    image: "/images/22.png",
    rating: 4.6,
    reviewsCount: 15
  },
  {
    id: 23,
    name: "Folding Grill Rack",
    nameAr: "شبكة شواء قابلة للطي",
    category: "Fire & Cooking",
    price: "250 LE",
    image: "/images/23.png",
    rating: 4.8,
    reviewsCount: 29
  },
  {
    id: 24,
    name: "Fire Starter Kit",
    nameAr: "طقم إشعال النار",
    category: "Fire & Cooking",
    price: "120 LE",
    image: "/images/24.png",
    rating: 4.9,
    reviewsCount: 37
  },
  {
    id: 25,
    name: "Desert Pro Tent",
    nameAr: "خيمة ديزرت برو",
    category: "Tents",
    price: "550 LE",
    image: "/images/25.png",
    rating: 4.8,
    reviewsCount: 27
  },
  {
    id: 26,
    name: "Charcoal Bag 3Kg",
    nameAr: "شيكارة فحم 3 كجم",
    category: "Fire & Cooking",
    price: "75 LE",
    image: "/images/26.png",
    rating: 4.7,
    reviewsCount: 21
  },
  {
    id: 27,
    name: "Firelighter Cubes 32Pcs",
    nameAr: "مكعبات إشعال 32 قطعة",
    category: "Fire & Cooking",
    price: "55 LE",
    image: "/images/27.png",
    rating: 4.6,
    reviewsCount: 19
  },
  {
    id: 28,
    name: "Camp Hatchet wood Handle",
    nameAr: "فأس تخييم بمقبض خشبي",
    category: "Tools",
    price: "200 LE",
    image: "/images/28.png",
    rating: 4.9,
    reviewsCount: 34
  },
  {
    id: 29,
    name: "Green Laser Pointer For Stars",
    nameAr: "مؤشر ليزر أخضر للنجوم",
    category: "Gear",
    price: "150 LE",
    image: "/images/29.png",
    rating: 4.7,
    reviewsCount: 16
  },
  {
    id: 30,
    name: "Scout Metal Whistle With Lanyard",
    nameAr: "صافرة كشافة معدنية بحبل",
    category: "Gear",
    price: "35 LE",
    image: "/images/30.png",
    rating: 4.8,
    reviewsCount: 22
  },
  {
    id: 31,
    name: "Portable Folding Chair",
    nameAr: "كرسي قابل للطي محمول",
    category: "Gear",
    price: "200 LE",
    image: "/images/31.png",
    rating: 4.7,
    reviewsCount: 25
  },
  {
    id: 32,
    name: "Scout Rope 10m White",
    nameAr: "حبل كشافة أبيض 10 متر",
    category: "Tools",
    price: "90 LE",
    image: "/images/32.png",
    rating: 4.8,
    reviewsCount: 20
  }
];

function getNumericPrice(priceText) {
  return Number(priceText.replace(/[^0-9.]/g, ""));
}

function App() {
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [sortBy, setSortBy] = useState("Most Popular");
  const [searchQuery, setSearchQuery] = useState("");
  const [cartItems, setCartItems] = useState([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [toastMessage, setToastMessage] = useState("");
  const [toastType, setToastType] = useState("success");
  const [activeNav, setActiveNav] = useState("Shop All");
  const [lang, setLang] = useState("en");
  const [darkMode, setDarkMode] = useState(false);
  const [favorites, setFavorites] = useState([]);
  const [userRatings, setUserRatings] = useState({});
  const [priceMax, setPriceMax] = useState(2000);
  const [minRating, setMinRating] = useState(0);
  const [showAllMode, setShowAllMode] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [modalQty, setModalQty] = useState(1);
  const [plannerStep, setPlannerStep] = useState("form");
  const [planData, setPlanData] = useState({ budget: 1500, tripType: "Desert" });
  const productsSectionRef = useRef(null);

  const handleOpenProductModal = (product) => {
    setSelectedProduct(product);
    setModalQty(1);
  };

  const handleShopCollection = () => {
    setSelectedCategory("All");
    setSearchQuery("");
    setSortBy("Most Popular");
    setShowAllMode(true);

    setTimeout(() => {
      productsSectionRef.current?.scrollIntoView({ behavior: "smooth" });
    }, 60);
  };

  const handleToggleFavorite = (productId) => {
    setFavorites((prev) =>
      prev.includes(productId)
        ? prev.filter((id) => id !== productId)
        : [...prev, productId]
    );
  };

  const handleRateProduct = (productId, ratingValue) => {
    setUserRatings((prev) => ({
      ...prev,
      [productId]: ratingValue
    }));
  };

  function handleAddToCart(product, quantity = 1) {
    const count = Math.max(1, Number(quantity) || 1);
    const itemsToAdd = Array.from({ length: count }, () => product);
    setCartItems((prev) => [...prev, ...itemsToAdd]);
    setToastType("success");
    setToastMessage(
      lang === "ar"
        ? count > 1
          ? `تمت إضافة ${count} قطع للسلة`
          : "تمت الإضافة للسلة"
        : count > 1
        ? `Added ${count} items to cart`
        : "Added to cart"
    );

    setTimeout(() => {
      setToastMessage("");
    }, 2000);
  }

  function handleRemoveFromCart(itemOrId) {
    setCartItems((prev) => {
      const idx = prev.findIndex((item) =>
        typeof itemOrId === "number" && prev[itemOrId] === item
          ? true
          : item.id === itemOrId || item.name === itemOrId
      );
      if (idx === -1) return prev;
      return prev.filter((_, i) => i !== idx);
    });

    setToastType("error");
    setToastMessage(lang === "ar" ? "تم الحذف من السلة" : "Removed from cart");

    setTimeout(() => {
      setToastMessage("");
    }, 2000);
  }

  function handleRemoveAllOfItem(itemKey) {
    setCartItems((prevItems) =>
      prevItems.filter((item) => String(item.id ?? item.name) !== String(itemKey))
    );
  }

  const normalizedQuery = searchQuery.trim().toLowerCase();

  const filteredProducts = initialProducts.filter((item) => {
    const matchesCategory =
      showAllMode || selectedCategory === "All" || item.category === selectedCategory;

    const matchesSearch =
      !normalizedQuery ||
      item.name.toLowerCase().includes(normalizedQuery) ||
      (item.nameAr && item.nameAr.includes(normalizedQuery)) ||
      (item.subtitle && item.subtitle.toLowerCase().includes(normalizedQuery)) ||
      (item.subtitleAr && item.subtitleAr.includes(normalizedQuery)) ||
      (item.category && item.category.toLowerCase().includes(normalizedQuery));

    return matchesCategory && matchesSearch;
  });

  const displayedProducts = [...filteredProducts].sort((a, b) => {
    if (sortBy === "Price: Low to High") {
      return getNumericPrice(a.price) - getNumericPrice(b.price);
    }
    if (sortBy === "Price: High to Low") {
      return getNumericPrice(b.price) - getNumericPrice(a.price);
    }
    return a.id - b.id;
  });

  const totalAmount = cartItems.reduce(
    (sum, item) => sum + getNumericPrice(item.price),
    0
  );

  return (
    <div
      dir={lang === "ar" ? "rtl" : "ltr"}
      className={`app-container ${darkMode ? "dark-mode" : ""}`}
    >
      <Navbar
        cartCount={cartItems.length}
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        onOpenCart={() => setIsCartOpen(true)}
        activeNav={activeNav}
        onSelectNav={(navKey) => {
          setActiveNav(navKey);
          if (navKey === "Budget Planner") {
            setPlannerStep("form");
          }
        }}
        lang={lang}
        onToggleLang={() => setLang((prev) => (prev === "en" ? "ar" : "en"))}
        darkMode={darkMode}
        onToggleDarkMode={() => setDarkMode((prev) => !prev)}
      />

      {activeNav === "Budget Planner" ? (
        plannerStep === "bag" ? (
          <TripBagResult
            allProducts={initialProducts}
            planData={planData}
            lang={lang}
            onBackToPlanner={() => setPlannerStep("form")}
            onAddKitToCart={(kitItems) => {
              kitItems.forEach((item) => handleAddToCart(item, 1));
              setIsCartOpen(true);
            }}
          />
        ) : (
          <BudgetPlanner
            lang={lang}
            onNext={(data) => {
              setPlanData(data);
              setPlannerStep("bag");
            }}
          />
        )
      ) : (
        <Products
          sectionRef={productsSectionRef}
          products={displayedProducts}
          allProducts={initialProducts}
          onSelectProduct={handleOpenProductModal}
          onAddToCart={handleAddToCart}
          favorites={favorites}
          onToggleFavorite={handleToggleFavorite}
          userRatings={userRatings}
          onRateProduct={handleRateProduct}
          lang={lang}
          selectedCategory={selectedCategory}
          onSelectCategory={(cat) => {
            setShowAllMode(false);
            setSelectedCategory(cat);
          }}
          sortBy={sortBy}
          onSortChange={setSortBy}
          priceMax={priceMax}
          onPriceMaxChange={(val) => {
            setShowAllMode(false);
            setPriceMax(val);
          }}
          minRating={minRating}
          onMinRatingChange={(val) => {
            setShowAllMode(false);
            setMinRating(val);
          }}
          onShopCollection={handleShopCollection}
        />
      )}

      {selectedProduct && (
        <div
          onClick={() => setSelectedProduct(null)}
          style={{
            position: "fixed",
            inset: 0,
            background: "rgba(0, 0, 0, 0.55)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            padding: "16px",
            zIndex: 9999
          }}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            style={{
              background: darkMode ? "#1c1f1d" : "#ffffff",
              color: darkMode ? "#f5f5f5" : "#162419",
              borderRadius: "20px",
              maxWidth: "460px",
              width: "100%",
              padding: "24px",
              boxShadow: "0 20px 50px rgba(0, 0, 0, 0.25)",
              position: "relative"
            }}
          >
            <button
              type="button"
              onClick={() => setSelectedProduct(null)}
              aria-label={lang === "ar" ? "إغلاق" : "Close"}
              style={{
                position: "absolute",
                top: "14px",
                [lang === "ar" ? "left" : "right"]: "14px",
                border: "none",
                background: "transparent",
                fontSize: "20px",
                cursor: "pointer",
                color: "inherit"
              }}
            >
              ✕
            </button>

            {selectedProduct.image && (
              <img
                src={selectedProduct.image}
                alt={
                  lang === "ar" && selectedProduct.nameAr
                    ? selectedProduct.nameAr
                    : selectedProduct.name
                }
                style={{
                  width: "100%",
                  height: "210px",
                  objectFit: "contain",
                  borderRadius: "14px",
                  marginBottom: "16px",
                  background: "rgba(0, 0, 0, 0.04)",
                  padding: "8px"
                }}
              />
            )}

            <span
              style={{
                fontSize: "12px",
                fontWeight: 700,
                opacity: 0.75
              }}
            >
              {lang === "ar" && selectedProduct.categoryAr
                ? selectedProduct.categoryAr
                : selectedProduct.category}
            </span>

            <h2 style={{ margin: "6px 0 8px", fontSize: "1.35rem" }}>
              {lang === "ar" && selectedProduct.nameAr
                ? selectedProduct.nameAr
                : selectedProduct.name}
            </h2>

            <p style={{ fontWeight: 700, fontSize: "1.1rem", margin: "0 0 12px" }}>
              {selectedProduct.price}
            </p>

            <p style={{ lineHeight: 1.65, margin: "0 0 20px", opacity: 0.9 }}>
              {lang === "ar"
                ? selectedProduct.descriptionAr ||
                  selectedProduct.subtitleAr ||
                  selectedProduct.subtitle ||
                  "لا يوجد وصف إضافي لهذا المنتج."
                : selectedProduct.description ||
                  selectedProduct.subtitle ||
                  "No additional description available for this product."}
            </p>

            <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  border: "1px solid rgba(128,128,128,0.35)",
                  borderRadius: "12px",
                  overflow: "hidden",
                  height: "44px"
                }}
              >
                <button
                  type="button"
                  onClick={() => setModalQty((q) => Math.max(1, q - 1))}
                  style={{
                    width: "34px",
                    height: "100%",
                    border: "none",
                    background: "transparent",
                    color: "inherit",
                    fontWeight: 700,
                    fontSize: "18px",
                    cursor: "pointer"
                  }}
                >
                  -
                </button>
                <span style={{ minWidth: "28px", textAlign: "center", fontWeight: 700 }}>
                  {modalQty}
                </span>
                <button
                  type="button"
                  onClick={() => setModalQty((q) => q + 1)}
                  style={{
                    width: "34px",
                    height: "100%",
                    border: "none",
                    background: "transparent",
                    color: "inherit",
                    fontWeight: 700,
                    fontSize: "18px",
                    cursor: "pointer"
                  }}
                >
                  +
                </button>
              </div>

              <button
                type="button"
                onClick={() => {
                  handleAddToCart(selectedProduct, modalQty);
                  setSelectedProduct(null);
                }}
                style={{
                  flex: 1,
                  height: "44px",
                  padding: "0 18px",
                  borderRadius: "12px",
                  border: "none",
                  background: "#3A9E53",
                  color: "#ffffff",
                  fontWeight: 700,
                  cursor: "pointer"
                }}
              >
                {lang === "ar" ? "إضافة إلى السلة" : "Add to Cart"}
              </button>

              <button
                type="button"
                onClick={() => setSelectedProduct(null)}
                style={{
                  height: "44px",
                  padding: "0 16px",
                  borderRadius: "12px",
                  border: "1px solid rgba(128,128,128,0.35)",
                  background: "transparent",
                  color: "inherit",
                  fontWeight: 600,
                  cursor: "pointer"
                }}
              >
                {lang === "ar" ? "إغلاق" : "Close"}
              </button>
            </div>
          </div>
        </div>
      )}

      <CartDrawer
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        items={cartItems}
        totalAmount={totalAmount}
        onAddItem={handleAddToCart}
        onRemoveItem={handleRemoveFromCart}
        onRemoveAllItem={handleRemoveAllOfItem}
      />

      {toastMessage && (
        <div
          className={`toast-notification ${
            toastType === "error" ? "toast-error" : ""
          }`}
          role="status"
        >
          <span className="toast-icon">
            {toastType === "error" ? "✕" : "✓"}
          </span>
          <span>{toastMessage}</span>
        </div>
 main
      )}
    </div>
  );
}

export default App;