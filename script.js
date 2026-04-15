// ═══════════════════════════════════
//  DATA
// ═══════════════════════════════════
let products = [
  { id:1,  name:"Midnight Chronograph",   cat:"Watches",     price:1299, oldPrice:1599, emoji:"⌚", img:"https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=500&q=80", badge:"Bestseller", rating:5, desc:"Swiss-movement chronograph with sapphire crystal glass and genuine alligator leather strap. Water resistant to 100m.", tags:["Swiss Made","Sapphire Crystal","100m WR"], stock:"in"  },
  { id:2,  name:"Aurora Wireless Earbuds",cat:"Electronics", price:349,  oldPrice:449,  emoji:"🎧", img:"https://images.unsplash.com/photo-1590658268037-6bf12165a8df?w=500&q=80", badge:"New",        rating:5, desc:"Active noise cancellation with 30-hour battery life. Premium acoustics engineered for audiophiles who demand perfection.", tags:["ANC","30hr Battery","Hi-Res Audio"], stock:"in"  },
  { id:3,  name:"Éclat Pour Homme",       cat:"Fragrances",  price:189,  oldPrice:null, emoji:"🧴", img:"https://images.unsplash.com/photo-1585386959984-a4155224a1ad?w=500&q=80", badge:"Exclusive",  rating:4, desc:"A sophisticated composition of bergamot, oud wood and amber. The scent of undeniable confidence.", tags:["Oud Wood","Long-lasting","Eau de Parfum"], stock:"in"  },
  { id:4,  name:"Leather Cardholder",     cat:"Accessories", price:129,  oldPrice:159,  emoji:"👝", img:"https://images.unsplash.com/photo-1627123424574-724758594e93?w=500&q=80", badge:"Sale",       rating:4, desc:"Hand-stitched full-grain Italian leather. Slim profile, six card slots, RFID blocking technology.", tags:["Full-grain Leather","RFID Block","Handmade"], stock:"in"  },
  { id:5,  name:"Obsidian Sunglasses",    cat:"Accessories", price:279,  oldPrice:null, emoji:"🕶️", img:"https://images.unsplash.com/photo-1572635196237-14b3f281503f?w=500&q=80", badge:"New",        rating:5, desc:"Polarized titanium-frame sunglasses with UV400 protection. Italian craftsmanship at its finest.", tags:["Titanium Frame","Polarized","UV400"], stock:"in"  },
  { id:6,  name:"Smart Fitness Band",     cat:"Electronics", price:199,  oldPrice:249,  emoji:"📱", img:"https://images.unsplash.com/photo-1575311373937-040b8e1fd5b6?w=500&q=80", badge:"Hot",        rating:4, desc:"24/7 health monitoring with ECG, SpO2, and sleep tracking. 7-day battery life, waterproof design.", tags:["ECG","SpO2","7-Day Battery"], stock:"low" },
  { id:7,  name:"Cashmere Throw",         cat:"Lifestyle",   price:449,  oldPrice:599,  emoji:"🧣", img:"https://images.unsplash.com/photo-1579656381226-5fc0f0100c3b?w=500&q=80", badge:"Sale",       rating:5, desc:"Pure 100% cashmere, hand-loomed in Scotland. Irresistibly soft with a timeless houndstooth pattern.", tags:["100% Cashmere","Handloom","Scotland"], stock:"in"  },
  { id:8,  name:"Obsidian Pen Set",       cat:"Lifestyle",   price:89,   oldPrice:null, emoji:"✒️", img:"https://images.unsplash.com/photo-1585336261022-680e295ce3fe?w=500&q=80", badge:"New",        rating:4, desc:"A set of two premium rollerball pens with matte black barrel and gold-plated nib. Comes in a gift box.", tags:["Gold Nib","Gift Box","Premium Ink"], stock:"in"  },
  { id:9,  name:"Heritage Weekender Bag", cat:"Accessories", price:699,  oldPrice:899,  emoji:"👜", img:"https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=500&q=80", badge:"Sale",       rating:5, desc:"Full-grain vegetable-tanned leather with canvas interior. Brass hardware. Fits 3–4 days of essentials.", tags:["Veg-tanned","Brass Hardware","Lifetime Guarantee"], stock:"low" },
  { id:10, name:"Gold-Dip Necklace",      cat:"Accessories", price:159,  oldPrice:null, emoji:"📿", img:"https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?w=500&q=80", badge:"Exclusive",  rating:4, desc:"18K gold-dipped chain with adjustable length. Tarnish-resistant and hypoallergenic.", tags:["18K Gold","Adjustable","Hypoallergenic"], stock:"in"  },
  { id:11, name:"Merino Wool Blazer",     cat:"Apparel",     price:549,  oldPrice:749,  emoji:"👔", img:"https://images.unsplash.com/photo-1507679799987-c73779587ccf?w=500&q=80", badge:"Sale",       rating:5, desc:"Ultra-fine 17.5 micron merino wool. Slim Italian cut. Breathable, wrinkle-resistant, and effortlessly sharp.", tags:["17.5 Micron Merino","Italian Cut","Wrinkle-free"], stock:"in"  },
  { id:12, name:"4K Drone Pro",           cat:"Electronics", price:899,  oldPrice:1199, emoji:"🚁", img:"https://images.unsplash.com/photo-1506947411487-a56738267384?w=500&q=80", badge:"Hot",        rating:4, desc:"4K/60fps camera with 3-axis gimbal stabilization. 34-minute flight time. Obstacle avoidance AI system.", tags:["4K/60fps","3-Axis Gimbal","34min Flight"], stock:"in"  },
];

