const API_URL = 'http://localhost:4000/api';

const localProducts = [
  {
    id: 1,
    name: 'Кепка Brand Mark',
    category: 'Аксессуары',
    price: 1490,
    sizes: 'One size',
    image: 'https://placehold.co/600x720?text=Cap',
    description: 'Базовая кепка с фирменной посадкой.'
  },
  {
    id: 2,
    name: 'Рюкзак City Pack',
    category: 'Аксессуары',
    price: 3990,
    sizes: 'One size',
    image: 'https://placehold.co/600x720?text=Backpack',
    description: 'Городской рюкзак для повседневной носки.'
  },
  {
    id: 3,
    name: 'Худи Urban Warm',
    category: 'Акционные товары',
    price: 3290,
    sizes: 'M, L, XL',
    image: 'https://placehold.co/600x720?text=Sale+Hoodie',
    description: 'Худи по специальной цене.'
  },
  {
    id: 4,
    name: 'Брюки Trail Fit',
    category: 'Брюки и Шорты',
    price: 4590,
    sizes: 'S, M, L',
    image: 'https://placehold.co/600x720?text=Pants',
    description: 'Удобные брюки для города и outdoor.'
  },
  {
    id: 5,
    name: 'Шапка North Beanie',
    category: 'Головные уборы',
    price: 1290,
    sizes: 'One size',
    image: 'https://placehold.co/600x720?text=Beanie',
    description: 'Теплая шапка для холодной погоды.'
  },
  {
    id: 6,
    name: 'Свитшот Basic Crew',
    category: 'Джемпера, свитшоты, толстовки',
    price: 3590,
    sizes: 'S, M, L, XL',
    image: 'https://placehold.co/600x720?text=Sweatshirt',
    description: 'Минималистичный свитшот на каждый день.'
  },
  {
    id: 7,
    name: 'Худи Urban Warm',
    category: 'Джемпера, свитшоты, толстовки',
    price: 4290,
    sizes: 'M, L, XL',
    image: 'https://placehold.co/600x720?text=Hoodie',
    description: 'Теплое худи свободного кроя.'
  },
  {
    id: 8,
    name: 'Жилет Urban Layer',
    category: 'Жилеты',
    price: 4990,
    sizes: 'M, L, XL',
    image: 'https://placehold.co/600x720?text=Vest',
    description: 'Легкий жилет для многослойных образов.'
  },
  {
    id: 9,
    name: 'Костюм Active North',
    category: 'Костюмы, комплекты',
    price: 6990,
    sizes: 'S, M, L, XL',
    image: 'https://placehold.co/600x720?text=Suit',
    description: 'Спортивный костюм для города и тренировок.'
  },
  {
    id: 10,
    name: 'Куртка Outdoor Line',
    category: 'Пуховики, куртки, ветровки',
    price: 8990,
    sizes: 'M, L, XL',
    image: 'https://placehold.co/600x720?text=Jacket',
    description: 'Функциональная модель для прогулок и поездок.'
  },
  {
    id: 11,
    name: 'Рубашка City Shirt',
    category: 'Рубашки',
    price: 3790,
    sizes: 'M, L, XL',
    image: 'https://placehold.co/600x720?text=Shirt',
    description: 'Легкая рубашка для повседневной носки.'
  },
  {
    id: 12,
    name: 'Футболка Basic TETIM',
    category: 'Футболки и Лонгсливы',
    price: 1990,
    sizes: 'S, M, L',
    image: 'https://placehold.co/600x720?text=T-Shirt',
    description: 'Базовая футболка из плотного хлопка.'
  }
];

let currentProduct = null;

function getProductIdFromUrl() {
  const params = new URLSearchParams(window.location.search);
  return Number(params.get('id'));
}

function formatPrice(value) {
  return `${Number(value || 0).toLocaleString('ru-RU')} ₽`;
}

function normalizeProduct(product) {
  return {
    id: Number(product.id),
    name: product.name || 'Товар',
    category: product.category || product.categoryTitle || 'Каталог',
    price: Number(product.price || 0),
    sizes: product.sizes || product.size || 'One size',
    image: product.image_url || product.image || 'https://placehold.co/600x720?text=No+Image',
    description: product.description || 'Описание товара скоро появится.'
  };
}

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
  if (!currentProduct || Number(currentProduct.id) !== Number(productId)) return;

  const cart = getCart();
  const existing = cart.find(item => Number(item.id) === Number(productId));

  if (existing) {
    existing.quantity = Number(existing.quantity) + 1;
  } else {
    cart.push({
      id: Number(currentProduct.id),
      name: currentProduct.name,
      price: Number(currentProduct.price),
      quantity: 1
    });
  }

  saveCart(cart);
  updateCartCount();
  renderCartAction();
  showToast(`Добавлено: ${currentProduct.name}`);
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
  renderCartAction();
}

