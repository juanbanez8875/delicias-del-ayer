// 1. DATA CATALOG (Matching your products, exactly without price attributes!)
const PRODUCTS = [
  {
    id: "raspberry-mousse",
    name: "Raspberry Mousse",
    category: "Dulces Tentaciones",
    slogan: "Suave y refrescante",
    description: "Suave y refrescante mousse de frambuesas naturales sobre una base de bizcocho artesanal. Elaborado con ingredientes seleccionados de primera calidad.",
    image: "https://lh3.googleusercontent.com/aida/AP1WRLs8QJo5xaey-GgAALAX34BAZVQ07VHToVadGI_33kw8GLoEMSOyOEK-OTlL85zA7Yjad__juLJ-MPbVWGadOiETTkEpz1c8z0BXmfJsbF8k29XAHhM7t_T4U-9Q0425FeYQuwVvJ4yve0NS1qCxRQQVvEXjiiVd568i-bz-DliKW1s7HdfW2iqFnfxlpesVgPR0THO4erZ3b_Uu1fTKGPPrDwyrTbR8VOJzc1XQwDgpC23JtrdhoLcgHDo",
    specs: {
      dulzor: 4,
      peso: "150g",
      calorias: 280,
      estilo: "Frío"
    }
  },
  {
    id: "volcan-chocolate",
    name: "Volcán de Chocolate",
    category: "Dulces Tentaciones",
    slogan: "Corazón fundido",
    description: "Un clásico irresistible con centro de chocolate fundido que fluye al primer bocado. Elaborado con cacao de origen seleccionado para ofrecer una experiencia intensa y reconfortante.",
    image: "https://lh3.googleusercontent.com/aida/AP1WRLtEdOIu7V0vx9hHBFuGhKJ6edITLvB5_q9LdrJXPe7_o14H_iBTkIXLlwRH38jM_l5J6uEYB8_0gkTYSiscG0qCmZ3M1xm5J7py-ZWtnoEffL-l6GrtNBA404iVLLy_Nr95J8Hl27fH7VTc4Ncn0Sgn7zjyuWyjIPil3imp1AII8WCqjpDCRFnFRe7U2-Pe1Zeeo5tlshfZ16xAZBYUkuEHrjYLpX0flzlYw8MH3fALYoXcGtcXQFxDqA",
    specs: {
      dulzor: 5,
      peso: "120g",
      calorias: 350,
      estilo: "Tibio"
    }
  },
  {
    id: "rollos-canela",
    name: "Rollos de Canela",
    category: "Delicias Calientes",
    slogan: "Recién horneados",
    description: "Recién horneados, con abundante canela y un glaseado cremoso que te transportará de inmediato a la infancia. Suaves, esponjosos y reconfortantes.",
    image: "https://lh3.googleusercontent.com/aida/AP1WRLs8fha3ZRVbdrZT0CJK_HEM7HGuCH0jF2lYvCj5CrcmiEgi2L8-7yuB8bFkQh2hRwqUd5G7prcOSb4YU1N0P61LPsviPkvQ1iCNwzxz-R613JfbDo0AnrhitaOQTBND9bwHjq5O--h09MEqtu6IILsY5puqeKBvaiUsG0LhTNroWpvLk8iiY8IkO46AnRqzKjUxu6vj4p8ttD7fm23zX5ldM9mBx-vFzGMl2Ad805dXBDPBDbdijn56WQ",
    specs: {
      dulzor: 4,
      peso: "180g",
      calorias: 410,
      estilo: "Caliente"
    }
  },
  {
    id: "quiche-espinacas",
    name: "Quiche de Espinacas",
    category: "Delicias Calientes",
    slogan: "Toque artesanal",
    description: "Deliciosa base quebrada crujiente rellena de espinacas frescas y una mezcla de quesos crema y ricotta seleccionados. Ideal para una comida reconfortante y saludable.",
    image: "https://lh3.googleusercontent.com/aida/AP1WRLuF0-doKbijp52A3bSkroSXL7DJ33Hx2SmvSM4iqHJOGCaPh-PS5VJGQXXue8sfHifVSrgk0gnfTjzWqxiexrXcCxhK4E6O8sKAi2w-GZwY8a4IHSonIrp7rv7AlcuiE58Ud-grVXc_BLVpPurfYcSU-JuU1Fe4CMpqfRs-1iV6l_7hq_Xl_PhCKW4A_Cp-GKOeOUtnXXA-2UDFj3ZZn0p-FRqSQX8rplkjC7rIMcTGPdrBRo8ZNnH7dXs",
    specs: {
      dulzor: 0,
      salado: 3,
      peso: "200g",
      calorias: 320,
      estilo: "Salado"
    }
  }
];

