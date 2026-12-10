
/* Creme & Co. – enhancements: videos, animations, maps, backend orders (with demo fallback) */
const BAKERY = { address: "Saddar, Rawalpindi, Pakistan", lat: 33.5973, lng: 73.0479 };
const API = "api/";
const USE_BACKEND = true;
const FALLBACK_IMG = "data:image/svg+xml;utf8," + encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 300"><rect width="400" height="300" fill="#3b4047"/><g fill="none" stroke="#e0bd74" stroke-width="3" stroke-linecap="round"><path d="M150 170h100l-10 40h-80z"/><path d="M155 170c0-20 15-28 25-28 5-15 20-22 32-16 12-3 24 4 24 16 8 4 12 12 12 28"/><circle cx="200" cy="112" r="7"/></g></svg>');
const esc = (v) => String(v).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

/* ---- images: never show a broken picture ---- */
document.addEventListener("error", (e) => {
  const t = e.target;
  if (t.tagName === "IMG" && t.src !== FALLBACK_IMG) {
    t.src = FALLBACK_IMG;
  }
}, true);

const sweepImages = () => document.querySelectorAll("img").forEach((i) => {
  if (i.complete && i.naturalWidth === 0 && i.src !== FALLBACK_IMG) i.src = FALLBACK_IMG;
});
sweepImages();
addEventListener("load", sweepImages);

/* ---- videos: click opens YouTube ---- */
const yt = (q) => "https://www.youtube.com/results?search_query=" + encodeURIComponent(q);
const bakeryVideos = [
  { title: "The art of croissant baking", tag: "Pastry", img: "photo-1555507036-ab1f4038808a", url: yt("croissant making bakery") },
  { title: "Decorating a celebration cake", tag: "Cakes", img: "photo-1578985545062-69928b1d9587", url: yt("cake decorating bakery") },
  { title: "Inside a busy bakery kitchen", tag: "Behind the scenes", img: "photo-1509440159596-0249088772ff", url: yt("bakery behind the scenes") },
];

const videoGrid = $("#video-grid");
if (videoGrid) videoGrid.innerHTML = bakeryVideos.map((v) => `
  <a class="video-card" data-reveal href="${v.url}" target="_blank" rel="noopener" aria-label="Watch ${esc(v.title)} on YouTube">
    <img src="https://images.unsplash.com/${v.img}?auto=format&fit=crop&w=900&q=80" alt="${esc(v.title)}" loading="lazy">
    <span class="play-btn"><i class="ri-play-fill"></i></span>
    <span class="video-caption"><small>${v.tag}</small>${esc(v.title)}</span>
  </a>`).join("");

/* ---- scroll reveal + progress bar + floating decorations ---- */
document.querySelectorAll(".section-heading,.hero-content,.hero-image-wrap,.benefits-grid>div,.about-image-wrap,.about-content,.promo-inner>*,.contact-copy,.contact-form,.address-grid>*,.review-summary,.footer-main>*").forEach((el, i) => {
  el.setAttribute("data-reveal", el.matches(".about-image-wrap,.hero-content") ? "left" : el.matches(".about-content,.hero-image-wrap") ? "right" : "");
  el.style.transitionDelay = (i % 4) * 90 + "ms";
});

const io = new IntersectionObserver((es) => es.forEach((e) => {
  if (e.isIntersecting) {
    e.target.classList.add("revealed");
    io.unobserve(e.target);
  }
}), { threshold: .1 });

const watchReveal = () => document.querySelectorAll("[data-reveal]:not(.revealed)").forEach((el) => io.observe(el));
watchReveal();

new MutationObserver(() => document.querySelectorAll("#product-grid .product-card:not([data-reveal])").forEach((c) => {
  c.setAttribute("data-reveal", "");
  io.observe(c);
})).observe($("#product-grid") || document.body, { childList: true });

document.querySelectorAll("#product-grid .product-card").forEach((c) => {
  c.setAttribute("data-reveal", "");
  io.observe(c);
});

const bar = document.createElement("div");
bar.className = "scroll-progress";
document.body.appendChild(bar);

addEventListener("scroll", () => {
  bar.style.width = (scrollY / (document.documentElement.scrollHeight - innerHeight) * 100) + "%";
});

[["ri-cake-3-line", "6%", "12%", 38, "0s"], ["ri-cake-2-line", "46%", "6%", 28, "1.2s"], ["ri-heart-3-fill", "88%", "78%", 26, "2s"], ["ri-sparkling-2-fill", "52%", "86%", 30, ".6s"], ["ri-cup-line", "3%", "74%", 30, "1.8s"]].forEach(([ic, l, t, s, d]) => {
  const hero = $(".hero");
  if (hero) {
    const i = document.createElement("i");
    i.className = `float-deco ${ic}`;
    Object.assign(i.style, { left: l, top: t, fontSize: s + "px", animationDelay: d });
    hero.appendChild(i);
  }
});

