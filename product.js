/* ==============================================
   KICKSFUSION — Product Detail Page JavaScript
   ============================================== */

// -------- Read product ID --------
function getProductId() {
  const params = new URLSearchParams(window.location.search);
  return params.get("id");
}

// -------- DOM --------
const pdpImage = document.getElementById("pdp-image");
const pdpBadge = document.getElementById("pdp-badge");
const pdpBrand = document.getElementById("pdp-brand");
const pdpName = document.getElementById("pdp-name");
const pdpPrice = document.getElementById("pdp-price");
const pdpOldPrice = document.getElementById("pdp-old-price");
const pdpDiscount = document.getElementById("pdp-discount");
const pdpSizes = document.getElementById("pdp-sizes");
const pdpMaterial = document.getElementById("pdp-material");
const pdpBreadcrumbName = document.getElementById("pdp-breadcrumb-name");
const pdpCatLink = document.getElementById("pdp-cat-link");
const toast = document.getElementById("toast");
const toastMsg = document.getElementById("toast-msg");
const pdpThumbnails = document.getElementById("pdp-thumbnails");
const pdpDescriptionContainer = document.getElementById("pdp-description-container");
const pdpDescription = document.getElementById("pdp-description");
const pdpPrevBtn = document.getElementById("pdp-img-prev");
const pdpNextBtn = document.getElementById("pdp-img-next");
const pdpLikeBtn = document.getElementById("pdp-like-btn");
const pdpLikeText = document.getElementById("pdp-like-text");
const pdpCustomSize = document.getElementById("pdp-custom-size");

let currentImageIndex = 0;

let selectedSize = null;
let currentProduct = null;

// -------- Init --------
function init() {
  const id = getProductId();
  const product = findProductById(id);

  if (!product) {
    pdpName.textContent = "PRODUCT NOT FOUND";
    pdpBrand.textContent = "Sorry, this product doesn't exist";
    return;
  }

  currentProduct = product;
  document.title = `KicksFusion — ${product.name}`;

  // Image
  pdpImage.src = product.image;
  pdpImage.alt = product.name;

  // Thumbnails and Image Gallery Navigation
  if (product.images && product.images.length > 0) {
    if (pdpPrevBtn) pdpPrevBtn.style.display = "flex";
    if (pdpNextBtn) pdpNextBtn.style.display = "flex";

    if (pdpThumbnails) {
      pdpThumbnails.style.display = "none";
      
      const total = product.images.length;
      const updateMainImage = (index) => {
        currentImageIndex = index;
        pdpImage.src = product.images[currentImageIndex];
      };

      if (pdpPrevBtn) {
        pdpPrevBtn.onclick = () => {
          let newIndex = currentImageIndex - 1;
          if (newIndex < 0) newIndex = total - 1;
          updateMainImage(newIndex);
        };
      }

      if (pdpNextBtn) {
        pdpNextBtn.onclick = () => {
          let newIndex = currentImageIndex + 1;
          if (newIndex >= total) newIndex = 0;
          updateMainImage(newIndex);
        };
      }

      // Add Touch Swipe Support
      let touchStartX = 0;
      let touchEndX = 0;

      pdpImage.addEventListener("touchstart", (e) => {
        touchStartX = e.changedTouches[0].screenX;
      }, { passive: true });

      pdpImage.addEventListener("touchend", (e) => {
        touchEndX = e.changedTouches[0].screenX;
        handleSwipe();
      }, { passive: true });

      function handleSwipe() {
        const threshold = 50;
        const diff = touchStartX - touchEndX;

        if (Math.abs(diff) > threshold) {
          if (diff > 0) {
            // Swipe Left -> Next
            let newIndex = currentImageIndex + 1;
            if (newIndex >= total) newIndex = 0;
            updateMainImage(newIndex);
          } else {
            // Swipe Right -> Prev
            let newIndex = currentImageIndex - 1;
            if (newIndex < 0) newIndex = total - 1;
            updateMainImage(newIndex);
          }
        }
      }
    }
  } else {
    if (pdpThumbnails) pdpThumbnails.style.display = "none";
    if (pdpPrevBtn) pdpPrevBtn.style.display = "none";
    if (pdpNextBtn) pdpNextBtn.style.display = "none";
  }

  // Description
  if (product.description) {
    if (pdpDescriptionContainer) pdpDescriptionContainer.style.display = "block";
    if (pdpDescription) pdpDescription.textContent = product.description;
  } else {
    if (pdpDescriptionContainer) pdpDescriptionContainer.style.display = "none";
  }

  // Badge
  if (product.badge) {
    pdpBadge.textContent = product.badge.toUpperCase();
    pdpBadge.className = `pdp-badge show badge-${product.badge}`;
  }

  // Like Button
  if (pdpLikeBtn) {
    const list = getWishlist();
    if (list.includes(product.id)) {
      pdpLikeBtn.classList.add("liked");
      if (pdpLikeText) pdpLikeText.textContent = "Saved";
    } else {
      pdpLikeBtn.classList.remove("liked");
      if (pdpLikeText) pdpLikeText.textContent = "Save";
    }

    pdpLikeBtn.onclick = (e) => {
      e.preventDefault();
      // toggleLike handles localStorage and adds/removes "liked" class on the element passed
      toggleLike(product.id, pdpLikeBtn);
      
      const isLiked = pdpLikeBtn.classList.contains("liked");
      if (pdpLikeText) pdpLikeText.textContent = isLiked ? "Saved" : "Save";
      
      if (isLiked) {
        showToast("Added to wishlist ♥");
      } else {
        showToast("Removed from wishlist");
      }
    };
  }

  // Info
  pdpBrand.textContent = product.brand;
  pdpName.textContent = product.name;
  pdpPrice.textContent = product.price;

  if (product.oldPrice) {
    pdpOldPrice.textContent = product.oldPrice;
    pdpDiscount.textContent = calcDiscount(product.price, product.oldPrice);
  }

  // Breadcrumb — find which category this product belongs to
  const catKey = findCategoryForProduct(product.id);
  if (catKey) {
    pdpCatLink.textContent = PRODUCTS[catKey].title;
    pdpCatLink.href = `category.html?cat=${catKey}`;
  }
  pdpBreadcrumbName.textContent = product.name;

  // Sizes
  renderSizes(product.sizes || []);

  // Material
  pdpMaterial.textContent = product.material || "Premium materials with expert craftsmanship";

  setupInteractions();
  setupShareButton();
  renderRatingSummary(product.id);
  setupReviewLightbox();
  renderReviews();
  renderSuggested(catKey, product.id);
}