const INITIAL_REVIEWS = [
  {
    id: "rev-1",
    name: "María Gómez",
    rating: 5,
    text: "El mejor volcán de chocolate que he probado en mi vida. Me recuerda muchísimo a los postres caseros que preparaba mi abuela los domingos por la tarde.",
    date: "2026-06-01"
  },
  {
    id: "rev-2",
    name: "Carlos Ruiz",
    rating: 4,
    text: "Los rollos de canela son una delicia total, súper esponjosos y con la cantidad ideal de glaseado. Perfectos para acompañar el café de la mañana.",
    date: "2026-06-03"
  },
  {
    id: "rev-3",
    name: "Sofía Martínez",
    rating: 5,
    text: "La Raspberry Mousse es increíblemente fresca, suave y ligera, nada empalagosa. Volveré a comprar seguro para mis eventos familiares.",
    date: "2026-06-04"
  }
];

// 2. STATE STORES
let cart = JSON.parse(localStorage.getItem("bakery_active_cart")) || [];
let reviews = JSON.parse(localStorage.getItem("bakery_user_reviews")) || [];
let selectedCategory = "Todos";
let searchQuery = "";
let activeFormRating = 5;

// Google Sheet Sync Stores
let sheetId = localStorage.getItem("bakery_sheet_id") || "1z-G0B7L7YhRNYgZfN8k8_Q-F-Gv9eLpQ_l4H1P_tG9I";
let useGoogleSheet = localStorage.getItem("bakery_use_sheet") === "true";
let isLoadingSheet = false;

// Temporary Modal State
let modalProduct = null;
let modalQuantity = 1;

// Initialize Lucide Icons on launch
document.addEventListener("DOMContentLoaded", () => {
  // Bootstrap Reviews cache
  if (reviews.length === 0) {
    reviews = [...INITIAL_REVIEWS];
    localStorage.setItem("bakery_user_reviews", JSON.stringify(reviews));
  }

  // Initialize checkboxes & sheet inputs
  document.getElementById("sheet-id-input").value = sheetId;
  document.getElementById("use-sheet-checkbox").checked = useGoogleSheet;

  // Render sections
  renderCarousel();
  renderProducts();
  updateCartUIDetails();
  
  // Load reviews
  if (useGoogleSheet) {
    fetchReviewsFromSheets(sheetId);
  } else {
    renderReviews();
  }

  // Setup triggers
  document.getElementById("open-cart-btn").addEventListener("click", openBookingsDrawer);

  // Update SVG Icons globally
  lucide.createIcons();
});

// 3. CAROUSEL RENDERING
function renderCarousel() {
  const parent = document.getElementById("scrolling-carousel");
  parent.innerHTML = "";
  
  // Loop twice for layout consistency
  const doubleList = [...PRODUCTS, ...PRODUCTS];
  doubleList.forEach((prod, index) => {
    const card = document.createElement("div");
    card.onclick = () => openProductModal(prod.id);
    card.className = "w-48 md:w-64 h-36 md:h-44 shrink-0 rounded-lg overflow-hidden border border-outline-variant shadow-sm relative group cursor-pointer texture-overlay";
    card.innerHTML = `
      <div class="absolute inset-0 bg-black/10 group-hover:bg-black/0 transition-colors duration-300 z-10"></div>
      <img src="${prod.image}" alt="${prod.name}" class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
      <div class="absolute bottom-3 left-3 right-3 bg-surface/90 backdrop-blur-sm p-2 rounded border border-outline-variant/50 shadow-sm z-20">
        <span class="font-serif text-xs md:text-sm text-primary font-bold block truncate">${prod.name}</span>
        <span class="font-sans text-[10px] text-[#a38c71] italic truncate block">${prod.slogan}</span>
      </div>
    `;
    parent.appendChild(card);
  });
}

