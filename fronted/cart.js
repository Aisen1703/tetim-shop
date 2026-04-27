const API_URL = 'http://localhost:4000/api';

const cartItemsEl = document.getElementById('cart-items');
const cartTotalEl = document.getElementById('cart-total');
const formEl = document.getElementById('checkout-form');
const messageEl = document.getElementById('message');
const clearCartBtn = document.getElementById('clear-cart-btn');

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

function formatPrice(value) {
  return `${Number(value || 0).toLocaleString('ru-RU')} ₽`;
}

function increaseCartItem(productId) {
  const cart = getCart();
  const item = cart.find(item => Number(item.id) === Number(productId));

  if (!item) return;

  item.quantity = Number(item.quantity) + 1;

  saveCart(cart);
  renderCart();
}

function decreaseCartItem(productId) {
  const cart = getCart();
  const item = cart.find(item => Number(item.id) === Number(productId));

  if (!item) return;

  item.quantity = Number(item.quantity) - 1;

  const updatedCart = cart.filter(item => Number(item.quantity) > 0);

  saveCart(updatedCart);
  renderCart();
}

function removeFromCart(productId) {
  const updatedCart = getCart().filter(item => Number(item.id) !== Number(productId));

  saveCart(updatedCart);
  renderCart();
}

function clearCart() {
  saveCart([]);
  renderCart();
}

/* =========================
   РЕНДЕР КОРЗИНЫ
========================= */

function renderCart() {
  const cart = getCart();

  if (!cartItemsEl || !cartTotalEl) return;

  cartItemsEl.innerHTML = '';

  if (!cart.length) {
    cartItemsEl.innerHTML = '<p>Корзина пуста</p>';
    cartTotalEl.textContent = 'Итого: 0 ₽';
    updateCartCount();
    return;
  }

  cart.forEach(item => {
    const quantity = Number(item.quantity || 1);
    const price = Number(item.price || 0);
    const itemTotal = price * quantity;

    const row = document.createElement('div');
    row.className = 'cart-item';

    row.innerHTML = `
      <div>
        <div class="cart-item-name">${item.name || 'Товар'}</div>
        <div class="cart-item-meta">
          ${quantity} × ${formatPrice(price)} = ${formatPrice(itemTotal)}
        </div>
      </div>

      <div class="cart-item-actions">
        <div class="cart-stepper cart-stepper-small">
          <button type="button" class="cart-minus">−</button>
          <span>${quantity} шт.</span>
          <button type="button" class="cart-plus">+</button>
        </div>

        <button class="remove-btn" type="button">Удалить</button>
      </div>
    `;

    row.querySelector('.cart-minus').addEventListener('click', () => {
      decreaseCartItem(item.id);
    });

    row.querySelector('.cart-plus').addEventListener('click', () => {
      increaseCartItem(item.id);
    });

    row.querySelector('.remove-btn').addEventListener('click', () => {
      removeFromCart(item.id);
    });

    cartItemsEl.appendChild(row);
  });

  const total = cart.reduce((sum, item) => {
    return sum + Number(item.price || 0) * Number(item.quantity || 0);
  }, 0);

  cartTotalEl.textContent = `Итого: ${formatPrice(total)}`;
  updateCartCount();
}

/* =========================
   ОТПРАВКА ЗАКАЗА
========================= */

async function submitOrder(orderData) {
  const token = localStorage.getItem('token');

  const response = await fetch(`${API_URL}/orders`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      ...(token ? { Authorization: `Bearer ${token}` } : {})
    },
    body: JSON.stringify(orderData)
  });

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.message || 'Ошибка при отправке заказа');
  }

  return data;
}

function showMessage(text, isError = false) {
  if (!messageEl) return;

  messageEl.textContent = text;
  messageEl.classList.remove('hidden');
  messageEl.style.background = isError ? '#fde7e7' : '#e6f7eb';
}

/* =========================
   СОБЫТИЯ
========================= */

if (clearCartBtn) {
  clearCartBtn.addEventListener('click', clearCart);
}

if (formEl) {
  formEl.addEventListener('submit', async (event) => {
    event.preventDefault();

    const cart = getCart();

    if (!cart.length) {
      showMessage('Добавьте товары в корзину', true);
      return;
    }

    const order = {
      customerName: document.getElementById('customerName')?.value.trim() || '',
      phone: document.getElementById('phone')?.value.trim() || '',
      email: document.getElementById('email')?.value.trim() || '',
      comment: document.getElementById('comment')?.value.trim() || '',
      items: cart.map(item => ({
        productId: Number(item.id),
        name: item.name,
        quantity: Number(item.quantity),
        price: Number(item.price)
      }))
    };

    try {
      const result = await submitOrder(order);
      showMessage(`Заказ успешно отправлен. Сделка #${result.amocrm?.leadId || ''}`);
      formEl.reset();
      clearCart();
    } catch (error) {
      showMessage(error.message, true);
    }
  });
}

/* =========================
   ГЛОБАЛЬНЫЕ ФУНКЦИИ
========================= */

window.increaseCartItem = increaseCartItem;
window.decreaseCartItem = decreaseCartItem;
window.removeFromCart = removeFromCart;

/* =========================
   СТАРТ
========================= */

renderCart();