function calcDiscount(price, oldPrice) {
  const curr = parseInt(price.replace(/[^\d]/g, ""));
  const old = parseInt(oldPrice.replace(/[^\d]/g, ""));
  const pct = Math.round(((old - curr) / old) * 100);
  return `(${pct}% OFF)`;
}

// -------- Sizes --------
function renderSizes(sizes) {
  pdpSizes.innerHTML = sizes.map(size => `
    <button class="pdp-size-btn" data-size="${size}">${size}</button>
  `).join("");
}

// -------- Interactions --------
function setupInteractions() {
  const whatsappBtn = document.getElementById("pdp-whatsapp-btn");

  function updateWhatsAppLink() {
    if (!whatsappBtn) return;
    const sizeText = selectedSize ? ` | Size: ${selectedSize}` : "";
    const msg = encodeURIComponent(
      `Hi! I'm interested in buying *${currentProduct.name}* (${currentProduct.brand}) at ${currentProduct.price}${sizeText}. Is it available?`
    );
    whatsappBtn.href = `https://wa.me/918830056741?text=${msg}`;
  }

  // Size buttons
  pdpSizes.querySelectorAll(".pdp-size-btn").forEach(btn => {
    btn.addEventListener("click", () => {
      pdpSizes.querySelectorAll(".pdp-size-btn").forEach(b => b.classList.remove("selected"));
      btn.classList.add("selected");
      pdpCustomSize.value = "";
      selectedSize = btn.dataset.size;
      updateWhatsAppLink();
    });
  });

  pdpCustomSize.addEventListener("input", () => {
    const value = pdpCustomSize.value.trim();
    if (!value) {
      selectedSize = null;
    } else if (pdpCustomSize.checkValidity()) {
      pdpSizes.querySelectorAll(".pdp-size-btn").forEach(b => b.classList.remove("selected"));
      selectedSize = `UK ${value}`;
    } else {
      selectedSize = null;
    }
    updateWhatsAppLink();
  });

  const addCartBtn = document.getElementById("pdp-add-cart-btn");
  const buyNowBtn = document.getElementById("pdp-buy-now-btn");
  const qtyDecBtn = document.getElementById("pdp-qty-dec");
  const qtyIncBtn = document.getElementById("pdp-qty-inc");
  const qtyValEl = document.getElementById("pdp-qty-value");
  const sizeChartBtn = document.getElementById("pdp-size-chart-btn");
  const sizeChartOverlay = document.getElementById("kf-size-chart-overlay");
  const sizeChartClose = document.getElementById("kf-size-chart-close");

  let selectedQty = 1;

  if (qtyDecBtn && qtyIncBtn && qtyValEl) {
    qtyDecBtn.addEventListener("click", () => {
      if (selectedQty > 1) {
        selectedQty--;
        qtyValEl.textContent = selectedQty;
        updateWhatsAppLink();
      }
    });
    qtyIncBtn.addEventListener("click", () => {
      if (selectedQty < 20) {
        selectedQty++;
        qtyValEl.textContent = selectedQty;
        updateWhatsAppLink();
      }
    });
  }

  if (sizeChartBtn && sizeChartOverlay) {
    sizeChartBtn.addEventListener("click", () => {
      sizeChartOverlay.classList.add("open");
      document.body.style.overflow = "hidden";
    });
    const closeChart = () => {
      sizeChartOverlay.classList.remove("open");
      document.body.style.overflow = "";
    };
    if (sizeChartClose) sizeChartClose.addEventListener("click", closeChart);
    sizeChartOverlay.addEventListener("click", (e) => {
      if (e.target === sizeChartOverlay) closeChart();
    });
  }

  function ensureSizeSelected() {
    if (pdpCustomSize.value && !pdpCustomSize.checkValidity()) {
      pdpCustomSize.reportValidity();
      return false;
    }
    if (!selectedSize) {
      showToast("Please select a size first");
      pdpSizes.classList.add("shake");
      setTimeout(() => pdpSizes.classList.remove("shake"), 500);
      return false;
    }
    return true;
  }

  if (whatsappBtn) {
    whatsappBtn.addEventListener("click", (e) => {
      if (!ensureSizeSelected()) {
        e.preventDefault();
      }
    });
  }

  updateWhatsAppLink();
}

