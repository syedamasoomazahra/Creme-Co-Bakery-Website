/* =====================================================================
   HEADER BEHAVIOUR: working search (with suggestions), quick category
   links, compact-on-scroll.  Uses globals from script.js:
   products, selectedCategory, searchTerm, renderProducts, productMatches
   ===================================================================== */
(function () {
  "use strict";
  var $id = function (id) { return document.getElementById(id); };
  var header = $id("header");
  var form = $id("header-search-form");
  var input = $id("header-search");
  var clearBtn = $id("header-search-clear");
  var box = $id("search-suggest");
  var mobileInput = $id("search-input");
  var activeIndex = -1;

  function esc(v) {
    return String(v).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }

  /* ---- show the results: filter, then bring the shop section into view ---- */
  function syncCategoryButtons() {
    document.querySelectorAll(".category-btn").forEach(function (b) {
      b.classList.toggle("active", b.dataset.category === selectedCategory);
    });
  }
  function scrollToShop() {
    var shop = $id("shop");
    if (shop) shop.scrollIntoView({ behavior: "smooth", block: "start" });
    var rc = $id("results-count");
    if (rc) { rc.classList.remove("flash"); void rc.offsetWidth; rc.classList.add("flash"); }
  }
  function updateEmptyMessage(term) {
    var h = document.querySelector("#empty-products h3");
    if (h) h.textContent = term ? "No treats found for \u201C" + term + "\u201D" : "No treats found";
  }
  function runSearch(term, scroll) {
    searchTerm = term.trim().toLowerCase();
    if (!$id("shop")) { localStorage.setItem("cremePendingSearch", term); if (scroll) window.location.href = "shop.html"; return; }
    selectedCategory = "All";
    syncCategoryButtons();
    renderProducts();
    updateEmptyMessage(term.trim());
    if (mobileInput && mobileInput.value !== term) mobileInput.value = term;
    if (input && input.value !== term) input.value = term;
    toggleClear();
    if (scroll) scrollToShop();
  }
  function toggleClear() { if (clearBtn) clearBtn.hidden = !(input && input.value); }

  /* ---- suggestions dropdown ---- */
  function highlight(text, term) {
    var words = term.toLowerCase().split(/[^a-z0-9]+/).filter(Boolean);
    var out = esc(text);
    words.forEach(function (w) {
      out = out.replace(new RegExp("(" + w.replace(/[.*+?^${}()|[\]\\]/g, "\\$&") + ")", "ig"), "<mark>$1</mark>");
    });
    return out;
  }
  function hideSuggest() { if (!box) return; box.hidden = true; box.innerHTML = ""; activeIndex = -1; }
  function showSuggest(term) {
    if (!box) return;
    term = term.trim();
    if (!term) { hideSuggest(); return; }
    var found = products.filter(function (p) { return productMatches(p, term); });
    if (!found.length) {
      box.innerHTML = '<div class="sg-empty"><i class="ri-search-line"></i>No treats match \u201C' + esc(term) + '\u201D</div>';
      box.hidden = false; activeIndex = -1; return;
    }
    var rows = found.slice(0, 5).map(function (p, i) {
      return '<button type="button" class="sg-item" role="option" data-name="' + esc(p.name) + '" data-i="' + i + '">' +
        '<img src="' + esc(p.image.replace(/w=\d+/, "w=120")) + '" alt="" loading="lazy">' +
        '<span class="sg-text"><strong>' + highlight(p.name, term) + '</strong><small>' + esc(p.category) + '</small></span>' +
        '<span class="sg-price">' + esc(money(p.price)) + '</span></button>';
    }).join("");
    if (found.length > 5) {
      rows += '<button type="button" class="sg-item sg-all" data-all="1">See all ' + found.length + ' results <i class="ri-arrow-right-line"></i></button>';
    }
    box.innerHTML = rows; box.hidden = false; activeIndex = -1;
  }
  function setActive(i) {
    var items = box.querySelectorAll(".sg-item");
    if (!items.length) return;
    activeIndex = (i + items.length) % items.length;
    items.forEach(function (el, k) { el.classList.toggle("is-active", k === activeIndex); });
  }

  if (form && input) {
    input.addEventListener("input", function () {
      toggleClear();
      showSuggest(input.value);
      runSearch(input.value, false);          // live filtering of the grid underneath
    });
    input.addEventListener("focus", function () { if (input.value.trim()) showSuggest(input.value); });
    input.addEventListener("keydown", function (e) {
      if (e.key === "ArrowDown") { e.preventDefault(); setActive(activeIndex + 1); }
      else if (e.key === "ArrowUp") { e.preventDefault(); setActive(activeIndex - 1); }
      else if (e.key === "Escape") { hideSuggest(); input.blur(); }
      else if (e.key === "Enter" && activeIndex >= 0) {
        e.preventDefault();
        var el = box.querySelectorAll(".sg-item")[activeIndex];
        if (el) el.click();
      }
    });
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      hideSuggest();
      runSearch(input.value, true);           // Enter / magnifier => jump to results
      input.blur();
    });
    clearBtn.addEventListener("click", function () {
      input.value = ""; hideSuggest(); runSearch("", false); input.focus();
    });
    box.addEventListener("mousedown", function (e) { e.preventDefault(); }); // keep focus while clicking
    box.addEventListener("click", function (e) {
      var item = e.target.closest(".sg-item");
      if (!item) return;
      var term = item.dataset.all ? input.value : item.dataset.name;
      hideSuggest();
      runSearch(term, true);
    });
    document.addEventListener("click", function (e) { if (!form.contains(e.target)) hideSuggest(); });
  }

  /* ---- mobile search bar: Enter jumps to the results too ---- */
  if (mobileInput) {
    mobileInput.addEventListener("keydown", function (e) {
      if (e.key === "Enter") { e.preventDefault(); runSearch(mobileInput.value, true); mobileInput.blur(); }
    });
    mobileInput.addEventListener("input", function () { updateEmptyMessage(mobileInput.value.trim()); });
  }
  var closeMobile = $id("close-search");
  if (closeMobile) closeMobile.addEventListener("click", function () { if (input) input.value = ""; toggleClear(); updateEmptyMessage(""); });

  /* ---- second-row category links ---- */
  document.querySelectorAll(".hnav a[data-cat]").forEach(function (a) {
    a.addEventListener("click", function (e) {
      if (!$id("shop")) return;
      e.preventDefault();
      selectedCategory = a.dataset.cat;
      searchTerm = "";
      if (input) input.value = "";
      if (mobileInput) mobileInput.value = "";
      toggleClear(); hideSuggest(); updateEmptyMessage("");
      syncCategoryButtons();
      renderProducts();
      document.querySelectorAll(".hnav a").forEach(function (x) { x.classList.toggle("is-current", x === a); });
      scrollToShop();
    });
  });
  document.querySelectorAll("#category-list [data-category]").forEach(function (b) {
    b.addEventListener("click", function () {
      document.querySelectorAll(".hnav a").forEach(function (x) { x.classList.remove("is-current"); });
    });
  });

  /* ---- account dropdown (orders, address, favourites, cart ...) ---- */
  var accBtn = $id("account-toggle"), accMenu = $id("account-menu");
  function readOrder() { try { return JSON.parse(localStorage.getItem("cremeLatestOrder")); } catch (e) { return null; } }
  function fillAccount() {
    var o = readOrder();
    var st = $id("account-status"), sub = $id("account-sub");
    if (!st || !sub) return;
    if (o && o.number) {
      var stage = (typeof trackingStages !== "undefined" && trackingStages[Math.max(0, Math.min(3, o.step || 0))]) || null;
      st.textContent = "Order " + o.number;
      sub.textContent = (stage ? stage.title : "In progress") + " \u00B7 " + money(o.total || 0);
    } else { st.textContent = "No orders yet"; sub.textContent = "Your latest order will show up here."; }
    if ($id("account-fav-count")) $id("account-fav-count").textContent = (typeof favorites !== "undefined") ? favorites.length : 0;
    if ($id("account-cart-count")) $id("account-cart-count").textContent = (typeof cart !== "undefined") ? cart.reduce(function (s, i) { return s + (i.quantity || i.qty || 1); }, 0) : 0;
  }
  function closeAccount() { if (accMenu) { accMenu.hidden = true; accBtn.setAttribute("aria-expanded", "false"); } }
  if (accBtn && accMenu) {
    accBtn.addEventListener("click", function (e) {
      e.stopPropagation();
      var opening = accMenu.hidden;
      if (opening) fillAccount();
      accMenu.hidden = !opening;
      accBtn.setAttribute("aria-expanded", String(opening));
    });
    accMenu.addEventListener("click", function (e) {
      var t = e.target.closest("a,button");
      if (!t) return;
      if (t.id === "account-favs") { var f = $id("favorites-toggle"); if (f) f.click(); }
      if (t.id === "account-cart") { var c = $id("cart-toggle"); if (c) c.click(); }
      closeAccount();
    });
    document.addEventListener("click", function (e) { if (!accMenu.contains(e.target)) closeAccount(); });
    document.addEventListener("keydown", function (e) { if (e.key === "Escape") closeAccount(); });
  }

  /* ---- compact header when scrolling ---- */
  function onScroll() { header.classList.toggle("is-scrolled", window.scrollY > 90); }
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();
})();
