// KachaBazar frontend prototype
// All data is stored in this browser session only.

const products = [
  {
    id: 1,
    name: "Fresh Tomatoes",
    category: "Other",
    price: 45,
    original: 70,
    quantity: 25,
    unit: "kg",
    freshness: "Green",
    useWithin: "Use within 2 days",
    arrival: "This morning",
    shop: "Badda Fresh Mart",
    distance: "1.2 km",
    image: "photo-1546094096-0df4bcaaa337",
    owner: "Badda Fresh Mart",
    rating: 4.6,
    reviewCount: 18
  },
  {
    id: 2,
    name: "Potatoes",
    category: "Root",
    price: 30,
    original: 45,
    quantity: 40,
    unit: "kg",
    freshness: "Green",
    useWithin: "Use within 5 days",
    arrival: "Today",
    shop: "Rampura Vegetable Corner",
    distance: "2.1 km",
    image: "photo-1518977676601-b53f82aba655",
    owner: "Rampura Vegetable Corner",
    rating: 4.7,
    reviewCount: 31
  },
  {
    id: 3,
    name: "Fresh Spinach",
    category: "Leafy",
    price: 25,
    original: 40,
    quantity: 12,
    unit: "kg",
    freshness: "Yellow",
    useWithin: "Use within 1 day",
    arrival: "This morning",
    shop: "Merul Green Shop",
    distance: "1.8 km",
    image: "photo-1576045057995-568f588f82fb",
    owner: "Rahim Uddin",
    rating: 4.8,
    reviewCount: 24
  },
  {
    id: 4,
    name: "Red Onions",
    category: "Root",
    price: 55,
    original: 75,
    quantity: 35,
    unit: "kg",
    freshness: "Green",
    useWithin: "Use within 7 days",
    arrival: "Today",
    shop: "Badda Fresh Mart",
    distance: "1.2 km",
    image: "photo-1508747703725-719777637510",
    owner: "Badda Fresh Mart",
    rating: 4.6,
    reviewCount: 18
  },
  {
    id: 5,
    name: "Green Capsicum",
    category: "Other",
    price: 65,
    original: 100,
    quantity: 8,
    unit: "kg",
    freshness: "Yellow",
    useWithin: "Use within 2 days",
    arrival: "Yesterday evening",
    shop: "Rampura Vegetable Corner",
    distance: "2.1 km",
    image: "photo-1563565375-f3fdfdbefa83",
    owner: "Rampura Vegetable Corner",
    rating: 4.7,
    reviewCount: 31
  },
  {
    id: 6,
    name: "Fresh Carrots",
    category: "Root",
    price: 40,
    original: 60,
    quantity: 20,
    unit: "kg",
    freshness: "Green",
    useWithin: "Use within 5 days",
    arrival: "Today",
    shop: "Merul Green Shop",
    distance: "1.8 km",
    image: "photo-1445282768818-728615cc910a",
    owner: "Rahim Uddin",
    rating: 4.8,
    reviewCount: 24
  }
];

let cart = [];
let selectedCategory = "All";
let searchTerm = "";
let sortMethod = "default";
let nextProductId = 7;

const $ = (selector) => document.querySelector(selector);

const productGrid = $("#productGrid");
const emptyState = $("#emptyState");
const resultsCount = $("#resultsCount");

const taka = (amount) =>
  "৳" + Number(amount).toLocaleString("en-BD");

function escapeHTML(value) {
  return String(value).replace(/[&<>"']/g, (char) => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#039;"
  })[char]);
}

function imageURL(photo, width = 700) {
  if (typeof photo === "string" && photo.startsWith("data:image/")) return photo;
  return `https://images.unsplash.com/${photo}?auto=format&fit=crop&w=${width}&q=80`;
}

function showToast(message) {
  const toast = $("#toast");

  toast.textContent = message;
  toast.classList.add("show");

  clearTimeout(showToast.timer);

  showToast.timer = setTimeout(() => {
    toast.classList.remove("show");
  }, 2600);
}

function getDiscount(product) {
  return Math.round(
    (1 - product.price / product.original) * 100
  );
}

function getFreshnessClass(freshness) {
  return freshness.toLowerCase();
}

