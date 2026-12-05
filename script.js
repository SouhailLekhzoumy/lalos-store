// LALOS starter catalogue — illustrative sample products, not confirmed stock.
window.LALOS_SUPABASE_CLIENT = window.supabase.createClient(
  window.LALOS_SUPABASE_CONFIG.url.replace(/\/$/, ""),
  window.LALOS_SUPABASE_CONFIG.publishableKey
);
let products = [
  {id:"fashion-01",name:"The Essential Linen Shirt",category:"Fashion",detail:"An airy everyday layer in a relaxed silhouette.",price:39,tag:"THE EVERYDAY",image:"https://images.unsplash.com/photo-1598033129183-c4f50c736f10?auto=format&fit=crop&w=900&q=85"},
  {id:"fashion-02",name:"The Tailored Trouser",category:"Fashion",detail:"A clean, versatile shape made for easy styling.",price:55,tag:"NEW CLASSIC",image:"https://images.unsplash.com/photo-1506617420156-8e4536971650?auto=format&fit=crop&w=900&q=85"},
  {id:"fashion-03",name:"The Canvas Tote",category:"Fashion",detail:"A simple carryall for the everyday essentials.",price:29,tag:"DAILY CARRY",image:"https://images.unsplash.com/photo-1548036328-c9fa89d128fa?auto=format&fit=crop&w=900&q=85"},
  {id:"gadgets-01",name:"Wireless Earbuds",category:"Gadgets",detail:"A compact listening companion for life on the move.",price:49,tag:"TECH EDIT",image:"https://images.unsplash.com/photo-1606220945770-b5b6c2c55bf1?auto=format&fit=crop&w=900&q=85"},
  {id:"gadgets-02",name:"The Minimal Desk Lamp",category:"Gadgets",detail:"A considered light for focused moments.",price:35,tag:"AT HOME",image:"https://images.unsplash.com/photo-1507473885765-e6ed057f782c?auto=format&fit=crop&w=900&q=85"},
  {id:"gadgets-03",name:"Portable Bluetooth Speaker",category:"Gadgets",detail:"Small in scale, ready to soundtrack the day.",price:45,tag:"ON THE GO",image:"https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?auto=format&fit=crop&w=900&q=85"},
  {id:"accessories-01",name:"Everyday Sunglasses",category:"Accessories",detail:"A timeless frame with an easy, confident feel.",price:29,tag:"FINISHING TOUCH",image:"https://images.unsplash.com/photo-1511499767150-a48a237f0083?auto=format&fit=crop&w=900&q=85"},
  {id:"accessories-02",name:"The Classic Watch",category:"Accessories",detail:"Understated design for every hour.",price:59,tag:"TIMELESS",image:"https://images.unsplash.com/photo-1524805444758-089113d48a6d?auto=format&fit=crop&w=900&q=85"},
  {id:"accessories-03",name:"Slim Card Holder",category:"Accessories",detail:"A neat, minimal home for the essentials.",price:25,tag:"DAILY OBJECT",image:"https://images.unsplash.com/photo-1627123424574-724758594e93?auto=format&fit=crop&w=900&q=85"},
  {id:"fragrance-01",name:"LALOS Signature Eau de Parfum",category:"Fragrance",detail:"A sample signature scent concept for the LALOS edit.",price:45,tag:"SCENT EDIT",image:"https://images.unsplash.com/photo-1594035910387-fea47794261f?auto=format&fit=crop&w=900&q=85"},
  {id:"fragrance-02",name:"Fragrance Discovery Set",category:"Fragrance",detail:"A sample set concept for discovering new notes.",price:19,tag:"DISCOVER",image:"https://images.unsplash.com/photo-1608571423902-eed4a5ad8108?auto=format&fit=crop&w=900&q=85"},
  {id:"fragrance-03",name:"Warm Amber Candle",category:"Fragrance",detail:"A warm, atmospheric accent for slower evenings.",price:24,tag:"AT HOME",image:"https://images.unsplash.com/photo-1603006905003-be475563bc59?auto=format&fit=crop&w=900&q=85"}
];