let cart = [];
let currentProduct = null;
let modalQty = 1;
let selectedShipping = 'free';
let adminLoggedIn = false;
let editingProductId = null;

let orders = [
  { id:'LX-8821', customer:'Charlotte Moore',  items:3, total:2140, status:'delivered', date:'Apr 02, 2025' },
  { id:'LX-8820', customer:'James Whitmore',   items:1, total:899,  status:'shipped',   date:'Apr 04, 2025' },
  { id:'LX-8819', customer:'Sofia Laurent',    items:5, total:3487, status:'pending',   date:'Apr 05, 2025' },
  { id:'LX-8818', customer:'Arjun Mehta',      items:2, total:628,  status:'shipped',   date:'Apr 05, 2025' },
  { id:'LX-8817', customer:'Emma Richardson',  items:4, total:1956, status:'delivered', date:'Mar 28, 2025' },
  { id:'LX-8816', customer:'Oliver Bennett',   items:1, total:1299, status:'cancelled', date:'Mar 25, 2025' },
  { id:'LX-8815', customer:'Priya Kapoor',     items:3, total:817,  status:'delivered', date:'Mar 22, 2025' },
];

let customers = [
  { name:'Charlotte Moore',  email:'c.moore@email.com',    orders:12, spent:15840, joined:'Jan 2024', status:'VIP'    },
  { name:'James Whitmore',   email:'jwhitmore@email.com',  orders:5,  spent:4211,  joined:'Mar 2024', status:'Active' },
  { name:'Sofia Laurent',    email:'sofia.l@email.com',    orders:8,  spent:9732,  joined:'Aug 2023', status:'VIP'    },
  { name:'Arjun Mehta',      email:'arjun@email.com',      orders:3,  spent:1867,  joined:'Feb 2025', status:'Active' },
  { name:'Emma Richardson',  email:'emma.r@email.com',     orders:9,  spent:11200, joined:'Dec 2023', status:'VIP'    },
  { name:'Oliver Bennett',   email:'o.bennett@email.com',  orders:2,  spent:1428,  joined:'Apr 2025', status:'New'    },
];

const shippingOptions = [
  { id:'free',    label:'Standard Shipping',  time:'5–7 business days',  price:0    },
  { id:'express', label:'Express Shipping',   time:'2–3 business days',  price:19   },
  { id:'next',    label:'Next-Day Delivery',  time:'Next business day',  price:39   },
];

