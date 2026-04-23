async function loadHeader() {
  const res = await fetch('header.html');
  const html = await res.text();

  const headerRoot = document.getElementById('header');
  if (!headerRoot) return;

  headerRoot.innerHTML = html;
  initHeader();
}

function initHeader() {
  updateHeaderAuth();
  updateCartCount();
}

function updateHeaderAuth() {
  const user = JSON.parse(localStorage.getItem('user') || 'null');
  const loginBtn = document.getElementById('login-btn');
  const account = document.getElementById('account-mini');
  const name = document.getElementById('account-mini-name');

  if (!loginBtn || !account || !name) return;

  if (user) {
    loginBtn.classList.add('hidden');
    account.classList.remove('hidden');
    name.textContent = user.name || 'Пользователь';
  } else {
    loginBtn.classList.remove('hidden');
    account.classList.add('hidden');
  }
}

function updateCartCount() {
  const cart = JSON.parse(localStorage.getItem('cart') || '[]');
  const count = cart.reduce((sum, item) => sum + item.quantity, 0);

  const el = document.getElementById('cart-count');
  if (el) el.textContent = String(count);
}

window.updateHeaderAuth = updateHeaderAuth;
window.updateCartCount = updateCartCount;

loadHeader();