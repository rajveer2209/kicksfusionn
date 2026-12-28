/* ==============================================
   KICKSFUSION — Admin Product Dashboard Logic
   ============================================== */

(function () {
  const CUSTOM_KEY = "kf_custom_products";
  const OVERRIDES_KEY = "kf_product_overrides";
  const ADMIN_PASS = "rajveer2209@KF";
  const AUTH_KEY = "kf_admin_auth";

  const SIZE_OPTIONS = [
    "UK 3.5", "UK 4", "UK 5", "UK 6", "UK 7", "UK 8",
    "UK 9", "UK 10", "UK 11", "UK 12", "UK 13"
  ];

  let uploadedImages = [];
  let editingProductId = null;
  let editingIsCustom = false;
  let listFilter = "all";
  let listSearch = "";

  function parseNumericPrice(str) {
    return parseInt(String(str || "").replace(/[^\d]/g, ""), 10) || "";
  }

  function resetFormToAddMode() {
    editingProductId = null;
    editingIsCustom = false;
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
    editingIsCustom = Boolean(product._isCustom);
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

  function getOverrides() {
    try {
      return JSON.parse(localStorage.getItem(OVERRIDES_KEY) || "{}");
    } catch (e) {
      return {};
    }
  }

  function saveOverrides(map) {
    localStorage.setItem(OVERRIDES_KEY, JSON.stringify(map));
  }

  function getAllEditableProducts() {
    const custom = getCustomProducts();
    const overrides = getOverrides();
    const customIds = new Set(custom.map(p => p.id));
    const map = new Map();

    for (const p of custom) {
      map.set(p.id, { ...p, _isCustom: true });
    }

    for (const catKey of ["sports", "lows", "highs"]) {
      const items = (PRODUCTS[catKey] && PRODUCTS[catKey].items) || [];
      for (const item of items) {
        if (customIds.has(item.id)) continue;
        const ov = overrides[item.id];
        if (ov && ov._deleted) continue;

        if (!map.has(item.id)) {
          const base = ov ? { ...item, ...ov } : { ...item };
          const cats = Array.isArray(base.categories) && base.categories.length
            ? [...base.categories]
            : [catKey];
          map.set(item.id, { ...base, categories: cats, _isCustom: false });
        } else {
          const existing = map.get(item.id);
          if (!ov || !Array.isArray(ov.categories)) {
            if (!existing.categories.includes(catKey)) existing.categories.push(catKey);
          }
        }
      }
    }

    return Array.from(map.values());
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
    const all = getAllEditableProducts();
    const sportsCount = all.filter(p => (p.categories || []).includes("sports")).length;
    const lowsCount = all.filter(p => (p.categories || []).includes("lows")).length;
    const highsCount = all.filter(p => (p.categories || []).includes("highs")).length;

    document.getElementById("stat-total-catalog").textContent = all.length;
    document.getElementById("stat-custom-count").textContent = custom.length;
    document.getElementById("stat-cats-breakdown").textContent = `${lowsCount} / ${highsCount} / ${sportsCount}`;
    document.getElementById("custom-list-count").textContent = all.length;
  }

  function renderCustomProducts() {
    const listEl = document.getElementById("custom-products-list");
    const all = getAllEditableProducts();
    updateStats();

    const q = listSearch.trim().toLowerCase();
    const filtered = all.filter(p => {
      if (listFilter === "custom" && !p._isCustom) return false;
      if (!q) return true;
      return (
        (p.name || "").toLowerCase().includes(q) ||
        (p.brand || "").toLowerCase().includes(q) ||
        String(p.id).includes(q)
      );
    });

    if (!filtered.length) {
      listEl.innerHTML = `<div class="custom-empty">No matching products found.</div>`;
      return;
    }

    listEl.innerHTML = filtered.map(p => `
      <div class="custom-item-card">
        <img class="custom-item-img" src="${p.image}" alt="${p.name}" />
        <div class="custom-item-info">
          <div class="custom-item-name">${p.name} ${p._isCustom ? `<span style="font-size:0.65rem;background:#e8f5e9;color:#2e7d32;padding:2px 6px;border-radius:999px;margin-left:4px;">NEW</span>` : ""}</div>
          <div class="custom-item-meta">
            #${p.id} · ${p.brand} · ${(p.categories || []).join(", ").toUpperCase()}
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
        const target = getAllEditableProducts().find(p => p.id === id);
        if (target) loadProductForEdit(target);
      });
    });

    listEl.querySelectorAll(".btn-del").forEach(btn => {
      btn.addEventListener("click", () => {
        const id = parseInt(btn.dataset.id, 10);
        const target = getAllEditableProducts().find(p => p.id === id);
        if (target && target._isCustom) {
          saveCustomProducts(getCustomProducts().filter(p => p.id !== id));
        } else {
          const overrides = getOverrides();
          overrides[id] = { _deleted: true };
          saveOverrides(overrides);
        }
        if (editingProductId === id) resetFormToAddMode();
        showToast("Product removed from store.");
        renderCustomProducts();
      });
    });
  }

  // Build complete updated products.js content with custom products baked in
  async function buildFullProductsJs() {
    const custom = getCustomProducts();
    const res = await fetch("products.js?_=" + Date.now());
    let src = await res.text();
    const marker = "// Apply admin edits, deletions, and custom products from localStorage";
    const idx = src.indexOf(marker);
    if (idx === -1) throw new Error("Could not locate products.js marker.");

    const bakedProducts = {
      sports: { ...PRODUCTS.sports, items: [...PRODUCTS.sports.items] },
      lows: { ...PRODUCTS.lows, items: [...PRODUCTS.lows.items] },
      highs: { ...PRODUCTS.highs, items: [...PRODUCTS.highs.items] },
      sale: { ...PRODUCTS.sale, items: [] }
    };
    const overrides = getOverrides();
    for (const [idStr, ov] of Object.entries(overrides)) {
      const numId = parseInt(idStr, 10);
      if (ov && ov._deleted) {
        for (const k of ["sports", "lows", "highs"]) {
          bakedProducts[k].items = bakedProducts[k].items.filter(i => i.id !== numId);
        }
      } else if (ov && Array.isArray(ov.categories)) {
        for (const k of ["sports", "lows", "highs"]) {
          const idxItem = bakedProducts[k].items.findIndex(i => i.id === numId);
          if (ov.categories.includes(k)) {
            if (idxItem !== -1) bakedProducts[k].items[idxItem] = { ...ov, id: numId };
            else bakedProducts[k].items.push({ ...ov, id: numId });
          } else if (idxItem !== -1) {
            bakedProducts[k].items.splice(idxItem, 1);
          }
        }
      }
    }
    for (const p of custom) {
      const cats = Array.isArray(p.categories) && p.categories.length ? p.categories : ["lows"];
      for (const catKey of cats) {
        if (!bakedProducts[catKey]) continue;
        const existingIdx = bakedProducts[catKey].items.findIndex(item => item.id === p.id);
        if (existingIdx !== -1) bakedProducts[catKey].items[existingIdx] = p;
        else bakedProducts[catKey].items.push(p);
      }
    }
    const header = `const ALL_SIZES = ["UK 6", "UK 7", "UK 8", "UK 9", "UK 10", "UK 11", "UK 12"];\n\nconst PRODUCTS = ${JSON.stringify(bakedProducts, null, 2)};\n\n`;
    return header + src.slice(idx);
  }

  // Export complete products.js so store owner can commit/push to GitHub if desired
  async function exportProductsJs() {
    try {
      const fullContent = await buildFullProductsJs();
      const blob = new Blob([fullContent], { type: "application/javascript" });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = "products.js";
      a.click();
      URL.revokeObjectURL(url);
      showToast("Downloaded updated products.js!");
    } catch (err) {
      showToast("Export failed: " + err.message);
    }
  }

  // Publish updated products.js directly to GitHub repo
  async function publishToGitHub(token) {
    const owner = "rajveer2209";
    const repo = "kicksfusionn";
    const path = "products.js";
    const apiUrl = `https://api.github.com/repos/${owner}/${repo}/contents/${path}`;

    const fullContent = await buildFullProductsJs();
    const getRes = await fetch(apiUrl, {
      headers: { Authorization: `Bearer ${token}`, Accept: "application/vnd.github+json" }
    });
    if (!getRes.ok) {
      const errData = await getRes.json().catch(() => ({}));
      throw new Error(errData.message || `GitHub fetch failed (${getRes.status})`);
    }
    const fileInfo = await getRes.json();

    const encoded = btoa(unescape(encodeURIComponent(fullContent)));
    const putRes = await fetch(apiUrl, {
      method: "PUT",
      headers: {
        Authorization: `Bearer ${token}`,
        Accept: "application/vnd.github+json",
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        message: "Update products via KicksFusion Admin Dashboard",
        content: encoded,
        sha: fileInfo.sha,
        branch: "main"
      })
    });
    if (!putRes.ok) {
      const errData = await putRes.json().catch(() => ({}));
      throw new Error(errData.message || `GitHub push failed (${putRes.status})`);
    }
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

    document.getElementById("admin-prod-search").addEventListener("input", (e) => {
      listSearch = e.target.value;
      renderCustomProducts();
    });

    document.querySelectorAll("#admin-list-tabs button").forEach(btn => {
      btn.addEventListener("click", () => {
        document.querySelectorAll("#admin-list-tabs button").forEach(b => b.classList.remove("active"));
        btn.classList.add("active");
        listFilter = btn.dataset.listFilter;
        renderCustomProducts();
      });
    });

    const ghOverlay = document.getElementById("github-modal-overlay");
    const ghForm = document.getElementById("github-publish-form");
    const ghTokenInput = document.getElementById("github-token-input");
    const ghError = document.getElementById("github-publish-error");
    const ghConfirmBtn = document.getElementById("github-confirm-btn");

    document.getElementById("publish-github-btn").addEventListener("click", () => {
      ghTokenInput.value = localStorage.getItem("kf_gh_token") || "";
      ghError.textContent = "";
      ghOverlay.classList.remove("hidden");
    });

    document.getElementById("github-cancel-btn").addEventListener("click", () => {
      ghOverlay.classList.add("hidden");
    });

    ghForm.addEventListener("submit", async (e) => {
      e.preventDefault();
      const token = ghTokenInput.value.trim();
      if (!token) return;
      ghConfirmBtn.disabled = true;
      ghConfirmBtn.textContent = "Publishing...";
      ghError.textContent = "";
      try {
        await publishToGitHub(token);
        localStorage.setItem("kf_gh_token", token);
        ghOverlay.classList.add("hidden");
        showToast("Published! Live website will update in ~30 seconds.");
      } catch (err) {
        ghError.textContent = err.message;
      } finally {
        ghConfirmBtn.disabled = false;
        ghConfirmBtn.textContent = "Push Update";
      }
    });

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
        if (wasEditing) {
          if (editingIsCustom) {
            const list = getCustomProducts();
            const idx = list.findIndex(p => p.id === editingProductId);
            if (idx !== -1) list[idx] = productData;
            else list.unshift(productData);
            saveCustomProducts(list);
          } else {
            const overrides = getOverrides();
            overrides[editingProductId] = productData;
            saveOverrides(overrides);
          }
        } else {
          const list = getCustomProducts();
          list.unshift(productData);
          saveCustomProducts(list);
        }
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
