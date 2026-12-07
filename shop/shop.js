(() => {
  const products = window.HILARI_PRODUCTS;
  const categories = window.HILARI_CATEGORIES;
  const D = window.HILARI_DELIVERY;
  const CART_KEY = "hilari-shop-cart-v1";
  const $ = s => document.querySelector(s);
  const money = v => new Intl.NumberFormat("hr-HR", { style: "currency", currency: "EUR" }).format(v);
  const esc = v => String(v).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", "\"": "&quot;" })[c]);
  let active = categories[0];

  const getCart = () => { try { return JSON.parse(localStorage.getItem(CART_KEY) || "[]").filter(i => products.some(p => p.id === i.id)); } catch { return []; } };
  const saveCart = c => localStorage.setItem(CART_KEY, JSON.stringify(c));
  const subtotal = () => getCart().reduce((s, i) => s + products.find(p => p.id === i.id).price * i.qty, 0);

  function renderTabs() {
    $("#category-tabs").innerHTML = categories.map(c =>
      `<button type="button" role="tab" aria-selected="${c === active}" class="${c === active ? "active" : ""}" data-cat="${esc(c)}">${esc(c)}</button>`).join("");
  }
  function card(p) {
    const img = p.image ? `<img src="${esc(p.image)}" alt="${esc(p.name)}" loading="lazy">` : `<div class="img-placeholder">Fotografija stiže</div>`;
    return `<article class="product-card">
      <div class="product-image-button">${img}</div>
      <div class="product-info">
        <p class="product-category">${esc(p.category)}</p>
        <h3>${esc(p.name)}</h3>
        <p>${esc(p.description)}</p>
        <div class="product-bottom">
          <div class="prices"><strong>${money(p.price)}</strong><span class="base-price">Bazna cijena: ${money(p.basePrice)}</span></div>
          <button type="button" data-add="${esc(p.id)}">Dodaj u košaricu</button>
        </div>
      </div></article>`;
  }
  function renderProducts() { $("#product-grid").innerHTML = products.filter(p => p.category === active).map(card).join(""); }

  function renderCart() {
    const cart = getCart();
    const sub = subtotal();
    $("#cart-count").textContent = cart.reduce((s, i) => s + i.qty, 0);
    $("#cart-items").innerHTML = cart.map(i => {
      const p = products.find(x => x.id === i.id);
      return `<article class="cart-item">${p.image ? `<img src="${esc(p.image)}" alt="">` : `<div class="img-placeholder small"></div>`}
        <div><strong>${esc(p.name)}</strong><span>${money(p.price)}</span>
        <div class="quantity"><button type="button" data-minus="${esc(p.id)}" aria-label="Smanji">−</button><span>${i.qty}</span><button type="button" data-plus="${esc(p.id)}" aria-label="Povećaj">+</button></div></div></article>`;
    }).join("");
    $("#cart-empty").hidden = cart.length > 0;
    $("#cart-summary").hidden = cart.length === 0;
    $("#cart-total").textContent = money(sub);
    $("#free-hint").textContent = sub >= D.freeFrom ? "Dostava je besplatna." : `Još ${money(D.freeFrom - sub)} do besplatne dostave.`;
  }
  function changeQty(id, d) {
    const cart = getCart();
    const it = cart.find(i => i.id === id);
    if (it) it.qty += d; else if (d > 0) cart.push({ id, qty: 1 });
    saveCart(cart.filter(i => i.qty > 0));
    renderCart();
  }

  // --- datumi ---
  const pad = n => String(n).padStart(2, "0");
  const iso = d => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
  const zagrebNow = () => { const s = new Date().toLocaleString("sv-SE", { timeZone: "Europe/Zagreb" }); return new Date(s.replace(" ", "T")); };
  const isWorkday = d => d.getDay() !== 0 && !D.holidays.includes(iso(d));
  function earliestDate(pickup) {
    const now = zagrebNow();
    const d = new Date(now.getFullYear(), now.getMonth(), now.getDate());
    const cutoff = pickup ? 18 : D.sameDayCutoffHour;
    if (!(isWorkday(d) && now.getHours() < cutoff)) { do { d.setDate(d.getDate() + 1); } while (!isWorkday(d)); }
    return d;
  }
  function deliveryFee() {
    const m = $("#method").value;
    if (m === "pickup") return 0;
    if (subtotal() >= D.freeFrom) return 0;
    return D.zones.find(z => z.id === m).fee;
  }
  function updateCheckout() {
    const pickup = $("#method").value === "pickup";
    $("#address-field").hidden = pickup; $("#address-field input").required = !pickup;
    $("#recipient-field").hidden = pickup;
    $("#date-label").textContent = pickup ? "Datum preuzimanja" : "Datum dostave";
    const min = earliestDate(pickup);
    const date = $("#date");
    date.min = iso(min);
    if (!date.value || date.value < date.min) date.value = date.min;
    const chosen = new Date(date.value + "T00:00");
    if (!isWorkday(chosen)) date.setCustomValidity("Nedjeljom i praznicima ne radimo. Odaberite drugi datum.");
    else date.setCustomValidity("");
    $("#date-hint").textContent = pickup ? "Preuzimanje Pon–Sub 7–20 h." : "Dostava tijekom dana, bez točnog termina. Narudžbe do 10 h stižu isti dan.";
    const fee = deliveryFee();
    $("#sum-items").textContent = money(subtotal());
    $("#sum-delivery").textContent = pickup ? "Preuzimanje" : (fee === 0 ? "Besplatno" : money(fee));
    $("#sum-total").textContent = money(subtotal() + fee);
  }

  let lastFocus = null;
  function openCart() { lastFocus = document.activeElement; $("#cart-drawer").classList.add("open"); $("#cart-drawer").setAttribute("aria-hidden", "false"); $("#open-cart").setAttribute("aria-expanded", "true"); $("#drawer-backdrop").hidden = false; document.body.classList.add("no-scroll"); $("#close-cart").focus(); }
  function closeCart() { $("#cart-drawer").classList.remove("open"); $("#cart-drawer").setAttribute("aria-hidden", "true"); $("#open-cart").setAttribute("aria-expanded", "false"); $("#drawer-backdrop").hidden = true; document.body.classList.remove("no-scroll"); (lastFocus || $("#open-cart")).focus(); }

  $("#category-tabs").addEventListener("click", e => { const b = e.target.closest("[data-cat]"); if (b) { active = b.dataset.cat; renderTabs(); renderProducts(); } });
  $("#product-grid").addEventListener("click", e => { const b = e.target.closest("[data-add]"); if (b) { changeQty(b.dataset.add, 1); openCart(); } });
  $("#cart-items").addEventListener("click", e => { const m = e.target.closest("[data-minus]"), p = e.target.closest("[data-plus]"); if (m) changeQty(m.dataset.minus, -1); if (p) changeQty(p.dataset.plus, 1); });
  $("#open-cart").addEventListener("click", openCart);
  $("#close-cart").addEventListener("click", closeCart);
  $("#drawer-backdrop").addEventListener("click", closeCart);
  document.addEventListener("keydown", e => { if (e.key === "Escape" && $("#cart-drawer").classList.contains("open")) closeCart(); });
  $("#open-checkout").addEventListener("click", () => { closeCart(); $("#checkout-form").hidden = false; $("#order-success").hidden = true; updateCheckout(); $("#checkout-dialog").showModal(); });
  $("#method").addEventListener("change", updateCheckout);
  $("#date").addEventListener("change", updateCheckout);
  $("#checkout-form").addEventListener("submit", e => { e.preventDefault(); updateCheckout(); if (!e.currentTarget.reportValidity()) return; e.currentTarget.hidden = true; $("#order-success").hidden = false; });
  $("#finish").addEventListener("click", () => { saveCart([]); renderCart(); $("#checkout-dialog").close(); });
  $("#checkout-dialog").addEventListener("click", e => { if (e.target.closest("[data-close-dialog]") || e.target === e.currentTarget) $("#checkout-dialog").close(); });

  renderTabs(); renderProducts(); renderCart();
})();