// ═══════════════════════════════════
//  PAGE SYSTEM
// ═══════════════════════════════════
function showPage(page) {
  $('.page').removeClass('active');
  $('#' + page + '-page').addClass('active');
  window.scrollTo(0,0);
  if(page === 'checkout') buildCheckout();
  if(page === 'admin') {
    if(!adminLoggedIn) { $('#admin-login').show(); $('#admin-dashboard').hide(); }
    else { $('#admin-login').hide(); $('#admin-dashboard').show(); }
  }
}

function scrollToProducts() {
  $('html,body').animate({ scrollTop: $('#products-section').offset().top - 70 }, 600);
}

// ═══════════════════════════════════
//  PRODUCTS
// ═══════════════════════════════════
function renderProducts(list) {
  const grid = $('#product-grid');
  grid.empty();
  list.forEach(p => {
    const stars = '<i class="fas fa-star"></i>'.repeat(p.rating) + '<i class="far fa-star"></i>'.repeat(5-p.rating);
    const oldP = p.oldPrice ? `<span class="product-price-old">$${p.oldPrice}</span>` : '';
    const badge = p.badge ? `<div class="product-badge">${p.badge}</div>` : '';
    grid.append(`
      <div class="col-xl-3 col-lg-4 col-md-6">
        <div class="product-card" data-id="${p.id}">
          ${badge}
          <div class="product-img-wrap">
            <img class="product-img" src="${p.img}" alt="${p.name}" loading="lazy" onerror="this.style.display='none';this.nextElementSibling.style.display='flex'"><div class="product-emoji" style="display:none">${p.emoji}</div>
            <div class="product-overlay">
              <button class="overlay-btn" onclick="event.stopPropagation();addToCart(${p.id})">Add to Bag</button>
              <button class="overlay-btn-outline" onclick="event.stopPropagation();openProductModal(${p.id})"><i class="fas fa-eye"></i></button>
            </div>
          </div>
          <div class="product-info">
            <div class="product-category">${p.cat}</div>
            <div class="product-name">${p.name}</div>
            <div class="product-rating">${stars}</div>
            <div class="product-price-row">
              <div><span class="product-price">$${p.price}</span>${oldP}</div>
              <button class="quick-add" onclick="event.stopPropagation();addToCart(${p.id})" title="Quick add"><i class="fas fa-plus"></i></button>
            </div>
          </div>
        </div>
      </div>
    `);
  });
}

function buildFilters() {
  const cats = ['All', ...new Set(products.map(p => p.cat))];
  cats.forEach((c,i) => {
    $('#filter-bar').append(`<button class="filter-btn ${i===0?'active':''}" data-cat="${c}">${c}</button>`);
  });
  $(document).on('click', '.filter-btn', function() {
    $('.filter-btn').removeClass('active');
    $(this).addClass('active');
    const cat = $(this).data('cat');
    const filtered = cat === 'All' ? products : products.filter(p => p.cat === cat);
    renderProducts(filtered);
  });
}

function openProductModal(id) {
  const p = products.find(x => x.id === id);
  if(!p) return;
  currentProduct = p;
  modalQty = 1;
  $('#modal-qty').text(1);
  $('#modal-title, #modal-name').text(p.name);
  $('#modal-cat').text(p.cat);
  $('#modal-img').html(`<img src="${p.img}" alt="${p.name}" style="width:100%;height:100%;object-fit:cover" onerror="this.outerHTML='<div style=\\'font-size:5rem;display:flex;align-items:center;justify-content:center;height:100%\\'>${p.emoji}</div>'">`);
  $('#modal-price').html(`$${p.price}${p.oldPrice?`<span style="color:var(--text-muted);font-size:1rem;text-decoration:line-through;margin-left:0.5rem">$${p.oldPrice}</span>`:''}`);
  $('#modal-desc').text(p.desc);
  $('#modal-rating').html('<i class="fas fa-star"></i>'.repeat(p.rating) + '<i class="far fa-star"></i>'.repeat(5-p.rating));
  $('#modal-tags').html(p.tags.map(t=>`<span class="feature-tag">${t}</span>`).join(''));
  new bootstrap.Modal($('#product-modal')[0]).show();
}

function changeModalQty(d) {
  modalQty = Math.max(1, modalQty + d);
  $('#modal-qty').text(modalQty);
}