/* ---- maps ---- */
const mapSrc = (o) => "https://www.google.com/maps?q=" + (o.lat && o.lng ? `${o.lat},${o.lng}` : encodeURIComponent(o.address + ", Pakistan")) + "&z=16&output=embed";
const setMap = (id, o) => {
  const f = document.getElementById(id);
  if (f) f.src = mapSrc(o);
};

if ($("#bakery-address")) $("#bakery-address").textContent = BAKERY.address;

let order = readStorage("cremeLatestOrder", null);

const showOrderOnMap = () => {
  if (order) {
    setMap("location-map", order);
    if ($("#map-caption")) $("#map-caption").innerHTML = `Showing the delivery location for order <strong>${esc(order.number)}</strong>: ${esc(order.address)}`;
  } else {
    setMap("location-map", { lat: BAKERY.lat, lng: BAKERY.lng, address: BAKERY.address });
  }
};

showOrderOnMap();

const savedAddr = localStorage.getItem("cremeDeliveryAddress") || "";
if ($("#saved-address-input")) $("#saved-address-input").value = savedAddr;
if (savedAddr && $("#checkout-address")) $("#checkout-address").value = savedAddr;

$("#saved-address-form")?.addEventListener("submit", (e) => {
  e.preventDefault();
  const v = $("#saved-address-input").value.trim();
  if (!v) return;
  localStorage.setItem("cremeDeliveryAddress", v);
  $("#checkout-address").value = v;
  setMap("location-map", { address: v });
  showToast("Address saved and shown on the map.");
});

function locate(done) {
  if (!navigator.geolocation) return showToast("Location is not supported by this browser.");
  showToast("Please allow location access.");
  navigator.geolocation.getCurrentPosition(
    (p) => done(+p.coords.latitude.toFixed(6), +p.coords.longitude.toFixed(6)),
    () => showToast("Location was not allowed. Type your address instead."),
    { enableHighAccuracy: true, timeout: 12000 }
  );
}

$("#use-location")?.addEventListener("click", () => locate((lat, lng) => {
  setMap("location-map", { lat, lng });
  showToast("Your current location is on the map.");
}));

/* checkout: typed address -> live map preview */
let mapTimer;
const ckAddr = $("#checkout-address");

const refreshCheckoutMap = () => {
  const lat = $("#checkout-lat").value;
  const lng = $("#checkout-lng").value;
  const a = ckAddr.value.trim();

  if (lat && lng) setMap("checkout-map", { lat, lng });
  else if (a.length > 5) setMap("checkout-map", { address: a });
};

if (ckAddr) ckAddr.addEventListener("input", () => {
  $("#checkout-lat").value = "";
  $("#checkout-lng").value = "";
  clearTimeout(mapTimer);
  mapTimer = setTimeout(refreshCheckoutMap, 700);
});

$("#checkout-open")?.addEventListener("click", () => setTimeout(refreshCheckoutMap, 200));

$("#checkout-locate")?.addEventListener("click", () => locate(async (lat, lng) => {
  $("#checkout-lat").value = lat;
  $("#checkout-lng").value = lng;
  setMap("checkout-map", { lat, lng });

  if (!ckAddr.value.trim()) {
    try {
      const r = await (await fetch(`https://nominatim.openstreetmap.org/reverse?format=json&lat=${lat}&lon=${lng}`)).json();
      ckAddr.value = r.display_name || "";
    } catch (_) {}
  }

  showToast("Location pinned. The rider will get this exact point.");
}));

/* ---- API helper ---- */
async function api(path, data) {
  if (!USE_BACKEND) return null;

  try {
    const r = await fetch(API + path, data ? {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data)
    } : undefined);

    const j = await r.json();
    return { ok: r.ok, ...j };
  } catch (_) {
    return null;
  }
}