function renderCartAction() {
  const block = document.getElementById('product-cart-action');
  if (!block || !currentProduct) return;

  const quantity = getCartItemQuantity(currentProduct.id);

  if (quantity > 0) {
    block.innerHTML = `
      <div class="cart-stepper product-detail-stepper">
        <button type="button" onclick="decreaseCartItem(${currentProduct.id})">−</button>
        <span>${quantity} шт.</span>
        <button type="button" onclick="increaseCartItem(${currentProduct.id})">+</button>
      </div>
    `;
    return;
  }

  block.innerHTML = `
    <button class="product-detail-cart-btn" type="button" onclick="addToCart(${currentProduct.id})">
      В корзину
    </button>
  `;
}

/* =========================
   ЗАГРУЗКА ТОВАРА
========================= */

async function loadProductsFromApi() {
  try {
    const response = await fetch(`${API_URL}/public/products`);
    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.message || 'Ошибка загрузки товаров');
    }

    return (data.products || []).map(normalizeProduct);
  } catch (error) {
    console.warn('API недоступен, используются локальные товары:', error);
    return localProducts.map(normalizeProduct);
  }
}

async function loadProduct() {
  const productId = getProductIdFromUrl();

  if (!productId) {
    showNotFound();
    return;
  }

  const products = await loadProductsFromApi();
  const product = products.find(item => Number(item.id) === Number(productId));

  if (!product) {
    showNotFound();
    return;
  }

  currentProduct = product;
  renderProduct(product);
}

function renderProduct(product) {
  document.title = `${product.name} — TETIM`;

  const imageEl = document.getElementById('product-image');
  const titleEl = document.getElementById('product-title');
  const priceEl = document.getElementById('product-price');
  const descEl = document.getElementById('product-description');
  const categoryEl = document.getElementById('product-category');
  const sizesEl = document.getElementById('product-sizes');
  const characteristicSizesEl = document.getElementById('product-characteristic-sizes');
  const breadcrumbNameEl = document.getElementById('product-breadcrumb-name');

  if (imageEl) {
    imageEl.src = product.image;
    imageEl.alt = product.name;
  }

  if (titleEl) titleEl.textContent = product.name;
  if (priceEl) priceEl.textContent = formatPrice(product.price);
  if (descEl) descEl.textContent = product.description;
  if (categoryEl) categoryEl.textContent = product.category;
  if (characteristicSizesEl) characteristicSizesEl.textContent = product.sizes;
  if (breadcrumbNameEl) breadcrumbNameEl.textContent = product.name;

  if (sizesEl) {
    const sizes = String(product.sizes || 'One size')
      .split(',')
      .map(size => size.trim())
      .filter(Boolean);

    sizesEl.innerHTML = sizes.map(size => `
      <button type="button" class="product-size-btn">${size}</button>
    `).join('');

    const firstSize = sizesEl.querySelector('.product-size-btn');
    if (firstSize) firstSize.classList.add('active');

    sizesEl.querySelectorAll('.product-size-btn').forEach(button => {
      button.addEventListener('click', () => {
        sizesEl.querySelectorAll('.product-size-btn').forEach(btn => btn.classList.remove('active'));
        button.classList.add('active');
      });
    });
  }

  renderCartAction();
}

function showNotFound() {
  const page = document.querySelector('.product-page');
  if (!page) return;

  page.innerHTML = `
    <div class="product-not-found">
      <h1>Товар не найден</h1>
      <p>Возможно, товар был удалён или ссылка указана неверно.</p>
      <a href="catalog.html" class="btn btn-dark">Вернуться в каталог</a>
    </div>
  `;
}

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
   ГЛОБАЛЬНЫЕ ФУНКЦИИ
========================= */

window.addToCart = addToCart;
window.increaseCartItem = increaseCartItem;
window.decreaseCartItem = decreaseCartItem;

/* =========================
   СТАРТ
========================= */

loadProduct();
updateCartCount();