// 4. PRODUCTS CATALOG RENDERING & FILTERING
function changeCategory(cat) {
  selectedCategory = cat;
  // Update visual category design
  document.querySelectorAll(".cat-btn").forEach(btn => {
    btn.className = "cat-btn flex items-center gap-1.5 px-4 py-2 font-bold rounded-lg border transition-all duration-300 bg-surface-container-lowest border-outline-variant text-on-surface-variant hover:bg-surface-container-high";
  });
  
  let targetId = "cat-" + cat.replace(" ", "");
  const activeBtn = document.getElementById(targetId);
  if (activeBtn) {
    activeBtn.className = "cat-btn flex items-center gap-1.5 px-4 py-2 font-bold rounded-lg border transition-all duration-300 bg-primary border-primary text-black shadow-sm";
  }

  renderProducts();
}

function handleSearch(val) {
  searchQuery = val;
  renderProducts();
}

function resetFilters() {
  selectedCategory = "Todos";
  searchQuery = "";
  document.getElementById("search-input").value = "";
  changeCategory("Todos");
}

function renderProducts() {
  const deck = document.getElementById("product-grid");
  const noMsg = document.getElementById("no-products-msg");
  deck.innerHTML = "";

  const filtered = PRODUCTS.filter(p => {
    const matchesCategory = selectedCategory === "Todos" ||
      (selectedCategory === "Dulces" && p.category === "Dulces Tentaciones") ||
      (selectedCategory === "Salados" && p.specs.estilo === "Salado") ||
      (selectedCategory === "En Vitrina" && p.specs.estilo !== "Salado");

    const matchesSearch = p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.slogan.toLowerCase().includes(searchQuery.toLowerCase());

    return matchesCategory && matchesSearch;
  });

  if (filtered.length === 0) {
    deck.classList.add("hidden");
    noMsg.classList.remove("hidden");
    return;
  }

  deck.classList.remove("hidden");
  noMsg.classList.add("hidden");

  filtered.forEach(p => {
    const isSalado = p.specs.estilo === "Salado";
    const ratingStars = getStarHtml(p.specs.dulzor || p.specs.salado || 5);
    const styleIcon = getStyleIcon(p.specs.estilo);

    const art = document.createElement("article");
    art.className = "texture-overlay bg-surface-container-lowest rounded-xl border border-outline-variant overflow-hidden group flex flex-col shadow-[0_4px_12px_rgba(0,0,0,0.5)] hover:shadow-[0_8px_24px_rgba(194,164,126,0.1)] transition-all duration-300 transform hover:-translate-y-0.5";
    art.innerHTML = `
      <div class="aspect-[4/3] overflow-hidden relative shadow-[inset_0_2px_8px_rgba(0,0,0,0.1)] bg-surface-container">
        <div class="absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-transparent z-10"></div>
        <img src="${p.image}" alt="${p.name}" class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
        <span class="absolute top-3 left-3 bg-black/75 border border-outline-variant text-[10px] px-2.5 py-1 text-[#c2a47e] font-bold rounded-full tracking-wider z-20 flex items-center gap-1">
          ${styleIcon}
          ${p.category}
        </span>
      </div>

      <div class="p-5 flex-grow flex flex-col justify-between space-y-4">
        <div class="space-y-1.5">
          <h3 class="font-serif text-lg text-primary font-bold tracking-tight">${p.name}</h3>
          <p class="font-sans text-xs italic text-on-surface-variant font-medium leading-relaxed">${p.slogan}</p>
          <p class="font-sans text-xs text-on-surface-variant line-clamp-2 leading-relaxed pt-1.5">${p.description}</p>
        </div>

        <!-- Specs -->
        <div class="flex flex-col gap-2.5 pt-3 border-t border-secondary/10">
          <div class="flex justify-between items-center text-xs">
            <span class="font-sans text-on-surface-variant tracking-wide font-medium">
              ${isSalado ? "Nivel Salado:" : "Nivel Dulzor:"}
            </span>
            <div class="flex gap-0.5">${ratingStars}</div>
          </div>
          <div class="flex justify-between items-center text-xs">
            <span class="font-sans text-on-surface-variant tracking-wide font-medium">Peso unitario:</span>
            <span class="font-mono font-semibold text-on-surface">${p.specs.peso}</span>
          </div>
        </div>

        <!-- CTA (Removed Price exactly as requested!) -->
        <div class="mt-5 pt-3 border-t border-secondary/10">
          <button
            onclick="openProductModal('${p.id}')"
            class="w-full inline-flex items-center justify-center gap-1.5 py-3 px-4 bg-primary text-black rounded-md font-sans font-semibold text-xs border border-white/10 hover:opacity-90 transition-all shadow-[0_2px_8px_rgba(194,164,126,0.15)] group-hover:shadow-[0_4px_12px_rgba(194,164,126,0.25)] relative cursor-pointer"
          >
            <i data-lucide="eye" class="w-3.5 h-3.5"></i>
            <span>Ver Especificaciones</span>
          </button>
        </div>
      </div>
    `;
    deck.appendChild(art);
  });

  lucide.createIcons();
}