/* ---- checkout -> backend ---- */
$("#checkout-form")?.addEventListener("submit", async (e) => {
  e.preventDefault();

  if (!cart.length) {
    closeCheckout();
    return showToast("Your cart is empty.");
  }

  const f = new FormData(e.target);
  const btn = e.target.querySelector("[type=submit]");
  btn.disabled = true;

  const payload = {
    name: f.get("name"),
    email: f.get("email"),
    phone: f.get("phone"),
    address: f.get("address"),
    lat: f.get("lat"),
    lng: f.get("lng"),
    notes: f.get("notes"),
    items: cart.map((c) => ({ id: c.id, qty: c.quantity }))
  };

  let res = await api("place_order.php", payload);
  let demo = false;

  if (!res) {
    demo = true;
    res = {
      ok: true,
      order_no: "CC" + Date.now().toString().slice(-7),
      total: cart.reduce((s, c) => s + products.find((p) => p.id === c.id).price * c.quantity, 0)
    };
  }

  btn.disabled = false;

  if (!res.ok) return showToast(res.error || "Could not place the order.");

  order = {
    number: res.order_no,
    phone: payload.phone,
    total: res.total,
    address: payload.address,
    lat: payload.lat,
    lng: payload.lng,
    status: "pending",
    demo
  };

  localStorage.setItem("cremeLatestOrder", JSON.stringify(order));
  localStorage.setItem("cremeDeliveryAddress", payload.address);

  cart = [];
  saveCart();
  renderCart();
  e.target.reset();
  closeCheckout();
  closeCart();

  showOrderOnMap();
  renderTracking();

  if ($("#orders")) $("#orders").scrollIntoView({ behavior: "smooth" });
  else window.location.href = "orders.html";

  showToast(demo ? `Demo order ${order.number} (preview).` : `Thank you! Order ${order.number} placed.`);
}, true);

/* ---- tracking: database status converted to customer stages ---- */
const STAGES = [
  ["pending", "Order placed", "ri-file-list-3-line", "We have received your order."],
  ["confirmed", "Confirmed", "ri-checkbox-circle-line", "The bakery confirmed your order."],
  ["preparing", "Being prepared", "ri-cake-3-line", "Our kitchen is baking your treats."],
  ["dispatched", "Out for delivery", "ri-bike-line", "Your rider is on the way."],
  ["delivered", "Delivered", "ri-home-heart-line", "Your sweet order has arrived."]
];

function renderTracking() {

  const box = $("#tracking-card");
  if (!order || !box) return;

  const statusMap = {
    pending: "pending",
    processing: "preparing",
    shipped: "dispatched",
    delivered: "delivered",
    cancelled: "cancelled",
    confirmed: "confirmed",
    preparing: "preparing",
    dispatched: "dispatched"
  };

  const trackingStatus = statusMap[order.status] || "pending";
  const step = Math.max(0, STAGES.findIndex((s) => s[0] === trackingStatus));
  const cancelled = trackingStatus === "cancelled";

  box.innerHTML = `
    <div class="tracking-top">
      <div>
        <span class="eyebrow">ORDER ${esc(order.number)}</span>
        <h3>${cancelled ? "Order cancelled" : STAGES[step][1]}</h3>
        <p>${cancelled ? "Please contact us for help." : STAGES[step][3]}</p>
      </div>
      <div>
        <small>Order total</small><br>
        <strong>${money(order.total)}</strong>
      </div>
    </div>

    <div class="tracking-steps">
      ${STAGES.map((s, i) => `
        <div class="tracking-step ${i <= step && !cancelled ? "done" : ""}">
          <div class="step-icon"><i class="${s[2]}"></i></div>
          <span>${s[1]}</span>
        </div>
      `).join("")}
    </div>

    <div class="tracking-progress">
      <span style="width:${cancelled ? 0 : (step + 1) * 20}%"></span>
    </div>

    <div class="tracking-actions">
      <small>Delivering to: ${esc(order.address || "")}</small>
      ${order.demo ? '<button id="advance-tracking">Simulate next update <i class="ri-arrow-right-line"></i></button>' : ""}
    </div>

    <div class="tracking-map">
      <iframe title="Delivery location" loading="lazy" src="${mapSrc(order)}"></iframe>
    </div>

    ${order.demo ? '<p class="form-note">Preview mode: order status is simulated in this browser.</p>' : ""}
  `;

  const adv = $("#advance-tracking");

  if (adv) {
    adv.onclick = () => {
      order.status = STAGES[Math.min(4, step + 1)][0];
      localStorage.setItem("cremeLatestOrder", JSON.stringify(order));
      renderTracking();
    };
  }
}

async function pollOrder() {
  if (!order || order.demo || order.status === "delivered" || order.status === "cancelled") return;

  const r = await api(
    `order_status.php?order=${encodeURIComponent(order.number)}&phone=${encodeURIComponent(order.phone)}`
  );

  if (r && r.ok && r.status !== order.status) {
    order.status = r.status;
    localStorage.setItem("cremeLatestOrder", JSON.stringify(order));
    renderTracking();
    showToast("Order update: " + r.status_label);
  }
}

renderTracking();
pollOrder();
setInterval(pollOrder, 15000);

/* ---- contact + newsletter -> backend ---- */
$("#contact-form")?.addEventListener("submit", async (e) => {
  e.preventDefault();
  const f = new FormData(e.target);
  const r = await api("contact.php", {
    name: f.get("name"),
    email: f.get("email"),
    message: f.get("message")
  });

  showToast(r && r.ok || !USE_BACKEND ? "Thank you! Your message has been prepared." : r ? r.error : "Could not send.");
  if (!USE_BACKEND || (r && r.ok)) e.target.reset();
});

