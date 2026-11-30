/* ============================================
   ANTIK APTEKA - JavaScript (Savat + Umumiy)
   ============================================ */

// Mahsulotlar ma'lumotlari
const products = [
  {
    id: 1,
    name: "O'simlik choyi - Damlama",
    category: "O'simlik dorilar",
    price: 45000,
    image: "https://images.unsplash.com/photo-1564890369478-c89ca6d9cde9?w=400&q=80",
    desc: "Tabiiy o'simliklardan tayyorlangan damlama. Immunitetni mustahkamlaydi.",
    badge: "Yangi"
  },
  {
    id: 2,
    name: "Vitamin C kompleks",
    category: "Vitaminlar",
    price: 78000,
    image: "https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?w=400&q=80",
    desc: "Yuqori sifatli C vitamini. Kundalik himoya uchun.",
    badge: null
  },
  {
    id: 3,
    name: "Og'riq qoldiruvchi gel",
    category: "Og'riq qoldiruvchilar",
    price: 52000,
    image: "https://images.unsplash.com/photo-1587854692152-cbe660dbde88?w=400&q=80",
    desc: "Mushak va bo'g'im og'riqlarini tezda yengillashtiradi.",
    badge: "Mashhur"
  },
  {
    id: 4,
    name: "Lavanda yog'i",
    category: "Teri parvarishi",
    price: 95000,
    image: "https://images.unsplash.com/photo-1608571423902-eed4a5ad8108?w=400&q=80",
    desc: "Tabiiy lavanda efir yog'i. Tinchlantiruvchi ta'sir.",
    badge: null
  },
  {
    id: 5,
    name: "Asal + Propolis sharbati",
    category: "O'simlik dorilar",
    price: 110000,
    image: "https://images.unsplash.com/photo-1587049352846-4a222e784d38?w=400&q=80",
    desc: "Tabiiy asal va propolis. Tomoq va immunitet uchun.",
    badge: "Premium"
  },
  {
    id: 6,
    name: "Omega-3 kapsula",
    category: "Vitaminlar",
    price: 135000,
    image: "https://images.unsplash.com/photo-1550572017-edd951b55104?w=400&q=80",
    desc: "Yurak va miya salomatligi uchun muhim yog' kislotalari.",
    badge: null
  },
  {
    id: 7,
    name: "Issiq kompress plasti",
    category: "Og'riq qoldiruvchilar",
    price: 38000,
    image: "https://images.unsplash.com/photo-1631549916768-4119b2e5f926?w=400&q=80",
    desc: "Bel va bo'yin og'riqlari uchun issiq kompress.",
    badge: null
  },
  {
    id: 8,
    name: "Gul yog'i kremi",
    category: "Teri parvarishi",
    price: 89000,
    image: "https://images.unsplash.com/photo-1556228720-195a672e8a03?w=400&q=80",
    desc: "Namlovchi va tiklovchi krem. Barcha teri turlari uchun.",
    badge: "Yangi"
  },
  {
    id: 9,
    name: "Yalpiz damlamasi",
    category: "O'simlik dorilar",
    price: 42000,
    image: "https://images.unsplash.com/photo-1597318181409-cf64d0b5d8a2?w=400&q=80",
    desc: "Ovqat hazm qilishni yaxshilaydi, tinchlantiradi.",
    badge: null
  },
  {
    id: 10,
    name: "Multivitamin kompleksi",
    category: "Vitaminlar",
    price: 98000,
    image: "https://images.unsplash.com/photo-1471864190281-a93a3070b6de?w=400&q=80",
    desc: "Kunlik vitamin va minerallar to'plami.",
    badge: "Mashhur"
  },
  {
    id: 11,
    name: "Mentol balzam",
    category: "Og'riq qoldiruvchilar",
    price: 35000,
    image: "https://images.unsplash.com/photo-1607619056574-7b8d3ee536b2?w=400&q=80",
    desc: "Sovuqni yengillashtiruvchi va og'riqni kamaytiruvchi balzam.",
    badge: null
  },
  {
    id: 12,
    name: "Atirgul suvi",
    category: "Teri parvarishi",
    price: 65000,
    image: "https://images.unsplash.com/photo-1596755389378-c31d21fd1273?w=400&q=80",
    desc: "Tabiiy atirgul suvi. Teri tonusi va yangilanishi uchun.",
    badge: null
  }
];

// ===== SAVAT FUNKSIYALARI =====

function getCart() {
  try {
    return JSON.parse(localStorage.getItem('antikAptekaCart')) || [];
  } catch {
    return [];
  }
}