function addModalToCart() {
  if(!currentProduct) return;
  for(let i=0;i<modalQty;i++) addToCart(currentProduct.id, false);
  updateCartUI();
  bootstrap.Modal.getInstance($('#product-modal')[0])?.hide();
  showToast(`${currentProduct.name} added to bag`);
}

// ═══════════════════════════════════
//  CART
// ═══════════════════════════════════
function addToCart(id, toast=true) {
  const p = products.find(x => x.id === id);
  if(!p) return;
  const existing = cart.find(x => x.id === id);
  if(existing) existing.qty++;
  else cart.push({...p, qty:1});
  updateCartUI();
  if(toast) showToast(`${p.name} added to bag`);
}

function removeFromCart(id) {
  cart = cart.filter(x => x.id !== id);
  updateCartUI();
}

function changeQty(id, delta) {
  const item = cart.find(x => x.id === id);
  if(!item) return;
  item.qty = Math.max(1, item.qty + delta);
  updateCartUI();
}

function getCartTotal() {
  return cart.reduce((s,i) => s + i.price * i.qty, 0);
}

function getCartCount() {
  return cart.reduce((s,i) => s + i.qty, 0);
}

function updateCartUI() {
  const count = getCartCount();
  const total = getCartTotal();
  $('#cart-count').text(count);
  $('#cart-header-count').text(`(${count})`);
  $('#cart-total').text(`$${total.toLocaleString()}`);

  const container = $('#cart-items');
  container.empty();
  if(cart.length === 0) {
    container.html('<div class="cart-empty"><i class="fas fa-shopping-bag"></i>Your bag is empty</div>');
    return;
  }
  cart.forEach(item => {
    container.append(`
      <div class="cart-item">
        <div class="cart-item-img" style="overflow:hidden;padding:0"><img src="${item.img}" alt="${item.name}" style="width:100%;height:100%;object-fit:cover" onerror="this.outerHTML='${item.emoji}'"></div>
        <div class="cart-item-info">
          <div class="cart-item-name">${item.name}</div>
          <div class="cart-item-price">$${item.price}</div>
          <div class="cart-item-qty">
            <button class="qty-btn" onclick="changeQty(${item.id},-1)">−</button>
            <span class="qty-num">${item.qty}</span>
            <button class="qty-btn" onclick="changeQty(${item.id},1)">+</button>
          </div>
        </div>
        <button class="cart-item-remove" onclick="removeFromCart(${item.id})"><i class="fas fa-trash"></i></button>
      </div>
    `);
  });
}

function openCart() {
  $('#cart-overlay, #cart-sidebar').addClass('open');
  $('body').css('overflow','hidden');
}

function closeCart() {
  $('#cart-overlay, #cart-sidebar').removeClass('open');
  $('body').css('overflow','');
}

function resetCart() {
  cart = [];
  updateCartUI();
}

// ═══════════════════════════════════
//  CHECKOUT
// ═══════════════════════════════════
let currentCheckoutStep = 1;

function buildCheckout() {
  currentCheckoutStep = 1;
  ['checkout-step-1','checkout-step-2','checkout-step-3','checkout-step-4','checkout-success'].forEach(s => $(`#${s}`).show());
  $('#checkout-success').hide();
  $('[id^=checkout-step-]').not('#checkout-step-1').hide();
  updateCheckoutStepUI(1);
  renderOrderSummary();
  renderShippingOptions();
  renderPaymentMethods();
}

