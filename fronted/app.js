const API_URL = 'http://localhost:4000/api';

let products = [];

const productsEl = document.getElementById('home-products');
const cartCountEl = document.getElementById('cart-count');
const searchInput = document.getElementById('search-input');

let searchTimeout = null;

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
  const count = cart.reduce((sum, item) => sum + item.quantity, 0);
  if (cartCountEl) cartCountEl.textContent = String(count);
}

/* =========================
   ФОРМАТ ЦЕНЫ
========================= */

function formatPrice(value) {
  return `${Number(value).toLocaleString('ru-RU')} ₽`;
}

/* =========================
   ДОБАВИТЬ В КОРЗИНУ
========================= */

function addToCart(productId) {
  const product = products.find(item => Number(item.id) === Number(productId));
  if (!product) return;

  const cart = getCart();
  const existing = cart.find(item => Number(item.id) === Number(productId));

  if (existing) {
    existing.quantity += 1;
  } else {
    cart.push({
      id: product.id,
      name: product.name,
      price: Number(product.price),
      quantity: 1
    });
  }

  saveCart(cart);
  updateCartCount();
  showToast(`Добавлено: ${product.name}`);
}

/* =========================
   ЗАГРУЗКА ТОВАРОВ (С ПОИСКОМ)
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
      <div class="product-image-wrap">
        <img class="product-image" src="${product.image_url || 'https://placehold.co/600x720?text=No+Image'}" alt="${product.name}">
      </div>
      <div class="product-body">
        <div class="product-category">${product.category || ''}</div>
        <div class="product-title">${product.name}</div>
        <div class="product-desc">${product.description || ''}</div>
        <div class="product-meta">
          <div class="product-price">${formatPrice(product.price)}</div>
          <div class="product-size">${product.sizes || ''}</div>
        </div>
        <div class="product-actions">
          <button onclick="addToCart(${product.id})">В корзину</button>
        </div>
      </div>
    </article>
  `).join('');
}

/* =========================
   ПОИСК
========================= */

if (searchInput) {
  searchInput.addEventListener('input', (e) => {
    const value = e.target.value.trim();

    clearTimeout(searchTimeout);
    searchTimeout = setTimeout(() => {
      loadProducts(value);
    }, 300);
  });
}

/* =========================
   TOAST (УВЕДОМЛЕНИЕ)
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
   АВТОРИЗАЦИЯ В ШАПКЕ
========================= */

function updateHeaderAuth() {
  const user = JSON.parse(localStorage.getItem('user') || 'null');
  const loginBtn = document.getElementById('login-btn');
  const accountMini = document.getElementById('account-mini');
  const accountMiniName = document.getElementById('account-mini-name');

  if (!loginBtn || !accountMini) return;

  if (user) {
    loginBtn.classList.add('hidden');
    accountMini.classList.remove('hidden');
    accountMiniName.textContent = user.name || 'Пользователь';
  } else {
    loginBtn.classList.remove('hidden');
    accountMini.classList.add('hidden');
  }
}

/* =========================
   ИНИЦИАЛИЗАЦИЯ
========================= */

window.addToCart = addToCart;

loadProducts();
updateCartCount();
updateHeaderAuth();
function initHeroSlider() {
  const slides = document.querySelectorAll('.hero-slide');
  const dots = document.querySelectorAll('.hero-dot');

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

  function startSlider() {
    intervalId = setInterval(nextSlide, 3500);
  }

  function resetSlider() {
    clearInterval(intervalId);
    startSlider();
  }

  dots.forEach((dot, index) => {
    dot.addEventListener('click', () => {
      showSlide(index);
      resetSlider();
    });
  });

  showSlide(0);
  startSlider();
}


initHeroSlider();