/* ==============================================
   KICKSFUSION — Admin Product Dashboard Logic
   ============================================== */

(function () {
  const CUSTOM_KEY = "kf_custom_products";
  const ADMIN_PASS = "rajveer2209@KF";
  const AUTH_KEY = "kf_admin_auth";

  const SIZE_OPTIONS = [
    "UK 3.5", "UK 4", "UK 5", "UK 6", "UK 7", "UK 8",
    "UK 9", "UK 10", "UK 11", "UK 12", "UK 13"
  ];

  let uploadedImages = [];
  let editingProductId = null;

  function parseNumericPrice(str) {
    return parseInt(String(str || "").replace(/[^\d]/g, ""), 10) || "";
  }

  function resetFormToAddMode() {
    editingProductId = null;
    document.getElementById("add-product-form").reset();
    document.getElementById("prod-brand").value = "Nike";
    document.getElementById("form-heading").textContent = "Add New Product";
    document.getElementById("submit-product-btn").textContent = "Add Product to Store";
    document.getElementById("cancel-edit-btn").style.display = "none";
    document.querySelectorAll('#cat-chips input[name="category"]').forEach(cb => {
      cb.checked = cb.value === "lows";
    });
    document.querySelectorAll('#tag-chips input[name="badge"]').forEach(rb => {
      rb.checked = rb.value === "";
    });
    uploadedImages = [];
    renderImagePreviews();
    renderSizeChips();
    updateDiscountPreview();
  }

  function loadProductForEdit(product) {
    editingProductId = product.id;
    document.getElementById("form-heading").textContent = `Edit Product (#${product.id})`;
    document.getElementById("submit-product-btn").textContent = "Save Changes";
    document.getElementById("cancel-edit-btn").style.display = "inline-flex";

    document.getElementById("prod-name").value = product.name || "";
    document.getElementById("prod-brand").value = product.brand || "";
    document.getElementById("prod-old-price").value = parseNumericPrice(product.oldPrice);
    document.getElementById("prod-price").value = parseNumericPrice(product.price);
    document.getElementById("prod-material").value = product.material || "";

    const cats = product.categories || [];
    document.querySelectorAll('#cat-chips input[name="category"]').forEach(cb => {
      cb.checked = cats.includes(cb.value);
    });

    const badgeVal = product.badge || "";
    document.querySelectorAll('#tag-chips input[name="badge"]').forEach(rb => {
      rb.checked = rb.value === badgeVal;
    });

    const sizes = product.sizes || [];
    document.querySelectorAll('#size-chips input[name="size"]').forEach(cb => {
      cb.checked = sizes.includes(cb.value);
    });

    uploadedImages = Array.isArray(product.images) && product.images.length
      ? [...product.images]
      : (product.image ? [product.image] : []);
    renderImagePreviews();
    updateDiscountPreview();

    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function getCustomProducts() {
    try {
      return JSON.parse(localStorage.getItem(CUSTOM_KEY) || "[]");
    } catch (e) {
      return [];
    }
  }

  function saveCustomProducts(list) {
    localStorage.setItem(CUSTOM_KEY, JSON.stringify(list));
  }

  function formatINR(num) {
    return "₹" + Number(num || 0).toLocaleString("en-IN");
  }

  function showToast(msg) {
    const toast = document.getElementById("toast");
    const toastMsg = document.getElementById("toast-msg");
    if (!toast || !toastMsg) return;
    toastMsg.textContent = msg;
    toast.classList.add("show");
    clearTimeout(window._adminToastTimer);
    window._adminToastTimer = setTimeout(() => toast.classList.remove("show"), 3200);
  }

  function getNextProductId() {
    let maxId = 140;
    for (const cat of Object.values(PRODUCTS)) {
      for (const p of cat.items) {
        if (typeof p.id === "number" && p.id > maxId) maxId = p.id;
      }
    }
    for (const p of getCustomProducts()) {
      if (typeof p.id === "number" && p.id > maxId) maxId = p.id;
    }
    return maxId + 1;
  }

  // Compress uploaded image to keep localStorage fast & lightweight
  function compressImageFile(file) {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onerror = reject;
      reader.onload = () => {
        const img = new Image();
        img.onerror = reject;
        img.onload = () => {
          const maxDim = 900;
          let { width, height } = img;
          if (width > maxDim || height > maxDim) {
            if (width > height) {
              height = Math.round((height * maxDim) / width);
              width = maxDim;
            } else {
              width = Math.round((width * maxDim) / height);
              height = maxDim;
            }
          }
          const canvas = document.createElement("canvas");
          canvas.width = width;
          canvas.height = height;
          const ctx = canvas.getContext("2d");
          ctx.drawImage(img, 0, 0, width, height);
          resolve(canvas.toDataURL("image/jpeg", 0.82));
        };
        img.src = reader.result;
      };
      reader.readAsDataURL(file);
    });
  }

  function renderImagePreviews() {
    const grid = document.getElementById("image-preview-grid");
    grid.innerHTML = uploadedImages.map((src, idx) => `
      <div class="img-thumb-card">
        <img src="${src}" alt="Preview ${idx + 1}" />
        <button type="button" class="img-thumb-remove" data-idx="${idx}" aria-label="Remove image">×</button>
      </div>
    `).join("");

    grid.querySelectorAll(".img-thumb-remove").forEach(btn => {
      btn.addEventListener("click", () => {
        const idx = parseInt(btn.dataset.idx, 10);
        uploadedImages.splice(idx, 1);
        renderImagePreviews();
      });
    });
  }

  function renderSizeChips() {
    const wrap = document.getElementById("size-chips");
    wrap.innerHTML = SIZE_OPTIONS.map(size => {
      const checked = ["UK 6", "UK 7", "UK 8", "UK 9", "UK 10", "UK 11", "UK 12"].includes(size) ? "checked" : "";
      return `<label class="chip-check"><input type="checkbox" name="size" value="${size}" ${checked} /><span>${size}</span></label>`;
    }).join("");
  }

  function updateDiscountPreview() {
    const oldVal = parseInt(document.getElementById("prod-old-price").value, 10);
    const newVal = parseInt(document.getElementById("prod-price").value, 10);
    const el = document.getElementById("discount-preview");
    if (oldVal > 0 && newVal > 0 && oldVal > newVal) {
      const pct = Math.round(((oldVal - newVal) / oldVal) * 100);
      el.textContent = `${pct}% OFF`;
    } else {
      el.textContent = "—";
    }
  }

  function updateStats() {
    const custom = getCustomProducts();
    const sportsCount = PRODUCTS.sports.items.length + custom.filter(p => p.categories.includes("sports")).length;
    const lowsCount = PRODUCTS.lows.items.length + custom.filter(p => p.categories.includes("lows")).length;
    const highsCount = PRODUCTS.highs.items.length + custom.filter(p => p.categories.includes("highs")).length;

    const uniqueIds = new Set();
    for (const [k, cat] of Object.entries(PRODUCTS)) {
      if (k === "sale") continue;
      cat.items.forEach(p => uniqueIds.add(p.id));
    }
    custom.forEach(p => uniqueIds.add(p.id));

    document.getElementById("stat-total-catalog").textContent = uniqueIds.size;
    document.getElementById("stat-custom-count").textContent = custom.length;
    document.getElementById("stat-cats-breakdown").textContent = `${lowsCount} / ${highsCount} / ${sportsCount}`;
    document.getElementById("custom-list-count").textContent = custom.length;
  }

  function renderCustomProducts() {
    const listEl = document.getElementById("custom-products-list");
    const custom = getCustomProducts();
    updateStats();

    if (!custom.length) {
      listEl.innerHTML = `<div class="custom-empty">No products added yet.<br/>Use the form on the left to add your first sneaker.</div>`;
      return;
    }

    listEl.innerHTML = custom.map(p => `
      <div class="custom-item-card">
        <img class="custom-item-img" src="${p.image}" alt="${p.name}" />
        <div class="custom-item-info">
          <div class="custom-item-name">${p.name}</div>
          <div class="custom-item-meta">
            ${p.brand} · ${(p.categories || []).join(", ").toUpperCase()}
            ${p.badge ? ` · Tag: ${p.badge.toUpperCase()}` : ""}
          </div>
          <div class="custom-item-price">
            ${p.price}
            ${p.oldPrice ? `<span class="custom-item-old">${p.oldPrice}</span>` : ""}
          </div>
        </div>
        <div class="custom-item-actions">
          <a href="product.html?id=${p.id}" target="_blank" class="btn-view">View</a>
          <button type="button" class="btn-edit" data-id="${p.id}">Edit</button>
          <button type="button" class="btn-del" data-id="${p.id}">Delete</button>
        </div>
      </div>
    `).join("");

    listEl.querySelectorAll(".btn-edit").forEach(btn => {
      btn.addEventListener("click", () => {
        const id = parseInt(btn.dataset.id, 10);
        const target = getCustomProducts().find(p => p.id === id);
        if (target) loadProductForEdit(target);
      });
    });

    listEl.querySelectorAll(".btn-del").forEach(btn => {
      btn.addEventListener("click", () => {
        const id = parseInt(btn.dataset.id, 10);
        const updated = getCustomProducts().filter(p => p.id !== id);
        saveCustomProducts(updated);
        if (editingProductId === id) resetFormToAddMode();
        showToast("Product removed from dashboard.");
        renderCustomProducts();
      });
    });
  }

  // Export merged products.js so store owner can commit/push to GitHub if desired
  function exportProductsJs() {
    const custom = getCustomProducts();
    if (!custom.length) {
      showToast("No custom products to export yet.");
      return;
    }
    const snippet =
      `/* Custom Products Added via Admin Dashboard */\n` +
      `// Paste or merge into products.js\n` +
      `const ADMIN_ADDED_PRODUCTS = ${JSON.stringify(custom, null, 2)};\n`;
    const blob = new Blob([snippet], { type: "application/javascript" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "custom-products-export.js";
    a.click();
    URL.revokeObjectURL(url);
    showToast("Exported custom products!");
  }

  document.addEventListener("DOMContentLoaded", () => {
    // Password Gate
    const loginOverlay = document.getElementById("admin-login-overlay");
    const loginForm = document.getElementById("admin-login-form");
    const passInput = document.getElementById("admin-password-input");
    const loginError = document.getElementById("admin-login-error");
    const logoutBtn = document.getElementById("admin-logout-btn");

    if (sessionStorage.getItem(AUTH_KEY) === "1") {
      loginOverlay.classList.add("hidden");
    }

    loginForm.addEventListener("submit", (e) => {
      e.preventDefault();
      if (passInput.value === ADMIN_PASS) {
        sessionStorage.setItem(AUTH_KEY, "1");
        loginOverlay.classList.add("hidden");
        loginError.textContent = "";
        passInput.value = "";
      } else {
        loginError.textContent = "Incorrect password. Please try again.";
        passInput.value = "";
        passInput.focus();
      }
    });

    logoutBtn.addEventListener("click", () => {
      sessionStorage.removeItem(AUTH_KEY);
      loginOverlay.classList.remove("hidden");
      passInput.focus();
    });

    // Init Form
    renderSizeChips();
    renderCustomProducts();

    document.getElementById("sizes-6-12").addEventListener("click", () => {
      const target = ["UK 6", "UK 7", "UK 8", "UK 9", "UK 10", "UK 11", "UK 12"];
      document.querySelectorAll('#size-chips input[name="size"]').forEach(cb => {
        cb.checked = target.includes(cb.value);
      });
    });
    document.getElementById("sizes-all").addEventListener("click", () => {
      document.querySelectorAll('#size-chips input[name="size"]').forEach(cb => { cb.checked = true; });
    });
    document.getElementById("sizes-clear").addEventListener("click", () => {
      document.querySelectorAll('#size-chips input[name="size"]').forEach(cb => { cb.checked = false; });
    });

    document.getElementById("prod-old-price").addEventListener("input", updateDiscountPreview);
    document.getElementById("prod-price").addEventListener("input", updateDiscountPreview);

    document.getElementById("prod-images-file").addEventListener("change", async (e) => {
      const files = Array.from(e.target.files || []);
      for (const file of files) {
        try {
          const dataUrl = await compressImageFile(file);
          uploadedImages.push(dataUrl);
        } catch (err) {
          showToast("Failed to read image: " + file.name);
        }
      }
      renderImagePreviews();
      e.target.value = "";
    });

    document.getElementById("add-image-url-btn").addEventListener("click", () => {
      const urlInput = document.getElementById("prod-image-url");
      const val = urlInput.value.trim();
      if (!val) return;
      uploadedImages.push(val);
      urlInput.value = "";
      renderImagePreviews();
    });

    document.getElementById("export-products-btn").addEventListener("click", exportProductsJs);
    document.getElementById("cancel-edit-btn").addEventListener("click", resetFormToAddMode);

    // Add Product Submit
    document.getElementById("add-product-form").addEventListener("submit", (e) => {
      e.preventDefault();

      const categories = Array.from(document.querySelectorAll('#cat-chips input[name="category"]:checked')).map(c => c.value);
      if (!categories.length) {
        showToast("Please select at least one category.");
        return;
      }

      const sizes = Array.from(document.querySelectorAll('#size-chips input[name="size"]:checked')).map(s => s.value);
      if (!sizes.length) {
        showToast("Please select at least one size.");
        return;
      }

      if (!uploadedImages.length) {
        showToast("Please upload or add at least one product image.");
        return;
      }

      const name = document.getElementById("prod-name").value.trim().toUpperCase();
      const brand = document.getElementById("prod-brand").value.trim();
      const oldPriceNum = parseInt(document.getElementById("prod-old-price").value, 10);
      const priceNum = parseInt(document.getElementById("prod-price").value, 10);
      const badgeEl = document.querySelector('#tag-chips input[name="badge"]:checked');
      const badge = badgeEl ? badgeEl.value : "";
      const material = document.getElementById("prod-material").value.trim();

      const productData = {
        id: editingProductId !== null ? editingProductId : getNextProductId(),
        name,
        brand,
        price: formatINR(priceNum),
        ...(oldPriceNum > priceNum ? { oldPrice: formatINR(oldPriceNum) } : {}),
        image: uploadedImages[0],
        images: [...uploadedImages],
        ...(badge ? { badge } : {}),
        material,
        sizes,
        categories
      };

      const wasEditing = editingProductId !== null;
      try {
        const list = getCustomProducts();
        if (wasEditing) {
          const idx = list.findIndex(p => p.id === editingProductId);
          if (idx !== -1) list[idx] = productData;
          else list.unshift(productData);
        } else {
          list.unshift(productData);
        }
        saveCustomProducts(list);
      } catch (err) {
        showToast("Storage full! Try fewer or smaller images.");
        return;
      }

      resetFormToAddMode();
      renderCustomProducts();

      showToast(wasEditing
        ? `"${name}" updated!`
        : `"${name}" added! It is now recommended on all product pages.`);
    });
  });
})();