// -------- Share Button --------
function setupShareButton() {
  const shareBtn = document.getElementById("pdp-share-btn");
  shareBtn.addEventListener("click", async () => {
    const shareData = {
      title: currentProduct.name,
      text: `Check out ${currentProduct.name} at ${currentProduct.price} on KicksFusion!`,
      url: window.location.href,
    };
    try {
      if (navigator.share) {
        await navigator.share(shareData);
      } else {
        await navigator.clipboard.writeText(window.location.href);
        showToast("Link copied to clipboard! 📋");
      }
    } catch (err) {
      // User cancelled share
    }
  });
}

// -------- Rating Summary (Unique per product, > 4.0) --------
function renderRatingSummary(productId) {
  const scoreEl = document.getElementById("rv-score-num");
  const countEl = document.getElementById("rv-score-count");
  const barsEl = document.getElementById("rv-bars-col");
  if (!scoreEl || !countEl || !barsEl) return;

  // Deterministic hash from productId so each product has its own consistent rating > 4.0
  let hash = 2166136261;
  const str = String(productId || "default");
  for (let i = 0; i < str.length; i++) {
    hash ^= str.charCodeAt(i);
    hash = Math.imul(hash, 16777619);
  }
  const rand = (offset) => {
    const x = Math.sin((hash >>> 0) + offset * 9973) * 10000;
    return x - Math.floor(x);
  };

  // Rating between 4.2 and 4.9
  const rating = (4.2 + rand(1) * 0.7).toFixed(1);
  const totalReviews = Math.floor(180 + rand(2) * 2400);

  // Breakdown counts skewed high to match > 4.2 rating
  const pct5 = 0.68 + rand(3) * 0.18;
  const pct4 = 0.10 + rand(4) * 0.12;
  const pct3 = 0.02 + rand(5) * 0.04;
  const pct2 = 0.01 + rand(6) * 0.02;
  const pct1 = Math.max(0.01, 1 - (pct5 + pct4 + pct3 + pct2));

  const counts = [
    { star: 5, count: Math.round(totalReviews * pct5), pct: Math.round(pct5 * 100) },
    { star: 4, count: Math.round(totalReviews * pct4), pct: Math.round(pct4 * 100) },
    { star: 3, count: Math.round(totalReviews * pct3), pct: Math.round(pct3 * 100) },
    { star: 2, count: Math.round(totalReviews * pct2), pct: Math.round(pct2 * 100) },
    { star: 1, count: Math.round(totalReviews * pct1), pct: Math.round(pct1 * 100) },
  ];

  const formatShort = (n) => (n >= 1000 ? (n / 1000).toFixed(1) + "k" : String(n));

  scoreEl.textContent = rating;
  countEl.textContent = totalReviews >= 1000
    ? `${(totalReviews / 1000).toFixed(1)}k+ REVIEWS`
    : `${totalReviews} REVIEWS`;

  barsEl.innerHTML = counts.map(c => `
    <div class="rv-bar-row">
      <span>${c.star}</span>
      <div class="rv-bar-track"><div class="rv-bar-fill" style="width:${c.pct}%"></div></div>
      <span class="rv-bar-count">${formatShort(c.count)}</span>
    </div>
  `).join("");
}