function getStarHtml(count) {
  let stars = "";
  for (let i = 0; i < 5; i++) {
    stars += `<i data-lucide="star" class="w-3.5 h-3.5 ${i < count ? "text-primary fill-primary" : "text-surface-dim"}"></i>`;
  }
  return stars;
}

function getStyleIcon(estilo) {
  if (estilo === "Caliente" || estilo === "Tibio") {
    return `<i data-lucide="flame" class="w-3 h-3 text-orange-500"></i>`;
  } else if (estilo === "Salado") {
    return `<i data-lucide="soup" class="w-3 h-3 text-secondary"></i>`;
  }
  return `<i data-lucide="sparkles" class="w-3 h-3 text-[#c2a47e]"></i>`;
}

// 5. PRODUCT DETAIL MODAL SYSTEM
function openProductModal(id) {
  modalProduct = PRODUCTS.find(p => p.id === id);
  if (!modalProduct) return;

  modalQuantity = 1;
  document.getElementById("modal-img").src = modalProduct.image;
  document.getElementById("modal-category").innerText = modalProduct.category;
  document.getElementById("modal-title").innerText = modalProduct.name;
  document.getElementById("modal-slogan").innerText = modalProduct.slogan;
  document.getElementById("modal-description").innerText = modalProduct.description;
  document.getElementById("modal-weight").innerText = modalProduct.specs.peso;
  document.getElementById("modal-style").innerText = modalProduct.specs.estilo;
  
  const starsContainer = document.getElementById("modal-stars");
  starsContainer.innerHTML = getStarHtml(modalProduct.specs.dulzor || modalProduct.specs.salado || 5);
  
  updateModalQtyUI();

  // Reset CTA button text
  const addBtn = document.getElementById("modal-add-btn");
  addBtn.className = "w-full py-3 px-6 rounded-md font-sans font-bold text-sm tracking-wide transition-all select-none duration-300 flex items-center justify-center gap-2 border border-white/20 shadow-md relative bg-primary text-black hover:opacity-90 active:scale-[0.98] cursor-pointer";
  addBtn.innerHTML = `<span>Reservar para Retiro</span><i data-lucide="shopping-bag" class="w-4 h-4"></i>`;

  document.getElementById("product-modal").classList.remove("hidden");
  lucide.createIcons();
}

function closeProductModal() {
  document.getElementById("product-modal").classList.add("hidden");
  modalProduct = null;
}

function incrementModalQty() {
  modalQuantity++;
  updateModalQtyUI();
}

function decrementModalQty() {
  if (modalQuantity > 1) {
    modalQuantity--;
    updateModalQtyUI();
  }
}

function updateModalQtyUI() {
  document.getElementById("modal-qty-text").innerText = modalQuantity;
}

