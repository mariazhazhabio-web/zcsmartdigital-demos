/* Lumen & Loam storefront preview — mirrors the Liquid theme's sections with client-side rendering. */
(() => {
const D = window.LL, $ = s => document.querySelector(s), main = $("#main"), layer = $("#layer");
const money = v => "$" + v.toFixed(2);
const byHandle = h => D.products.find(p => p.handle === h);
const minPrice = p => Math.min(...p.variants.map(v => v.price));
const esc = s => String(s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
const I = {
  truck: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><path d="M3 6h11v10H3zM14 10h4l3 3v3h-7"/><circle cx="7" cy="17.5" r="1.8"/><circle cx="17" cy="17.5" r="1.8"/></svg>',
  leaf: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><path d="M5 19C5 10 11 5 20 4c0 9-5 15-14 15z"/><path d="M5 19l8-8"/></svg>',
  return: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><path d="M4 9h12a4 4 0 010 8H9"/><path d="M8 5L4 9l4 4"/></svg>',
  lock: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><rect x="5" y="10" width="14" height="10" rx="2"/><path d="M8 10V7a4 4 0 018 0v3"/></svg>',
  close: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M6 6l12 12M18 6L6 18"/></svg>'
};

/* ---------- cart (persists in this browser only) ---------- */
let cart = [];
try { cart = JSON.parse(localStorage.getItem("ll-cart") || "[]"); } catch (e) { cart = []; }
const save = () => { try { localStorage.setItem("ll-cart", JSON.stringify(cart)); } catch (e) {} updateCount(); };
const subtotal = () => cart.reduce((a, l) => a + l.price * l.qty, 0);
const itemCount = () => cart.reduce((a, l) => a + l.qty, 0);
function updateCount() {
  const n = itemCount(), c = $("#count");
  c.textContent = n; c.hidden = !n; $("#openCart").setAttribute("aria-label", `Cart, ${n} item${n === 1 ? "" : "s"}`);
}
function addToCart(p, vIdx = 0, scent = p.scents[0], qty = 1, opener) {
  const v = p.variants[vIdx], key = `${p.handle}|${v.size}|${scent}`;
  const ex = cart.find(l => l.key === key);
  if (ex) ex.qty = Math.min(10, ex.qty + qty);
  else cart.push({ key, handle: p.handle, title: p.title, size: v.size, scent, price: v.price, qty });
  save(); openCart(opener, `${p.title} added to cart`);
}

/* ---------- product card ---------- */
function card(p) {
  const v = p.variants[0], sale = v.compare, out = p.stock === 0;
  return `<article class="card">
    <div class="media">${productArt(p)}<div class="badges">${p.badge ? `<span class="chip ${/Save/.test(p.badge) ? "sale" : p.badge === "New" ? "new" : ""}">${p.badge}</span>` : ""}${out ? '<span class="chip">Sold out</span>' : ""}</div>
      <div class="quick">${out ? "" : `<button class="btn btn-primary btn-block" data-quick="${p.handle}">Quick add · ${v.size}<span class="sr-only">, ${esc(p.title)}</span></button>`}</div></div>
    <div><div class="meta">${p.type}</div><h3><a href="#/products/${p.handle}">${esc(p.title)}</a></h3></div>
    <div class="price">${p.variants.length > 1 ? '<span class="small" style="font-weight:500">From</span>' : ""}<span class="${sale ? "sale" : ""}">${money(minPrice(p))}</span>${sale ? `<s>${money(sale)}</s>` : ""}${out ? '<span class="soldout">Sold out</span>' : ""}</div>
  </article>`;
}
function bindQuick(root = document) {
  root.querySelectorAll("[data-quick]").forEach(b => b.onclick = e => { e.preventDefault(); addToCart(byHandle(b.dataset.quick), 0, undefined, 1, b); });
}

/* ---------- views ---------- */
function home() {
  const best = D.products.filter(p => p.badge === "Best seller" || p.collection === "bath-body").slice(0, 4);
  const hp = ["calamansi-body-wash", "ylang-ylang-soy-candle", "virgin-coconut-body-oil"].map(byHandle);
  main.innerHTML = `
  <section class="hero" aria-labelledby="heroT">
    <div class="hero-copy">
      <span class="eyebrow">New · The Calamansi Collection</span>
      <h1 id="heroT">Bright, clean rituals from island botanicals.</h1>
      <p>Small-batch body care and home scents made with calamansi, sampaguita and virgin coconut oil.</p>
      <div class="hero-cta"><a class="btn btn-primary" href="#/collections/bath-body">Shop Bath &amp; Body</a><a class="btn btn-outline" href="#/collections/gift-sets">Find a gift</a></div>
    </div>
    <div class="hero-art" aria-hidden="true"><div class="stack">${hp.map((p, i) => productArt(p, { bg: "transparent" }).replace("<svg", `<svg style="margin-left:${i ? -40 : 0}px;transform:translateY(${i === 1 ? -26 : 0}px)"`)).join("")}</div></div>
  </section>
  <div class="wrap"><div class="trust">
    <div>${I.truck}<span><b>Free shipping</b> over $60</span></div><div>${I.leaf}<span><b>Plant-based</b> formulas</span></div>
    <div>${I.return}<span><b>30-day</b> easy returns</span></div><div>${I.lock}<span><b>Secure</b> Shopify checkout</span></div></div></div>
  <section class="sec"><div class="wrap">
    <div class="sec-head"><h2>Customer favourites</h2><a href="#/collections/all">Shop all</a></div>
    <div class="grid">${best.map(card).join("")}</div></div></section>
  <section class="sec" style="padding-top:0"><div class="wrap">
    <div class="sec-head"><h2>Shop by ritual</h2></div>
    <div class="tiles">${[["bath-body", "Bath & Body", "pandan-sugar-scrub", "#C8D9AE"], ["home-scents", "Home Scents", "reed-diffuser", "#E9D3A0"], ["gift-sets", "Gift Sets", "island-ritual-gift-set", "#D9B9A5"]].map(([h, t, ph, bg]) =>
      `<a class="tile" href="#/collections/${h}"><div class="art" aria-hidden="true">${productArt(byHandle(ph), { bg })}</div><div><h3>${t}</h3><span>${D.products.filter(p => p.collection === h).length} products →</span></div></a>`).join("")}</div></div></section>
  <section class="sec" style="padding-top:0"><div class="wrap"><div class="promo">
    <div><h2>Give the gift of a slow morning.</h2><p>The Island Ritual Gift Set: body wash, hand cream and candle, boxed and ready to give. Save 12% on the set.</p><span class="code">GIFT-READY</span></div>
    <div style="display:flex;justify-content:flex-end"><a class="btn btn-accent" href="#/products/island-ritual-gift-set">Shop the gift set</a></div></div></div></section>
  <section class="sec" style="padding-top:0"><div class="wrap story">
    <div class="art" aria-hidden="true">“Made in small batches, with ingredients you can pronounce.”</div>
    <div><span class="eyebrow">Our story</span><h2 class="h-serif" style="font-size:clamp(28px,3.4vw,40px);margin:10px 0">Rooted in the islands.</h2>
    <p>Lumen &amp; Loam is a fictional brand created for this Shopify theme concept. Its story section shows how a brand narrative, ingredient education and clear calls to action can live together on a storefront homepage.</p>
    <a class="btn btn-outline" href="#/collections/all">Explore the range</a></div></div></section>`;
  bindQuick(main);
}

const fstate = { type: new Set(), scent: new Set(), stock: false, min: "", max: "", sort: "featured" };
function collection(handle) {
  const c = D.collections.find(x => x.handle === handle) || D.collections[0];
  const base = D.products.filter(p => c.handle === "all" || p.collection === c.handle);
  const types = [...new Set(base.map(p => p.type))], scents = [...new Set(base.flatMap(p => p.scents))];
  main.innerHTML = `<div class="wrap">
    <div class="coll-hero"><nav class="crumbs" aria-label="Breadcrumb"><a href="#/">Home</a> / <span aria-current="page">${c.title}</span></nav><h1>${c.title}</h1><p>${c.blurb}</p></div>
    <div class="coll">
      <aside class="filters" id="filters" aria-label="Filters">
        <div class="row filter-toggle"><h2 class="h-serif" style="margin:0">Filters</h2><button class="ibtn" id="fClose" aria-label="Close filters">${I.close}</button></div>
        <fieldset><legend>Availability</legend><label class="check"><input type="checkbox" id="fStock" ${fstate.stock ? "checked" : ""}> In stock only</label></fieldset>
        <fieldset><legend>Product type</legend>${types.map(t => `<label class="check"><input type="checkbox" data-f="type" value="${t}" ${fstate.type.has(t) ? "checked" : ""}> ${t}<small>${base.filter(p => p.type === t).length}</small></label>`).join("")}</fieldset>
        <fieldset><legend>Scent</legend>${scents.map(t => `<label class="check"><input type="checkbox" data-f="scent" value="${t}" ${fstate.scent.has(t) ? "checked" : ""}> ${t}</label>`).join("")}</fieldset>
        <fieldset><legend>Price</legend><div class="range"><label class="sr-only" for="pMin">Minimum price</label><input id="pMin" inputmode="numeric" placeholder="$ Min" value="${fstate.min}"><span>–</span><label class="sr-only" for="pMax">Maximum price</label><input id="pMax" inputmode="numeric" placeholder="$ Max" value="${fstate.max}"></div></fieldset>
        <button class="btn btn-primary filter-toggle" id="fApply">Show results</button>
      </aside>
      <div>
        <div class="toolbar">
          <div style="display:flex;gap:10px;align-items:center;flex-wrap:wrap"><button class="btn btn-outline filter-toggle" id="fOpen" style="min-height:44px;padding:8px 18px">Filter</button><span id="resCount" aria-live="polite"></span><div class="active-filters" id="chips"></div></div>
          <div><label class="sr-only" for="sort">Sort by</label><select id="sort"><option value="featured">Featured</option><option value="price-asc">Price: low to high</option><option value="price-desc">Price: high to low</option><option value="az">Alphabetical A–Z</option></select></div>
        </div>
        <div class="grid" id="pgrid"></div>
      </div>
    </div></div>`;
  $("#sort").value = fstate.sort;
  const apply = () => {
    let list = base.filter(p => (!fstate.type.size || fstate.type.has(p.type)) && (!fstate.scent.size || p.scents.some(s => fstate.scent.has(s))) && (!fstate.stock || p.stock > 0)
      && (fstate.min === "" || minPrice(p) >= +fstate.min) && (fstate.max === "" || minPrice(p) <= +fstate.max));
    const s = fstate.sort; if (s === "price-asc") list.sort((a, b) => minPrice(a) - minPrice(b)); if (s === "price-desc") list.sort((a, b) => minPrice(b) - minPrice(a)); if (s === "az") list.sort((a, b) => a.title.localeCompare(b.title));
    $("#pgrid").innerHTML = list.length ? list.map(card).join("") : `<div class="empty" style="grid-column:1/-1"><p><b>No products match these filters.</b></p><button class="btn btn-outline" id="clearAll">Clear all filters</button></div>`;
    $("#resCount").textContent = `${list.length} product${list.length === 1 ? "" : "s"}`;
    const chips = [...[...fstate.type].map(v => ["type", v]), ...[...fstate.scent].map(v => ["scent", v]), ...(fstate.stock ? [["stock", "In stock"]] : []), ...(fstate.min || fstate.max ? [["price", `$${fstate.min || 0}–$${fstate.max || "∞"}`]] : [])];
    $("#chips").innerHTML = chips.map(([k, v]) => `<button data-chip="${k}|${v}" aria-label="Remove filter ${v}">${v} ✕</button>`).join("");
    document.querySelectorAll("[data-chip]").forEach(b => b.onclick = () => { const [k, v] = b.dataset.chip.split("|"); if (k === "stock") fstate.stock = false; else if (k === "price") { fstate.min = fstate.max = ""; } else fstate[k].delete(v); collection(handle); });
    const ca = $("#clearAll"); if (ca) ca.onclick = () => { fstate.type.clear(); fstate.scent.clear(); fstate.stock = false; fstate.min = fstate.max = ""; collection(handle); };
    bindQuick($("#pgrid"));
  };
  document.querySelectorAll("[data-f]").forEach(i => i.onchange = () => { const s = fstate[i.dataset.f]; i.checked ? s.add(i.value) : s.delete(i.value); apply(); });
  $("#fStock").onchange = e => { fstate.stock = e.target.checked; apply(); };
  $("#pMin").onchange = e => { fstate.min = e.target.value.replace(/\D/g, ""); apply(); };
  $("#pMax").onchange = e => { fstate.max = e.target.value.replace(/\D/g, ""); apply(); };
  $("#sort").onchange = e => { fstate.sort = e.target.value; apply(); };
  $("#fOpen").onclick = () => { $("#filters").classList.add("open"); $("#fClose").focus(); };
  $("#fClose").onclick = $("#fApply").onclick = () => { $("#filters").classList.remove("open"); $("#fOpen").focus(); };
  apply();
}

function product(handle) {
  const p = byHandle(handle); if (!p) return notFound();
  let vIdx = 0, scent = p.scents[0], qty = 1, img = 0;
  const views = [{}, { bg: "#E4DCCB", label: p.type }, { bg: "#D8E2CC", label: "Ingredients" }];
  const pairs = (D.pairs[p.handle] || D.pairs.default).filter(h => h !== p.handle).map(byHandle);
  main.innerHTML = `<div class="wrap">
    <nav class="crumbs" aria-label="Breadcrumb" style="padding-top:22px"><a href="#/">Home</a> / <a href="#/collections/${p.collection}">${D.collections.find(c => c.handle === p.collection).title}</a> / <span aria-current="page">${esc(p.title)}</span></nav>
    <div class="pdp">
      <div class="gallery">
        <div class="thumbs" role="group" aria-label="Product images">${views.map((v, i) => `<button data-img="${i}" aria-current="${i === 0}"><span class="sr-only">Show image ${i + 1} of ${views.length}</span><span aria-hidden="true">${productArt(p, v)}</span></button>`).join("")}</div>
        <div class="main-img" id="mainImg">${productArt(p)}</div>
      </div>
      <div class="info">
        ${p.badge ? `<span class="chip ${/Save/.test(p.badge) ? "sale" : p.badge === "New" ? "new" : ""}">${p.badge}</span>` : ""}
        <h1>${esc(p.title)}</h1>
        <p style="color:var(--ll-muted);margin:0">${p.tagline}</p>
        <div class="price" id="pPrice" aria-live="polite"></div><p class="tax">Taxes included. Shipping calculated at checkout.</p>
        ${p.variants.length > 1 ? `<fieldset class="opt"><legend>Size: <span id="sizeLbl"></span></legend><div class="swatches">${p.variants.map((v, i) => `<label><input type="radio" name="size" value="${i}" ${i === 0 ? "checked" : ""}><span>${v.size}</span></label>`).join("")}</div></fieldset>` : ""}
        ${p.scents.length > 1 ? `<fieldset class="opt"><legend>Scent: <span id="scentLbl"></span></legend><div class="swatches">${p.scents.map((s, i) => `<label><input type="radio" name="scent" value="${s}" ${i === 0 ? "checked" : ""}><span>${s}</span></label>`).join("")}</div></fieldset>` : ""}
        <p class="stock ${p.stock === 0 ? "out" : p.stock < 15 ? "low" : ""}"><i aria-hidden="true"></i>${p.stock === 0 ? "Sold out. Back soon." : p.stock < 15 ? `Low stock: only ${p.stock} left` : "In stock, ships in 1–2 business days"}</p>
        <div class="buy">
          <div class="qty"><button type="button" id="qMinus" aria-label="Decrease quantity">−</button><label class="sr-only" for="qVal">Quantity</label><input id="qVal" value="1" inputmode="numeric"><button type="button" id="qPlus" aria-label="Increase quantity">+</button></div>
          <button class="btn btn-primary" id="atc" ${p.stock === 0 ? "disabled" : ""}>${p.stock === 0 ? "Sold out" : "Add to cart"}</button>
        </div>
        <ul class="perks"><li>${I.truck}Free shipping over $60</li><li>${I.leaf}Vegan, cruelty-free</li><li>${I.return}30-day returns</li></ul>
        <details open><summary>Description</summary><p>${p.tagline} Designed as part of a fictional range to demonstrate product-page content hierarchy: benefit first, then how to use, then ingredients.</p></details>
        <details><summary>How to use</summary><p>Massage onto damp skin, rinse, and follow with Virgin Coconut Body Oil for best results.</p></details>
        <details><summary>Ingredients</summary><p>Sample ingredient list for the concept: aqua, aloe barbadensis leaf juice, citrus microcarpa fruit extract, coco-glucoside, glycerin.</p></details>
        <div class="pairs"><h2>Pairs well with</h2>${pairs.map(q => `<div class="pair"><div class="mini">${productArt(q)}</div><div><a href="#/products/${q.handle}" style="font-weight:600;text-decoration:none">${esc(q.title)}</a><div class="small">${money(minPrice(q))}</div></div><button class="btn btn-outline" style="min-height:40px;padding:6px 14px" data-quick="${q.handle}" aria-label="Add ${esc(q.title)}">Add</button></div>`).join("")}</div>
      </div>
    </div>
    <section class="sec" style="padding-top:12px"><div class="sec-head"><h2>You may also like</h2></div><div class="grid">${D.products.filter(x => x.handle !== p.handle && x.collection === p.collection).slice(0, 4).map(card).join("")}</div></section>
  </div>
  <div class="sticky-atc" id="sticky"><div class="t"><strong>${esc(p.title)}</strong><span id="sPrice"></span></div><button class="btn btn-primary" id="atc2" ${p.stock === 0 ? "disabled" : ""}>Add to cart</button></div>`;
  const upd = () => {
    const v = p.variants[vIdx];
    $("#pPrice").innerHTML = `<span class="${v.compare ? "sale" : ""}">${money(v.price)}</span>${v.compare ? `<s>${money(v.compare)}</s><span class="chip sale">Save ${money(v.compare - v.price)}</span>` : ""}`;
    $("#sPrice").textContent = `${v.size} · ${money(v.price)}`;
    if ($("#sizeLbl")) $("#sizeLbl").textContent = v.size; if ($("#scentLbl")) $("#scentLbl").textContent = scent;
  };
  document.querySelectorAll('input[name="size"]').forEach(r => r.onchange = () => { vIdx = +r.value; upd(); });
  document.querySelectorAll('input[name="scent"]').forEach(r => r.onchange = () => { scent = r.value; upd(); });
  const setQ = n => { qty = Math.max(1, Math.min(10, n || 1)); $("#qVal").value = qty; };
  $("#qMinus").onclick = () => setQ(qty - 1); $("#qPlus").onclick = () => setQ(qty + 1); $("#qVal").onchange = e => setQ(parseInt(e.target.value));
  document.querySelectorAll("[data-img]").forEach(b => b.onclick = () => { img = +b.dataset.img; $("#mainImg").innerHTML = productArt(p, views[img]); document.querySelectorAll("[data-img]").forEach(x => x.setAttribute("aria-current", x === b)); });
  $("#atc").onclick = e => addToCart(p, vIdx, scent, qty, e.currentTarget);
  $("#atc2").onclick = e => addToCart(p, vIdx, scent, qty, e.currentTarget);
  const io = new IntersectionObserver(([en]) => { const st = $("#sticky"); if (!st) { io.disconnect(); return; } st.classList.toggle("show", !en.isIntersecting && en.boundingClientRect.top < 0); });
  io.observe($("#atc"));
  bindQuick(main); upd();
}

function lineHTML(l, i) {
  const p = byHandle(l.handle);
  return `<div class="line"><div class="mini">${productArt(p)}</div><div><h3><a href="#/products/${l.handle}" style="text-decoration:none">${esc(l.title)}</a></h3><div class="v">${l.size}${l.scent && l.scent !== "Mixed" ? " · " + l.scent : ""}</div>
    <div class="qty"><button data-dec="${i}" aria-label="Decrease quantity of ${esc(l.title)}">−</button><input value="${l.qty}" aria-label="Quantity of ${esc(l.title)}" data-qty="${i}" inputmode="numeric"><button data-inc="${i}" aria-label="Increase quantity of ${esc(l.title)}">+</button></div></div>
    <div style="text-align:right"><strong>${money(l.price * l.qty)}</strong><br><button class="rm" data-rm="${i}">Remove</button></div></div>`;
}
function shipBar() {
  const left = D.freeShipping - subtotal(), pct = Math.min(100, subtotal() / D.freeShipping * 100);
  return `<div class="ship" aria-live="polite">${left > 0 ? `You're <b>${money(left)}</b> away from free shipping.` : "<b>You've unlocked free shipping.</b>"}<div class="bar" role="progressbar" aria-label="Progress to free shipping" aria-valuemin="0" aria-valuemax="100" aria-valuenow="${Math.round(pct)}"><span style="width:${pct}%"></span></div></div>`;
}
function bindLines(root, rerender) {
  root.querySelectorAll("[data-inc]").forEach(b => b.onclick = () => { cart[+b.dataset.inc].qty = Math.min(10, cart[+b.dataset.inc].qty + 1); save(); rerender(); });
  root.querySelectorAll("[data-dec]").forEach(b => b.onclick = () => { const l = cart[+b.dataset.dec]; l.qty--; if (!l.qty) cart.splice(+b.dataset.dec, 1); save(); rerender(); });
  root.querySelectorAll("[data-rm]").forEach(b => b.onclick = () => { const t = cart[+b.dataset.rm].title; cart.splice(+b.dataset.rm, 1); save(); rerender(); toast(`${t} removed`); });
  root.querySelectorAll("[data-qty]").forEach(i => i.onchange = () => { const n = parseInt(i.value) || 0; if (n <= 0) cart.splice(+i.dataset.qty, 1); else cart[+i.dataset.qty].qty = Math.min(10, n); save(); rerender(); });
}
let cartOpener = null;
function openCart(opener, msg) {
  cartOpener = opener || document.activeElement;
  const render = () => {
    const ups = D.products.filter(p => p.stock > 0 && !cart.some(l => l.handle === p.handle) && minPrice(p) <= 34).slice(0, 2);
    layer.innerHTML = `<div class="scrim" id="scrim"></div><aside class="drawer" role="dialog" aria-modal="true" aria-labelledby="cartT">
      <header><h2 id="cartT">Your cart (${itemCount()})</h2><button class="ibtn" id="cClose" aria-label="Close cart">${I.close}</button></header>
      ${cart.length ? shipBar() + `<div class="lines">${cart.map(lineHTML).join("")}</div>
      <div class="upsell"><h3>Complete your ritual</h3>${ups.map(q => `<div class="pair"><div class="mini">${productArt(q)}</div><div><b style="font-size:14px">${esc(q.title)}</b><div class="small">${money(minPrice(q))}</div></div><button class="btn btn-outline" style="min-height:40px;padding:6px 14px" data-up="${q.handle}" aria-label="Add ${esc(q.title)} to cart">Add</button></div>`).join("")}</div>
      <footer><div class="row"><span>Subtotal</span><strong style="font-size:18px">${money(subtotal())}</strong></div><span class="small">Taxes and shipping calculated at checkout.</span>
      <a class="btn btn-primary btn-block" href="#/checkout" id="toCheckout">Check out</a><a class="btn btn-outline btn-block" href="#/cart" id="toCart">View cart</a></footer>`
      : `<div class="lines"><div class="empty" style="margin-top:20px"><p><b>Your cart is empty.</b></p><a class="btn btn-primary" href="#/collections/all" id="toShop">Start shopping</a></div></div>`}
    </aside>`;
    const close = () => { layer.innerHTML = ""; document.removeEventListener("keydown", key); if (cartOpener && document.contains(cartOpener)) cartOpener.focus(); };
    const key = e => { if (e.key === "Escape") close(); if (e.key === "Tab") { const f = [...layer.querySelectorAll("a,button,input")]; if (!f.length) return; if (e.shiftKey && document.activeElement === f[0]) { e.preventDefault(); f[f.length - 1].focus(); } else if (!e.shiftKey && document.activeElement === f[f.length - 1]) { e.preventDefault(); f[0].focus(); } } };
    document.addEventListener("keydown", key);
    $("#scrim").onclick = close; $("#cClose").onclick = close;
    ["toCheckout", "toCart", "toShop"].forEach(id => { const a = $("#" + id); if (a) a.addEventListener("click", () => { layer.innerHTML = ""; document.removeEventListener("keydown", key); }); });
    layer.querySelectorAll("[data-up]").forEach(b => b.onclick = () => { const q = byHandle(b.dataset.up); const v = q.variants[0]; cart.push({ key: `${q.handle}|${v.size}|${q.scents[0]}`, handle: q.handle, title: q.title, size: v.size, scent: q.scents[0], price: v.price, qty: 1 }); save(); document.removeEventListener("keydown", key); render(); toast(`${q.title} added`); });
    bindLines(layer, () => { document.removeEventListener("keydown", key); render(); });
    $("#cClose").focus();
  };
  render(); if (msg) toast(msg);
}

function cartPage() {
  main.innerHTML = `<div class="wrap page"><h1>Your cart</h1>${cart.length ? `<div class="cart-grid"><div>${shipBar()}<div id="lines">${cart.map(lineHTML).join("")}</div></div>
    <aside class="summary" aria-label="Order summary"><div class="row"><span>Subtotal</span><span>${money(subtotal())}</span></div><div class="row"><span>Shipping</span><span>${subtotal() >= D.freeShipping ? "Free" : "Calculated at checkout"}</span></div>
    <div class="row total"><span>Estimated total</span><span>${money(subtotal())}</span></div><a class="btn btn-primary btn-block" href="#/checkout">Check out securely</a><span class="small" style="text-align:center">Shop Pay · cards · PayPal accepted at checkout</span></aside></div>`
    : `<div class="empty"><p><b>Your cart is empty.</b></p><a class="btn btn-primary" href="#/collections/all">Continue shopping</a></div>`}</div>`;
  bindLines(main, cartPage);
}

function checkout() {
  if (!cart.length) { location.hash = "#/cart"; return; }
  const ship = subtotal() >= D.freeShipping ? 0 : 6.5;
  main.innerHTML = `<div class="wrap page"><h1>Checkout</h1>
    <div class="notice" role="note"><b>Checkout preview.</b> Shopify hosts the real checkout. This screen demonstrates the information order and validation only. It never collects payment details or places an order.</div>
    <div class="cart-grid"><form id="co" novalidate>
      <div class="steps"><b>1 Contact</b>›<b>2 Delivery</b>›<span>3 Payment (handled by Shopify)</span></div>
      <h2 class="h-serif" style="font-size:24px;margin:0 0 12px">Contact</h2>
      <div class="field"><label for="cEmail">Email</label><input id="cEmail" type="email" autocomplete="email" aria-describedby="cEmailE"><span class="err" id="cEmailE" hidden></span></div>
      <h2 class="h-serif" style="font-size:24px;margin:18px 0 12px">Delivery</h2>
      <div class="two"><div class="field"><label for="cFirst">First name</label><input id="cFirst" autocomplete="given-name" aria-describedby="cFirstE"><span class="err" id="cFirstE" hidden></span></div><div class="field"><label for="cLast">Last name</label><input id="cLast" autocomplete="family-name"></div></div>
      <div class="field"><label for="cAddr">Address</label><input id="cAddr" autocomplete="street-address" aria-describedby="cAddrE"><span class="err" id="cAddrE" hidden></span></div>
      <div class="two"><div class="field"><label for="cCity">City</label><input id="cCity" autocomplete="address-level2"></div><div class="field"><label for="cZip">Postal code</label><input id="cZip" autocomplete="postal-code" inputmode="numeric"></div></div>
      <div class="pay-opt"><input type="radio" checked id="sh1" name="ship"><label for="sh1"><b>Standard</b> · 3–5 business days · ${ship ? money(ship) : "Free"}</label></div>
      <button class="btn btn-primary btn-block" style="margin-top:8px">Continue to payment</button>
      <p class="small" id="coMsg" role="status" style="margin-top:12px"></p>
    </form>
    <aside class="summary" aria-label="Order summary">${cart.map(l => `<div class="row" style="gap:10px"><span>${l.qty} × ${esc(l.title)} <span class="small">(${l.size})</span></span><span>${money(l.price * l.qty)}</span></div>`).join("")}
      <div class="row" style="gap:8px"><label class="sr-only" for="disc">Discount code</label><input id="disc" placeholder="Discount code" style="flex:1;border:1.5px solid var(--ll-line);border-radius:12px;padding:10px;min-width:0"><button class="btn btn-outline" id="discBtn" type="button" style="min-height:44px;padding:8px 16px">Apply</button></div><span class="small" id="discMsg" role="status"></span>
      <div class="row"><span>Subtotal</span><span>${money(subtotal())}</span></div><div class="row" id="discRow" hidden><span>Discount</span><span id="discAmt"></span></div><div class="row"><span>Shipping</span><span>${ship ? money(ship) : "Free"}</span></div>
      <div class="row total"><span>Total</span><span id="coTotal">${money(subtotal() + ship)}</span></div></aside></div></div>`;
  $("#discBtn").onclick = () => { const ok = $("#disc").value.trim().toUpperCase() === "WELCOME10"; $("#discMsg").textContent = ok ? "WELCOME10 applied: 10% off." : "That code isn't valid. Try WELCOME10."; $("#discRow").hidden = !ok; if (ok) { const d = subtotal() * .1; $("#discAmt").textContent = "−" + money(d); $("#coTotal").textContent = money(subtotal() - d + ship); } };
  $("#co").onsubmit = e => {
    e.preventDefault(); let first = null;
    const chk = (id, test, msg) => { const el = $("#" + id), er = $("#" + id + "E"), bad = !test(el.value.trim()); el.setAttribute("aria-invalid", bad); er.hidden = !bad; er.textContent = bad ? msg : ""; if (bad && !first) first = el; };
    chk("cEmail", v => /^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(v), "Enter an email address like name@example.com.");
    chk("cFirst", v => v.length > 0, "Enter your first name.");
    chk("cAddr", v => v.length > 4, "Enter a street address.");
    if (first) { first.focus(); return; }
    $("#coMsg").innerHTML = "<b>Preview complete.</b> In the live theme, this hands off to Shopify's secure checkout for payment. No order was placed.";
  };
}

function account() {
  main.innerHTML = `<div class="wrap page"><h1>My account</h1><div class="notice" role="note">Account preview with sample data. In the live theme these pages come from Shopify customer accounts.</div>
  <div class="acct"><nav aria-label="Account"><a href="#/account" aria-current="page">Orders</a><a href="#/account">Addresses</a><a href="#/account">Subscriptions</a><a href="#/">Sign out</a></nav>
  <div><h2 class="h-serif" style="font-size:24px;margin:0 0 12px">Order history</h2><div style="overflow-x:auto"><table class="orders"><caption class="sr-only">Sample order history</caption><thead><tr><th>Order</th><th>Date</th><th>Status</th><th>Total</th></tr></thead><tbody>
  <tr><td>#LL1042 (sample)</td><td>Nov 18, 2026</td><td>Delivered</td><td>$62.00</td></tr><tr><td>#LL1017 (sample)</td><td>Oct 02, 2026</td><td>Delivered</td><td>$44.00</td></tr></tbody></table></div>
  <h2 class="h-serif" style="font-size:24px;margin:28px 0 12px">Buy it again</h2><div class="grid">${["calamansi-body-wash", "ylang-ylang-soy-candle"].map(byHandle).map(card).join("")}</div></div></div></div>`;
  bindQuick(main);
}
function notFound() { main.innerHTML = `<div class="wrap page"><h1>Page not found</h1><a class="btn btn-primary" href="#/">Back to home</a></div>`; }

/* ---------- search overlay (predictive) ---------- */
function openSearch() {
  const opener = document.activeElement;
  layer.innerHTML = `<div class="scrim" id="scrim"></div><div class="search-panel" role="dialog" aria-modal="true" aria-label="Search"><div class="wrap">
    <div class="row"><label class="sr-only" for="sq">Search products</label><input id="sq" type="search" placeholder="Search calamansi, candle, gift…" autocomplete="off"><button class="ibtn" id="sClose" aria-label="Close search">${I.close}</button></div>
    <p class="small" id="sCount" aria-live="polite">Popular: calamansi · candle · gift set</p><div class="results" id="sRes"></div></div></div>`;
  const close = () => { layer.innerHTML = ""; document.removeEventListener("keydown", key); if (opener) opener.focus(); };
  const key = e => { if (e.key === "Escape") close(); };
  document.addEventListener("keydown", key);
  $("#scrim").onclick = close; $("#sClose").onclick = close;
  $("#sq").oninput = e => {
    const q = e.target.value.trim().toLowerCase(); if (!q) { $("#sRes").innerHTML = ""; $("#sCount").textContent = "Popular: calamansi · candle · gift set"; return; }
    const r = D.products.filter(p => (p.title + " " + p.type + " " + p.scents.join(" ")).toLowerCase().includes(q));
    $("#sCount").textContent = r.length ? `${r.length} result${r.length > 1 ? "s" : ""} for “${q}”` : `No results for “${q}”. Try “candle” or “gift”.`;
    $("#sRes").innerHTML = r.map(p => `<a class="res" href="#/products/${p.handle}"><div class="mini">${productArt(p)}</div><div><b style="font-size:14px">${esc(p.title)}</b><div class="small">${money(minPrice(p))}</div></div></a>`).join("");
    $("#sRes").querySelectorAll("a").forEach(a => a.onclick = () => { layer.innerHTML = ""; document.removeEventListener("keydown", key); });
  };
  $("#sq").focus();
}

/* ---------- router ---------- */
let tt; function toast(m) { const t = $("#toast"); t.textContent = m; t.hidden = false; clearTimeout(tt); tt = setTimeout(() => t.hidden = true, 2400); }
function route() {
  const h = location.hash.replace(/^#/, "") || "/", parts = h.split("/").filter(Boolean);
  if (!parts.length) home(); else if (parts[0] === "collections") collection(parts[1] || "all"); else if (parts[0] === "products") product(parts[1]);
  else if (parts[0] === "cart") cartPage(); else if (parts[0] === "checkout") checkout(); else if (parts[0] === "account") account(); else notFound();
  document.querySelectorAll(".menu a").forEach(a => a.toggleAttribute("aria-current", a.getAttribute("href") === "#" + h));
  const t = { collections: "Collection", products: "Product", cart: "Cart", checkout: "Checkout", account: "Account" }[parts[0]] || "Home";
  document.title = `${t} — Lumen & Loam · Shopify Storefront Concept`;
  window.scrollTo(0, 0); main.focus({ preventScroll: true });
}
window.addEventListener("hashchange", route);
$("#openCart").onclick = e => openCart(e.currentTarget);
$("#openSearch").onclick = openSearch;
$("#burger").onclick = () => { const m = $("#menu"), open = m.style.display !== "flex"; m.style.cssText = open ? "display:flex;flex-direction:column;position:absolute;top:68px;left:0;right:0;background:var(--ll-ivory);padding:12px 20px;border-bottom:1px solid var(--ll-line);gap:4px" : ""; $("#burger").setAttribute("aria-expanded", open); };
$("#menu").addEventListener("click", () => { if (window.innerWidth <= 860) { $("#menu").style.cssText = ""; $("#burger").setAttribute("aria-expanded", false); } });
$("#news").onsubmit = e => { e.preventDefault(); const v = $("#nEmail").value.trim(); $("#nMsg").textContent = /^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(v) ? "Thanks! (Preview: no email was stored or sent.)" : "Enter a valid email address."; };
updateCount(); route();
})();
