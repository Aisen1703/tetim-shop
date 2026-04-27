const catalogData = {
  accessories: {
    title: 'Аксессуары',
    subtitle: 'Подкатегории раздела',
    subcategories: [
      'Сумки',
      'Рюкзаки',
      'Кепки',
      'Шапки',
      'Носки',
      'Ремни'
    ],
    products: [
      {
        id: 1,
        name: 'Кепка Brand Mark',
        price: 1490,
        sizes: 'One size',
        image: 'https://placehold.co/600x720?text=Cap',
        description: 'Базовая кепка с фирменной посадкой.'
      },
      {
        id: 2,
        name: 'Рюкзак City Pack',
        price: 3990,
        sizes: 'One size',
        image: 'https://placehold.co/600x720?text=Backpack',
        description: 'Городской рюкзак для повседневной носки.'
      }
    ]
  },

  sale: {
    title: 'Акционные товары',
    subtitle: 'Товары со скидкой',
    subcategories: [
      'Сезонная распродажа',
      'Последние размеры',
      'Спецпредложения'
    ],
    products: [
      {
        id: 3,
        name: 'Худи Urban Warm',
        price: 3290,
        sizes: 'M, L, XL',
        image: 'https://placehold.co/600x720?text=Sale+Hoodie',
        description: 'Худи по специальной цене.'
      }
    ]
  },

  pants: {
    title: 'Брюки и Шорты',
    subtitle: 'Основные позиции раздела',
    subcategories: [
      'Брюки',
      'Шорты',
      'Джоггеры',
      'Карго'
    ],
    products: [
      {
        id: 4,
        name: 'Брюки Trail Fit',
        price: 4590,
        sizes: 'S, M, L',
        image: 'https://placehold.co/600x720?text=Pants',
        description: 'Удобные брюки для города и outdoor.'
      }
    ]
  },

  hats: {
    title: 'Головные уборы',
    subtitle: 'Подкатегории раздела',
    subcategories: [
      'Кепки',
      'Шапки',
      'Панамы'
    ],
    products: [
      {
        id: 5,
        name: 'Шапка North Beanie',
        price: 1290,
        sizes: 'One size',
        image: 'https://placehold.co/600x720?text=Beanie',
        description: 'Теплая шапка для холодной погоды.'
      }
    ]
  },

  hoodies: {
    title: 'Джемпера, свитшоты, толстовки',
    subtitle: 'Подкатегории раздела',
    subcategories: [
      'Свитшоты',
      'Толстовки',
      'Худи',
      'Флисовые модели'
    ],
    products: [
      {
        id: 6,
        name: 'Свитшот Basic Crew',
        price: 3590,
        sizes: 'S, M, L, XL',
        image: 'https://placehold.co/600x720?text=Sweatshirt',
        description: 'Минималистичный свитшот на каждый день.'
      },
      {
        id: 7,
        name: 'Худи Urban Warm',
        price: 4290,
        sizes: 'M, L, XL',
        image: 'https://placehold.co/600x720?text=Hoodie',
        description: 'Теплое худи свободного кроя.'
      }
    ]
  },

  vests: {
    title: 'Жилеты',
    subtitle: 'Подкатегории раздела',
    subcategories: [
      'Утепленные жилеты',
      'Спортивные жилеты',
      'Легкие жилеты'
    ],
    products: [
      {
        id: 8,
        name: 'Жилет Urban Layer',
        price: 4990,
        sizes: 'M, L, XL',
        image: 'https://placehold.co/600x720?text=Vest',
        description: 'Легкий жилет для многослойных образов.'
      }
    ]
  },

  suits: {
    title: 'Костюмы, комплекты',
    subtitle: 'Подкатегории раздела',
    subcategories: [
      'Спортивные костюмы',
      'Комплекты для команд',
      'Повседневные комплекты'
    ],
    products: [
      {
        id: 9,
        name: 'Костюм Active North',
        price: 6990,
        sizes: 'S, M, L, XL',
        image: 'https://placehold.co/600x720?text=Suit',
        description: 'Спортивный костюм для города и тренировок.'
      }
    ]
  },

  jackets: {
    title: 'Пуховики, куртки, ветровки',
    subtitle: 'Подкатегории раздела',
    subcategories: [
      'Пуховики',
      'Куртки',
      'Ветровки',
      'Демисезонные модели'
    ],
    products: [
      {
        id: 10,
        name: 'Куртка Outdoor Line',
        price: 8990,
        sizes: 'M, L, XL',
        image: 'https://placehold.co/600x720?text=Jacket',
        description: 'Функциональная модель для прогулок и поездок.'
      }
    ]
  },

  shirts: {
    title: 'Рубашки',
    subtitle: 'Подкатегории раздела',
    subcategories: [
      'Повседневные рубашки',
      'Оверсайз модели',
      'Фланель'
    ],
    products: [
      {
        id: 11,
        name: 'Рубашка City Shirt',
        price: 3790,
        sizes: 'M, L, XL',
        image: 'https://placehold.co/600x720?text=Shirt',
        description: 'Легкая рубашка для повседневной носки.'
      }
    ]
  },

  tshirts: {
    title: 'Футболки и Лонгсливы',
    subtitle: 'Подкатегории раздела',
    subcategories: [
      'Футболки',
      'Лонгсливы',
      'Базовые модели',
      'Оверсайз'
    ],
    products: [
      {
        id: 12,
        name: 'Футболка Basic TETIM',
        price: 1990,
        sizes: 'S, M, L',
        image: 'https://placehold.co/600x720?text=T-Shirt',
        description: 'Базовая футболка из плотного хлопка.'
      }
    ]
  }
};