$("#newsletter-form")?.addEventListener("submit", async (e) => {
  e.preventDefault();
  const r = await api("newsletter.php", { email: $("#newsletter-email").value });

  showToast(r && r.ok || !USE_BACKEND ? "Thank you for subscribing!" : r ? r.error : "Could not subscribe.");
  if (!USE_BACKEND || (r && r.ok)) e.target.reset();
});

/* ---- LOAD PRODUCTS FROM PHP DATABASE ---- */
async function loadProductsFromDatabase() {
  try {
    const response = await fetch("api/get_products.php");
    const data = await response.json();

    if (data.success && Array.isArray(data.products)) {
      const databaseProducts = data.products.map(p => ({
        ...p,
        id: Number(p.id),
        price: Number(p.price),
        rating: Number(p.rating)
      }));

      const databaseIds = new Set(databaseProducts.map(p => p.id));
      products = [...databaseProducts, ...products.filter(p => !databaseIds.has(p.id))];
      renderProducts();
    }
  } catch (error) {
    console.error("Products loading failed:", error);
  }
}

loadProductsFromDatabase();

/* ---- complete home category grid ---- */
(() => {
  const grid = document.querySelector(".home-categories .category-grid");
  if (!grid) return;

  const categories = [
    ["Cakes","cakes.webp"],["Cupcakes","cupcakes.webp"],["Cookies","cookies.webp"],["Pastries","pastries.webp"],
    ["Donuts","donuts.webp"],["Brownies","brownies.webp"],["Pizza","pizza.webp"],["Burgers","burgers.webp"],
    ["Sandwiches","sandwiches.webp"],["Puffs","puffs.webp"],["Snacks","snacks.webp"],["Wraps","wraps.webp"],
    ["Rolls","rolls.webp"],["Breads","breads.webp"],["Drinks","drinks.webp"]
  ];

  categories.forEach(([name, image]) => {
    if (grid.querySelector(`[data-category="${name}"]`)) return;

    const tile = document.createElement("a");
    tile.className = "category-tile";
    tile.dataset.category = name;
    tile.href = `shop.html?category=${encodeURIComponent(name)}#shop`;
    tile.setAttribute("aria-label", `View ${name}`);
    tile.innerHTML = `<img src="assets/categories/${image}" alt="${name}" loading="lazy" width="640" height="420"><span class="category-tile-info"><strong>${name}</strong><span class="category-view">View More <i class="ri-arrow-right-line" aria-hidden="true"></i></span></span>`;
    grid.appendChild(tile);
  });
})();

/* ---- bakery video play/pause control ---- */
(() => {
  const video = document.getElementById("bakery-loop-video");
  const button = document.getElementById("video-play-toggle");
  if (!video || !button) return;

  const update = () => {
    const paused = video.paused;
    button.setAttribute("aria-label", paused ? "Play bakery video" : "Pause bakery video");
    button.innerHTML = paused
      ? '<i class="ri-play-fill"></i><span>Play video</span>'
      : '<i class="ri-pause-fill"></i><span>Pause video</span>';
  };

  button.addEventListener("click", () => {
    if (video.paused) video.play().catch(() => {});
    else video.pause();
    update();
  });

  video.addEventListener("play", update);
  video.addEventListener("pause", update);
  update();
})();

/* ---- promotional banner carousel ---- */
(() => {
  const slider = document.getElementById("promo-slider");
  if (!slider) return;

  const slides = [...slider.querySelectorAll(".promo-slide")];
  const dots = [...slider.querySelectorAll(".promo-dots button")];
  const previous = document.getElementById("promo-prev");
  const next = document.getElementById("promo-next");

  let current = 0;
  let timer;

  const show = (index) => {
    current = (index + slides.length) % slides.length;
    slides.forEach((slide, i) => slide.classList.toggle("is-active", i === current));
    dots.forEach((dot, i) => dot.classList.toggle("is-active", i === current));
  };

  const stop = () => clearInterval(timer);

  const start = () => {
    stop();
    if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      timer = setInterval(() => show(current + 1), 2000);
    }
  };

  previous?.addEventListener("click", () => { show(current - 1); start(); });
  next?.addEventListener("click", () => { show(current + 1); start(); });
  dots.forEach((dot, i) => dot.addEventListener("click", () => { show(i); start(); }));

  slider.addEventListener("mouseenter", stop);
  slider.addEventListener("mouseleave", start);
  slider.addEventListener("focusin", stop);
  slider.addEventListener("focusout", start);

  document.addEventListener("visibilitychange", () => document.hidden ? stop() : start());

  show(0);
  start();
})();