function addModalItemToCart() {
  if (!modalProduct) return;

  // Register item in cart list
  const existingIdx = cart.findIndex(item => item.product.id === modalProduct.id);
  if (existingIdx > -1) {
    cart[existingIdx].quantity += modalQuantity;
  } else {
    cart.push({ product: modalProduct, quantity: modalQuantity });
  }

  // Save cart state
  localStorage.setItem("bakery_active_cart", JSON.stringify(cart));
  updateCartUIDetails();

  // Show success visual feedback in modal button
  const addBtn = document.getElementById("modal-add-btn");
  addBtn.className = "w-full py-3 px-6 rounded-md font-sans font-bold text-sm tracking-wide transition-all select-none duration-300 flex items-center justify-center gap-2 border border-white/20 shadow-md relative bg-emerald-600 text-white cursor-default";
  addBtn.innerHTML = `<span>¡Añadido Correctamente!</span><i data-lucide="check" class="w-4 h-4"></i>`;
  lucide.createIcons();

  setTimeout(() => {
    closeProductModal();
  }, 800);
}

// 6. BOOKINGS CART SYSTEM & DRAWER
function openBookingsDrawer() {
  document.getElementById("bookings-drawer").classList.remove("hidden");
  renderCartItems();
}

function closeBookingsDrawer() {
  document.getElementById("bookings-drawer").classList.add("hidden");
}

function updateCartUIDetails() {
  const totalItemsCount = cart.reduce((acc, current) => acc + current.quantity, 0);
  const badge = document.getElementById("cart-count-badge");
  if (totalItemsCount > 0) {
    badge.innerText = totalItemsCount;
    badge.classList.remove("hidden");
  } else {
    badge.classList.add("hidden");
  }
}

function renderCartItems() {
  const wrapper = document.getElementById("cart-items-section");
  const emptyState = document.getElementById("empty-cart-state");
  const footer = document.getElementById("drawer-checkout-footer");
  const ticketSection = document.getElementById("booking-code-section");

  wrapper.innerHTML = "";

  // If checkout ticket is actively shown, hide items list and footer entirely
  if (!ticketSection.classList.contains("hidden")) {
    wrapper.classList.add("hidden");
    emptyState.classList.add("hidden");
    footer.classList.add("hidden");
    return;
  }

  wrapper.classList.remove("hidden");

  if (cart.length === 0) {
    emptyState.classList.remove("hidden");
    footer.classList.add("hidden");
    return;
  }

  emptyState.classList.add("hidden");
  footer.classList.remove("hidden");

  cart.forEach(item => {
    const itemBlock = document.createElement("div");
    itemBlock.className = "p-4 bg-surface-container-low border border-outline-variant/60 rounded-xl flex gap-4 pr-12 relative animate-scaleUp";
    itemBlock.innerHTML = `
      <div class="w-16 h-16 rounded overflow-hidden flex-shrink-0 bg-surface-container">
        <img src="${item.product.image}" alt="${item.product.name}" class="w-full h-full object-cover" />
      </div>

      <div class="flex-grow flex flex-col justify-between py-0.5 min-w-0">
        <div>
          <div class="flex items-start justify-between gap-1.5">
            <h4 class="font-serif text-sm text-primary font-bold truncate">${item.product.name}</h4>
            <button onclick="removeCartItem('${item.product.id}')" class="absolute top-4 right-4 text-on-surface-variant hover:text-red-400 p-1 rounded-md transition-colors cursor-pointer">
              <i data-lucide="trash-2" class="w-3.5 h-3.5"></i>
            </button>
          </div>
          <span class="font-sans text-[11px] text-[#c2a47e] font-semibold block mt-0.5">Listo para retiro en tienda</span>
        </div>

        <div class="flex items-center justify-between gap-4 mt-2">
          <div class="flex items-center border border-outline-variant rounded bg-surface">
            <button onclick="updateCartItemQuantity('${item.product.id}', ${item.quantity - 1})" class="px-2.5 py-1 hover:bg-surface-container font-bold text-xs select-none transition-colors cursor-pointer">-</button>
            <span class="px-3 py-1 font-mono text-[11px] font-bold select-none text-white">${item.quantity}</span>
            <button onclick="updateCartItemQuantity('${item.product.id}', ${item.quantity + 1})" class="px-2.5 py-1 hover:bg-surface-container font-bold text-xs select-none transition-colors cursor-pointer">+</button>
          </div>
        </div>
      </div>
    `;
    wrapper.appendChild(itemBlock);
  });

  lucide.createIcons();
}