const grid = document.querySelector("#product-grid");
const searchInput = document.querySelector("#product-search");
const sortSelect = document.querySelector("#product-sort");
let activeFilter = "All";
let showingSampleCatalogue = true;

const euro = new Intl.NumberFormat("en-IE", {
  style: "currency", currency: "EUR"
}).format;

const escapeHtml = value => String(value ?? "").replace(/[&<>"']/g, char => ({
  "&": "&amp;",
  "<": "&lt;",
  ">": "&gt;",
  '"': "&quot;",
  "'": "&#39;"
}[char]));

function sizeOptions(product) {
  return Array.isArray(product.sizes) ? product.sizes : [];
}

function renderProducts() {
  const query = (searchInput?.value || "").trim().toLowerCase();
  let visible = products.filter(p =>
    (activeFilter === "All" || p.category === activeFilter) &&
    [p.name,p.category,p.detail].join(" ").toLowerCase().includes(query)
  );
  const sort = sortSelect?.value || "featured";
  if (sort === "low-high") visible.sort((a,b)=>a.price-b.price);
  if (sort === "high-low") visible.sort((a,b)=>b.price-a.price);
  if (sort === "az") visible.sort((a,b)=>a.name.localeCompare(b.name));

  grid.innerHTML = visible.length ? visible.map(p => `
    <article class="product-card">
      <button class="product-open" type="button" data-product-id="${escapeHtml(p.id)}" aria-label="View ${escapeHtml(p.name)}">
        <div class="product-photo"><img src="${escapeHtml(p.image)}" alt="${escapeHtml(p.name)}" loading="lazy"><span class="product-tag">${escapeHtml(p.tag)}</span><span class="quick-view">QUICK VIEW ↗</span></div>
      </button>
      <div class="product-info">
        <div><p class="product-category">${escapeHtml(p.category)}</p><h3>${escapeHtml(p.name)}</h3><p>${escapeHtml(p.detail)}</p></div>
        <span class="product-price">${euro(p.price)}</span>
      </div>
      <button class="add-to-bag" type="button" data-add-id="${escapeHtml(p.id)}">${sizeOptions(p).length ? "CHOOSE SIZE" : "ADD TO BAG +"}</button>
    </article>`).join("") : '<p class="empty-state">No matches just yet. Try another search or category.</p>';
}

function setFilter(filter) {
  activeFilter = filter;
  document.querySelectorAll(".filter").forEach(button => {
    const active = button.dataset.filter === filter;
    button.classList.toggle("active", active);
    button.setAttribute("aria-pressed", String(active));
  });
  renderProducts();
}
renderProducts();

document.querySelectorAll(".filter").forEach(button =>
  button.addEventListener("click", () => setFilter(button.dataset.filter))
);
document.querySelectorAll("[data-category-link]").forEach(link =>
  link.addEventListener("click", () => setFilter(link.dataset.categoryLink))
);
searchInput?.addEventListener("input", renderProducts);
sortSelect?.addEventListener("change", renderProducts);

const CART_KEY = "lalos-demo-cart-v1";
const cart = loadCart();

function cartLineKey(productId, size) {
  return JSON.stringify([productId, size]);
}

function loadCart() {
  const lines = new Map();

  try {
    const saved = JSON.parse(localStorage.getItem(CART_KEY) || "{}");
    const records = Array.isArray(saved)
      ? saved
      : Object.entries(saved ?? {}).map(([productId, qty]) => ({ productId, qty, size: null }));

    for (const record of records) {
      if (!record || typeof record.productId !== "string" ||
          !Number.isSafeInteger(record.qty) || record.qty <= 0) continue;

      const size = typeof record.size === "string" && record.size !== "" ? record.size : null;
      const { productId, qty } = record;
      lines.set(cartLineKey(productId, size), { productId, qty, size });
    }
  } catch {
    return new Map();
  }

  return lines;
}

