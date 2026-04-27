const API_URL = 'http://localhost:4000/api';

let products = [];
let searchTimeout = null;

const productsEl = document.getElementById('home-products');

/* =========================
   КОРЗИНА
========================= */

function getCart() {
  return JSON.parse(localStorage.getItem('cart') || '[]');
}

function saveCart(cart) {
  localStorage.setItem('cart', JSON.stringify(cart));
}

function updateCartCount() {
  const cart = getCart();
  const count = cart.reduce((sum, item) => sum + Number(item.quantity || 0), 0);

  const cartCountEl = document.getElementById('cart-count');
  if (cartCountEl) {
    cartCountEl.textContent = String(count);
  }

  if (typeof window.updateCartCount === 'function' && window.updateCartCount !== updateCartCount) {
    window.updateCartCount();
  }
}

function getCartItemQuantity(productId) {
  const cart = getCart();
  const item = cart.find(item => Number(item.id) === Number(productId));
  return item ? Number(item.quantity) : 0;
}

function addToCart(productId) {
  const product = products.find(item => Number(item.id) === Number(productId));
  if (!product) return;

  const cart = getCart();
  const existing = cart.find(item => Number(item.id) === Number(productId));

  if (existing) {
    existing.quantity = Number(existing.quantity) + 1;
  } else {
    cart.push({
      id: Number(product.id),
      name: product.name,
      price: Number(product.price),
      quantity: 1
    });
  }

  saveCart(cart);
  updateCartCount();
  renderProducts();
  showToast(`Добавлено: ${product.name}`);
}

function increaseCartItem(productId) {
  addToCart(productId);
}

function decreaseCartItem(productId) {
  const cart = getCart();
  const existing = cart.find(item => Number(item.id) === Number(productId));

  if (!existing) return;

  existing.quantity = Number(existing.quantity) - 1;

  const updatedCart = cart.filter(item => Number(item.quantity) > 0);

  saveCart(updatedCart);
  updateCartCount();
  renderProducts();
}

function renderCartAction(productId) {
  const quantity = getCartItemQuantity(productId);

  if (quantity > 0) {
    return `
      <div class="cart-stepper">
        <button type="button" onclick="decreaseCartItem(${Number(productId)})">−</button>
        <span>${quantity} шт.</span>
        <button type="button" onclick="increaseCartItem(${Number(productId)})">+</button>
      </div>
    `;
  }

  return `
    <button class="add-cart-btn" type="button" onclick="addToCart(${Number(productId)})">
      В корзину
    </button>
  `;
}

/* =========================
   ФОРМАТ ЦЕНЫ
========================= */

function formatPrice(value) {
  return `${Number(value || 0).toLocaleString('ru-RU')} ₽`;
}

/* =========================
   ЗАГРУЗКА ТОВАРОВ
========================= */

async function loadProducts(search = '') {
  try {
    const url = new URL(`${API_URL}/public/products`);

    if (search) {
      url.searchParams.set('search', search);
    }

    const response = await fetch(url.toString());
    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.message || 'Ошибка загрузки товаров');
    }

    products = data.products || [];
    renderProducts();
  } catch (error) {
    console.error(error);

    if (productsEl) {
      productsEl.innerHTML = '<p>Не удалось загрузить товары</p>';
    }
  }
}

/* =========================
   РЕНДЕР ТОВАРОВ
========================= */

function renderProducts() {
  if (!productsEl) return;

  if (!products.length) {
    productsEl.innerHTML = '<p>Ничего не найдено</p>';
    return;
  }

  productsEl.innerHTML = products.slice(0, 8).map(product => `
    <article class="product-card">
  <a href="product.html?id=${product.id}" class="product-card-link">
    <div class="product-image-wrap">
      <img
        class="product-image"
        src="${product.image_url || 'https://placehold.co/600x720?text=No+Image'}"
        alt="${product.name || 'Товар'}"
      >
    </div>
  </a>

  <div class="product-body">
    <a href="product.html?id=${product.id}" class="product-card-link">
      <div class="product-category">${product.category || ''}</div>
      <div class="product-title">${product.name || ''}</div>
      <div class="product-desc">${product.description || ''}</div>
    </a>

    <div class="product-meta">
      <div class="product-price">${formatPrice(product.price)}</div>
      <div class="product-size">${product.sizes || ''}</div>
    </div>

    <div class="product-actions">
      ${renderCartAction(product.id)}
    </div>
  </div>
</article>
  `).join('');
}

/* =========================
   ПОИСК В ШАПКЕ
========================= */

document.addEventListener('input', (event) => {
  if (!event.target.matches('#search-input')) return;

  const value = event.target.value.trim();

  clearTimeout(searchTimeout);
  searchTimeout = setTimeout(() => {
    loadProducts(value);
  }, 300);
});

/* =========================
   TOAST
========================= */

function showToast(text) {
  const toast = document.getElementById('toast');
  if (!toast) return;

  toast.textContent = text;
  toast.classList.remove('hidden');

  setTimeout(() => {
    toast.classList.add('show');
  }, 10);

  setTimeout(() => {
    toast.classList.remove('show');
    setTimeout(() => toast.classList.add('hidden'), 300);
  }, 2000);
}

/* =========================
   СЛАЙДЕР
========================= */

function initHeroSlider() {
  const slides = document.querySelectorAll('.hero-slide');
  const dots = document.querySelectorAll('.hero-dot');
  const prevBtn = document.querySelector('.hero-arrow-prev');
  const nextBtn = document.querySelector('.hero-arrow-next');

  if (!slides.length || !dots.length) return;

  let currentIndex = 0;
  let intervalId = null;

  function showSlide(index) {
    slides.forEach((slide, i) => {
      slide.classList.toggle('active', i === index);
    });

    dots.forEach((dot, i) => {
      dot.classList.toggle('active', i === index);
    });

    currentIndex = index;
  }

  function nextSlide() {
    const nextIndex = (currentIndex + 1) % slides.length;
    showSlide(nextIndex);
  }

  function prevSlide() {
    const prevIndex = (currentIndex - 1 + slides.length) % slides.length;
    showSlide(prevIndex);
  }

  function startSlider() {
    clearInterval(intervalId);
    intervalId = setInterval(nextSlide, 3500);
  }

  dots.forEach((dot, index) => {
    dot.addEventListener('click', () => {
      showSlide(index);
      startSlider();
    });
  });

  if (nextBtn) {
    nextBtn.addEventListener('click', () => {
      nextSlide();
      startSlider();
    });
  }

  if (prevBtn) {
    prevBtn.addEventListener('click', () => {
      prevSlide();
      startSlider();
    });
  }

  showSlide(0);
  startSlider();
}

/* =========================
   ГЛОБАЛЬНЫЕ ФУНКЦИИ
========================= */

window.addToCart = addToCart;
window.increaseCartItem = increaseCartItem;
window.decreaseCartItem = decreaseCartItem;

/* =========================
   СТАРТ
========================= */

loadProducts();
updateCartCount();
initHeroSlider();<article class="product-card"></article>