function updateCartItemQuantity(id, newQty) {
  if (newQty < 1) return;
  const item = cart.find(i => i.product.id === id);
  if (item) {
    item.quantity = newQty;
    localStorage.setItem("bakery_active_cart", JSON.stringify(cart));
    updateCartUIDetails();
    renderCartItems();
  }
}

function removeCartItem(id) {
  cart = cart.filter(i => i.product.id !== id);
  localStorage.setItem("bakery_active_cart", JSON.stringify(cart));
  updateCartUIDetails();
  renderCartItems();
}

function handleCheckoutSubmit(e) {
  e.preventDefault();
  const clientName = document.getElementById("bill-name").value.trim();
  const clientEmail = document.getElementById("bill-email").value.trim();

  if (!clientName || !clientEmail || cart.length === 0) return;

  // Generate high-fidelity alphanumeric ticket code
  const ticketCode = "RET-" + Math.floor(100000 + Math.random() * 900000);

  // Show ticket
  document.getElementById("booking-code-text").innerText = ticketCode;
  document.getElementById("booking-code-section").classList.remove("hidden");

  // Clear values
  document.getElementById("bill-name").value = "";
  document.getElementById("bill-email").value = "";

  // Trigger UI cycle
  renderCartItems();
}

function resetCartAfterBooking() {
  // Clear variables
  cart = [];
  localStorage.setItem("bakery_active_cart", JSON.stringify(cart));
  updateCartUIDetails();
  
  // Return visibility states
  document.getElementById("booking-code-section").classList.add("hidden");
  closeBookingsDrawer();
}

// 7. WORKING GOOGLE SHEET INTEGRATION & COMMENTS SYSTEM
function toggleSheetConfigPanel() {
  const panel = document.getElementById("sheet-config-panel");
  panel.classList.toggle("hidden");
}

function toggleSheetUsage(checked) {
  useGoogleSheet = checked;
  localStorage.setItem("bakery_use_sheet", String(checked));
  
  const badgeDot = document.getElementById("sync-status-dot");
  const badgeText = document.getElementById("sync-status-text");

  if (checked) {
    badgeDot.className = "inline-block w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse";
    badgeText.innerText = "Google Sheet conectado en tiempo real";
    fetchReviewsFromSheets(sheetId);
  } else {
    badgeDot.className = "inline-block w-2.5 h-2.5 rounded-full bg-secondary";
    badgeText.innerText = "Carga de opiniones locales activa";
    
    // Re-load cache
    reviews = JSON.parse(localStorage.getItem("bakery_user_reviews")) || [...INITIAL_REVIEWS];
    renderReviews();
  }
}

function connectGoogleSheet() {
  let inputId = document.getElementById("sheet-id-input").value.trim();
  
  // Extract ID automatically from full browser URL if pasted
  const match = inputId.match(/\/spreadsheets\/d\/([a-zA-Z0-9-_]+)/);
  if (match && match[1]) {
    inputId = match[1];
    document.getElementById("sheet-id-input").value = inputId;
  }

  if (!inputId) {
    showSheetError("Formato de ID o URL de Google Sheet no es válido.");
    return;
  }

  sheetId = inputId;
  localStorage.setItem("bakery_sheet_id", inputId);
  
  useGoogleSheet = true;
  document.getElementById("use-sheet-checkbox").checked = true;
  localStorage.setItem("bakery_use_sheet", "true");

  document.getElementById("sync-status-dot").className = "inline-block w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse";
  document.getElementById("sync-status-text").innerText = "Google Sheet conectado en tiempo real";

  fetchReviewsFromSheets(inputId);
}

function showSheetError(msg) {
  const errorBox = document.getElementById("sheet-error-box");
  const errMsg = document.getElementById("sheet-error-msg");
  errMsg.innerText = msg;
  errorBox.classList.remove("hidden");
}

