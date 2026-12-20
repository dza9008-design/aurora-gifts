const STORE_KEYS = {
  settings: "store_settings_v1",
  categories: "store_categories_v1",
  products: "store_products_v1",
  cart: "store_cart_v1",
  favs: "store_favs_v1",
  orders: "store_orders_v1"
};

const EXTRA_KEYS = {
  theme: "store_theme_v1",
  shipping: "store_shipping_v1",
  pixels: "store_pixels_v1",
  addons: "store_addons_v1",
  abandoned: "store_abandoned_v1"
};

const DEFAULT_SETTINGS = {
  storeName: "Chic & Elegance",
  logoUrl: "",
  currency: "DZD",
  heroTitle_ar: "تشكيلة مختارة بعناية",
  heroTitle_fr: "Sélection exclusive",
  heroTitle_en: "Curated Essentials",
  heroSub_ar: "تصميم عصري، جودة عالية، وتوصيل سريع حتى باب المنزل.",
  heroSub_fr: "Style minimaliste, qualité premium et livraison rapide.",
  heroSub_en: "Minimalist design, clean details, fast delivery.",
  heroProductId: 1
};

const DEFAULT_CATEGORIES = [
  { id: 1, name_ar: "حقائب", name_fr: "Sacs", name_en: "Bags" },
  { id: 2, name_ar: "إكسسوارات", name_fr: "Accessoires", name_en: "Accessories" },
  { id: 3, name_ar: "مجوهرات", name_fr: "Bijoux", name_en: "Jewelry" },
  { id: 4, name_ar: "هدايا", name_fr: "Cadeaux", name_en: "Gifts" }
];

const DEFAULT_PRODUCTS = [
  {
    id: 1,
    category_id: 1,
    title_ar: "حقيبة كتف جلدية سوداء",
    title_fr: "Sac à main noir minimal",
    title_en: "Minimalist Black Tote",
    description_ar: "حقيبة يومية بتصميم أنيق وخفيف مع تقسيم داخلي عملي.",
    description_fr: "Sac quotidien élégant avec compartiments pratiques.",
    description_en: "Everyday structured bag with clean hardware and interior pockets.",
    price: 4800,
    old_price: 6200,
    badge_ar: "جديد",
    badge_fr: "Nouveau",
    badge_en: "New",
    discount_label: "-22%",
    is_popular: 1,
    sizes: ["S", "M", "L"],
    images: [
      "https://images.unsplash.com/photo-1584917865442-de89df76afd3?auto=format&fit=crop&w=900&q=80",
      "https://images.unsplash.com/photo-1590874103328-eac38a683ce7?auto=format&fit=crop&w=900&q=80"
    ]
  },
  {
    id: 2,
    category_id: 3,
    title_ar: "طقم ستانلس ستيل ذهبي",
    title_fr: "Parure acier inoxydable",
    title_en: "Stainless Steel Set",
    description_ar: "مقاوم للماء والصدأ ولمعان يدوم طويلاً.",
    description_fr: "Résistant à l'eau et à l'oxydation, éclat durable.",
    description_en: "Water-resistant finish crafted for everyday wear.",
    price: 3200,
    old_price: 4000,
    badge_ar: "الأكثر طلباً",
    badge_fr: "Populaire",
    badge_en: "Popular",
    discount_label: "-20%",
    is_popular: 1,
    sizes: ["Standard"],
    images: [
      "https://images.unsplash.com/photo-1611591437281-460bfbe1220a?auto=format&fit=crop&w=900&q=80"
    ]
  },
  {
    id: 3,
    category_id: 2,
    title_ar: "مظلة أنيقة مقاومة للرياح",
    title_fr: "Parapluie coupe-vent chic",
    title_en: "Windproof Compact Umbrella",
    description_ar: "هيكل متين وفتح تلقائي سريع مع غلاف أنيق.",
    description_fr: "Structure robuste et ouverture automatique rapide.",
    description_en: "Reinforced ribs with one-touch compact opening.",
    price: 2600,
    old_price: 0,
    badge_ar: "جديد",
    badge_fr: "Nouveau",
    badge_en: "New",
    discount_label: "",
    is_popular: 1,
    sizes: ["One Size"],
    images: [
      "https://images.unsplash.com/photo-1517646331032-9e8563c520a1?auto=format&fit=crop&w=900&q=80"
    ]
  },
  {
    id: 4,
    category_id: 4,
    title_ar: "علبة هدايا فاخرة",
    title_fr: "Coffret cadeau élégant",
    title_en: "Signature Gift Box",
    description_ar: "تغليف جاهز للإهداء مع بطاقة إهداء أنيقة.",
    description_fr: "Prêt à offrir avec carte personnalisée.",
    description_en: "Presentation-ready box with minimalist keepsake card.",
    price: 5500,
    old_price: 6800,
    badge_ar: "عرض",
    badge_fr: "Offre",
    badge_en: "Deal",
    discount_label: "-19%",
    is_popular: 0,
    sizes: ["M", "L"],
    images: [
      "https://images.unsplash.com/photo-1549465220-1a8b9238cd48?auto=format&fit=crop&w=900&q=80"
    ]
  }
];