function saveCart() {
  try {
    localStorage.setItem(CART_KEY, JSON.stringify([...cart.values()]));
  } catch {}
}

function addToCart(product, size = null) {
  const key = cartLineKey(product.id, size);
  const line = cart.get(key);

  if (line) {
    line.qty += 1;
  } else {
    cart.set(key, { productId: product.id, qty: 1, size });
  }

  saveCart();
  renderCart();
  openCart();
}

function changeQty(key, delta) {
  const line = cart.get(key);
  if (!line) return;

  line.qty += delta;
  if (line.qty <= 0) cart.delete(key);
  saveCart();
  renderCart();
}

function cartEntries() {
  return [...cart].flatMap(([key, line]) => {
    const product = products.find(item => item.id === line.productId);
    return product ? [{ key, line, product, qty: line.qty, size: line.size }] : [];
  });
}

function cartSubtotal(entries) {
  return entries.reduce((sum, { product, qty }) => sum + product.price * qty, 0);
}

function cartSizeNeedsUpdate(product, size) {
  const sizes = sizeOptions(product);
  return sizes.length ? !sizes.includes(size) : size !== null;
}

function cartSizeText(product, size) {
  if (cartSizeNeedsUpdate(product, size)) {
    return size === null ? "Size needed" : `Size: ${size} (unavailable)`;
  }
  return size === null ? "" : `Size: ${size}`;
}

function renderCart() {
  const entries = cartEntries();
  const count = entries.reduce((sum, { qty }) => sum + qty, 0);
  document.querySelector("#cart-count").textContent = count;
  document.querySelector("#drawer-count").textContent = `(${count})`;
  document.querySelector("#cart-subtotal").textContent = euro(cartSubtotal(entries));
  document.querySelector("#cart-items").innerHTML = entries.length
    ? entries.map(({ key, product, qty, size }) => {
        const safeKey = escapeHtml(key);
        const sizeText = cartSizeText(product, size);

        return `
          <div class="cart-line">
            <img src="${escapeHtml(product.image)}" alt="">
            <div class="cart-line-info">
              <strong>${escapeHtml(product.name)}</strong>
              ${sizeText ? `<span>${escapeHtml(sizeText)}</span>` : ""}
              <span>${euro(product.price)}</span>
              <div class="qty-control">
                <button type="button" data-qty="-1" data-id="${safeKey}" aria-label="Decrease quantity">−</button>
                <span>${qty}</span>
                <button type="button" data-qty="1" data-id="${safeKey}" aria-label="Increase quantity">+</button>
                <button type="button" class="remove-item" data-remove="${safeKey}">Remove</button>
              </div>
            </div>
          </div>`;
      }).join("")
    : '<p class="cart-empty">Your bag is waiting for something considered.</p>';

  const summary = document.querySelector("#checkout-message .lalos-order-summary");
  if (summary) summary.innerHTML = checkoutSummary(entries);
}
function openCart(){ document.querySelector("#cart-overlay").hidden=false; document.querySelector("#cart-drawer").classList.add("is-open"); document.querySelector("#cart-drawer").setAttribute("aria-hidden","false"); document.body.classList.add("cart-open"); }
function closeCart(){ document.querySelector("#cart-overlay").hidden=true; document.querySelector("#cart-drawer").classList.remove("is-open"); document.querySelector("#cart-drawer").setAttribute("aria-hidden","true"); document.body.classList.remove("cart-open"); }
document.querySelector("#cart-trigger").addEventListener("click",openCart);
document.querySelector("#cart-close").addEventListener("click",closeCart);
document.querySelector("#cart-overlay").addEventListener("click",closeCart);
document.querySelector("#cart-items").addEventListener("click", event => {
  const quantityButton = event.target.closest("[data-qty]");
  const removeButton = event.target.closest("[data-remove]");

  if (quantityButton) {
    changeQty(quantityButton.dataset.id, Number(quantityButton.dataset.qty));
  } else if (removeButton) {
    cart.delete(removeButton.dataset.remove);
    saveCart();
    renderCart();
  }
});