function getVisibleProducts() {
  let visible = products.filter((product) => {
    const matchesCategory =
      selectedCategory === "All" ||
      product.category === selectedCategory;

    const matchesSearch = [
      product.name,
      product.shop,
      product.owner || "",
      product.category
    ].join(" ").toLowerCase().includes(searchTerm);

    return matchesCategory && matchesSearch;
  });

  if (sortMethod === "price-low") {
    visible.sort((a, b) => a.price - b.price);
  }

  if (sortMethod === "discount") {
    visible.sort((a, b) => getDiscount(b) - getDiscount(a));
  }

  return visible;
}

function renderProducts() {
  const visible = getVisibleProducts();

  resultsCount.textContent =
    `${visible.length} product${visible.length === 1 ? "" : "s"} available`;

  emptyState.hidden = visible.length > 0;
  productGrid.hidden = visible.length === 0;

  productGrid.innerHTML = visible.map((product) => `
    <article class="product-card">
      <div class="product-image">
        <img
          src="${imageURL(escapeHTML(product.image))}"
          alt="${escapeHTML(product.name)}"
          loading="lazy"
        >

        <span class="discount-badge">
          ${getDiscount(product)}% OFF
        </span>

        <span class="freshness-badge ${getFreshnessClass(product.freshness)}"><i class="freshness-dot" aria-hidden="true"></i><span>${escapeHTML(product.freshness === "Green" ? "Fresh" : product.freshness === "Yellow" ? "Use soon" : "Urgent")}</span></span>
      </div>

      <div class="product-body">
        <div class="product-title-row">
          <h3>${escapeHTML(product.name)}</h3>
        </div>

        <div class="product-price">
          <strong>${taka(product.price)}</strong>
          <del>${taka(product.original)}</del>
          <small>/ ${escapeHTML(product.unit)}</small>
        </div>

        <div class="product-meta">
          <span>📦 ${product.quantity} ${escapeHTML(product.unit)} left</span>
          <span>📍 ${escapeHTML(product.distance)}</span>
        </div>

        <div class="product-meta">
          <span>🕒 ${escapeHTML(product.arrival)}</span>
          <span>${escapeHTML(product.useWithin)}</span>
        </div>

        <div class="product-footer">
          <span class="seller-name">
            🏪 ${escapeHTML(product.shop)}
            <small>
              Seller: ${escapeHTML(product.owner || product.shop)}
              · ★ ${Number(product.rating || 0).toFixed(1)}
              (${Number(product.reviewCount || 0)} reviews)
            </small>
          </span>

          <button
            class="add-btn"
            data-add="${product.id}"
          >
            + Add
          </button>
        </div>
      </div>
    </article>
  `).join("");
}

// Search

$("#searchInput").addEventListener("input", (event) => {
  searchTerm = event.target.value.trim().toLowerCase();
  renderProducts();
});

$("#searchBtn").addEventListener("click", () => {
  searchTerm = $("#searchInput").value.trim().toLowerCase();
  renderProducts();
});

$("#searchInput").addEventListener("keydown", (event) => {
  if (event.key === "Enter") {
    searchTerm = event.target.value.trim().toLowerCase();
    renderProducts();
  }
});

// Category filters

$("#categoryList").addEventListener("click", (event) => {
  const button = event.target.closest("[data-category]");

  if (!button) return;

  selectedCategory = button.dataset.category;

  document.querySelectorAll(".category").forEach((category) => {
    category.classList.toggle(
      "active",
      category.dataset.category === selectedCategory
    );
  });

  renderProducts();
});

// Sorting

$("#sortSelect").addEventListener("change", (event) => {
  sortMethod = event.target.value;
  renderProducts();
});

$("#resetSearch").addEventListener("click", () => {
  searchTerm = "";
  selectedCategory = "All";
  sortMethod = "default";

  $("#searchInput").value = "";
  $("#sortSelect").value = "default";

  document.querySelectorAll(".category").forEach((category) => {
    category.classList.toggle(
      "active",
      category.dataset.category === "All"
    );
  });

  renderProducts();
});

// Cart functions

function getCartQuantity(productId) {
  const item = cart.find((entry) => entry.id === productId);
  return item ? item.quantity : 0;
}

function addToCart(productId) {
  const product = products.find((entry) => entry.id === productId);

  if (!product) return;

  const existingItem = cart.find((entry) => entry.id === productId);

  if (existingItem) {
    if (existingItem.quantity >= product.quantity) {
      showToast("Sorry, there is no more stock available.");
      return;
    }

    existingItem.quantity++;
  } else {
    cart.push({
      id: productId,
      quantity: 1
    });
  }

  renderCart();
  showToast(`${product.name} added to your basket.`);
}