function cloneFallback(fallback) {
  try {
    return typeof structuredClone === "function"
      ? structuredClone(fallback)
      : JSON.parse(JSON.stringify(fallback));
  } catch {
    return JSON.parse(JSON.stringify(fallback));
  }
}

function readStore(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return cloneFallback(fallback);
    const parsed = JSON.parse(raw);
    if (Array.isArray(fallback) && !Array.isArray(parsed)) {
      return cloneFallback(fallback);
    }
    if (!Array.isArray(fallback) && typeof fallback === "object" && fallback !== null) {
      if (typeof parsed !== "object" || parsed === null || Array.isArray(parsed)) {
        return cloneFallback(fallback);
      }
    }
    return parsed;
  } catch {
    return cloneFallback(fallback);
  }
}

function writeStore(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // تجاهل أخطاء التخزين في الوضع الخاص
  }
}

function getSettings() {
  return { ...DEFAULT_SETTINGS, ...readStore(STORE_KEYS.settings, DEFAULT_SETTINGS) };
}

function getCategories() {
  const cats = readStore(STORE_KEYS.categories, DEFAULT_CATEGORIES);
  return Array.isArray(cats) && cats.length ? cats : cloneFallback(DEFAULT_CATEGORIES);
}

function getProducts() {
  const prods = readStore(STORE_KEYS.products, DEFAULT_PRODUCTS);
  return Array.isArray(prods) && prods.length ? prods : cloneFallback(DEFAULT_PRODUCTS);
}

function getCart() {
  return readStore(STORE_KEYS.cart, []);
}

function saveCart(cart) {
  writeStore(STORE_KEYS.cart, cart);
  updateCartBadge();
}

function addToCart(productId, size = "M", qty = 1) {
  const product = getProducts().find((p) => Number(p.id) === Number(productId));
  if (!product) return;
  const cart = getCart();
  const idx = cart.findIndex((i) => Number(i.productId) === Number(product.id) && i.size === size);
  if (idx >= 0) {
    cart[idx].qty = Number(cart[idx].qty || 0) + Number(qty || 1);
  } else {
    cart.push({
      productId: product.id,
      size,
      qty: Number(qty || 1),
      price: Number(product.price)
    });
  }
  saveCart(cart);
  showToast(t("addedToCart"));
}

function getFavs() {
  return readStore(STORE_KEYS.favs, []);
}

function toggleFav(productId) {
  const favs = getFavs();
  const id = Number(productId);
  const exists = favs.includes(id);
  const next = exists ? favs.filter((x) => x !== id) : [...favs, id];
  writeStore(STORE_KEYS.favs, next);
  return !exists;
}

function saveLocalOrder(order) {
  const orders = readStore(STORE_KEYS.orders, []);
  orders.unshift({
    id: Date.now(),
    status: "pending",
    created_at: new Date().toISOString(),
    ...order
  });
  writeStore(STORE_KEYS.orders, orders);
}