let currentCategory = 'accessories';
let currentSearchQuery = '';

const categoryButtons = document.querySelectorAll('.tree-category');
const titleEl = document.getElementById('catalog-title');
const subtitleEl = document.getElementById('catalog-subtitle');
const subcategoryBlock = document.getElementById('subcategory-block');
const productsEl = document.getElementById('catalog-products');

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

function getAllProducts() {
  return Object.values(catalogData).flatMap(section =>
    section.products.map(product => ({
      ...product,
      categoryTitle: section.title
    }))
  );
}

function getCartItemQuantity(productId) {
  const cart = getCart();
  const item = cart.find(item => Number(item.id) === Number(productId));
  return item ? Number(item.quantity) : 0;
}

function addToCart(productId) {
  const product = getAllProducts().find(item => Number(item.id) === Number(productId));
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
  renderCurrentView();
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
  renderCurrentView();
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
   РЕНДЕР
========================= */

function renderProductCards(products, categoryTitle = '') {
  if (!productsEl) return;

  if (!products.length) {
    productsEl.innerHTML = '<p>Ничего не найдено</p>';
    return;
  }

  productsEl.innerHTML = products.map(product => `
    <article class="product-card">
  <a href="product.html?id=${product.id}" class="product-card-link">
    <div class="product-image-wrap">
      <img
        class="product-image"
        src="${product.image || 'https://placehold.co/600x720?text=No+Image'}"
        alt="${product.name || 'Товар'}"
      >
    </div>
  </a>

  <div class="product-body">
    <a href="product.html?id=${product.id}" class="product-card-link">
      <div class="product-category">${product.categoryTitle || categoryTitle || ''}</div>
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

function renderCategory(categoryKey) {
  const data = catalogData[categoryKey];
  if (!data) return;

  currentCategory = categoryKey;
  currentSearchQuery = '';

  if (titleEl) titleEl.textContent = data.title;
  if (subtitleEl) subtitleEl.textContent = data.subtitle;

  if (subcategoryBlock) {
    subcategoryBlock.innerHTML = data.subcategories.map(item => `
      <div class="subcategory-mini-card">${item}</div>
    `).join('');
  }

  renderProductCards(data.products, data.title);
}

function renderSearch(query) {
  currentSearchQuery = query;

  const normalizedQuery = query.trim().toLowerCase();

  if (!normalizedQuery) {
    renderCategory(currentCategory);
    return;
  }

  if (titleEl) titleEl.textContent = 'Поиск';
  if (subtitleEl) subtitleEl.textContent = `Результаты по запросу: ${query}`;

  if (subcategoryBlock) {
    subcategoryBlock.innerHTML = '';
  }

  const filteredProducts = getAllProducts().filter(product => {
    const name = String(product.name || '').toLowerCase();
    const description = String(product.description || '').toLowerCase();
    const category = String(product.categoryTitle || '').toLowerCase();

    return (
      name.includes(normalizedQuery) ||
      description.includes(normalizedQuery) ||
      category.includes(normalizedQuery)
    );
  });

  renderProductCards(filteredProducts);
}

function renderCurrentView() {
  if (currentSearchQuery) {
    renderSearch(currentSearchQuery);
  } else {
    const data = catalogData[currentCategory];
    if (!data) return;
    renderProductCards(data.products, data.title);
  }
}

/* =========================
   КАТЕГОРИИ
========================= */

categoryButtons.forEach(button => {
  button.addEventListener('click', () => {
    categoryButtons.forEach(btn => btn.classList.remove('active'));
    button.classList.add('active');

    const category = button.dataset.category;
    renderCategory(category);
  });
});

/* =========================
   ПОИСК В ШАПКЕ
========================= */

document.addEventListener('input', (event) => {
  if (!event.target.matches('#search-input')) return;

  const query = event.target.value.trim();
  renderSearch(query);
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
   ГЛОБАЛЬНЫЕ ФУНКЦИИ
========================= */

window.addToCart = addToCart;
window.increaseCartItem = increaseCartItem;
window.decreaseCartItem = decreaseCartItem;

/* =========================
   СТАРТ
========================= */

renderCategory(currentCategory);
updateCartCount();