function changeQuantity(productId, change) {
  const item = cart.find((entry) => entry.id === productId);
  const product = products.find((entry) => entry.id === productId);

  if (!item || !product) return;

  const newQuantity = item.quantity + change;

  if (newQuantity > product.quantity) {
    showToast("Not enough stock available.");
    return;
  }

  if (newQuantity <= 0) {
    cart = cart.filter((entry) => entry.id !== productId);
  } else {
    item.quantity = newQuantity;
  }

  renderCart();
}

function getCartTotal() {
  return cart.reduce((total, item) => {
    const product = products.find((entry) => entry.id === item.id);

    return total + (product ? product.price * item.quantity : 0);
  }, 0);
}

function getCartCount() {
  return cart.reduce((total, item) => total + item.quantity, 0);
}

function renderCart() {
  const count = getCartCount();

  $("#cartCount").textContent = count;
  $("#cartTotal").textContent = taka(getCartTotal());
  $("#checkoutTotal").textContent = taka(getCartTotal());

  if (cart.length === 0) {
    $("#cartItems").innerHTML = `
      <div class="empty-state">
        <span>🛒</span>
        <h3>Your basket is empty</h3>
        <p>Explore the marketplace and add fresh vegetables.</p>
      </div>
    `;
    return;
  }

  $("#cartItems").innerHTML = cart.map((item) => {
    const product = products.find((entry) => entry.id === item.id);

    if (!product) return "";

    return `
      <div class="cart-item">
        <img
          src="${imageURL(escapeHTML(product.image), 200)}"
          alt="${escapeHTML(product.name)}"
        >

        <div class="cart-item-info">
          <h3>${escapeHTML(product.name)}</h3>
          <span>${taka(product.price)} / ${escapeHTML(product.unit)}</span>

          <div class="cart-item-bottom">
            <div class="quantity-controls">
              <button
                data-change="-1"
                data-id="${product.id}"
                aria-label="Decrease quantity"
              >−</button>

              <strong>${item.quantity}</strong>

              <button
                data-change="1"
                data-id="${product.id}"
                aria-label="Increase quantity"
              >+</button>
            </div>

            <strong>${taka(product.price * item.quantity)}</strong>
          </div>
        </div>
      </div>
    `;
  }).join("");
}

productGrid.addEventListener("click", (event) => {
  const button = event.target.closest("[data-add]");

  if (button) {
    addToCart(Number(button.dataset.add));
  }
});

$("#cartItems").addEventListener("click", (event) => {
  const button = event.target.closest("[data-change]");

  if (!button) return;

  changeQuantity(
    Number(button.dataset.id),
    Number(button.dataset.change)
  );
});

// Drawer and modal controls

function openOverlay(selector) {
  $(selector).classList.add("open");
  document.body.classList.add("no-scroll");
}

function closeOverlay(selector) {
  $(selector).classList.remove("open");

  if (!document.querySelector(".overlay.open, .modal-overlay.open")) {
    document.body.classList.remove("no-scroll");
  }
}

$("#cartBtn").addEventListener("click", () => {
  openOverlay("#cartOverlay");
});

$("#closeCart").addEventListener("click", () => {
  closeOverlay("#cartOverlay");
});

$("#cartOverlay").addEventListener("click", (event) => {
  if (event.target === $("#cartOverlay")) {
    closeOverlay("#cartOverlay");
  }
});

function openSellerModal() {
  openOverlay("#sellerModal");
}

$("#sellerModeBtn").addEventListener("click", openSellerModal);
$("#heroSellBtn").addEventListener("click", openSellerModal);
$("#bannerSellBtn").addEventListener("click", openSellerModal);

$("#closeSeller").addEventListener("click", () => {
  closeOverlay("#sellerModal");
});

$("#sellerModal").addEventListener("click", (event) => {
  if (event.target === $("#sellerModal")) {
    closeOverlay("#sellerModal");
  }
});

$("#closeCheckout").addEventListener("click", () => {
  closeOverlay("#checkoutModal");
});