function getLocalOrders() {
  return readStore(STORE_KEYS.orders, []);
}

function getThemeConfig() {
  return {
    accentColor: "#0e0e10",
    cardRadius: "20",
    showHero: true,
    showPopular: true,
    showCategories: true,
    ...readStore(EXTRA_KEYS.theme, {})
  };
}

function getShippingConfig() {
  return {
    defaultHomeFee: 700,
    defaultOfficeFee: 450,
    freeShippingMin: 0,
    wilayas: {
      "16 - الجزائر": { home: 500, office: 300 },
      "31 - وهران": { home: 700, office: 450 },
      "48 - غليزان": { home: 650, office: 400 },
      "28 - المسيلة": { home: 700, office: 450 },
      "29 - معسكر": { home: 650, office: 400 }
    },
    ...readStore(EXTRA_KEYS.shipping, {})
  };
}

function getPixelsConfig() {
  return {
    metaPixelId: "",
    tiktokPixelId: "",
    gaId: "",
    capiEnabled: false,
    ...readStore(EXTRA_KEYS.pixels, {})
  };
}

function getAddonsConfig() {
  return {
    whatsappNumber: "",
    whatsappDirectOrder: true,
    codConfirmPopup: true,
    freeDeliveryBadge: false,
    ...readStore(EXTRA_KEYS.addons, {})
  };
}

function getAbandonedCarts() {
  const saved = readStore(EXTRA_KEYS.abandoned, null);
  if (Array.isArray(saved)) return saved;
  const current = getCart();
  if (!current.length) return [];
  return [
    {
      id: "live-cart",
      phone: "غير مسجل",
      wilaya: "—",
      items: current,
      total: current.reduce((s, i) => s + Number(i.price || 0) * Number(i.qty || 1), 0),
      updated_at: new Date().toISOString()
    }
  ];
}

function applyThemeConfig() {
  const theme = getThemeConfig();
  const root = document.documentElement;
  if (theme.accentColor) {
    root.style.setProperty("--ink", theme.accentColor);
  }
  if (theme.cardRadius) {
    root.style.setProperty("--radius-card", `${Number(theme.cardRadius) || 20}px`);
  }
}

function formatPrice(amount) {
  const currency = getSettings().currency || "DZD";
  return `${Number(amount || 0).toLocaleString()} ${currency}`;
}

function updateCartBadge() {
  const totalQty = getCart().reduce((sum, item) => sum + Number(item.qty || 0), 0);
  document.querySelectorAll("[data-cart-count]").forEach((el) => {
    el.textContent = totalQty;
  });
}

function renderBrandHeader() {
  const settings = getSettings();
  document.querySelectorAll("[data-brand-name]").forEach((el) => {
    el.textContent = settings.storeName;
  });
  document.querySelectorAll("[data-brand-logo]").forEach((img) => {
    if (settings.logoUrl) {
      img.src = settings.logoUrl;
      img.style.display = "inline-block";
    } else {
      img.style.display = "none";
    }
  });
}

function renderLangButtons() {
  const lang = getLang();
  document.querySelectorAll(".lang-btn").forEach((btn) => {
    btn.classList.toggle("active", btn.dataset.lang === lang);
    btn.onclick = () => setLang(btn.dataset.lang);
  });
}

function showToast(message) {
  let toast = document.querySelector(".toast");
  if (!toast) {
    toast = document.createElement("div");
    toast.className = "toast";
    document.body.appendChild(toast);
  }
  toast.textContent = message;
  toast.classList.add("show");
  clearTimeout(window.__toastTimer);
  window.__toastTimer = setTimeout(() => toast.classList.remove("show"), 2400);
}

document.addEventListener("DOMContentLoaded", () => {
  applyThemeConfig();
  renderBrandHeader();
  renderLangButtons();
  updateCartBadge();
});

window.addEventListener("langchange", () => {
  renderLangButtons();
});