const checkoutButton = document.querySelector("#checkout-preview");
const checkoutMessage = document.querySelector("#checkout-message");
let checkoutPending = false;

function checkoutSummary(entries) {
  return `
  <div class="lalos-summary-heading">
    <span class="eyebrow">YOUR SELECTION</span>
    <h3>Order summary</h3>
  </div>

  ${entries.map(({ product, qty, size }) => {
    const sizeText = cartSizeText(product, size);

    return `
      <div class="lalos-summary-item">
        <div class="lalos-summary-product">
          <span>${escapeHtml(product.name)}</span>
          <small>Quantity: ${qty}</small>
          ${sizeText ? `<small>${escapeHtml(sizeText)}</small>` : ""}
        </div>
        <strong>${euro(product.price * qty)}</strong>
      </div>`;
  }).join("")}

  <div class="lalos-summary-total">
    <span>Subtotal</span>
    <strong>${euro(cartSubtotal(entries))}</strong>
  </div>`;
}

checkoutButton.addEventListener("click", () => {
  if (checkoutPending) return;

  const entries = cartEntries();
  if (!entries.length || showingSampleCatalogue) {
    checkoutMessage.textContent = entries.length
      ? "Sample products are for browsing only and cannot be ordered."
      : "Your shopping bag is empty.";
    return;
  }

  checkoutMessage.innerHTML = `
<div class="lalos-order-summary">${checkoutSummary(entries)}</div>

<form id="lalos-checkout-form" class="lalos-checkout-form">

  <div class="lalos-form-section">
    <div class="lalos-form-heading">
      <span>01</span>
      <div>
        <h3>Contact details</h3>
        <p>How can we reach you?</p>
      </div>
    </div>

    <label>
      Full name
      <input name="customer_name" type="text" required maxlength="120" placeholder="Your full name">
    </label>

    <label>
      Email address
      <input name="customer_email" type="email" required maxlength="254" placeholder="you@example.com">
    </label>

    <label>
      Phone number
      <input name="customer_phone" type="tel" maxlength="30" placeholder="+34">
    </label>
  </div>

  <div class="lalos-form-section">
    <div class="lalos-form-heading">
      <span>02</span>
      <div>
        <h3>Delivery address</h3>
        <p>Where should we send your order?</p>
      </div>
    </div>

    <label>
      Street address
      <input name="shipping_address" type="text" required maxlength="200" placeholder="Street and house number">
    </label>

    <div class="lalos-form-row">
      <label>
        City
        <input name="shipping_city" type="text" required maxlength="100" placeholder="City">
      </label>

      <label>
        Postcode
        <input name="shipping_postcode" type="text" required maxlength="20" placeholder="28001">
      </label>
    </div>

    <label>
      Country
      <input name="shipping_country" type="text" value="Spain" required maxlength="80">
    </label>
  </div>

  <p id="lalos-payment-note">No payment will be collected when you submit your request.</p>
  <button class="button button-dark checkout-button" type="submit" aria-describedby="lalos-payment-note">
    SUBMIT ORDER REQUEST <span>↗</span>
  </button>

  <p id="lalos-order-status" role="status"></p>
</form>

  `;

  const form = document.querySelector("#lalos-checkout-form");

  form.addEventListener("submit", async (event) => {
    event.preventDefault();

    const submitButton = form.querySelector('button[type="submit"]');
    const status = document.querySelector("#lalos-order-status");

    if (checkoutPending) return;

    const entries = cartEntries();
    if (!entries.length) {
      status.textContent = "Your shopping bag is empty.";
      return;
    }

    const invalidSize = entries.find(({ product, size }) => cartSizeNeedsUpdate(product, size));
    if (invalidSize) {
      status.textContent = `Remove ${invalidSize.product.name} from your bag and add it again to update its size.`;
      return;
    }

    const orderItems = entries.map(({ product, qty, size }) => ({
      product_id: product.id,
      quantity: qty,
      ...(size === null ? {} : { selected_size: size })
    }));

    checkoutPending = true;
    submitButton.disabled = true;
    submitButton.textContent = "SUBMITTING...";

    try {
      const { data, error } =
        await window.LALOS_SUPABASE_CLIENT.functions.invoke(
          "create-order",
          {
            body: {
              ...Object.fromEntries(new FormData(form).entries()),
              items: orderItems
            }
          }
        );

      if (error) throw error;
      if (!data?.success) {
        throw new Error(data?.error || "Order could not be submitted.");
      }

      for (const { key, line, qty } of entries) {
        if (cart.get(key) !== line) continue;
        line.qty -= qty;
        if (line.qty <= 0) cart.delete(key);
      }
      saveCart();
      renderCart();

      checkoutMessage.innerHTML = `
  <div class="lalos-order-confirmation">
    <div class="lalos-confirmation-icon">✓</div>

    <p class="eyebrow">LALOS CUSTOMER CARE</p>

    <h3>Order request received</h3>

    <p class="lalos-confirmation-text">
      Keep your order reference if you need to contact us about your request.
    </p>

    <div class="lalos-confirmation-details">
      <div>
        <span>Order reference</span>
        <strong>${escapeHtml(data.order_id)}</strong>
      </div>
      <div>
        <span>Order total</span>
        <strong>${euro(data.total)}</strong>
      </div>
      <div>
        <span>Payment status</span>
        <strong>Unpaid</strong>
      </div>
    </div>

    <p class="lalos-confirmation-note">
      No payment was collected.
    </p>
  </div>
`;

      checkoutButton.hidden = true;
    } catch (error) {
      console.error("LALOS checkout error:", error);
      status.textContent =
        error.message || "Something went wrong. Please try again.";
      submitButton.disabled = false;
      submitButton.textContent = "SUBMIT ORDER REQUEST";
    } finally {
      checkoutPending = false;
    }
  });
});

