const I18N = {
  ar: {
    dir: "rtl",
    popular: "الأكثر مبيعاً",
    seeAll: "عرض الكل",
    allCats: "الكل",
    details: "التفاصيل",
    addToBag: "أضف إلى السلة",
    orderNow: "اطلب الآن",
    selectSize: "اختر المقاس",
    sizeGuide: "دليل المقاسات",
    qty: "الكمية",
    totalPrice: "السعر الإجمالي",
    home: "الرئيسية",
    search: "بحث",
    favorites: "المفضلة",
    account: "الإدارة",
    cartTitle: "سلة التسوق",
    emptyCart: "السلة فارغة حالياً",
    checkoutTitle: "إتمام الطلب (الدفع عند الاستلام)",
    fullName: "الاسم الكامل",
    phone: "رقم الهاتف",
    wilaya: "الولاية",
    commune: "البلدية / العنوان",
    submitOrder: "تأكيد الطلب",
    orderSuccess: "تم تسجيل طلبك بنجاح! سنتواصل معك قريباً.",
    addedToCart: "تمت الإضافة إلى السلة",
    searchPlaceholder: "ابحث عن منتج...",
    admin: "لوحة التحكم",
    save: "حفظ",
    addProduct: "إضافة منتج",
    addCategory: "إضافة فئة"
  },
  fr: {
    dir: "ltr",
    popular: "Populaires",
    seeAll: "Voir tout",
    allCats: "Tout",
    details: "Détails",
    addToBag: "Ajouter au panier",
    orderNow: "Commander",
    selectSize: "Choisir la taille",
    sizeGuide: "Guide des tailles",
    qty: "Quantité",
    totalPrice: "Prix total",
    home: "Accueil",
    search: "Recherche",
    favorites: "Favoris",
    account: "Admin",
    cartTitle: "Panier",
    emptyCart: "Votre panier est vide",
    checkoutTitle: "Commande (Paiement à la livraison)",
    fullName: "Nom complet",
    phone: "Téléphone",
    wilaya: "Wilaya",
    commune: "Commune / Adresse",
    submitOrder: "Confirmer la commande",
    orderSuccess: "Commande enregistrée avec succès !",
    addedToCart: "Ajouté au panier",
    searchPlaceholder: "Rechercher un produit...",
    admin: "Tableau de bord",
    save: "Enregistrer",
    addProduct: "Ajouter produit",
    addCategory: "Ajouter catégorie"
  },
  en: {
    dir: "ltr",
    popular: "New Popular Item",
    seeAll: "See All",
    allCats: "All",
    details: "Details",
    addToBag: "Add to Bag",
    orderNow: "Order Now",
    selectSize: "Select size",
    sizeGuide: "Size Guide",
    qty: "Qty",
    totalPrice: "Total price",
    home: "Home",
    search: "Search",
    favorites: "Favorites",
    account: "Admin",
    cartTitle: "Shopping Bag",
    emptyCart: "Your bag is empty",
    checkoutTitle: "Cash on Delivery Checkout",
    fullName: "Full name",
    phone: "Phone number",
    wilaya: "State / Wilaya",
    commune: "City / Address",
    submitOrder: "Place Order",
    orderSuccess: "Your order has been placed!",
    addedToCart: "Added to bag",
    searchPlaceholder: "Search products...",
    admin: "Admin Panel",
    save: "Save",
    addProduct: "Add Product",
    addCategory: "Add Category"
  }
};

function getLang() {
  return localStorage.getItem("store_lang") || "ar";
}

function setLang(lang) {
  const chosen = I18N[lang] ? lang : "ar";
  localStorage.setItem("store_lang", chosen);
  document.documentElement.lang = chosen;
  document.documentElement.dir = I18N[chosen].dir;
  window.dispatchEvent(new CustomEvent("langchange", { detail: chosen }));
}

function t(key) {
  const lang = getLang();
  return (I18N[lang] && I18N[lang][key]) || I18N.ar[key] || key;
}

function pickLocalized(obj, baseField) {
  const lang = getLang();
  return (
    obj[`${baseField}_${lang}`] ||
    obj[`${baseField}_ar`] ||
    obj[`${baseField}_en`] ||
    ""
  );
}

// تطبيق الاتجاه واللغة فور التحميل
setLang(getLang());