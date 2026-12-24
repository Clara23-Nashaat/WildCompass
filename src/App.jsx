import { useState, useRef } from "react";
import "./App.css";

import WelcomePage from "./components/WelcomePage";

import LoginScreen from "./Loginscreen";
import SignupScreen from "./signupscreen";
import ForgotPassword from "./forgotpassword";
import VerifyEmail from "./VerifyEmail";

import Navbar from "./components/Navbar";
import HeroSection from "./components/HeroSection";
import Weather from "./components/Weather";
import CompassAcademyCard from "./components/CompassAcademyCard";
import GearReadiness from "./components/GearReadiness";
import Notifications from "./components/Notifications";
import Profile from "./components/Profile";
import ManagementDashboard from "./components/ManagementDashboard";
import CreateEvent from "./components/CreateEvent";
import AddMember from "./components/AddMember";
import AlexAttendance from "./components/AlexAttendance";

import SafeFireGuide from "./academy/SafeFireGuide";
import FireBuilder from "./academy/FireBuilder";
import AcademyHome from "./academy/academyHome";
import KnotGuide from './academy/KnotGuide';

import Products from "./components/Products";
import CartDrawer from "./components/CartDrawer";
import BudgetPlanner from "./components/BudgetPlanner";
import TripBagResult from "./components/TripBagResult";
import SiteInspection from "./components/SiteInspection";
import Checkout from "./components/checkout";