function saveCart(cart) {
  localStorage.setItem('antikAptekaCart', JSON.stringify(cart));
  updateCartCount();
}

function addToCart(productId) {
  const product = products.find(p => p.id === productId);
  if (!product) return;

  let cart = getCart();
  const existing = cart.find(item => item.id === productId);

  if (existing) {
    existing.qty += 1;
  } else {
    cart.push({
      id: product.id,
      name: product.name,
      price: product.price,
      image: product.image,
      category: product.category,
      qty: 1
    });
  }

  saveCart(cart);
  showToast(`"${product.name}" savatga qo'shildi`);
}

function removeFromCart(productId) {
  let cart = getCart().filter(item => item.id !== productId);
  saveCart(cart);
  renderCartPage();
  showToast('Mahsulot savatdan olib tashlandi');
}

function updateQty(productId, change) {
  let cart = getCart();
  const item = cart.find(i => i.id === productId);
  if (!item) return;

  item.qty += change;
  if (item.qty < 1) {
    cart = cart.filter(i => i.id !== productId);
  }

  saveCart(cart);
  renderCartPage();
}

function getCartTotal() {
  return getCart().reduce((sum, item) => sum + item.price * item.qty, 0);
}

function getCartCount() {
  return getCart().reduce((sum, item) => sum + item.qty, 0);
}

function updateCartCount() {
  const countEls = document.querySelectorAll('.cart-count');
  const count = getCartCount();
  countEls.forEach(el => {
    el.textContent = count;
    el.style.display = count > 0 ? 'flex' : 'none';
  });
}

function formatPrice(price) {
  return new Intl.NumberFormat('uz-UZ').format(price) + " so'm";
}

// ===== TOAST =====
function showToast(message) {
  let toast = document.querySelector('.toast');
  if (!toast) {
    toast = document.createElement('div');
    toast.className = 'toast';
    document.body.appendChild(toast);
  }
  toast.textContent = message;
  toast.classList.add('show');
  setTimeout(() => toast.classList.remove('show'), 2800);
}

// ===== MAHSULOTLARNI CHIZISH =====
function renderProducts(containerId, limit = null) {
  const container = document.getElementById(containerId);
  if (!container) return;

  let list = limit ? products.slice(0, limit) : products;

  container.innerHTML = list.map(p => `
    <div class="product-card">
      <div class="product-img">
        <img src="${p.image}" alt="${p.name}" loading="lazy">
        ${p.badge ? `<span class="product-badge">${p.badge}</span>` : ''}
      </div>
      <div class="product-info">
        <div class="product-category">${p.category}</div>
        <h3>${p.name}</h3>
        <p class="product-desc">${p.desc}</p>
        <div class="product-footer">
          <div class="product-price">${formatPrice(p.price)}</div>
          <button class="add-to-cart" onclick="addToCart(${p.id})">Savatga +</button>
        </div>
      </div>
    </div>
  `).join('');
}

// ===== SAVAT SAHIFASI =====
function renderCartPage() {
  const cartBody = document.getElementById('cart-body');
  const cartEmpty = document.getElementById('cart-empty');
  const cartContent = document.getElementById('cart-content');
  const summaryTotal = document.getElementById('summary-total');
  const summarySubtotal = document.getElementById('summary-subtotal');
  const summaryCount = document.getElementById('summary-count');

  if (!cartBody) return;

  const cart = getCart();

  if (cart.length === 0) {
    if (cartEmpty) cartEmpty.style.display = 'block';
    if (cartContent) cartContent.style.display = 'none';
    return;
  }

  if (cartEmpty) cartEmpty.style.display = 'none';
  if (cartContent) cartContent.style.display = 'block';

  cartBody.innerHTML = cart.map(item => `
    <tr>
      <td data-label="Mahsulot">
        <div class="cart-product">
          <img src="${item.image}" alt="${item.name}">
          <div class="cart-product-info">
            <h4>${item.name}</h4>
            <span>${item.category}</span>
          </div>
        </div>
      </td>
      <td data-label="Narx" class="cart-item-price">${formatPrice(item.price)}</td>
      <td data-label="Miqdor">
        <div class="qty-control">
          <button class="qty-btn" onclick="updateQty(${item.id}, -1)">−</button>
          <div class="qty-value">${item.qty}</div>
          <button class="qty-btn" onclick="updateQty(${item.id}, 1)">+</button>
        </div>
      </td>
      <td data-label="Jami" class="cart-item-total">${formatPrice(item.price * item.qty)}</td>
      <td data-label="">
        <button class="btn btn-danger" onclick="removeFromCart(${item.id})">O'chirish</button>
      </td>
    </tr>
  `).join('');

  const total = getCartTotal();
  const count = getCartCount();

  if (summarySubtotal) summarySubtotal.textContent = formatPrice(total);
  if (summaryTotal) summaryTotal.textContent = formatPrice(total);
  if (summaryCount) summaryCount.textContent = count + ' ta mahsulot';
}

