function renderAdminSettings() {
  const s = getSettings();
  const form = document.getElementById("settingsForm");
  if (!form) return;

  form.storeName.value = s.storeName || "";
  form.logoUrl.value = s.logoUrl || "";
  form.currency.value = s.currency || "DZD";
  form.heroTitle_ar.value = s.heroTitle_ar || "";
  form.heroTitle_fr.value = s.heroTitle_fr || "";
  form.heroTitle_en.value = s.heroTitle_en || "";
  form.heroSub_ar.value = s.heroSub_ar || "";
  form.heroSub_fr.value = s.heroSub_fr || "";
  form.heroSub_en.value = s.heroSub_en || "";

  const heroSelect = document.getElementById("heroProductSelect");
  const products = getProducts();
  heroSelect.innerHTML = products
    .map((p) => `<option value="${p.id}" ${Number(p.id) === Number(s.heroProductId) ? "selected" : ""}>${pickLocalized(p, "title")}</option>`)
    .join("");
}

function renderAdminCategories() {
  const list = document.getElementById("categoriesList");
  const select = document.getElementById("prodCategorySelect");
  const cats = getCategories();

  list.innerHTML = cats.map((c) => `
    <div style="display:flex; justify-content:space-between; align-items:center; padding:8px 0; border-bottom:1px solid var(--line);">
      <span>${c.name_ar} / ${c.name_fr} / ${c.name_en}</span>
      <button class="icon-btn" style="width:32px;height:32px;" data-del-cat="${c.id}">🗑</button>
    </div>
  `).join("");

  select.innerHTML = cats
    .map((c) => `<option value="${c.id}">${pickLocalized(c, "name")}</option>`)
    .join("");

  list.querySelectorAll("[data-del-cat]").forEach((btn) => {
    btn.onclick = () => {
      const next = getCategories().filter((c) => Number(c.id) !== Number(btn.dataset.delCat));
      writeStore(STORE_KEYS.categories, next);
      renderAdminCategories();
      showToast("تم حذف الفئة");
    };
  });
}

function renderAdminProducts() {
  const wrap = document.getElementById("productsList");
  const products = getProducts();

  wrap.innerHTML = products.map((p) => `
    <div style="display:flex; justify-content:space-between; align-items:center; gap:10px; padding:10px 0; border-bottom:1px solid var(--line);">
      <div style="display:flex; align-items:center; gap:10px;">
        <img src="${(p.images && p.images[0]) || ""}" alt="" style="width:46px;height:46px;border-radius:10px;object-fit:cover;" />
        <div>
          <div style="font-weight:700;">${pickLocalized(p, "title")}</div>
          <div style="font-size:0.82rem; color:var(--muted);">${formatPrice(p.price)} ${Number(p.is_popular) === 1 ? "• ⭐ Popular" : ""}</div>
        </div>
      </div>
      <div style="display:flex; gap:6px;">
        <button class="btn-secondary" style="height:34px;padding:0 12px;font-size:0.8rem;" data-toggle-pop="${p.id}">⭐</button>
        <button class="icon-btn" style="width:34px;height:34px;" data-del-prod="${p.id}">🗑</button>
      </div>
    </div>
  `).join("");

  wrap.querySelectorAll("[data-toggle-pop]").forEach((btn) => {
    btn.onclick = () => {
      const next = getProducts().map((p) =>
        Number(p.id) === Number(btn.dataset.togglePop)
          ? { ...p, is_popular: Number(p.is_popular) === 1 ? 0 : 1 }
          : p
      );
      writeStore(STORE_KEYS.products, next);
      renderAdminProducts();
      renderAdminSettings();
      showToast("تم تحديث التمييز");
    };
  });

  wrap.querySelectorAll("[data-del-prod]").forEach((btn) => {
    btn.onclick = () => {
      const next = getProducts().filter((p) => Number(p.id) !== Number(btn.dataset.delProd));
      writeStore(STORE_KEYS.products, next);
      renderAdminProducts();
      renderAdminSettings();
      showToast("تم حذف المنتج");
    };
  });
}

