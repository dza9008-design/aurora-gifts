const STATUS_MAP = {
  delivered: "delivered",
  livree: "delivered",
  livre: "delivered",
  completed: "delivered",
  received: "delivered",
  shipped: "shipped",
  in_transit: "shipped",
  en_transit: "shipped",
  confirmed: "confirmed",
  cancelled: "cancelled",
  returned: "cancelled"
};

function normalizeStatus(raw) {
  const key = String(raw || "").trim().toLowerCase().replace(/\s+/g, "_");
  return STATUS_MAP[key] || "shipped";
}

function jsonResponse(data, status = 200) {
  return new Response(JSON.stringify(data), {
    status,
    headers: { "Content-Type": "application/json; charset=utf-8" }
  });
}

export async function onRequestPost(context) {
  const { request, env } = context;
  const token = env.DELIVERY_API_TOKEN;
  const baseUrl = (env.DELIVERY_BASE_URL || "https://api.ecotrack.dz").replace(/\/+$/, "");

  if (!token) {
    return jsonResponse({ ok: false, error: "DELIVERY_API_TOKEN غير مضبوط في إعدادات الخادم" }, 500);
  }

  let body = {};
  try {
    body = await request.json();
  } catch {
    return jsonResponse({ ok: false, error: "صيغة الطلب غير صالحة" }, 400);
  }

  const action = body.action || "send";
  const headers = {
    "Content-Type": "application/json",
    Accept: "application/json",
    Authorization: `Bearer ${token}`,
    "X-API-KEY": token
  };

  try {
    if (action === "track") {
      const res = await fetch(`${baseUrl}/api/v1/orders/track`, { method: "GET", headers });
      const data = await res.json().catch(() => ({}));
      const rawOrders = Array.isArray(data.orders) ? data.orders : [];
      const orders = rawOrders.map((o) => ({
        reference: String(o.reference || o.id || ""),
        status: normalizeStatus(o.status),
        tracking_code: o.tracking_code || o.tracking || o.id || ""
      }));
      return jsonResponse({ ok: res.ok, orders });
    }

    const order = body.order || {};
    const payload = {
      provider: env.DELIVERY_PROVIDER || body.provider || "ecotrack",
      hub_id: body.hubId || "",
      reference: String(order.id || ""),
      customer_name: order.customer_name || "",
      phone: order.phone || "",
      wilaya: order.wilaya || "",
      commune: order.commune || "",
      address: order.address || "",
      delivery_mode: order.delivery_mode || "home",
      total_price: Number(order.total_price || 0),
      product_title: order.product_title || "",
      qty: Number(order.qty || 1)
    };

    const res = await fetch(`${baseUrl}/api/v1/orders`, {
      method: "POST",
      headers,
      body: JSON.stringify(payload)
    });
    const data = await res.json().catch(() => ({}));

    if (!res.ok) {
      return jsonResponse({ ok: false, error: data.message || `HTTP ${res.status}` }, res.status);
    }

    return jsonResponse({
      ok: true,
      tracking_code: data.tracking_code || data.tracking || data.id || `TRK-${String(order.id || Date.now()).slice(-6)}`,
      remote_status: normalizeStatus(data.status || "shipped")
    });
  } catch (err) {
    return jsonResponse({ ok: false, error: err.message || "فشل الاتصال بشركة التوصيل" }, 502);
  }
}