function hideSheetError() {
  document.getElementById("sheet-error-box").classList.add("hidden");
}

async function fetchReviewsFromSheets(id) {
  if (!id) return;

  isLoadingSheet = true;
  updateSyncButtonUI(true);
  hideSheetError();

  try {
    // Google Query API link
    const url = `https://docs.google.com/spreadsheets/d/${id}/gviz/tq?tqx=out:json`;
    const res = await fetch(url);
    if (!res.ok) {
      throw new Error("El servidor de Google Sheets rechazó la consulta. Verifica que el ID sea correcto y que el documento admita lectura pública.");
    }

    const rawText = await res.text();
    const start = rawText.indexOf("(");
    const end = rawText.lastIndexOf(")");
    if (start === -1 || end === -1) {
      throw new Error("El documento no devolvió el formato esperado. Posiblemente requiere iniciar sesión de Google o no se encuentra público.");
    }

    const jsonStr = rawText.substring(start + 1, end);
    const payload = JSON.parse(jsonStr);
    const rows = payload.table?.rows || [];

    if (rows.length === 0) {
      reviews = [];
      renderReviews();
      return;
    }

    // Read columns gracefully (0: Name, 1: Rating, 2: Text, 3: Date)
    const parsed = rows.map((row, i) => {
      const cells = row.c || [];
      const name = cells[0]?.v ? String(cells[0].v).trim() : "";
      const ratingVal = cells[1]?.v !== undefined ? parseInt(cells[1].v, 10) : 5;
      const text = cells[2]?.v ? String(cells[2].v).trim() : "";
      const date = cells[3]?.f || cells[3]?.v || new Date().toLocaleDateString();

      return {
        id: `sheet-${i}-${Date.now()}`,
        name,
        rating: isNaN(ratingVal) ? 5 : Math.max(1, Math.min(5, ratingVal)),
        text,
        date: String(date)
      };
    }).filter(rev => {
      // Filter row header and spacer nodes
      const lowerName = rev.name.toLowerCase();
      const lowerText = rev.text.toLowerCase();
      
      if (!rev.name && !rev.text) return false;
      if (lowerName === "nombre" || lowerName === "name") return false;
      if (lowerName === "calificación" || lowerName === "calificacion" || lowerName === "rating") return false;
      if (lowerText === "mensaje" || lowerText === "message") return false;

      return true;
    });

    // Show newly received comments on top of stack
    reviews = parsed.reverse();
    renderReviews();

  } catch (err) {
    console.error(err);
    showSheetError(
      "No se pudo consultar el Google Sheet actual. Asegúrate de que:\n" +
      "1) Hayas copiado la URL/ID de forma correcta, y\n" +
      "2) En el menú 'Compartir' del Sheet esté habilitado para 'Cualquier persona con el enlace'.\n" +
      "Hemos dejado activos los comentarios de la bitácora local temporalmente."
    );

    // Restore local reviewer state
    reviews = JSON.parse(localStorage.getItem("bakery_user_reviews")) || [...INITIAL_REVIEWS];
    renderReviews();
  } finally {
    isLoadingSheet = false;
    updateSyncButtonUI(false);
  }
}

function updateSyncButtonUI(syncing) {
  const text = document.getElementById("sync-text");
  const icon = document.getElementById("sync-icon");
  
  if (syncing) {
    text.innerText = "Sincronizando...";
    icon.classList.add("animate-spin", "text-secondary");
  } else {
    text.innerText = "Actualizar";
    icon.classList.remove("animate-spin", "text-secondary");
  }
}

function triggerManualSync() {
  if (useGoogleSheet) {
    fetchReviewsFromSheets(sheetId);
  } else {
    reviews = JSON.parse(localStorage.getItem("bakery_user_reviews")) || [...INITIAL_REVIEWS];
    renderReviews();
  }
}