function renderAdminOrders() {
  const wrap = document.getElementById("ordersList");
  const orders = getLocalOrders();
  if (!orders.length) {
    wrap.innerHTML = `<p style="color:var(--muted);">لا توجد طلبات مسجلة بعد.</p>`;
    return;
  }

  wrap.innerHTML = orders.map((o) => `
    <div style="padding:12px 0; border-bottom:1px solid var(--line);">
      <div style="display:flex; justify-content:space-between; font-weight:800;">
        <span>${o.customer_name} — ${o.phone}</span>
        <span>${formatPrice(o.total_price)}</span>
      </div>
      <div style="font-size:0.84rem; color:var(--muted); margin-top:4px;">
        ${o.wilaya} ${o.commune ? "• " + o.commune : ""} • المصدر: ${o.source || "store"}
      </div>
      <div style="margin-top:8px; display:flex; gap:8px; align-items:center;">
        <select class="input" style="max-width:190px;padding:6px 10px;" data-order-status="${o.id}">
          <option value="pending" ${o.status === "pending" ? "selected" : ""}>قيد التأكيد</option>
          <option value="confirmed" ${o.status === "confirmed" ? "selected" : ""}>مؤكد</option>
          <option value="shipped" ${o.status === "shipped" ? "selected" : ""}>تم الشحن</option>
          <option value="cancelled" ${o.status === "cancelled" ? "selected" : ""}>ملغي</option>
        </select>
      </div>
    </div>
  `).join("");

  wrap.querySelectorAll("[data-order-status]").forEach((sel) => {
    sel.onchange = () => {
      const next = getLocalOrders().map((o) =>
        Number(o.id) === Number(sel.dataset.orderStatus) ? { ...o, status: sel.value } : o
      );
      writeStore(STORE_KEYS.orders, next);
      showToast("تم تحديث حالة الطلب");
    };
  });
}

document.addEventListener("DOMContentLoaded", () => {
  // Tabs
  document.querySelectorAll(".tab-btn").forEach((btn) => {
    btn.onclick = () => {
      document.querySelectorAll(".tab-btn").forEach((b) => b.classList.remove("active"));
      document.querySelectorAll(".tab-panel").forEach((p) => (p.style.display = "none"));
      btn.classList.add("active");
      document.getElementById(btn.dataset.tab).style.display = "block";
    };
  });

  // Save Settings
  document.getElementById("settingsForm").onsubmit = (e) => {
    e.preventDefault();
    const fd = new FormData(e.target);
    const next = {
      ...getSettings(),
      storeName: fd.get("storeName").trim() || "Chic & Elegance",
      logoUrl: fd.get("logoUrl").trim(),
      currency: fd.get("currency").trim() || "DZD",
      heroTitle_ar: fd.get("heroTitle_ar").trim(),
      heroTitle_fr: fd.get("heroTitle_fr").trim(),
      heroTitle_en: fd.get("heroTitle_en").trim(),
      heroSub_ar: fd.get("heroSub_ar").trim(),
      heroSub_fr: fd.get("heroSub_fr").trim(),
      heroSub_en: fd.get("heroSub_en").trim(),
      heroProductId: Number(document.getElementById("heroProductSelect").value) || 1
    };
    writeStore(STORE_KEYS.settings, next);
    renderBrandHeader();
    showToast("تم حفظ إعدادات المتجر");
  };

  // Add Category
  document.getElementById("categoryForm").onsubmit = (e) => {
    e.preventDefault();
    const fd = new FormData(e.target);
    const cats = getCategories();
    cats.push({
      id: Date.now(),
      name_ar: fd.get("name_ar").trim(),
      name_fr: fd.get("name_fr").trim(),
      name_en: fd.get("name_en").trim()
    });
    writeStore(STORE_KEYS.categories, cats);
    e.target.reset();
    renderAdminCategories();
    showToast("تمت إضافة الفئة");
  };

  // Add Product
  document.getElementById("productForm").onsubmit = (e) => {
    e.preventDefault();
    const fd = new FormData(e.target);
    const images = String(fd.get("images") || "")
      .split(",")
      .map((s) => s.trim())
      .filter(Boolean);
    const sizes = String(fd.get("sizes") || "S,M,L")
      .split(",")
      .map((s) => s.trim())
      .filter(Boolean);

    const products = getProducts();
    products.unshift({
      id: Date.now(),
      category_id: Number(fd.get("category_id")) || 1,
      title_ar: fd.get("title_ar").trim(),
      title_fr: fd.get("title_fr").trim(),
      title_en: fd.get("title_en").trim(),
      description_ar: fd.get("description_ar").trim(),
      description_fr: fd.get("description_fr").trim(),
      description_en: fd.get("description_en").trim(),
      price: Number(fd.get("price")) || 0,
      old_price: Number(fd.get("old_price")) || 0,
      badge_ar: fd.get("badge_ar").trim(),
      badge_fr: fd.get("badge_fr").trim(),
      badge_en: fd.get("badge_en").trim(),
      discount_label: fd.get("discount_label").trim(),
      sizes,
      images: images.length ? images : ["https://images.unsplash.com/photo-1584917865442-de89df76afd3?auto=format&fit=crop&w=900&q=80"],
      is_popular: fd.get("is_popular") ? 1 : 0
    });

    writeStore(STORE_KEYS.products, products);
    e.target.reset();
    renderAdminProducts();
    renderAdminSettings();
    showToast("تمت إضافة المنتج");
  };

  renderAdminSettings();
  renderAdminCategories();
  renderAdminProducts();
  renderAdminOrders();
});