const initialProducts = [
  {
    id: 1,
    name: "Family Dome Tent 10_Person",
    nameAr: "خيمة عائلية قبة لـ 10 أشخاص",
    category: "Tents",
    price: "1250 LE",
    image: "/images/1.png",
    rating: 4.9,
    reviewsCount: 45,
    description: "Spacious 10-person weather-resistant dome tent featuring a waterproof rainfly, breathable mesh windows, and durable fiberglass poles for large scout and family camps.",
    descriptionAr: "خيمة قبة واسعة تتسع لـ 10 أشخاص ومقاومة للعوامل الجوية، مزودة بغطاء مقاوم للمطر ونوافذ شبكية للتهوية وأعمدة متينة للمخيمات الكبيرة."
  },
  {
    id: 2,
    name: "Firewood Bundle + FireLighters",
    nameAr: "حزمة حطب + مكعبات إشعال",
    category: "Fire & Cooking",
    price: "140 LE",
    image: "/images/2.png",
    rating: 4.7,
    reviewsCount: 28,
    description: "Seasoned dry hardwood bundle paired with fast-igniting firelighters for quick, steady campfires and outdoor cooking even in breezy weather.",
    descriptionAr: "حزمة حطب جاف عالية الجودة مع مكعبات إشعال سريعة لبدء نار التخييم والطهي في الهواء الطلق بسهولة حتى في الأجواء العاصفة."
  },
  {
    id: 3,
    name: "Heavy Duty Camping Mallet",
    nameAr: "مطرقة تخييم شديدة التحمل",
    category: "Tools",
    price: "150 LE",
    image: "/images/3.png",
    rating: 4.8,
    reviewsCount: 33,
    description: "Sturdy rubber-head camping mallet with a non-slip grip and built-in hook for effortlessly hammering and pulling out tent stakes.",
    descriptionAr: "مطرقة تخييم متينة برأس مطاطي ومقبض مانع للانزلاق مع خطاف مدمج لتثبيت وسحب أوتاد الخيمة بسهولة دون إتلافها."
  },
  {
    id: 4,
    name: "Tent Pegs Set 12 Pcs",
    nameAr: "طقم أوتاد خيمة 12 قطعة",
    category: "Tools",
    price: "150 LE",
    image: "/images/4.png",
    rating: 4.6,
    reviewsCount: 19,
    description: "Set of 12 heavy-duty steel tent stakes engineered to keep tents, tarps, and canopies securely anchored in soil, grass, or packed sand.",
    descriptionAr: "طقم مكون من 12 وتد خيمة فولاذي شديد التحمل مصمم لتثبيت الخيام والمظلات بإحكام في التربة أو العشب أو الرمال."
  },
  {
    id: 5,
    name: "Small First Aid Kit Bag",
    nameAr: "حقيبة إسعافات أولية صغيرة",
    category: "First Aid Kits",
    price: "150 LE",
    image: "/images/5.png",
    rating: 4.8,
    reviewsCount: 41,
    description: "Compact, lightweight emergency pouch stocked with essential bandages, antiseptic wipes, gauze, and medical tape for quick trail first aid.",
    descriptionAr: "حقيبة إسعافات أولية مدمجة وخفيفة الوزن تحتوي على الضمادات الأساسية والمناديل المطهرة والشاش للتعامل السريع مع الإصابات الخفيفة."
  },
  {
    id: 6,
    name: "Medium First Aid Kit Bag",
    nameAr: "حقيبة إسعافات أولية متوسطة",
    category: "First Aid Kits",
    price: "300 LE",
    image: "/images/6.png",
    rating: 4.9,
    reviewsCount: 52,
    description: "Well-organized water-resistant first aid kit equipped with wound dressings, elastic bandages, tweezers, scissors, and emergency supplies for scout patrols.",
    descriptionAr: "حقيبة إسعافات أولية منظمة ومقاومة للماء مزودة بضمادات الجروح والأربطة الضاغطة والمقص والملقط والمستلزمات الضرورية لفرق الكشافة."
  },
  {
    id: 7,
    name: "Large Family First Aid Kit Bag",
    nameAr: "حقيبة إسعافات أولية عائلية كبيرة",
    category: "First Aid Kits",
    price: "500 LE",
    image: "/images/7.png",
    rating: 5.0,
    reviewsCount: 64,
    description: "Comprehensive multi-compartment medical kit containing full trauma dressings, burn gel, splints, and emergency tools for large groups and extended expeditions.",
    descriptionAr: "حقيبة إسعافات طبية شاملة متعددة الأقسام تحتوي على مستلزمات الجروح والحروق والجبائر وأدوات الطوارئ للمجموعات الكبيرة والرحلات الطويلة."
  },
  {
    id: 8,
    name: "Camping Lantern",
    nameAr: "فانوس تخييم LED",
    category: "Lighting",
    price: "130 LE",
    image: "/images/8.png",
    rating: 4.7,
    reviewsCount: 36,
    description: "Portable 360-degree LED camping lantern offering bright, energy-efficient illumination with a hanging hook for tents and night campsite navigation.",
    descriptionAr: "فانوس تخييم LED محمول بزاوية إضاءة 360 درجة يوفر إضاءة ساطعة وموفرة للطاقة مع خطاف للتعليق داخل الخيمة أو في المخيم ليلاً."
  },
  {
    id: 9,
    name: "Trap Poles Set 2 Pcs",
    nameAr: "طقم أعمدة تلسكوبية 2 قطعة",
    category: "Tools",
    price: "250 LE",
    image: "/images/9.png",
    rating: 4.6,
    reviewsCount: 17,
    description: "Pair of adjustable telescopic aluminum poles built to support rain tarps, sun shades, and tent awnings at customizable heights.",
    descriptionAr: "طقم مكون من عمودين تلسكوبيين من الألومنيوم القابل لتعديل الارتفاع لدعم المظلات الشمسية وأغطية الخيام بثبات."
  },
  {
    id: 10,
    name: "Family Dome Tent 5-Person",
    nameAr: "خيمة عائلية قبة لـ 5 أشخاص",
    category: "Tents",
    price: "850 LE",
    image: "/images/10.png",
    rating: 4.8,
    reviewsCount: 39,
    description: "Easy-pitch 5-person dome tent with double-layer weather protection, interior storage pockets, and panoramic ventilation for comfortable overnight stays.",
    descriptionAr: "خيمة قبة سهلة التركيب تتسع لـ 5 أشخاص بطبقتين للحماية من الطقس وجيوب تخزين داخلية وتهوية ممتازة للمبيت المريح."
  },
  {
    id: 11,
    name: "Reflective Guy Lines",
    nameAr: "حبال تثبيت عاكسة للضوء",
    category: "Tools",
    price: "95 LE",
    image: "/images/11.png",
    rating: 4.5,
    reviewsCount: 14,
    description: "High-strength braided tent ropes woven with reflective threads for high visibility at night, complete with aluminum tensioners for wind stability.",
    descriptionAr: "حبال تثبيت قوية مجدولة بخيوط عاكسة للضوء لسهولة رؤيتها ليلاً ومنع التعثر، مزودة بمشدات ألومنيوم لضبط الشد في الرياح."
  },
  {
    id: 12,
    name: "Natural Firewood Bundle",
    nameAr: "حزمة حطب طبيعي",
    category: "Fire & Cooking",
    price: "80 LE",
    image: "/images/12.png",
    rating: 4.7,
    reviewsCount: 23,
    description: "100% natural kiln-dried firewood logs providing long-lasting heat and steady flames ideal for evening campfires and warmth.",
    descriptionAr: "أخشاب حطب طبيعية مجففة بنسبة 100% توفر حرارة تدوم طويلاً ولهباً مستقراً مثالياً لجلسات السمر والتدفئة في المخيم."
  },
  {
    id: 13,
    name: "Cooking Pot Set",
    nameAr: "طقم أواني طهي",
    category: "Fire & Cooking",
    price: "180 LE",
    image: "/images/13.png",
    rating: 4.6,
    reviewsCount: 21,
    description: "Lightweight nesting outdoor cooking pots with foldable heat-resistant handles, designed for compact backpack storage and camp meal prep.",
    descriptionAr: "طقم أواني طهي خفيف الوزن قابل للتداخل داخل بعضه بمقابض قابلة للطي ومقاومة للحرارة لتوفير المساحة في حقيبة التخييم."
  },
  {
    id: 14,
    name: "Non_Stick Cookset",
    nameAr: "طقم طهي غير لاصق",
    category: "Fire & Cooking",
    price: "550 LE",
    image: "/images/14.png",
    rating: 4.9,
    reviewsCount: 48,
    description: "Complete anodized aluminum camping cookware set with a durable non-stick coating for effortless cooking and quick cleanup outdoors.",
    descriptionAr: "طقم أواني طهي متكامل من الألومنيوم المؤكسد بطبقة غير لاصقة متينة لطهي الوجبات بسهولة وتنظيف سريع أثناء التخييم."
  },
  {
    id: 15,
    name: "Ground Sheet",
    nameAr: "مفرش أرضي",
    category: "Tools",
    price: "100 LE",
    image: "/images/15.png",
    rating: 4.6,
    reviewsCount: 26,
    description: "Durable moisture-barrier tent footprint that protects your tent floor from rough ground, dampness, and abrasion.",
    descriptionAr: "مفرش أرضي متين عازل للرطوبة يوضع أسفل الخيمة لحماية أرضيتها من الصخور والرطوبة والتآكل."
  },
  {
    id: 16,
    name: "Ground Sheet Large",
    nameAr: "مفرش أرضي كبير",
    category: "Tools",
    price: "200 LE",
    image: "/images/16.png",
    rating: 4.8,
    reviewsCount: 30,
    description: "Extra-large heavy-duty protective ground sheet ideal for large family tents, group seating areas, and gear staging.",
    descriptionAr: "مفرش أرضي كبير الحجم وشديد التحمل مثالي للخيام العائلية الكبيرة أو مناطق الجلوس الجماعية وتنظيم المعدات."
  },
  {
    id: 17,
    name: "Round Wooden Pole",
    nameAr: "عمود خشبي دائري",
    category: "Tools",
    price: "130 LE",
    image: "/images/17.png",
    rating: 4.6,
    reviewsCount: 18,
    description: "Smooth, sturdy hardwood support pole crafted for traditional scout pitching, flagpoles, and shelter framing.",
    descriptionAr: "عمود دعم خشبي صلب ومصقول مصمم لتركيب الخيام الكشفية التقليدية ورفع الأعلام وبناء الهياكل في المخيم."
  },
  {
    id: 18,
    name: "Ground Trap Sheet",
    nameAr: "مشمع أرضي مقاوم للماء",
    category: "Tents",
    price: "180 LE",
    image: "/images/18.png",
    rating: 4.8,
    reviewsCount: 31,
    description: "Multi-purpose waterproof polyethylene tarp with reinforced rust-proof grommets for ground cover, rain shelter, or gear protection.",
    descriptionAr: "مشمع متعدد الاستخدامات مقاوم للماء مزود بحلقات معدنية مقواة عند الأطراف لاستخدامه كغطاء أرضي أو مظلة للحماية من المطر."
  },
  {
    id: 19,
    name: "Summer Sleeping Bag",
    nameAr: "حقيبة نوم صيفية",
    category: "Sleeping",
    price: "450 LE",
    image: "/images/19.png",
    rating: 4.7,
    reviewsCount: 24,
    description: "Ultra-light, breathable sleeping bag designed for warm-weather nights, packing down neatly into a compact compression sack.",
    descriptionAr: "حقيبة نوم خفيفة الوزن وجيدة التهوية مصممة لليالي الطقس الدافئ، تُطوى بسهولة داخل جراب مضغوط لسهولة الحمل."
  },
  {
    id: 20,
    name: "Winter Sleeping Bag",
    nameAr: "حقيبة نوم شتوية",
    category: "Sleeping",
    price: "750 LE",
    image: "/images/20.png",
    rating: 4.9,
    reviewsCount: 42,
    description: "Insulated cold-weather sleeping bag with a thermal hood and draft collar to trap body heat in desert and mountain nights.",
    descriptionAr: "حقيبة نوم شتوية معزولة حرارياً مزودة بغطاء للرأس وياقة داخلية لحفظ حرارة الجسم في ليالي الصحراء والجبال الباردة."
  },
  {
    id: 21,
    name: "Wood Nails 4cm",
    nameAr: "مسامير خشب 4 سم",
    category: "Tools",
    price: "45 LE",
    image: "/images/21.png",
    rating: 4.5,
    reviewsCount: 12,
    description: "Pack of durable 4cm steel wood nails for quick campsite carpentry, lashing reinforcements, and light wooden repairs.",
    descriptionAr: "عبوة مسامير خشب فولاذية متينة بطول 4 سم لأعمال النجارة السريعة في المخيم وتثبيت الهياكل الخشبية الخفيفة."
  },
  {
    id: 22,
    name: "Heavy Nails 6cm",
    nameAr: "مسامير ثقيلة 6 سم",
    category: "Tools",
    price: "65 LE",
    image: "/images/22.png",
    rating: 4.6,
    reviewsCount: 15,
    description: "Thick 6cm heavy-duty steel nails built for strong timber joints, pioneering structures, and tough ground anchoring.",
    descriptionAr: "مسامير فولاذية سميكة شديدة التحمل بطول 6 سم مخصصة لربط الأخشاب الثقيلة وبناء المنشآت الكشفية والتثبيت القوي."
  },
  {
    id: 23,
    name: "Folding Grill Rack",
    nameAr: "شبكة شواء قابلة للطي",
    category: "Fire & Cooking",
    price: "250 LE",
    image: "/images/23.png",
    rating: 4.8,
    reviewsCount: 29,
    description: "Foldable stainless steel campfire grill grate with sturdy legs that sits directly over open flames or hot coals for outdoor grilling.",
    descriptionAr: "شبكة شواء من الفولاذ المقاوم للصدأ قابلة للطي بأرجل ثابتة تُوضع مباشرة فوق النار أو الفحم للشواء في الهواء الطلق."
  },
  {
    id: 24,
    name: "Fire Starter Kit",
    nameAr: "طقم إشعال النار",
    category: "Fire & Cooking",
    price: "120 LE",
    image: "/images/24.png",
    rating: 4.9,
    reviewsCount: 37,
    description: "All-weather ferrocerium rod, striker, and waterproof tinder kit that produces high-temperature sparks in rain, wind, or high altitude.",
    descriptionAr: "طقم إشعال نار يعمل في جميع الظروف الجوية مكون من حجر قدح ومكشط ومادة اشتعال مقاومة للماء لتوليد شرارة قوية حتى في المطر."
  },
  {
    id: 25,
    name: "Desert Pro Tent",
    nameAr: "خيمة ديزرت برو",
    category: "Tents",
    price: "550 LE",
    image: "/images/25.png",
    rating: 4.8,
    reviewsCount: 27,
    description: "Aerodynamic sand-resistant tent engineered with fine-mesh dust barriers and reinforced wind poles for desert expeditions.",
    descriptionAr: "خيمة انسيابية مقاومة للرمال مصممة بشبك دقيق لمنع الأتربة وأعمدة مقواة لتحمل الرياح في رحلات التخييم الصحراوية."
  },
  {
    id: 26,
    name: "Charcoal Bag 3Kg",
    nameAr: "شيكارة فحم 3 كجم",
    category: "Fire & Cooking",
    price: "75 LE",
    image: "/images/26.png",
    rating: 4.7,
    reviewsCount: 21,
    description: "3kg bag of high-density natural lump charcoal that lights easily, burns hot with minimal smoke, and lasts for extended grilling.",
    descriptionAr: "شيكارة فحم طبيعي عالي الكثافة بوزن 3 كجم يشتعل بسهولة ويعطي حرارة قوية بأقل دخان ويدوم لفترة طويلة للشواء."
  },
  {
    id: 27,
    name: "Firelighter Cubes 32Pcs",
    nameAr: "مكعبات إشعال 32 قطعة",
    category: "Fire & Cooking",
    price: "55 LE",
    image: "/images/27.png",
    rating: 4.6,
    reviewsCount: 19,
    description: "Box of 32 odorless, moisture-resistant firelighter cubes that ignite charcoal and firewood safely within seconds.",
    descriptionAr: "علبة تحتوي على 32 مكعب إشعال عديم الرائحة ومقاوم للرطوبة لإشعال الفحم والحطب بأمان خلال ثوانٍ."
  },
  {
    id: 28,
    name: "Camp Hatchet wood Handle",
    nameAr: "فأس تخييم بمقبض خشبي",
    category: "Tools",
    price: "200 LE",
    image: "/images/28.png",
    rating: 4.9,
    reviewsCount: 34,
    description: "Forged carbon-steel camp hatchet with an ergonomic hickory wood handle for splitting kindling, clearing brush, and hammering stakes.",
    descriptionAr: "فأس تخييم من الفولاذ الكربوني المقوى بمقبض خشبي مريح لتقطيع الحطب وتجهيز موقع التخييم ودق الأوتاد."
  },
  {
    id: 29,
    name: "Green Laser Pointer For Stars",
    nameAr: "مؤشر ليزر أخضر للنجوم",
    category: "Gear",
    price: "150 LE",
    image: "/images/29.png",
    rating: 4.7,
    reviewsCount: 16,
    description: "High-visibility green astronomy laser pointer with a long-range beam ideal for stargazing, constellation pointing, and night signaling.",
    descriptionAr: "مؤشر ليزر أخضر عالي الوضوح ومدى بعيد مثالي لرصد النجوم وتحديد الأبراج الفلكية والإشارات الليلية في المخيم."
  },
  {
    id: 30,
    name: "Scout Metal Whistle With Lanyard",
    nameAr: "صافرة كشافة معدنية بحبل",
    category: "Gear",
    price: "35 LE",
    image: "/images/30.png",
    rating: 4.8,
    reviewsCount: 22,
    description: "Loud, crisp stainless-steel scout whistle complete with a woven neck lanyard for patrol formations, games, and emergency signaling.",
    descriptionAr: "صافرة كشفية معدنية بصوت عالٍ وواضح مزودة بحبل تعليق للرقبة لتنظيم الطوابير والأنشطة وإشارات الطوارئ."
  },
  {
    id: 31,
    name: "Portable Folding Chair",
    nameAr: "كرسي قابل للطي محمول",
    category: "Gear",
    price: "200 LE",
    image: "/images/31.png",
    rating: 4.7,
    reviewsCount: 25,
    description: "Collapsible steel-frame camp chair with a built-in cup holder and carry bag for comfortable seating around the campfire.",
    descriptionAr: "كرسي تخييم قابل للطي بإطار فولاذي متين مزود بحامل أكواب وحقيبة حمل للجلوس المريح حول نار المخيم."
  },
  {
    id: 32,
    name: "Scout Rope 10m White",
    nameAr: "حبل كشافة أبيض 10 متر",
    category: "Tools",
    price: "90 LE",
    image: "/images/32.png",
    rating: 4.8,
    reviewsCount: 20,
    description: "10-meter braided white cotton-blend scout rope designed for knot-tying practice, pioneering lashings, and utility camp tasks.",
    descriptionAr: "حبل كشافة أبيض مجدول بطول 10 أمتار مثالي للتدريب على العقد والربطات الكشفية وبناء النماذج والاستخدامات المتعددة."
  }
];

