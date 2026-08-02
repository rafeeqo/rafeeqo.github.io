(function () {
  "use strict";

  /* ============================================================
     CONFIG — replace with your real WhatsApp business number
     Format: country code + number, no + or spaces, e.g. 923001234567
     ============================================================ */
  var WHATSAPP_NUMBER = "923001234567";

  /* ============================================================
     Language toggle
     ============================================================ */
  var body = document.body;
  var langToggle = document.getElementById("langToggle");

  function applyLang(lang) {
    if (lang === "ur") {
      body.classList.remove("show-en");
      body.classList.add("show-ur");
      document.documentElement.setAttribute("lang", "ur");
      document.documentElement.setAttribute("dir", "rtl");
    } else {
      body.classList.remove("show-ur");
      body.classList.add("show-en");
      document.documentElement.setAttribute("lang", "en");
      document.documentElement.setAttribute("dir", "ltr");
    }
    localStorage.setItem("rafeeqo_lang", lang);
  }

  var savedLang = localStorage.getItem("rafeeqo_lang");
  if (savedLang) applyLang(savedLang);

  langToggle.addEventListener("click", function () {
    var current = body.classList.contains("show-ur") ? "ur" : "en";
    applyLang(current === "ur" ? "en" : "ur");
  });

  /* ============================================================
     Cart state (persisted in localStorage)
     ============================================================ */
  var CART_KEY = "rafeeqo_cart";
  var cart = loadCart();

  function loadCart() {
    try {
      return JSON.parse(localStorage.getItem(CART_KEY)) || [];
    } catch (e) {
      return [];
    }
  }

  function saveCart() {
    localStorage.setItem(CART_KEY, JSON.stringify(cart));
  }

  function addToCart(item) {
    var existing = cart.find(function (i) { return i.id === item.id; });
    if (existing) {
      existing.qty += 1;
    } else {
      cart.push({ id: item.id, nameEn: item.nameEn, nameUr: item.nameUr, price: item.price, qty: 1 });
    }
    saveCart();
    renderCart();
  }

  function changeQty(id, delta) {
    var item = cart.find(function (i) { return i.id === id; });
    if (!item) return;
    item.qty += delta;
    if (item.qty <= 0) {
      cart = cart.filter(function (i) { return i.id !== id; });
    }
    saveCart();
    renderCart();
  }

  function removeItem(id) {
    cart = cart.filter(function (i) { return i.id !== id; });
    saveCart();
    renderCart();
  }

  function cartTotal() {
    return cart.reduce(function (sum, i) { return sum + i.price * i.qty; }, 0);
  }

  function cartCount() {
    return cart.reduce(function (sum, i) { return sum + i.qty; }, 0);
  }

  /* ============================================================
     Cart rendering
     ============================================================ */
  var cartCountEl = document.getElementById("cartCount");
  var cartItemsEl = document.getElementById("cartItems");
  var cartEmptyEl = document.getElementById("cartEmpty");
  var cartSummaryEl = document.getElementById("cartSummary");
  var cartTotalEl = document.getElementById("cartTotal");

  function isUrdu() {
    return body.classList.contains("show-ur");
  }

  function renderCart() {
    var count = cartCount();
    if (count > 0) {
      cartCountEl.hidden = false;
      cartCountEl.textContent = count;
    } else {
      cartCountEl.hidden = true;
    }

    cartItemsEl.innerHTML = "";

    if (cart.length === 0) {
      cartEmptyEl.hidden = false;
      cartSummaryEl.hidden = true;
      return;
    }

    cartEmptyEl.hidden = true;
    cartSummaryEl.hidden = false;

    cart.forEach(function (item) {
      var li = document.createElement("li");
      li.className = "cart-item";
      li.innerHTML =
        '<div>' +
          '<div class="cart-item-name">' + (isUrdu() ? item.nameUr : item.nameEn) + '</div>' +
          '<div class="cart-item-meta">Rs. ' + item.price + ' × ' + item.qty + '</div>' +
        '</div>' +
        '<div class="cart-item-controls">' +
          '<button type="button" class="qty-btn" data-action="dec" data-id="' + item.id + '" aria-label="Decrease quantity">−</button>' +
          '<span>' + item.qty + '</span>' +
          '<button type="button" class="qty-btn" data-action="inc" data-id="' + item.id + '" aria-label="Increase quantity">+</button>' +
        '</div>';
      cartItemsEl.appendChild(li);
    });

    cartTotalEl.textContent = "Rs. " + cartTotal();
  }

  cartItemsEl.addEventListener("click", function (e) {
    var btn = e.target.closest(".qty-btn");
    if (!btn) return;
    var id = btn.getAttribute("data-id");
    var action = btn.getAttribute("data-action");
    changeQty(id, action === "inc" ? 1 : -1);
  });

  /* ============================================================
     Add-to-cart buttons on product cards
     ============================================================ */
  document.querySelectorAll(".card").forEach(function (card) {
    var btn = card.querySelector(".btn-add");
    btn.addEventListener("click", function () {
      addToCart({
        id: card.getAttribute("data-id"),
        nameEn: card.getAttribute("data-name-en"),
        nameUr: card.getAttribute("data-name-ur"),
        price: parseFloat(card.getAttribute("data-price"))
      });
      var enLabel = btn.querySelector(".lang-en");
      var urLabel = btn.querySelector(".lang-ur");
      var prevEn = enLabel.textContent, prevUr = urLabel.textContent;
      enLabel.textContent = "Added ✓";
      urLabel.textContent = "شامل ہو گیا ✓";
      btn.classList.add("added");
      setTimeout(function () {
        enLabel.textContent = prevEn;
        urLabel.textContent = prevUr;
        btn.classList.remove("added");
      }, 1200);
      openCart();
    });
  });

  /* ============================================================
     Cart drawer open/close
     ============================================================ */
  var overlay = document.getElementById("cartOverlay");
  var drawer = document.getElementById("cartDrawer");
  var openBtn = document.getElementById("cartOpenBtn");
  var closeBtn = document.getElementById("cartCloseBtn");

  function openCart() {
    overlay.hidden = false;
    drawer.hidden = false;
    document.body.style.overflow = "hidden";
  }
  function closeCart() {
    overlay.hidden = true;
    drawer.hidden = true;
    document.body.style.overflow = "";
  }

  openBtn.addEventListener("click", openCart);
  closeBtn.addEventListener("click", closeCart);
  overlay.addEventListener("click", closeCart);
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape" && !drawer.hidden) closeCart();
  });

  /* ============================================================
     Order form → WhatsApp
     ============================================================ */
  var orderForm = document.getElementById("orderForm");
  orderForm.addEventListener("submit", function (e) {
    e.preventDefault();
    if (cart.length === 0) return;

    var name = orderForm.name.value.trim();
    var phone = orderForm.phone.value.trim();
    var address = orderForm.address.value.trim();
    var notes = orderForm.notes.value.trim();

    var lines = [];
    lines.push("Rafeeqo — New Order");
    lines.push("");
    cart.forEach(function (item) {
      lines.push("• " + item.nameEn + " x" + item.qty + " — Rs. " + (item.price * item.qty));
    });
    lines.push("");
    lines.push("Total: Rs. " + cartTotal());
    lines.push("");
    lines.push("Name: " + name);
    lines.push("Phone: " + phone);
    lines.push("Address: " + address);
    if (notes) lines.push("Notes: " + notes);
    lines.push("");
    lines.push("Payment: Cash on Delivery");

    var message = encodeURIComponent(lines.join("\n"));
    var url = "https://wa.me/" + WHATSAPP_NUMBER + "?text=" + message;
    window.open(url, "_blank");
  });

  /* ============================================================
     Init
     ============================================================ */
  renderCart();
})();