// -------- Review Photos Lightbox --------
function setupReviewLightbox() {
  const photos = [
    "review_1.jpg", "review_2.jpg", "review_3.jpg", "review_4.jpg",
    "review_5.jpg", "review_6.jpg", "review_7.jpg", "review_8.jpg"
  ];
  const overlay = document.getElementById("rv-lightbox-overlay");
  const imgEl = document.getElementById("rv-lightbox-img");
  const counterEl = document.getElementById("rv-lightbox-counter");
  const closeBtn = document.getElementById("rv-lightbox-close");
  const prevBtn = document.getElementById("rv-lb-prev");
  const nextBtn = document.getElementById("rv-lb-next");
  if (!overlay || !imgEl) return;

  let currentIdx = 0;

  function showPhoto(idx) {
    currentIdx = (idx + photos.length) % photos.length;
    imgEl.src = photos[currentIdx];
    if (counterEl) {
      counterEl.textContent = `Customer Review Photo (${currentIdx + 1} / ${photos.length})`;
    }
    overlay.classList.add("open");
    document.body.style.overflow = "hidden";
  }

  function closeLightbox() {
    overlay.classList.remove("open");
    document.body.style.overflow = "";
  }

  document.querySelectorAll(".rv-photo-thumb").forEach(btn => {
    btn.addEventListener("click", () => {
      showPhoto(parseInt(btn.dataset.idx, 10) || 0);
    });
  });

  if (prevBtn) prevBtn.addEventListener("click", () => showPhoto(currentIdx - 1));
  if (nextBtn) nextBtn.addEventListener("click", () => showPhoto(currentIdx + 1));
  if (closeBtn) closeBtn.addEventListener("click", closeLightbox);
  overlay.addEventListener("click", (e) => {
    if (e.target === overlay) closeLightbox();
  });
}

// -------- Reviews --------
function renderReviews() {
  const grid = document.getElementById("pdp-reviews-grid");
  const avatarColors = ["#9e3b24", "#2e7d32", "#1565c0", "#6a1b9a", "#00838f"];
  const shuffled = [...REVIEWS].sort(() => Math.random() - 0.5).slice(0, 3);
  grid.innerHTML = shuffled.map((review, idx) => {
    const stars = "★".repeat(review.rating) + "☆".repeat(5 - review.rating);
    const initial = (review.name || "U").trim().charAt(0).toUpperCase();
    const bg = avatarColors[idx % avatarColors.length];
    return `
      <div class="rv-card">
        <div class="rv-card-top">
          <div class="rv-author">
            <span class="rv-avatar" style="background:${bg};">${initial}</span>
            <span class="rv-name">${review.name}</span>
          </div>
          <span class="rv-date">${review.date}</span>
        </div>
        <div class="rv-card-stars">${stars}</div>
        <p class="rv-text">${review.text}</p>
      </div>
    `;
  }).join("");
}

// -------- Suggested Pairs --------
function renderSuggested(catKey, currentId) {
  const grid = document.getElementById("pdp-suggested-grid");

  // Collect all unique products across ALL real categories, exclude current
  const allProducts = [];
  const seen = new Set();
  for (const [key, cat] of Object.entries(PRODUCTS)) {
    if (key === "sale") continue;
    for (const p of cat.items) {
      if (p.id !== currentId && !seen.has(p.id)) {
        seen.add(p.id);
        allProducts.push(p);
      }
    }
  }

  // Prioritize newly added custom products in "You May Also Like" footer recommendations
  let customIds = new Set();
  try {
    const custom = JSON.parse(localStorage.getItem("kf_custom_products") || "[]");
    customIds = new Set(custom.map(c => c.id));
  } catch (e) {}

  const customPicks = allProducts.filter(p => customIds.has(p.id));
  const regularPicks = allProducts.filter(p => !customIds.has(p.id)).sort(() => Math.random() - 0.5);
  const picks = [...customPicks, ...regularPicks].slice(0, 4);

  if (picks.length === 0) {
    grid.innerHTML = `<p style="color:var(--mid-grey);text-align:center;padding:20px;">No other products yet.</p>`;
    return;
  }

  grid.innerHTML = picks.map(p => {
    const oldPriceHTML = p.oldPrice
      ? `<span style="text-decoration:line-through;color:var(--mid-grey);font-size:0.78rem;margin-left:6px;">${p.oldPrice}</span>`
      : "";
    return `
    <a href="product.html?id=${p.id}" class="pdp-suggested-card">
      <div class="pdp-suggested-img">
        <img src="${p.image}" alt="${p.name}" loading="lazy" />
      </div>
      <div class="pdp-suggested-info">
        <div class="pdp-suggested-name">${p.name}</div>
        <div class="pdp-suggested-price">${p.price}${oldPriceHTML}</div>
      </div>
    </a>
  `;
  }).join("");
}