grid.addEventListener("click", event => {
  const addButton = event.target.closest("[data-add-id]");
  const detailsButton = event.target.closest("[data-product-id]");
  const productId = addButton?.dataset.addId ?? detailsButton?.dataset.productId;
  const product = products.find(item => item.id === productId);
  if (!product) return;

  if (addButton && !sizeOptions(product).length) {
    addToCart(product);
  } else {
    showProductDetails(product);
  }
});
renderCart();

function showProductDetails(product) {
  const sizes = [...new Set(sizeOptions(product))];
  let dialog = document.querySelector("#product-dialog");
  if (!dialog) {
    dialog = document.createElement("dialog");
    dialog.id = "product-dialog";
    dialog.className = "product-dialog";
    document.body.append(dialog);
    dialog.addEventListener("click", event => {
      if (event.target === dialog) dialog.close();
    });
  }
  dialog.innerHTML = `
    <button class="dialog-close" type="button" aria-label="Close">×</button>
    <div class="dialog-layout">
      <img src="${escapeHtml(product.image)}" alt="${escapeHtml(product.name)}">
      <div class="dialog-copy">
        <p class="eyebrow">${escapeHtml(String(product.category || "").toUpperCase())} / LALOS EDIT</p>
        <h2>${escapeHtml(product.name)}</h2>
        <p class="dialog-description">${escapeHtml(product.detail)}</p>
        <strong>${euro(product.price)}</strong>
        ${showingSampleCatalogue ? '<p class="sample-disclaimer">Sample listing for browsing only.</p>' : ""}
        ${sizes.length ? `
        <fieldset class="dialog-size">
          <legend>Choose size</legend>
          <div class="dialog-size-options">
            ${sizes.map(size => `
              <label class="dialog-size-option">
                <input type="radio" name="selected_size" value="${escapeHtml(size)}" required>
                <span>${escapeHtml(size)}</span>
              </label>`).join("")}
          </div>
          <p class="dialog-size-message" role="status"></p>
        </fieldset>` : ""}
        <button class="button button-dark" type="button" data-modal-add="${escapeHtml(product.id)}">Add to bag +</button>
      </div>
    </div>`;
  const addButton = dialog.querySelector("[data-modal-add]");
  const sizeGroup = dialog.querySelector(".dialog-size");
  const sizeMessage = sizeGroup?.querySelector(".dialog-size-message");

  sizeGroup?.addEventListener("change", () => {
    sizeMessage.textContent = "";
  });

  addButton.addEventListener("click", () => {
    const selectedSize = sizeGroup?.querySelector("input:checked");
    if (sizeGroup && !selectedSize) {
      sizeMessage.textContent = "Choose a size to add this item to your bag.";
      sizeGroup.querySelector("input").focus();
      return;
    }

    dialog.close();
    addToCart(product, selectedSize?.value ?? null);
  });

  dialog.querySelector(".dialog-close").addEventListener("click", () => dialog.close());
  dialog.showModal();
}