$("#checkoutModal").addEventListener("click", (event) => {
  if (event.target === $("#checkoutModal")) {
    closeOverlay("#checkoutModal");
  }
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") {
    closeOverlay("#cartOverlay");
    closeOverlay("#sellerModal");
    closeOverlay("#checkoutModal");
  }
});

// Seller listing form

const listingPhotoInput = $("#listingPhoto");
const listingPhotoPreview = $("#listingPhotoPreview");
const photoUploadTitle = $("#photoUploadTitle");
const photoUploadHint = $("#photoUploadHint");
const removeListingPhoto = $("#removeListingPhoto");
let selectedListingPhoto = "";

function resetListingPhoto() {
  selectedListingPhoto = "";
  if (listingPhotoInput) listingPhotoInput.value = "";
  if (listingPhotoPreview) {
    listingPhotoPreview.src = "";
    listingPhotoPreview.hidden = true;
  }
  if (photoUploadTitle) photoUploadTitle.textContent = "Choose a vegetable photo";
  if (photoUploadHint) photoUploadHint.textContent = "JPG, PNG, WEBP · Up to 5 MB";
  if (removeListingPhoto) removeListingPhoto.hidden = true;
  $("#photoUploadBox")?.classList.remove("has-photo");
}

function readImageAsDataURL(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(String(reader.result));
    reader.onerror = () => reject(new Error("Could not read the selected photo."));
    reader.readAsDataURL(file);
  });
}

if (listingPhotoInput) {
  listingPhotoInput.addEventListener("change", async () => {
    const file = listingPhotoInput.files && listingPhotoInput.files[0];
    if (!file) {
      resetListingPhoto();
      return;
    }
    if (!file.type.startsWith("image/")) {
      showToast("Please choose an image file.");
      resetListingPhoto();
      return;
    }
    if (file.size > 5 * 1024 * 1024) {
      showToast("Photo must be 5 MB or smaller.");
      resetListingPhoto();
      return;
    }
    try {
      selectedListingPhoto = await readImageAsDataURL(file);
      listingPhotoPreview.src = selectedListingPhoto;
      listingPhotoPreview.hidden = false;
      photoUploadTitle.textContent = file.name;
      photoUploadHint.textContent = "Photo ready to add to your listing";
      removeListingPhoto.hidden = false;
      $("#photoUploadBox").classList.add("has-photo");
    } catch (error) {
      showToast(error.message || "Unable to load this photo.");
      resetListingPhoto();
    }
  });
}

if (removeListingPhoto) {
  removeListingPhoto.addEventListener("click", resetListingPhoto);
}

$("#sellerForm").addEventListener("submit", async (event) => {
  event.preventDefault();

  const formData = new FormData(event.currentTarget);

  const name = String(formData.get("name")).trim();
  const category = String(formData.get("category"));
  const quantity = Number(formData.get("quantity"));
  const original = Number(formData.get("original"));
  const price = Number(formData.get("price"));

  if (!name || quantity <= 0 || original <= 0 || price <= 0) {
    showToast("Please enter valid listing information.");
    return;
  }

  if (price >= original) {
    showToast("The discounted price must be below the original price.");
    return;
  }

  const submitButton = event.currentTarget.querySelector('button[type="submit"]');
  if (submitButton) submitButton.disabled = true;

  try {
    const uploadedPhoto = selectedListingPhoto || "photo-1540420773420-3366772f4999";
    const newProduct = {
      id: nextProductId++,
      name,
      category,
      price,
      original,
      quantity,
      unit: "kg",
      freshness: "Green",
      useWithin: "Check before use",
      arrival: String(formData.get("arrival")).trim(),
      shop: String(formData.get("shop")).trim(),
      distance: "Nearby",
      image: uploadedPhoto,
      owner: String(formData.get("owner") || formData.get("shop") || "").trim(),
      rating: 0,
      reviewCount: 0
    };

    products.unshift(newProduct);

    $("#sellerForm").reset();
    resetListingPhoto();
    closeOverlay("#sellerModal");

    selectedCategory = "All";
    searchTerm = "";
    $("#searchInput").value = "";

    document.querySelectorAll(".category").forEach((categoryButton) => {
      categoryButton.classList.toggle(
        "active",
        categoryButton.dataset.category === "All"
      );
    });

    renderProducts();
    $("#marketplace").scrollIntoView({ behavior: "smooth" });
    showToast("Your surplus listing has been published!");
  } catch (error) {
    showToast("Could not publish this listing. Please try again.");
  } finally {
    if (submitButton) submitButton.disabled = false;
  }
});