function renderOrderSummary() {
  const total = getCartTotal();
  const shipping = selectedShipping === 'free' ? 0 : (selectedShipping === 'express' ? 19 : 39);
  const tax = Math.round(total * 0.08);
  const grandTotal = total + shipping + tax;

  [1,2,3].forEach(n => {
    const el = $(`#order-summary-items${n===1?'':'-'+n}`);
    el.empty();
    if(cart.length === 0) { el.html('<p style="color:var(--text-muted);font-size:0.8rem;text-align:center;padding:1rem">No items</p>'); }
    else cart.forEach(i => {
      el.append(`<div class="order-summary-line"><span>${i.name} × ${i.qty}</span><span>$${(i.price*i.qty).toLocaleString()}</span></div>`);
    });
    $(`#checkout-total${n===1?'':'-'+n}`).text(`$${grandTotal.toLocaleString()}`);
  });

  // Review step
  $('#review-items').empty();
  cart.forEach(i => {
    $('#review-items').append(`<div style="display:flex;gap:1rem;align-items:center;padding:0.8rem 0;border-bottom:1px solid var(--border)"><div style="font-size:1.8rem;width:40px;text-align:center">${i.emoji}</div><div style="flex:1"><div style="font-size:0.85rem">${i.name}</div><div style="font-size:0.75rem;color:var(--text-muted)">${i.cat} · Qty ${i.qty}</div></div><div style="font-family:'Cormorant Garamond',serif;color:var(--gold)">$${(i.price*i.qty).toLocaleString()}</div></div>`);
  });
  $('#review-subtotal').text('$'+total.toLocaleString());
  $('#review-tax').text('$'+tax.toLocaleString());
  $('#review-total').text('$'+grandTotal.toLocaleString());
  $('#review-shipping').text(shipping === 0 ? 'Free' : '$'+shipping);

  const fname = $('#co-fname').val()||'—', lname=$('#co-lname').val()||'—', email=$('#co-email').val()||'—', addr=$('#co-addr1').val()||'—', city=$('#co-city').val()||'—';
  $('#delivery-review').html(`<b style="color:var(--light)">${fname} ${lname}</b><br>${email}<br>${addr}, ${city}`);
}

function renderShippingOptions() {
  const container = $('#shipping-options');
  container.empty();
  shippingOptions.forEach(opt => {
    container.append(`
      <div class="payment-method ${opt.id===selectedShipping?'selected':''}" onclick="selectShipping('${opt.id}')">
        <input type="radio" name="shipping" ${opt.id===selectedShipping?'checked':''}>
        <div style="flex:1">
          <div style="font-size:0.85rem;margin-bottom:0.2rem">${opt.label}</div>
          <div style="font-size:0.72rem;color:var(--text-muted)">${opt.time}</div>
        </div>
        <div style="font-family:'Cormorant Garamond',serif;color:var(--gold)">${opt.price===0?'Free':'$'+opt.price}</div>
      </div>
    `);
  });
}

function selectShipping(id) {
  selectedShipping = id;
  renderShippingOptions();
  renderOrderSummary();
}

function renderPaymentMethods() {
  const methods = [
    { id:'card', label:'Credit / Debit Card', icon:'💳' },
    { id:'paypal', label:'PayPal', icon:'🅿️' },
    { id:'apple', label:'Apple Pay', icon:'🍎' },
  ];
  const container = $('#payment-methods-container');
  container.empty();
  methods.forEach((m,i) => {
    container.append(`
      <div class="payment-method ${i===0?'selected':''}" onclick="selectPayment(this)">
        <input type="radio" name="payment" ${i===0?'checked':''}>
        <span class="payment-icon">${m.icon}</span>
        <span style="font-size:0.85rem">${m.label}</span>
      </div>
    `);
  });
}

function selectPayment(el) {
  $('.payment-method').removeClass('selected');
  $(el).addClass('selected');
  $(el).find('input').prop('checked',true);
}

function goToCheckoutStep(step) {
  currentCheckoutStep = step;
  $('[id^=checkout-step-]').hide();
  if(step <= 4) {
    $(`#checkout-step-${step}`).show();
    renderOrderSummary();
  }
  updateCheckoutStepUI(step);
  window.scrollTo(0,0);
}

function updateCheckoutStepUI(step) {
  $('.checkout-step').removeClass('active done');
  $('.checkout-step').each(function() {
    const s = parseInt($(this).data('step'));
    if(s < step) $(this).addClass('done');
    if(s === step) $(this).addClass('active');
  });
}

function applyPromo() {
  const code = $('#promo-input').val().trim().toUpperCase();
  if(code === 'LUXE15') showToast('Promo applied: 15% off!', 'success');
  else showToast('Invalid promo code', 'error');
}