const toggle = document.querySelector(".menu-toggle");
toggle?.addEventListener("click", () => {
  const nav = document.querySelector(".main-nav");
  const open = nav.classList.toggle("open");
  toggle.setAttribute("aria-expanded", String(open));
});
document.querySelectorAll(".main-nav a").forEach(a => a.addEventListener("click", () => {
  document.querySelector(".main-nav").classList.remove("open");
  toggle?.setAttribute("aria-expanded","false");
}));
document.querySelector("#newsletter-form")?.addEventListener("submit", e => {
  e.preventDefault();
  document.querySelector("#form-message").textContent = "Thanks for your interest. Newsletter sign-up is not connected yet, so your email has not been saved.";
});
const year = document.querySelector("#year");
if (year) year.textContent = new Date().getFullYear();


// Supabase connection: read active catalogue entries when configured.
// The local sample catalogue remains as a fallback until real products are added.
async function loadLalosProductsFromSupabase() {
  const config = window.LALOS_SUPABASE_CONFIG;
  const isConfigured = config &&
    config.url && !config.url.includes("PASTE_YOUR_") &&
    config.publishableKey && !config.publishableKey.includes("PASTE_YOUR_");

  if (!isConfigured || !window.supabase?.createClient) {
    console.info("LALOS: Supabase is not configured yet; using the sample catalogue.");
    return;
  }

  try {
    const client = window.supabase.createClient(config.url, config.publishableKey);
    const { data, error } = await client
      .from("products")
      .select("id, name, category, description, price, image_url, active, size_options")
      .eq("active", true)
      .order("created_at", { ascending: false });

    if (error) throw error;

    // Keep the sample catalogue visible until real catalogue rows exist.
    if (!Array.isArray(data) || data.length === 0) {
      console.info("LALOS: Supabase is connected, but no active products are published yet. Showing sample products.");
      return;
    }

    products = data.map(item => ({
      id: String(item.id),
      name: item.name,
      category: item.category,
      detail: item.description || "",
      price: Number(item.price),
      tag: "LALOS EDIT",
      image: item.image_url || "",
      sizes: Array.isArray(item.size_options)
        ? item.size_options.filter(size => typeof size === "string" && size.trim() !== "")
        : [],
    }));

    showingSampleCatalogue = false;
    document.querySelector("#sample-catalogue-note")?.setAttribute("hidden", "");
    const cartDisclaimer = document.querySelector("#cart-disclaimer");
    if (cartDisclaimer) cartDisclaimer.textContent = "Submit an order request without paying online.";

    renderProducts();
    renderCart();
    console.info(`LALOS: Loaded ${products.length} active products from Supabase.`);
  } catch (error) {
    console.error("LALOS: Could not load products from Supabase. Showing sample catalogue.", error);
  }
}

loadLalosProductsFromSupabase();