// Checkout

$("#checkoutBtn").addEventListener("click", () => {
  if (cart.length === 0) {
    showToast("Add some vegetables to your basket first.");
    return;
  }

  closeOverlay("#cartOverlay");
  openOverlay("#checkoutModal");
});

$("#checkoutForm").addEventListener("submit", (event) => {
  event.preventDefault();

  if (cart.length === 0) {
    showToast("Your basket is empty.");
    closeOverlay("#checkoutModal");
    return;
  }

  const formData = new FormData(event.currentTarget);

  const customer = String(formData.get("customer")).trim();
  const payment = String(formData.get("payment"));
  const fulfillment = String(formData.get("fulfillment"));

  if (!customer) {
    showToast("Please enter your name.");
    return;
  }

  // Demo order confirmation only.
  // A real application should send this order to a backend.

  const orderNumber = "KB-" + Date.now().toString().slice(-6);

  cart = [];
  renderCart();

  event.currentTarget.reset();
  closeOverlay("#checkoutModal");

  showToast(
    `Order ${orderNumber} confirmed! ${fulfillment} · ${payment}`
  );
});

// Initial rendering

renderProducts();
renderCart();

// Optional role switch + owner dashboard + simulated chat.
// Add elements with the IDs/data attributes below in the HTML to enable them.
// All chat/order activity remains local demo data; no server or real messages are sent.

const roleSwitch = $("#roleSwitch");
const buyerView = $("#buyerView");
const ownerView = $("#ownerView");
const ownerDashboard = $("#ownerDashboard");
const ownerListings = $("#ownerListings");
const ownerOrders = $("#ownerOrders");
const chatPanel = $("#chatPanel");
const chatMessages = $("#chatMessages");
const chatForm = $("#chatForm");
const chatInput = $("#chatInput");

let currentRole = "buyer";
let demoOrders = [];
let chatHistory = [];

function setRole(role) {
  currentRole = role === "owner" ? "owner" : "buyer";

  if (buyerView) buyerView.hidden = currentRole !== "buyer";
  if (ownerView) ownerView.hidden = currentRole !== "owner";
  if (ownerDashboard) ownerDashboard.hidden = currentRole !== "owner";

  if (roleSwitch) {
    roleSwitch.setAttribute("aria-pressed", String(currentRole === "owner"));
    roleSwitch.textContent =
      currentRole === "owner" ? "Switch to buyer" : "Switch to owner";
  }

  renderOwnerDashboard();
}

if (roleSwitch) {
  roleSwitch.addEventListener("click", () => {
    setRole(currentRole === "buyer" ? "owner" : "buyer");
  });
}

function renderOwnerDashboard() {
  if (ownerListings) {
    const owned = products.filter(p =>
      (p.owner || p.shop).toLowerCase() === (ownerName() || "").toLowerCase()
    );

    ownerListings.innerHTML = owned.length
      ? owned.map(p => `
          <article class="owner-listing">
            <strong>${escapeHTML(p.name)}</strong>
            <span>${p.quantity} ${escapeHTML(p.unit)} · ${taka(p.price)}</span>
            <span class="freshness-badge ${getFreshnessClass(p.freshness)}">
              <i class="freshness-dot" aria-hidden="true"></i>${escapeHTML(p.freshness === "Green" ? "Fresh" : p.freshness === "Yellow" ? "Use soon" : "Urgent")}
            </span>
          </article>
        `).join("")
      : "<p>No listings found for this owner yet.</p>";
  }

  if (ownerOrders) {
    ownerOrders.innerHTML = demoOrders.length
      ? demoOrders.map(order => `
          <article class="owner-order">
            <strong>${escapeHTML(order.number)}</strong>
            <span>${escapeHTML(order.customer)} · ${taka(order.total)}</span>
            <small>
              ${escapeHTML(order.fulfillment)} · ${escapeHTML(order.payment)}
            </small>
          </article>
        `).join("")
      : "<p>No demo orders yet.</p>";
  }
}

function ownerName() {
  return ($("#ownerName") && $("#ownerName").value.trim()) ||
    (products.find(p => p.owner)?.owner) || "";
}

// Simulated messaging: messages are displayed in this browser only.