function placeOrder() {
  if(cart.length === 0) { showToast('Your cart is empty!', 'error'); return; }
  const orderNum = '#LX-' + Math.floor(Math.random()*90000+10000);
  $('#success-order-num').text(orderNum);
  $('[id^=checkout-step-]').hide();
  $('#checkout-success').show();
  orders.unshift({ id:orderNum.replace('#',''), customer:$('#co-fname').val()+' '+$('#co-lname').val()||'Customer', items:getCartCount(), total:getCartTotal(), status:'pending', date:'Apr 08, 2025' });
  renderAdminOrders();
}

// ═══════════════════════════════════
//  ADMIN
// ═══════════════════════════════════
function adminLogin() {
  const email = $('#admin-email').val();
  const pass = $('#admin-pass').val();
  if(email === 'admin@luxe.co' && pass === 'admin123') {
    adminLoggedIn = true;
    $('#admin-login').hide();
    $('#admin-dashboard').show();
    renderAdminStats();
    renderAdminOrders();
    renderAdminProducts();
    renderAnalytics();
    renderCustomers();
    showToast('Welcome back, Administrator');
  } else {
    $('#admin-error').show();
  }
}

function adminLogout() {
  adminLoggedIn = false;
  $('#admin-login').show();
  $('#admin-dashboard').hide();
}

function renderAdminStats() {
  const totalRev = orders.filter(o=>o.status!=='cancelled').reduce((s,o)=>s+o.total,0);
  const stats = [
    { icon:'fas fa-dollar-sign', label:'Total Revenue', value:'$'+totalRev.toLocaleString(), change:'+12.4% this month' },
    { icon:'fas fa-shopping-bag', label:'Total Orders', value:orders.length, change:'+8 this week' },
    { icon:'fas fa-users', label:'Customers', value:customers.length, change:'+3 new' },
    { icon:'fas fa-box-open', label:'Products', value:products.length, change:'All in stock' },
  ];
  const row = $('#admin-stats-row');
  row.empty();
  stats.forEach(s => {
    row.append(`
      <div class="col-xl-3 col-md-6">
        <div class="stat-card">
          <div class="stat-icon"><i class="${s.icon}"></i></div>
          <div class="stat-label">${s.label}</div>
          <div class="stat-value">${s.value}</div>
          <div class="stat-change"><i class="fas fa-arrow-up" style="font-size:0.6rem;margin-right:0.2rem"></i>${s.change}</div>
        </div>
      </div>
    `);
  });
}

function renderAdminOrders() {
  const tbody = $('#orders-tbody');
  tbody.empty();
  orders.forEach(o => {
    const statusClass = {pending:'status-pending',shipped:'status-shipped',delivered:'status-delivered',cancelled:'status-cancelled'}[o.status]||'';
    tbody.append(`
      <tr>
        <td style="color:var(--gold);font-family:'Cormorant Garamond',serif">#${o.id}</td>
        <td>${o.customer}</td>
        <td>${o.items} item${o.items!==1?'s':''}</td>
        <td>$${o.total.toLocaleString()}</td>
        <td><span class="status-badge ${statusClass}">${o.status}</span></td>
        <td style="color:var(--text-muted)">${o.date}</td>
        <td>
          <select onchange="updateOrderStatus('${o.id}',this.value)" style="background:var(--dark4);border:1px solid var(--border);color:var(--light);padding:0.2rem 0.5rem;font-size:0.72rem;cursor:pointer">
            ${['pending','shipped','delivered','cancelled'].map(s=>`<option value="${s}" ${o.status===s?'selected':''}>${s}</option>`).join('')}
          </select>
        </td>
      </tr>
    `);
  });
}

function updateOrderStatus(id, status) {
  const order = orders.find(o => o.id === id);
  if(order) { order.status = status; renderAdminOrders(); showToast(`Order #${id} updated to ${status}`); }
}

function filterOrders(q) {
  const rows = $('#orders-tbody tr');
  rows.each(function() {
    const text = $(this).text().toLowerCase();
    $(this).toggle(text.includes(q.toLowerCase()));
  });
}