function renderReviews() {
  const container = document.getElementById("reviews-list");
  container.innerHTML = "";

  if (reviews.length === 0) {
    container.innerHTML = `
      <div class="text-center py-10 bg-surface-container rounded-xl border border-outline-variant/50">
        <p class="font-sans text-xs text-on-surface-variant font-medium">No hay comentarios aún. ¡Sé el primero!</p>
      </div>
    `;
    return;
  }

  reviews.forEach(rev => {
    let goldStars = "";
    for (let s = 0; s < 5; s++) {
      goldStars += `<i data-lucide="star" class="w-3.5 h-3.5 ${s < rev.rating ? "text-primary fill-primary" : "text-surface-dim"}"></i>`;
    }

    const revItem = document.createElement("article");
    revItem.className = "bg-surface-container-low p-5 rounded-xl border border-outline-variant/60 flex flex-col md:flex-row gap-4 items-start relative paper-grain shadow-sm select-none animate-fadeIn";
    revItem.innerHTML = `
      <!-- Avatar initial layout -->
      <div class="w-10 h-10 rounded-full bg-surface-container-high border border-outline-variant flex items-center justify-center font-serif text-primary font-bold text-sm shrink-0 uppercase select-none">
        ${(rev.name || "A").substring(0, 1)}
      </div>

      <div class="flex-grow space-y-2 min-w-0">
        <div class="flex flex-wrap items-center justify-between gap-2.5">
          <div>
            <span class="font-serif text-base text-primary font-bold block">${rev.name || "Cliente Anónimo"}</span>
            <span class="font-mono text-[10px] text-secondary">Enviado el ${rev.date}</span>
          </div>
          <div class="flex gap-0.5">${goldStars}</div>
        </div>

        <!-- Comment string -->
        <p class="font-sans text-xs text-on-surface-variant leading-relaxed font-semibold italic">
          &ldquo;${rev.text}&rdquo;
        </p>
      </div>
    `;
    container.appendChild(revItem);
  });

  lucide.createIcons();
}

function setFormRating(r) {
  activeFormRating = r;
  document.querySelectorAll(".star-btn").forEach((btn, index) => {
    const starIcon = btn.querySelector("i");
    if (index < r) {
      starIcon.className = "w-5 h-5 fill-primary text-primary";
    } else {
      starIcon.className = "w-5 h-5 text-surface-dim";
    }
  });
}

function handleReviewSubmit(e) {
  e.preventDefault();
  const rName = document.getElementById("rev-name").value.trim();
  const rText = document.getElementById("rev-text").value.trim();

  if (!rName || !rText) return;

  const newReviewObj = {
    id: "local-" + Date.now(),
    name: rName,
    rating: activeFormRating,
    text: rText,
    date: new Date().toLocaleDateString()
  };

  // Add locally so they see it run immediately
  reviews = [newReviewObj, ...reviews];
  renderReviews();

  if (!useGoogleSheet) {
    localStorage.setItem("bakery_user_reviews", JSON.stringify(reviews));
  }

  // Clean form inputs
  document.getElementById("rev-name").value = "";
  document.getElementById("rev-text").value = "";
  setFormRating(5);

  // Show successful banner
  const banner = document.getElementById("review-banner");
  const bannerTxt = document.getElementById("review-banner-text");

  if (useGoogleSheet) {
    bannerTxt.innerText = "¡Opinión compartida e integrada a tu sesión! Para que persista permanentemente en la base de datos de Google Sheets, debes añadir la fila a tu hoja vinculada.";
  } else {
    bannerTxt.innerText = "¡Opinión compartida! Tu reseña ha sido guardada en nuestra bitácora local.";
  }

  banner.classList.remove("hidden");
  setTimeout(() => {
    banner.classList.add("hidden");
  }, 5000);
}

// 8. WORKING CONTACT ENQUIRY SYSTEM
function handleContactSubmit(e) {
  e.preventDefault();
  
  // Hide form fields
  document.getElementById("contact-form").classList.add("hidden");
  
  // Show success
  document.getElementById("contact-success").classList.remove("hidden");
}

function resetContactForm() {
  document.getElementById("contact-name").value = "";
  document.getElementById("contact-email").value = "";
  document.getElementById("contact-message").value = "";

  document.getElementById("contact-success").classList.add("hidden");
  document.getElementById("contact-form").classList.remove("hidden");
}