function renderChat() {
  if (!chatMessages) return;

  chatMessages.innerHTML = chatHistory.map(message => `
    <div class="chat-message ${message.from === "me" ? "sent" : "received"}">
      <strong>${message.from === "me" ? "You" : "Seller"}</strong>
      <p>${escapeHTML(message.text)}</p>
    </div>
  `).join("");

  chatMessages.scrollTop = chatMessages.scrollHeight;
}

if (chatForm) {
  chatForm.addEventListener("submit", event => {
    event.preventDefault();

    const text = chatInput ? chatInput.value.trim() : "";
    if (!text) return;

    chatHistory.push({ from: "me", text });

    chatHistory.push({
      from: "seller",
      text: "Thanks for your message! This is a demo chat, so no real message was sent."
    });

    if (chatInput) chatInput.value = "";

    renderChat();
  });
}

// Keep the dashboard in sync when the owner name field changes.

const ownerNameInput = $("#ownerName");

if (ownerNameInput) {
  ownerNameInput.addEventListener("input", renderOwnerDashboard);
}

// Store confirmed demo orders so the owner dashboard can show them.

const originalCheckoutSubmit = $("#checkoutForm");

if (originalCheckoutSubmit) {
  originalCheckoutSubmit.addEventListener("submit", () => {
    const data = new FormData(originalCheckoutSubmit);

    const customerName = String(data.get("customer") || "").trim();
    const paymentMethod = String(data.get("payment") || "");
    const fulfillmentMethod = String(data.get("fulfillment") || "");

    if (cart.length && customerName) {
      demoOrders.unshift({
        number: "KB-" + Date.now().toString().slice(-6),
        customer: customerName,
        payment: paymentMethod,
        fulfillment: fulfillmentMethod,
        total: getCartTotal()
      });

      renderOwnerDashboard();
    }
  }, true);
}

renderOwnerDashboard();

// Demo role selection and sign-in (no backend, database, or credential storage).
let selectedAuthRole = "buyer";
const authGate = $("#authGate");
const roleStep = $("#roleStep");
const signinStep = $("#signinStep");
const signedInRole = $("#signedInRole");
function chooseAuthRole(role) {
  selectedAuthRole = role === "seller" ? "seller" : "buyer";
  document.querySelectorAll("[data-auth-role]").forEach((button) => {
    const active = button.dataset.authRole === selectedAuthRole;
    button.classList.toggle("selected", active);
    button.setAttribute("aria-pressed", String(active));
  });
}
document.querySelectorAll("[data-auth-role]").forEach((button) => button.addEventListener("click", () => chooseAuthRole(button.dataset.authRole)));
$("#continueAuthBtn").addEventListener("click", () => {
  roleStep.hidden = true; signinStep.hidden = false;
  $("#roleProgress").classList.remove("active"); $("#roleProgress").classList.add("complete");
  $("#signinProgress").classList.add("active");
  $("#signinRoleLabel").textContent = selectedAuthRole === "seller" ? "Seller account" : "Buyer account";
  $("#demoEmail").focus();
});
$("#backToRoleBtn").addEventListener("click", () => {
  signinStep.hidden = true; roleStep.hidden = false;
  $("#roleProgress").classList.add("active"); $("#roleProgress").classList.remove("complete");
  $("#signinProgress").classList.remove("active");
});
$("#demoSigninForm").addEventListener("submit", (event) => {
  event.preventDefault();
  const email = $("#demoEmail").value.trim();
  if (!email || !$("#demoPassword").value) return;
  setRole(selectedAuthRole === "seller" ? "owner" : "buyer");
  if (selectedAuthRole === "seller") {
    const emailName = email.split("@")[0].replace(/[._-]+/g, " ");
    const friendlyName = emailName.replace(/\b\w/g, (letter) => letter.toUpperCase());
    const ownerInput = $("#ownerName");
    if (ownerInput && friendlyName) ownerInput.value = friendlyName;
    renderOwnerDashboard();
  }
  if (signedInRole) { signedInRole.hidden = false; signedInRole.textContent = selectedAuthRole === "seller" ? "Seller demo" : "Buyer demo"; }
  authGate.classList.add("auth-gate-dismissed"); document.body.classList.remove("auth-locked");
  showToast(`Signed in to the ${selectedAuthRole} demo.`);
  setTimeout(() => authGate.remove(), 280);
});
document.body.classList.add("auth-locked");