// ===== CHECKOUT SAHIFASI =====
function renderCheckoutSummary() {
  const orderItems = document.getElementById('order-items');
  const orderSubtotal = document.getElementById('order-subtotal');
  const orderTotal = document.getElementById('order-total');

  if (!orderItems) return;

  const cart = getCart();

  if (cart.length === 0) {
    orderItems.innerHTML = '<p style="color:var(--text-muted);padding:20px 0;">Savat bo\'sh. <a href="index.html" style="color:var(--gold);">Mahsulotlar sahifasiga o\'ting</a></p>';
    if (orderSubtotal) orderSubtotal.textContent = "0 so'm";
    if (orderTotal) orderTotal.textContent = "0 so'm";
    return;
  }

  orderItems.innerHTML = cart.map(item => `
    <div class="order-item">
      <span class="order-item-name">${item.name}</span>
      <span class="order-item-qty">×${item.qty}</span>
      <span class="order-item-price">${formatPrice(item.price * item.qty)}</span>
    </div>
  `).join('');

  const total = getCartTotal();
  if (orderSubtotal) orderSubtotal.textContent = formatPrice(total);
  if (orderTotal) orderTotal.textContent = formatPrice(total);
}

function placeOrder(e) {
  e.preventDefault();

  const cart = getCart();
  if (cart.length === 0) {
    showToast('Savat bo\'sh! Avval mahsulot qo\'shing.');
    return;
  }

  const name = document.getElementById('customer-name').value.trim();
  const phone = document.getElementById('customer-phone').value.trim();
  const address = document.getElementById('customer-address').value.trim();

  if (!name || !phone || !address) {
    showToast('Iltimos, barcha majburiy maydonlarni to\'ldiring.');
    return;
  }

  // Buyurtmani "saqlash" (demo)
  const order = {
    id: 'ORD-' + Date.now(),
    customer: { name, phone, address },
    items: cart,
    total: getCartTotal(),
    payment: document.querySelector('input[name="payment"]:checked')?.value || 'cash',
    date: new Date().toISOString()
  };

  console.log('Buyurtma qabul qilindi:', order);

  // Savatni tozalash
  localStorage.removeItem('antikAptekaCart');
  updateCartCount();

  // Muvaffaqiyat oynasini ko'rsatish
  const overlay = document.getElementById('success-overlay');
  if (overlay) {
    document.getElementById('order-id-display').textContent = order.id;
    overlay.classList.add('show');
  }
}

// ===== MOBIL MENU =====
function initMobileMenu() {
  const toggle = document.querySelector('.mobile-toggle');
  const menu = document.querySelector('.nav-menu');

  if (toggle && menu) {
    toggle.addEventListener('click', () => {
      menu.classList.toggle('open');
      toggle.textContent = menu.classList.contains('open') ? '✕' : '☰';
    });

    // Menyuni yopish (link bosilganda)
    menu.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => {
        menu.classList.remove('open');
        toggle.textContent = '☰';
      });
    });
  }
}

// ===== PAYMENT OPTION SELECT =====
function initPaymentOptions() {
  document.querySelectorAll('.payment-option').forEach(opt => {
    opt.addEventListener('click', function() {
      document.querySelectorAll('.payment-option').forEach(o => o.classList.remove('selected'));
      this.classList.add('selected');
      this.querySelector('input').checked = true;
    });
  });
}

// ===== SAHIFA YUKLANGANDA =====
document.addEventListener('DOMContentLoaded', () => {
  updateCartCount();
  initMobileMenu();

  // Bosh sahifa - tanlangan mahsulotlar
  if (document.getElementById('featured-products')) {
    renderProducts('featured-products', 8);
  }

  // Barcha mahsulotlar
  if (document.getElementById('all-products')) {
    renderProducts('all-products');
  }

  // Savat sahifasi
  if (document.getElementById('cart-body')) {
    renderCartPage();
  }

  // Checkout sahifasi
  if (document.getElementById('order-items')) {
    renderCheckoutSummary();
    initPaymentOptions();

    const form = document.getElementById('checkout-form');
    if (form) {
      form.addEventListener('submit', placeOrder);
    }
  }
});