function getNumericPrice(priceText) {
  return Number(priceText.replace(/[^0-9.]/g, ""));
}

function App() {
  const [authScreen, setAuthScreen] = useState("welcome");
  const [authEmail, setAuthEmail] = useState("");
  const [activePage, setActivePage] = useState("home");
  const [previousPage, setPreviousPage] = useState("management");
  const [lang, setLang] = useState("en");
  const [darkMode, setDarkMode] = useState(false);

  const [academyScreen, setAcademyScreen] = useState("academy");
  const [selectedFire, setSelectedFire] = useState(null);

  const [selectedCategory, setSelectedCategory] = useState("All");
  const [sortBy, setSortBy] = useState("Most Popular");
  const [searchQuery, setSearchQuery] = useState("");
  const [cartItems, setCartItems] = useState([]);
  const [isCartOpen, setIsCartOpen] = useState(false);

  const [toastMessage, setToastMessage] = useState("");
  const [toastType, setToastType] = useState("success");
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

  const openCreateEventFrom = (sourcePage) => {
    setPreviousPage(sourcePage);
    setActivePage("create-event");
  };

  const openAddMemberFrom = (sourcePage) => {
    setPreviousPage(sourcePage);
    setActivePage("add-member");
  };

  const openAlexAttendanceFrom = (sourcePage) => {
    setPreviousPage(sourcePage);
    setActivePage("alex-attendance");
  };

  const handleManagementAction = (actionId) => {
    if (actionId === "create-event") {
      openCreateEventFrom("management");
    } else if (actionId === "add-member" || actionId === "addMember") {
      openAddMemberFrom("management");
    } else if (actionId === "alex-attendance" || actionId === "alexAttendance") {
      openAlexAttendanceFrom("management");
    } else {
      console.log("Selected management action:", actionId);
    }
  };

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
    setToastType("error");
    setToastMessage(lang === "ar" ? "تم الحذف من السلة" : "Removed from cart");
    setTimeout(() => {
      setToastMessage("");
    }, 2000);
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

  const handleNavigate = (target) => {
    const key = String(target).toLowerCase();
    if (key.includes("shop")) {
      setActivePage("shop");
    } else if (key.includes("budget")) {
      setActivePage("budget");
      setPlannerStep("form");
    } else if (key.includes("inspection")) {
      setActivePage("inspection");
    } else if (key.includes("academy")) {
      setActivePage("academy");
      setAcademyScreen("academy");
    } else if (key.includes("management")) {
      setActivePage("management");
    } else if (key.includes("notification")) {
      setActivePage("notifications");
    } else if (key.includes("profile")) {
      setActivePage("profile");
    } else {
      setActivePage("home");
    }
  };

  if (authScreen === "welcome") {
    return <WelcomePage onGetStarted={() => setAuthScreen("login")} />;
  }

  if (authScreen === "login") {
    return (
      <LoginScreen
        initialEmail={authEmail}
        onLoginSuccess={() => {
          setAuthScreen("authenticated");
          setActivePage("home");
        }}
        onSwitchToSignUp={() => setAuthScreen("signup")}
        onForgotPassword={() => setAuthScreen("forgot")}
      />
    );
  }

  if (authScreen === "signup") {
    return (
      <SignupScreen
        onSwitchToLogin={() => setAuthScreen("login")}
        onAccountCreated={(data) => {
          setAuthEmail(data?.email || "");
          setAuthScreen("login");
        }}
      />
    );
  }

  if (authScreen === "forgot") {
    return (
      <ForgotPassword
        onBackToLogin={() => setAuthScreen("login")}
        onCodeSent={(email) => {
          setAuthEmail(email);
          setAuthScreen("verify");
        }}
      />
    );
  }

  if (authScreen === "verify") {
    return (
      <VerifyEmail
        email={authEmail}
        onBackToLogin={() => setAuthScreen("login")}
        onVerified={() => setAuthScreen("login")}
      />
    );
  }

  return (
    <div
      dir={lang === "ar" ? "rtl" : "ltr"}
      className={`app-container ${darkMode ? "dark-mode" : ""}`}
    >
      <Navbar
        activePage={activePage}
        activeNav={activePage}
        onSelectNav={handleNavigate}
        onNavigate={handleNavigate}
        onOpenNotifications={() => setActivePage("notifications")}
        onOpenProfile={() => setActivePage("profile")}
        onOpenManagement={() => setActivePage("management")}
        onGoHome={() => setActivePage("home")}
        cartCount={cartItems.length}
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        onOpenCart={() => setIsCartOpen(true)}
        lang={lang}
        onToggleLang={() => setLang((prev) => (prev === "en" ? "ar" : "en"))}
        darkMode={darkMode}
        onToggleDarkMode={() => setDarkMode((prev) => !prev)}
      />

      {activePage === "notifications" ? (
        <Notifications />
      ) : activePage === "profile" ? (
        <Profile
          onLogout={() => setAuthScreen("login")}
          onCreateEvent={() => openCreateEventFrom("profile")}
          onAddMember={() => openAddMemberFrom("profile")}
          onTakeAttendance={() => openAlexAttendanceFrom("profile")}
        />
      ) : activePage === "management" ? (
        <ManagementDashboard onActionClick={handleManagementAction} />
      ) : activePage === "create-event" ? (
        <div style={{ width: "100%", display: "flex", justifyContent: "center" }}>
          <CreateEvent onBack={() => setActivePage(previousPage)} />
        </div>
      ) : activePage === "add-member" ? (
        <div style={{ width: "100%", display: "flex", justifyContent: "center" }}>
          <AddMember onBack={() => setActivePage(previousPage)} />
        </div>
      ) : activePage === "alex-attendance" ? (
        <div style={{ width: "100%", display: "flex", justifyContent: "center" }}>
          <AlexAttendance onBack={() => setActivePage(previousPage)} />
        </div>
      ) : activePage === "academy" ? (
        academyScreen === "fire-builder" ? (
          <FireBuilder
            onBackToAcademy={() => setAcademyScreen("academy")}
            onSelectFire={(fireItem) => {
              setSelectedFire(fireItem);
              setAcademyScreen("safe-fire");
            }}
            onNavigate={(target) => {
              if (target === "academy") setAcademyScreen("academy");
              else handleNavigate(target);
            }}
          />
        ) : academyScreen === "safe-fire" ? (
          <SafeFireGuide
            selectedFire={selectedFire}
            onBackToFireBuilder={() => setAcademyScreen("fire-builder")}
            onBackToAcademy={() => setAcademyScreen("academy")}
            onNavigate={(target) => {
              if (target === "academy") setAcademyScreen("academy");
              else handleNavigate(target);
            }}
          />
        ) : academyScreen === "knot-guide" ? (
          <KnotGuide
            onBackToAcademy={() => setAcademyScreen("academy")}
            onNavigate={(target) => {
              if (target === "academy") setAcademyScreen("academy");
              else handleNavigate(target);
            }}
          />
        ) : academyScreen === "site-inspection" ? (
          <div>
            <div style={{ maxWidth: "1040px", margin: "16px auto 0", padding: "0 24px" }}>
              <button
                type="button"
                onClick={() => setAcademyScreen("academy")}
                style={{
                  background: "transparent",
                  border: "none",
                  color: "#11521d",
                  fontWeight: 600,
                  fontSize: "0.9rem",
                  cursor: "pointer",
                  padding: "4px 2px",
                }}
              >
                ← The Compass Academy
              </button>
            </div>
            <SiteInspection
              lang={lang}
              onBackHome={() => setActivePage("home")}
              onNext={(photoData) => {
                console.log("Uploaded site photo:", photoData);
              }}
            />
          </div>
        ) : (
          <AcademyHome
            onSelectPath={(pathId) => {
              if (pathId === "fire-builder") {
                setAcademyScreen("fire-builder");
              } else if (pathId === "knot-guide") {
                setAcademyScreen("knot-guide");
              } else if (pathId === "site-inspection" || pathId === "inspection") {
                setAcademyScreen("site-inspection");
              } else {
                alert(`Selected path: ${pathId}`);
              }
            }}
            onNavigate={handleNavigate}
          />
        )
      ) : activePage === "inspection" ? (
        <SiteInspection
          lang={lang}
          onBackHome={() => setActivePage("home")}
          onNext={(photoData) => {
            console.log("Uploaded site photo:", photoData);
          }}
        />
      ) : activePage === "budget" ? (
        plannerStep === "inspection" ? (
          <SiteInspection
            lang={lang}
            onBackHome={() => setActivePage("home")}
            onNext={(photoData) => {
              console.log("Uploaded site photo:", photoData);
            }}
          />
        ) : plannerStep === "bag" ? (
          <TripBagResult
            allProducts={initialProducts}
            planData={planData}
            lang={lang}
            onBackToPlanner={() => setPlannerStep("form")}
            onSeeHowToPack={() => setPlannerStep("inspection")}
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
      ) : activePage === "checkout" ? (
        <Checkout
          lang={lang}
          subtotal={totalAmount}
          onBack={() => {
            setActivePage("shop");
            setIsCartOpen(true);
          }}
          onCompleteOrder={() => {
            setCartItems([]);
            setToastType("success");
            setToastMessage(
              lang === "ar"
                ? "تم تأكيد طلبك بنجاح!"
                : "Order placed successfully!"
            );
            setTimeout(() => setToastMessage(""), 2500);
            setActivePage("home");
          }}
        />
      ) : activePage === "shop" ? (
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
      ) : (
        <>
          <HeroSection />
          <main className="dashboard-content">
            <div className="dashboard-middle-grid">
              <Weather location="Fayoum" />
              <CompassAcademyCard
                onContinue={() => {
                  setActivePage("academy");
                  setAcademyScreen("fire-builder");
                }}
              />
            </div>
            <GearReadiness />
          </main>
        </>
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
        onCheckout={() => {
          setIsCartOpen(false);
          setActivePage("checkout");
        }}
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
      )}
    </div>
  );
}

export default App;