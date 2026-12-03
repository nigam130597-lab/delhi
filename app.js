/**
 * Delhi Brother Traders — Storefront Interactivity, Cart, Wishlist & Checkout
 */
(function () {
  const DATA = window.DBT_DATA;
  const FREE_SHIPPING_THRESHOLD = 999;
  const SHIPPING_FEE = 79;

  const STORAGE_KEYS = {
    CART: "dbt_cart_v1",
    WISHLIST: "dbt_wishlist_v1",
    COUPON: "dbt_coupon_v1"
  };

  const state = {
    category: "all",
    search: "",
    sort: "featured",
    cart: loadJSON(STORAGE_KEYS.CART, []),
    wishlist: loadJSON(STORAGE_KEYS.WISHLIST, []),
    couponCode: loadJSON(STORAGE_KEYS.COUPON, ""),
    paymentMethod: "UPI (GPay / PhonePe / Paytm)"
  };

  // DOM References
  const el = {
    siteHeader: document.getElementById("siteHeader"),
    mainNav: document.getElementById("mainNav"),
    mobileMenuBtn: document.getElementById("mobileMenuBtn"),
    categoryGrid: document.getElementById("categoryGrid"),
    filterPills: document.getElementById("filterPills"),
    searchInput: document.getElementById("searchInput"),
    sortSelect: document.getElementById("sortSelect"),
    productGrid: document.getElementById("productGrid"),
    resultCounter: document.getElementById("resultCounter"),
    testimonialGrid: document.getElementById("testimonialGrid"),
    backdrop: document.getElementById("backdrop"),
    cartDrawer: document.getElementById("cartDrawer"),
    wishlistDrawer: document.getElementById("wishlistDrawer"),
    quickViewModal: document.getElementById("quickViewModal"),
    checkoutModal: document.getElementById("checkoutModal"),
    cartCount: document.getElementById("cartCount"),
    wishlistCount: document.getElementById("wishlistCount"),
    shippingProgress: document.getElementById("shippingProgress"),
    cartItems: document.getElementById("cartItems"),
    cartFooter: document.getElementById("cartFooter"),
    couponInput: document.getElementById("couponInput"),
    couponNote: document.getElementById("couponNote"),
    cartSubtotal: document.getElementById("cartSubtotal"),
    discountRow: document.getElementById("discountRow"),
    cartDiscount: document.getElementById("cartDiscount"),
    cartShipping: document.getElementById("cartShipping"),
    cartTotal: document.getElementById("cartTotal"),
    wishlistItems: document.getElementById("wishlistItems"),
    quickViewContent: document.getElementById("quickViewContent"),
    checkoutContent: document.getElementById("checkoutContent"),
    toast: document.getElementById("toast")
  };

  let toastTimer = null;

  function loadJSON(key, fallback) {
    try {
      const raw = localStorage.getItem(key);
      return raw ? JSON.parse(raw) : fallback;
    } catch {
      return fallback;
    }
  }

  function saveState() {
    try {
      localStorage.setItem(STORAGE_KEYS.CART, JSON.stringify(state.cart));
      localStorage.setItem(STORAGE_KEYS.WISHLIST, JSON.stringify(state.wishlist));
      localStorage.setItem(STORAGE_KEYS.COUPON, JSON.stringify(state.couponCode));
    } catch {
      // Ignore storage errors in restricted browsing modes
    }
  }

  function formatINR(amount) {
    return "₹" + Number(amount).toLocaleString("en-IN");
  }

  function showToast(message) {
    el.toast.textContent = message;
    el.toast.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.toast.classList.remove("show"), 2600);
  }

  function getProductById(id) {
    return DATA.products.find((p) => p.id === id);
  }

  function getFilteredProducts() {
    const query = state.search.trim().toLowerCase();
    let list = DATA.products.filter((item) => {
      const catMatch = state.category === "all" || item.category === state.category;
      const searchMatch =
        !query ||
        item.name.toLowerCase().includes(query) ||
        item.categoryLabel.toLowerCase().includes(query) ||
        item.stone.toLowerCase().includes(query) ||
        item.finish.toLowerCase().includes(query);
      return catMatch && searchMatch;
    });

    if (state.sort === "price-asc") {
      list = [...list].sort((a, b) => a.price - b.price);
    } else if (state.sort === "price-desc") {
      list = [...list].sort((a, b) => b.price - a.price);
    } else if (state.sort === "rating") {
      list = [...list].sort((a, b) => b.rating - a.rating || b.reviews - a.reviews);
    }
    return list;
  }

  function renderCategories() {
    el.categoryGrid.innerHTML = DATA.categories
      .map(
        (cat) => `
        <button type="button" class="category-card ${state.category === cat.id ? "active" : ""}" data-cat="${cat.id}">
          <div class="category-thumb">
            <img src="${cat.image}" alt="${cat.name}" loading="lazy" />
          </div>
          <h3>${cat.name}</h3>
          <p>${cat.subtitle}</p>
        </button>
      `
      )
      .join("");

    el.filterPills.innerHTML = DATA.categories
      .map(
        (cat) => `
        <button type="button" class="filter-pill ${state.category === cat.id ? "active" : ""}" data-cat="${cat.id}">
          ${cat.name}
        </button>
      `
      )
      .join("");
  }

  function renderProducts() {
    const list = getFilteredProducts();
    el.resultCounter.textContent = `Showing ${list.length} of ${DATA.products.length} designs`;

    if (!list.length) {
      el.productGrid.innerHTML = `
        <div class="empty-state">
          <h3 style="font-family: var(--font-serif); font-size: 1.6rem; margin: 0 0 0.4rem;">No matching jewellery found</h3>
          <p style="color: var(--text-muted); margin: 0 0 1rem;">Try clearing your search or choosing another category.</p>
          <button type="button" class="btn btn-primary btn-sm" id="resetFiltersBtn">Show All Jewellery</button>
        </div>
      `;
      const resetBtn = document.getElementById("resetFiltersBtn");
      if (resetBtn) {
        resetBtn.addEventListener("click", () => {
          state.category = "all";
          state.search = "";
          el.searchInput.value = "";
          renderCategories();
          renderProducts();
        });
      }
      return;
    }

    el.productGrid.innerHTML = list
      .map((product) => {
        const discountPct = Math.round(((product.mrp - product.price) / product.mrp) * 100);
        const isWished = state.wishlist.includes(product.id);
        return `
          <article class="product-card" data-id="${product.id}">
            <div class="product-media">
              <img src="${product.image}" alt="${product.name}" loading="lazy" data-qv="${product.id}" style="cursor:pointer;" />
              <span class="product-badge">${product.badge}</span>
              <button
                type="button"
                class="wishlist-btn ${isWished ? "active" : ""}"
                data-wish="${product.id}"
                aria-label="${isWished ? "Remove from Wishlist" : "Save to Wishlist"}"
              >
                ${isWished ? "♥" : "♡"}
              </button>
              <button type="button" class="quick-view-overlay" data-qv="${product.id}">
                Quick View &amp; Shades
              </button>
            </div>
            <div class="product-body">
              <div class="product-meta">
                <span>${product.categoryLabel}</span>
                <span class="product-rating">★ ${product.rating} (${product.reviews})</span>
              </div>
              <h3 class="product-title" data-qv="${product.id}">${product.name}</h3>
              <p class="product-finish">${product.finish}</p>
              <div class="product-footer">
                <div class="price-block">
                  <div class="price-row">
                    <span class="price-now">${formatINR(product.price)}</span>
                    <span class="price-mrp">${formatINR(product.mrp)}</span>
                  </div>
                  <span class="price-off">Save ${discountPct}%</span>
                </div>
                <button type="button" class="btn btn-primary btn-sm" data-add="${product.id}">
                  Add to Bag
                </button>
              </div>
            </div>
          </article>
        `;
      })
      .join("");
  }

  function renderTestimonials() {
    el.testimonialGrid.innerHTML = DATA.testimonials
      .map(
        (t) => `
        <article class="testimonial-card">
          <div class="stars" aria-label="${t.rating} out of 5 stars">${"★".repeat(t.rating)}</div>
          <blockquote>“${t.quote}”</blockquote>
          <div class="testimonial-author">
            <strong>${t.name}</strong>
            <span>${t.city} • ${t.item}</span>
          </div>
        </article>
      `
      )
      .join("");
  }

  function computeCartTotals() {
    const subtotal = state.cart.reduce((sum, entry) => {
      const p = getProductById(entry.id);
      return p ? sum + p.price * entry.qty : sum;
    }, 0);

    let discount = 0;
    let couponStatus = "";
    const code = (state.couponCode || "").toUpperCase();

    if (code && DATA.coupons[code]) {
      const c = DATA.coupons[code];
      if (subtotal >= c.minOrder) {
        discount = c.discountPercent
          ? Math.round((subtotal * c.discountPercent) / 100)
          : c.flatDiscount;
        couponStatus = `Applied ${code}: ${c.label}`;
      } else if (subtotal > 0) {
        couponStatus = `Add ${formatINR(c.minOrder - subtotal)} more to unlock ${code}`;
      }
    }

    const afterDiscount = Math.max(0, subtotal - discount);
    const shipping = subtotal === 0 || afterDiscount >= FREE_SHIPPING_THRESHOLD ? 0 : SHIPPING_FEE;
    const total = afterDiscount + shipping;

    return { subtotal, discount, shipping, total, couponStatus };
  }

  function renderCart() {
    const totalCount = state.cart.reduce((sum, entry) => sum + entry.qty, 0);
    el.cartCount.textContent = totalCount;

    const { subtotal, discount, shipping, total, couponStatus } = computeCartTotals();

    // Free shipping bar
    const remaining = Math.max(0, FREE_SHIPPING_THRESHOLD - subtotal);
    const pct = Math.min(100, Math.round((subtotal / FREE_SHIPPING_THRESHOLD) * 100));
    el.shippingProgress.innerHTML =
      subtotal === 0
        ? `<span>Add <strong>${formatINR(FREE_SHIPPING_THRESHOLD)}</strong> for <strong>Free Pan-India Shipping</strong></span>
           <div class="progress-track"><div class="progress-fill" style="width: 0%"></div></div>`
        : remaining > 0
        ? `<span>Add <strong>${formatINR(remaining)}</strong> more for <strong>Free Express Shipping</strong></span>
           <div class="progress-track"><div class="progress-fill" style="width: ${pct}%"></div></div>`
        : `<span>✦ Unlocked <strong>Free Insured Pan-India Shipping</strong>!</span>
           <div class="progress-track"><div class="progress-fill" style="width: 100%"></div></div>`;

    if (!state.cart.length) {
      el.cartItems.innerHTML = `
        <div class="empty-state" style="margin-top: 1.5rem;">
          <h4 style="font-family: var(--font-serif); font-size: 1.4rem; margin: 0 0 0.4rem;">Your Jewellery Bag is Empty</h4>
          <p style="color: var(--text-muted); font-size: 0.88rem; margin: 0 0 1rem;">
            Explore Kundan bridal sets, AD necklaces, and oxidised jhumkas.
          </p>
          <button type="button" class="btn btn-primary btn-sm" id="cartExploreBtn">Browse Collection</button>
        </div>
      `;
      el.cartFooter.style.display = "none";
      const exploreBtn = document.getElementById("cartExploreBtn");
      if (exploreBtn) {
        exploreBtn.addEventListener("click", () => {
          closeAllOverlays();
          document.getElementById("shop").scrollIntoView({ behavior: "smooth" });
        });
      }
      return;
    }

    el.cartFooter.style.display = "block";
    el.cartItems.innerHTML = state.cart
      .map((entry, idx) => {
        const p = getProductById(entry.id);
        if (!p) return "";
        return `
          <div class="cart-item">
            <img src="${p.image}" alt="${p.name}" />
            <div>
              <h4 class="cart-item-title">${p.name}</h4>
              <div class="cart-item-variant">${p.variantLabel}: ${entry.variant}</div>
              <div class="cart-item-actions">
                <div class="qty-stepper">
                  <button type="button" data-qty-dec="${idx}" aria-label="Decrease quantity">−</button>
                  <span>${entry.qty}</span>
                  <button type="button" data-qty-inc="${idx}" aria-label="Increase quantity">+</button>
                </div>
                <strong>${formatINR(p.price * entry.qty)}</strong>
                <button type="button" class="remove-link" data-cart-remove="${idx}">Remove</button>
              </div>
            </div>
          </div>
        `;
      })
      .join("");

    el.couponInput.value = state.couponCode;
    el.couponNote.textContent = couponStatus;
    el.couponNote.style.color = discount > 0 ? "#15803d" : "#b45309";
    el.cartSubtotal.textContent = formatINR(subtotal);
    el.discountRow.style.display = discount > 0 ? "flex" : "none";
    el.cartDiscount.textContent = "-" + formatINR(discount);
    el.cartShipping.textContent = shipping === 0 ? "Free" : formatINR(shipping);
    el.cartTotal.textContent = formatINR(total);
  }

  function renderWishlist() {
    el.wishlistCount.textContent = state.wishlist.length;
    if (!state.wishlist.length) {
      el.wishlistItems.innerHTML = `
        <div class="empty-state" style="margin-top: 1.5rem;">
          <h4 style="font-family: var(--font-serif); font-size: 1.4rem; margin: 0 0 0.4rem;">No Saved Designs Yet</h4>
          <p style="color: var(--text-muted); font-size: 0.88rem; margin: 0;">
            Tap the heart ♡ on any piece to save it for your wedding or festive shortlist.
          </p>
        </div>
      `;
      return;
    }

    el.wishlistItems.innerHTML = state.wishlist
      .map((id) => {
        const p = getProductById(id);
        if (!p) return "";
        return `
          <div class="cart-item">
            <img src="${p.image}" alt="${p.name}" />
            <div>
              <h4 class="cart-item-title">${p.name}</h4>
              <div class="cart-item-variant">${formatINR(p.price)} • ${p.finish}</div>
              <div class="cart-item-actions" style="margin-top: 0.5rem;">
                <button type="button" class="btn btn-primary btn-sm" data-wish-move="${p.id}">Move to Bag</button>
                <button type="button" class="remove-link" data-wish-remove="${p.id}">Remove</button>
              </div>
            </div>
          </div>
        `;
      })
      .join("");
  }

  function addToCart(productId, variant) {
    const product = getProductById(productId);
    if (!product) return;
    const chosenVariant = variant || product.variants[0];
    const existing = state.cart.find((item) => item.id === productId && item.variant === chosenVariant);
    if (existing) {
      existing.qty += 1;
    } else {
      state.cart.push({ id: productId, variant: chosenVariant, qty: 1 });
    }
    saveState();
    renderCart();
    showToast(`Added "${product.name}" to your bag`);
  }

  function toggleWishlist(productId) {
    const idx = state.wishlist.indexOf(productId);
    if (idx > -1) {
      state.wishlist.splice(idx, 1);
      showToast("Removed from wishlist");
    } else {
      state.wishlist.push(productId);
      showToast("Saved to your wishlist ♡");
    }
    saveState();
    renderProducts();
    renderWishlist();
  }

  function openQuickView(productId) {
    const p = getProductById(productId);
    if (!p) return;
    let selectedVariant = p.variants[0];
    const discountPct = Math.round(((p.mrp - p.price) / p.mrp) * 100);

    el.quickViewContent.innerHTML = `
      <div class="quickview-img">
        <img src="${p.image}" alt="${p.name}" />
      </div>
      <div>
        <span class="section-eyebrow">${p.categoryLabel} • SKU ${p.sku}</span>
        <h2 id="qvTitle" style="font-family: var(--font-serif); font-size: 2rem; line-height: 1.12; margin: 0.25rem 0 0.5rem;">
          ${p.name}
        </h2>
        <div style="display: flex; align-items: baseline; gap: 0.65rem; margin-bottom: 0.75rem;">
          <span style="font-size: 1.45rem; font-weight: 700; color: var(--bg-maroon);">${formatINR(p.price)}</span>
          <span class="price-mrp" style="font-size: 1rem;">${formatINR(p.mrp)}</span>
          <span class="price-off" style="font-size: 0.85rem;">${discountPct}% OFF</span>
        </div>
        <p style="font-size: 0.92rem; color: var(--text-muted); margin: 0 0 1rem;">${p.description}</p>

        <div>
          <strong style="font-size: 0.82rem;">Select ${p.variantLabel}:</strong>
          <div class="variant-pills" id="qvVariants">
            ${p.variants
              .map(
                (v, i) => `
              <button type="button" class="variant-pill ${i === 0 ? "active" : ""}" data-variant="${v}">${v}</button>
            `
              )
              .join("")}
          </div>
        </div>

        <div class="spec-list">
          <div><strong>Finish:</strong> ${p.finish}</div>
          <div><strong>Craft / Stones:</strong> ${p.stone}</div>
          <div><strong>Weight &amp; Inclusions:</strong> ${p.weight}</div>
          <div><strong>Skin Safety:</strong> 100% Nickel-Free &amp; Anti-Tarnish Coated</div>
        </div>

        <div style="display: flex; gap: 0.75rem; flex-wrap: wrap;">
          <button type="button" class="btn btn-primary" id="qvAddCart" style="flex: 1;">Add to Bag</button>
          <button type="button" class="btn btn-gold" id="qvBuyNow">Buy Now</button>
        </div>
      </div>
    `;

    el.quickViewContent.querySelectorAll(".variant-pill").forEach((btn) => {
      btn.addEventListener("click", () => {
        el.quickViewContent.querySelectorAll(".variant-pill").forEach((b) => b.classList.remove("active"));
        btn.classList.add("active");
        selectedVariant = btn.dataset.variant;
      });
    });

    document.getElementById("qvAddCart").addEventListener("click", () => {
      addToCart(p.id, selectedVariant);
      closeAllOverlays();
      openOverlay(el.cartDrawer);
    });

    document.getElementById("qvBuyNow").addEventListener("click", () => {
      addToCart(p.id, selectedVariant);
      closeAllOverlays();
      openCheckoutModal();
    });

    openOverlay(el.quickViewModal);
  }

  function openCheckoutModal() {
    if (!state.cart.length) {
      showToast("Your bag is empty — add jewellery first");
      return;
    }

    const { subtotal, discount, shipping, total } = computeCartTotals();
    const itemCount = state.cart.reduce((s, x) => s + x.qty, 0);

    el.checkoutContent.innerHTML = `
      <span class="section-eyebrow">Delhi Brother Traders Express Checkout</span>
      <h2 id="checkoutHeading" style="font-family: var(--font-serif); font-size: 2rem; margin: 0.15rem 0 1.15rem;">
        Complete Your Order (${itemCount} ${itemCount === 1 ? "item" : "items"})
      </h2>

      <form id="checkoutForm" class="form-grid" style="gap: 1rem;">
        <div class="form-group">
          <label for="coName">Full Name *</label>
          <input class="checkout-field" id="coName" required placeholder="e.g. Sunita Verma" />
        </div>
        <div class="form-group">
          <label for="coPhone">Mobile / WhatsApp *</label>
          <input class="checkout-field" id="coPhone" type="tel" required placeholder="+91 98XXX XXXXX" />
        </div>
        <div class="form-group full">
          <label for="coAddress">Street Address &amp; Landmark *</label>
          <input class="checkout-field" id="coAddress" required placeholder="House/Flat No., Street, Locality" />
        </div>
        <div class="form-group">
          <label for="coCity">City &amp; State *</label>
          <input class="checkout-field" id="coCity" required placeholder="e.g. New Delhi, Delhi" />
        </div>
        <div class="form-group">
          <label for="coPin">PIN Code *</label>
          <input class="checkout-field" id="coPin" required pattern="[0-9]{6}" placeholder="110006" />
        </div>

        <div class="form-group full">
          <label>Select Payment Method</label>
          <div class="payment-options" id="paymentOptions">
            <button type="button" class="payment-option active" data-pay="UPI (GPay / PhonePe / Paytm)">
              UPI (GPay / PhonePe)
            </button>
            <button type="button" class="payment-option" data-pay="Card / NetBanking">
              Card / NetBanking
            </button>
            <button type="button" class="payment-option" data-pay="Cash on Delivery (COD)">
              Cash on Delivery
            </button>
          </div>
        </div>

        <div class="form-group full" style="background: var(--bg-cream); padding: 0.9rem 1rem; border-radius: var(--radius-sm);">
          <div class="summary-line"><span>Items Subtotal</span><span>${formatINR(subtotal)}</span></div>
          ${discount > 0 ? `<div class="summary-line" style="color:#15803d;"><span>Coupon Discount</span><span>-${formatINR(discount)}</span></div>` : ""}
          <div class="summary-line"><span>Shipping</span><span>${shipping === 0 ? "Free" : formatINR(shipping)}</span></div>
          <div class="summary-total" style="margin-bottom: 0;"><span>Order Total</span><span>${formatINR(total)}</span></div>
        </div>

        <div class="form-group full">
          <button type="submit" class="btn btn-primary" style="width: 100%;">
            Place Order • ${formatINR(total)}
          </button>
        </div>
      </form>
    `;

    el.checkoutContent.querySelectorAll(".payment-option").forEach((btn) => {
      btn.addEventListener("click", () => {
        el.checkoutContent.querySelectorAll(".payment-option").forEach((b) => b.classList.remove("active"));
        btn.classList.add("active");
        state.paymentMethod = btn.dataset.pay;
      });
    });

    document.getElementById("checkoutForm").addEventListener("submit", (e) => {
      e.preventDefault();
      const orderId = "DBT-" + Math.floor(100000 + Math.random() * 900000);
      const customerName = document.getElementById("coName").value.trim();
      const customerCity = document.getElementById("coCity").value.trim();
      const orderedItems = state.cart
        .map((entry) => {
          const p = getProductById(entry.id);
          return p ? `${entry.qty}x ${p.name} (${entry.variant})` : "";
        })
        .filter(Boolean);

      state.cart = [];
      state.couponCode = "";
      saveState();
      renderCart();

      el.checkoutContent.innerHTML = `
        <div style="text-align: center; padding: 1.5rem 0.5rem;">
          <div style="width: 64px; height: 64px; border-radius: 50%; background: #dcfce7; color: #15803d; display: grid; place-items: center; margin: 0 auto 1rem; font-size: 1.8rem;">
            ✓
          </div>
          <span class="section-eyebrow">Order Confirmed</span>
          <h2 style="font-family: var(--font-serif); font-size: 2.1rem; margin: 0.2rem 0 0.5rem; color: var(--bg-maroon);">
            Dhanyavaad, ${customerName}!
          </h2>
          <p style="color: var(--text-muted); max-width: 500px; margin: 0 auto 1.25rem;">
            Your order <strong>#${orderId}</strong> for <strong>${formatINR(total)}</strong> (${state.paymentMethod})
            has been registered for dispatch to <strong>${customerCity}</strong>.
          </p>
          <div class="spec-list" style="text-align: left; max-width: 520px; margin: 0 auto 1.5rem;">
            <strong>Items Ordered:</strong>
            ${orderedItems.map((line) => `<div>• ${line}</div>`).join("")}
            <div style="margin-top: 0.4rem; color: var(--bg-maroon);">
              <strong>Estimated Dispatch:</strong> Within 24 hours from Sadar Bazar, New Delhi
            </div>
          </div>
          <button type="button" class="btn btn-primary" id="doneOrderBtn">Continue Shopping</button>
        </div>
      `;
      document.getElementById("doneOrderBtn").addEventListener("click", closeAllOverlays);
    });

    openOverlay(el.checkoutModal);
  }

  function openOverlay(node) {
    closeAllOverlays();
    el.toast.classList.remove("show");
    clearTimeout(toastTimer);
    el.backdrop.classList.add("open");
    node.classList.add("open");
    document.body.style.overflow = "hidden";
  }

  function closeAllOverlays() {
    el.backdrop.classList.remove("open");
    [el.cartDrawer, el.wishlistDrawer, el.quickViewModal, el.checkoutModal].forEach((n) =>
      n.classList.remove("open")
    );
    document.body.style.overflow = "";
  }

  function selectCategory(catId) {
    state.category = catId;
    renderCategories();
    renderProducts();
  }

  function bindEvents() {
    window.addEventListener("scroll", () => {
      el.siteHeader.classList.toggle("scrolled", window.scrollY > 12);
    });

    el.mobileMenuBtn.addEventListener("click", () => {
      el.mainNav.classList.toggle("open");
    });

    document.querySelectorAll("[data-nav-cat]").forEach((link) => {
      link.addEventListener("click", () => {
        selectCategory(link.dataset.navCat);
        el.mainNav.classList.remove("open");
      });
    });

    el.categoryGrid.addEventListener("click", (e) => {
      const card = e.target.closest("[data-cat]");
      if (!card) return;
      selectCategory(card.dataset.cat);
      document.getElementById("shop").scrollIntoView({ behavior: "smooth" });
    });

    el.filterPills.addEventListener("click", (e) => {
      const pill = e.target.closest("[data-cat]");
      if (!pill) return;
      selectCategory(pill.dataset.cat);
    });

    el.searchInput.addEventListener("input", (e) => {
      state.search = e.target.value;
      renderProducts();
    });

    el.sortSelect.addEventListener("change", (e) => {
      state.sort = e.target.value;
      renderProducts();
    });

    el.productGrid.addEventListener("click", (e) => {
      const addBtn = e.target.closest("[data-add]");
      if (addBtn) {
        addToCart(addBtn.dataset.add);
        return;
      }
      const wishBtn = e.target.closest("[data-wish]");
      if (wishBtn) {
        toggleWishlist(wishBtn.dataset.wish);
        return;
      }
      const qvBtn = e.target.closest("[data-qv]");
      if (qvBtn) {
        openQuickView(qvBtn.dataset.qv);
      }
    });

    el.cartItems.addEventListener("click", (e) => {
      const inc = e.target.closest("[data-qty-inc]");
      const dec = e.target.closest("[data-qty-dec]");
      const rem = e.target.closest("[data-cart-remove]");
      if (inc) {
        state.cart[Number(inc.dataset.qtyInc)].qty += 1;
      } else if (dec) {
        const idx = Number(dec.dataset.qtyDec);
        if (state.cart[idx].qty > 1) {
          state.cart[idx].qty -= 1;
        } else {
          state.cart.splice(idx, 1);
        }
      } else if (rem) {
        state.cart.splice(Number(rem.dataset.cartRemove), 1);
      } else {
        return;
      }
      saveState();
      renderCart();
    });

    el.wishlistItems.addEventListener("click", (e) => {
      const move = e.target.closest("[data-wish-move]");
      const rem = e.target.closest("[data-wish-remove]");
      if (move) {
        addToCart(move.dataset.wishMove);
        state.wishlist = state.wishlist.filter((id) => id !== move.dataset.wishMove);
        saveState();
        renderProducts();
        renderWishlist();
      } else if (rem) {
        toggleWishlist(rem.dataset.wishRemove);
      }
    });

    document.getElementById("applyCouponBtn").addEventListener("click", () => {
      const entered = el.couponInput.value.trim().toUpperCase();
      if (!entered) {
        state.couponCode = "";
        saveState();
        renderCart();
        return;
      }
      if (!DATA.coupons[entered]) {
        showToast("Invalid code. Try ROYAL15 or DBT10");
        return;
      }
      state.couponCode = entered;
      saveState();
      renderCart();
      showToast(`Coupon ${entered} applied!`);
    });

    document.getElementById("openCartBtn").addEventListener("click", () => openOverlay(el.cartDrawer));
    document.getElementById("openWishlistBtn").addEventListener("click", () => openOverlay(el.wishlistDrawer));
    document.getElementById("closeCartBtn").addEventListener("click", closeAllOverlays);
    document.getElementById("closeWishlistBtn").addEventListener("click", closeAllOverlays);
    document.getElementById("closeQvBtn").addEventListener("click", closeAllOverlays);
    document.getElementById("closeCheckoutBtn").addEventListener("click", closeAllOverlays);
    document.getElementById("proceedCheckoutBtn").addEventListener("click", openCheckoutModal);
    el.backdrop.addEventListener("click", closeAllOverlays);

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") closeAllOverlays();
    });

    document.getElementById("wholesaleForm").addEventListener("submit", (e) => {
      e.preventDefault();
      const name = document.getElementById("wsName").value.trim();
      const cat = document.getElementById("wsCategory").value;
      const feedback = document.getElementById("wholesaleFeedback");
      feedback.textContent = `Thank you, ${name}! Our Sadar Bazar wholesale desk received your "${cat}" inquiry and will reach out shortly.`;
      e.target.reset();
      showToast("Wholesale inquiry submitted!");
    });
  }

  function init() {
    renderCategories();
    renderProducts();
    renderTestimonials();
    renderCart();
    renderWishlist();
    bindEvents();
  }

  init();
})();