// -------- Toast --------
function showToast(msg) {
  toastMsg.textContent = msg;
  toast.classList.add("show");
  clearTimeout(window._toastTimer);
  window._toastTimer = setTimeout(() => {
    toast.classList.remove("show");
  }, 3000);
}

// -------- Mobile Menu --------
const hamburger = document.getElementById("hamburger");
const mobileMenu = document.getElementById("mobile-menu");
const mobileMenuClose = document.getElementById("mobile-menu-close");
const menuOverlay = document.getElementById("menu-overlay");

hamburger.addEventListener("click", () => {
  mobileMenu.classList.add("open");
  menuOverlay.classList.add("show");
  document.body.style.overflow = "hidden";
});

function closeMenu() {
  mobileMenu.classList.remove("open");
  menuOverlay.classList.remove("show");
  document.body.style.overflow = "";
}

mobileMenuClose.addEventListener("click", closeMenu);
menuOverlay.addEventListener("click", closeMenu);

// -------- Search --------
const searchToggle = document.getElementById("search-toggle");
const searchOverlay = document.getElementById("search-overlay");
const searchClose = document.getElementById("search-close");
const searchInput = document.getElementById("search-input");

if (searchToggle && searchOverlay) {
  searchToggle.addEventListener("click", () => {
    searchOverlay.classList.add("open");
    setTimeout(() => searchInput.focus(), 350);
  });

  function closeSearchOverlay() {
    searchOverlay.classList.remove("open");
    searchInput.value = "";
    const r = document.getElementById("search-results");
    if (r) r.innerHTML = "";
    const s = document.getElementById("search-suggestions");
    if (s) s.style.display = "flex";
  }

  searchClose.addEventListener("click", closeSearchOverlay);

  function getAllSearchableProducts() {
    const all = []; const seen = new Set();
    for (const [key, cat] of Object.entries(PRODUCTS)) {
      if (key === "sale") continue;
      for (const p of cat.items) { if (!seen.has(p.id)) { seen.add(p.id); all.push(p); } }
    }
    return all;
  }

  function performSearch(query) {
    const results = document.getElementById("search-results");
    const suggestions = document.getElementById("search-suggestions");
    if (!results) return;
    const q = query.trim().toLowerCase();
    if (!q) { results.innerHTML = ""; if (suggestions) suggestions.style.display = "flex"; return; }
    if (suggestions) suggestions.style.display = "none";
    const matches = getAllSearchableProducts().filter(p =>
      (p.name || "").toLowerCase().includes(q) || (p.brand || "").toLowerCase().includes(q)
    );
    if (!matches.length) { results.innerHTML = `<div class="search-no-results">No products found for "${query}"</div>`; return; }
    results.innerHTML = matches.map(p => `
      <a href="product.html?id=${p.id}" class="search-result-card">
        <div class="search-result-img"><img src="${p.image}" alt="${p.name}" loading="lazy" /></div>
        <div class="search-result-info">
          <div class="search-result-name">${p.name}</div>
          <div class="search-result-price">${p.price}</div>
        </div>
      </a>`).join("");
  }

  searchInput.addEventListener("input", e => performSearch(e.target.value));
  searchInput.addEventListener("keydown", e => { if (e.key === "Enter") { e.preventDefault(); performSearch(searchInput.value); } });
  document.querySelectorAll(".search-tag").forEach(tag => {
    tag.addEventListener("click", () => { searchInput.value = tag.textContent; performSearch(tag.textContent); });
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") { closeSearchOverlay(); closeMenu(); }
  });
}

// -------- Init --------
document.addEventListener("DOMContentLoaded", init);
