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

const categoryButtons = document.querySelectorAll('.tree-category');
const titleEl = document.getElementById('catalog-title');
const subtitleEl = document.getElementById('catalog-subtitle');
const subcategoryBlock = document.getElementById('subcategory-block');
const productsEl = document.getElementById('catalog-products');
const searchInput = document.getElementById('search-input');
const cartCountEl = document.getElementById('cart-count');

function getCart() {
  return JSON.parse(localStorage.getItem('cart') || '[]');
}

function saveCart(cart) {
  localStorage.setItem('cart', JSON.stringify(cart));
}

function updateCartCount() {
  const cart = getCart();
  const count = cart.reduce((sum, item) => sum + item.quantity, 0);
  cartCountEl.textContent = String(count);
}

function formatPrice(value) {
  return `${Number(value).toLocaleString('ru-RU')} ₽`;
}

function addToCart(productId) {
  const allProducts = Object.values(catalogData).flatMap(section => section.products);
  const product = allProducts.find(item => item.id === productId);
  if (!product) return;

  const cart = getCart();
  const existing = cart.find(item => item.id === productId);

  if (existing) {
    existing.quantity += 1;
  } else {
    cart.push({
      id: product.id,
      name: product.name,
      price: product.price,
      quantity: 1
    });
  }

  saveCart(cart);
  updateCartCount();
  showToast(`Добавлено: ${product.name}`);
}

function renderCategory(categoryKey) {
  const data = catalogData[categoryKey];
  if (!data) return;

  titleEl.textContent = data.title;
  subtitleEl.textContent = data.subtitle;

  subcategoryBlock.innerHTML = data.subcategories.map(item => `
    <div class="subcategory-mini-card">${item}</div>
  `).join('');

  productsEl.innerHTML = data.products.map(product => `
    <article class="product-card">
      <div class="product-image-wrap">
        <img class="product-image" src="${product.image}" alt="${product.name}">
      </div>
      <div class="product-body">
        <div class="product-category">${data.title}</div>
        <div class="product-title">${product.name}</div>
        <div class="product-desc">${product.description}</div>
        <div class="product-meta">
          <div class="product-price">${formatPrice(product.price)}</div>
          <div class="product-size">${product.sizes}</div>
        </div>
        <div class="product-actions">
          <button onclick="addToCart(${product.id})">В корзину</button>
        </div>
      </div>
    </article>
  `).join('');
}

categoryButtons.forEach(button => {
  button.addEventListener('click', () => {
    categoryButtons.forEach(btn => btn.classList.remove('active'));
    button.classList.add('active');
    currentCategory = button.dataset.category;
    renderCategory(currentCategory);
  });
});

searchInput.addEventListener('input', (e) => {
  const q = e.target.value.trim().toLowerCase();

  // собираем ВСЕ товары
  const allProducts = Object.values(catalogData)
    .flatMap(section => section.products);

  // фильтр
  const filtered = allProducts.filter(product =>
    product.name.toLowerCase().includes(q) ||
    product.description.toLowerCase().includes(q)
  );

  // рендер
  productsEl.innerHTML = filtered.map(product => `
    <article class="product-card">
      <div class="product-image-wrap">
        <img class="product-image" src="${product.image}" alt="${product.name}">
      </div>
      <div class="product-body">
        <div class="product-title">${product.name}</div>
        <div class="product-desc">${product.description}</div>
        <div class="product-meta">
          <div class="product-price">${formatPrice(product.price)}</div>
          <div class="product-size">${product.sizes}</div>
        </div>
        <div class="product-actions">
          <button onclick="addToCart(${product.id})">В корзину</button>
        </div>
      </div>
    </article>
  `).join('');

  if (!filtered.length) {
    productsEl.innerHTML = '<p>Ничего не найдено</p>';
  }
});

window.addToCart = addToCart;

renderCategory(currentCategory);
updateCartCount();

function showToast(text) {
  const toast = document.getElementById('toast');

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