function renderAdminProducts() {
  const list = $('#admin-product-list');
  list.empty();
  products.forEach(p => {
    const stockClass = {in:'stock-in',low:'stock-low',out:'stock-out'}[p.stock];
    const stockLabel = {in:'In Stock',low:'Low Stock',out:'Out of Stock'}[p.stock];
    list.append(`
      <div class="product-mini">
        <div class="product-mini-emoji">${p.emoji}</div>
        <div class="product-mini-info">
          <div class="product-mini-name">${p.name}</div>
          <div class="product-mini-cat">${p.cat}</div>
        </div>
        <div style="text-align:right">
          <div class="product-mini-price">$${p.price}</div>
          <span class="status-badge stock-badge ${stockClass}">${stockLabel}</span>
        </div>
        <div style="display:flex;flex-direction:column;gap:0.4rem;margin-left:0.5rem">
          <button class="admin-action-btn" onclick="editProduct(${p.id})" style="padding:0.2rem 0.6rem"><i class="fas fa-edit"></i></button>
          <button class="admin-action-btn" onclick="deleteProduct(${p.id})" style="padding:0.2rem 0.6rem;color:#e74c3c"><i class="fas fa-trash"></i></button>
        </div>
      </div>
    `);
  });
}

function editProduct(id) {
  const p = products.find(x => x.id === id);
  if(!p) return;
  editingProductId = id;
  $('#pf-title').text('Edit Product');
  $('#pf-name').val(p.name);
  $('#pf-emoji').val(p.emoji);
  $('#pf-img').val(p.img||'');
  if(p.img){ $('#pf-img-thumb').attr('src',p.img); $('#pf-img-preview').show(); } else { $('#pf-img-preview').hide(); }
  $('#pf-price').val(p.price);
  $('#pf-oldprice').val(p.oldPrice||'');
  $('#pf-cat').val(p.cat);
  $('#pf-badge').val(p.badge||'');
  $('#pf-desc').val(p.desc);
  $('#pf-stock').val(p.stock);
  $('#product-form-area').show();
  $('#product-form-placeholder').hide();
}

function openAddProduct() {
  editingProductId = null;
  $('#pf-title').text('Add New Product');
  $('#pf-name, #pf-emoji, #pf-badge, #pf-desc, #pf-img').val('');
  $('#pf-img-preview').hide();
  $('#pf-price, #pf-oldprice').val('');
  $('#product-form-area').show();
  $('#product-form-placeholder').hide();
}

function saveProduct() {
  const data = {
    name: $('#pf-name').val(), emoji: $('#pf-emoji').val()||'📦',
    img: $('#pf-img').val()||'',
    price: parseFloat($('#pf-price').val()), oldPrice: parseFloat($('#pf-oldprice').val())||null,
    cat: $('#pf-cat').val(), badge: $('#pf-badge').val()||null,
    desc: $('#pf-desc').val(), stock: $('#pf-stock').val(),
    tags: [], rating: 4,
  };
  if(!data.name || !data.price) { showToast('Name and price are required', 'error'); return; }
  if(editingProductId) {
    const idx = products.findIndex(x => x.id === editingProductId);
    products[idx] = { ...products[idx], ...data };
    showToast('Product updated successfully');
  } else {
    data.id = Math.max(...products.map(p=>p.id)) + 1;
    products.push(data);
    showToast('Product added successfully');
  }
  cancelProductEdit();
  renderAdminProducts();
  renderProducts(products);
  renderAdminStats();
}

function deleteProduct(id) {
  if(!confirm('Delete this product?')) return;
  products = products.filter(p => p.id !== id);
  renderAdminProducts();
  renderProducts(products);
  renderAdminStats();
  showToast('Product deleted');
}

function cancelProductEdit() {
  editingProductId = null;
  $('#product-form-area').hide();
  $('#product-form-placeholder').show();
}

function renderAnalytics() {
  const cats = {};
  products.forEach(p => { cats[p.cat] = (cats[p.cat]||0) + p.price; });
  const maxCat = Math.max(...Object.values(cats));
  const chart = $('#category-chart');
  chart.empty();
  Object.entries(cats).sort((a,b)=>b[1]-a[1]).forEach(([cat, val]) => {
    chart.append(`
      <div class="chart-bar-row">
        <span class="chart-bar-label">${cat}</span>
        <div class="chart-bar-track">
          <div class="chart-bar-fill" style="width:${(val/maxCat*100).toFixed(1)}%"></div>
        </div>
        <span class="chart-bar-val">$${(val/1000).toFixed(1)}k</span>
      </div>
    `);
  });

  const months = ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];
  const revData = [42,58,51,67,73,89,95,78,102,115,97,134];
  const maxRev = Math.max(...revData);
  const mChart = $('#monthly-chart');
  mChart.empty();
  months.forEach((m,i) => {
    mChart.append(`
      <div class="chart-bar-row">
        <span class="chart-bar-label">${m}</span>
        <div class="chart-bar-track">
          <div class="chart-bar-fill" style="width:${(revData[i]/maxRev*100).toFixed(1)}%"></div>
        </div>
        <span class="chart-bar-val">$${revData[i]}k</span>
      </div>
    `);
  });

  const topProds = [...products].sort(()=>Math.random()-0.5).slice(0,5);
  const tb = $('#top-products-tbody');
  tb.empty();
  topProds.forEach(p => {
    const units = Math.floor(Math.random()*200+50);
    tb.append(`
      <tr>
        <td><div style="display:flex;align-items:center;gap:0.8rem"><span style="font-size:1.5rem">${p.emoji}</span>${p.name}</div></td>
        <td style="color:var(--gold);font-size:0.72rem;letter-spacing:1px;text-transform:uppercase">${p.cat}</td>
        <td>${units}</td>
        <td style="font-family:'Cormorant Garamond',serif;color:var(--gold)">$${(p.price*units).toLocaleString()}</td>
        <td>${'⭐'.repeat(p.rating)}</td>
      </tr>
    `);
  });
}

function renderCustomers() {
  const tb = $('#customers-tbody');
  tb.empty();
  customers.forEach(c => {
    const statusColor = {VIP:'var(--gold)',Active:'#2ecc71',New:'#3498db'}[c.status]||'var(--text-muted)';
    tb.append(`
      <tr>
        <td>${c.name}</td>
        <td style="color:var(--text-muted)">${c.email}</td>
        <td>${c.orders}</td>
        <td style="font-family:'Cormorant Garamond',serif;color:var(--gold)">$${c.spent.toLocaleString()}</td>
        <td style="color:var(--text-muted)">${c.joined}</td>
        <td><span style="color:${statusColor};font-size:0.7rem;letter-spacing:2px;text-transform:uppercase">${c.status}</span></td>
      </tr>
    `);
  });
}

function switchAdminTab(tab, btn) {
  $('.admin-tab').removeClass('active');
  $(btn).addClass('active');
  $('.admin-tab-content').removeClass('active');
  $(`#tab-${tab}`).addClass('active');
}

// ═══════════════════════════════════
//  TOAST
// ═══════════════════════════════════
function showToast(msg, type='success') {
  const icon = type === 'error' ? 'fa-exclamation-circle' : 'fa-check-circle';
  const toast = $(`<div class="toast-msg"><i class="fas ${icon}"></i>${msg}</div>`);
  $('#toast-container').append(toast);
  setTimeout(() => toast.remove(), 3000);
}

$(document).on('input', '#pf-img', function() {
  const url = $(this).val().trim();
  if(url) { $('#pf-img-thumb').attr('src', url); $('#pf-img-preview').show(); }
  else { $('#pf-img-preview').hide(); }
});

// ═══════════════════════════════════
//  CARD NUMBER FORMATTING
// ═══════════════════════════════════
$(document).on('input', '#card-num', function() {
  let v = $(this).val().replace(/\D/g,'').slice(0,16);
  $(this).val(v.replace(/(.{4})/g,'$1 ').trim());
});

// ═══════════════════════════════════
//  INIT
// ═══════════════════════════════════
$(function() {
  buildFilters();
  renderProducts(products);
  updateCartUI();
});