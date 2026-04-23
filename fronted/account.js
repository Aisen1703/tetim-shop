const API_URL = 'http://localhost:4000/api';
const token = localStorage.getItem('token');
const user = JSON.parse(localStorage.getItem('user') || 'null');

if (!token || !user) {
  window.location.href = 'index.html';
}

function $(id) {
  return document.getElementById(id);
}

function showMessage(id, text, isError = false) {
  const el = $(id);
  if (!el) return;

  el.textContent = text;
  el.classList.remove('hidden');
  el.style.background = isError ? '#fde7e7' : '#e6f7eb';
}

function fillBaseProfile() {
  const nameInput = $('profile-name');
  const emailInput = $('profile-email');
  const phoneInput = $('profile-phone');

  if (nameInput) nameInput.value = user?.name || '';
  if (emailInput) emailInput.value = user?.email || '';
  if (phoneInput) phoneInput.value = user?.phone || '';
}

function initTabs() {
  const menuButtons = document.querySelectorAll('.account-menu-link');
  const panels = document.querySelectorAll('.account-panel');

  menuButtons.forEach((button) => {
    button.addEventListener('click', () => {
      const tab = button.dataset.tab;

      menuButtons.forEach((btn) => btn.classList.remove('active'));
      panels.forEach((panel) => panel.classList.remove('active'));

      button.classList.add('active');

      const targetPanel = document.getElementById(`tab-${tab}`);
      if (targetPanel) {
        targetPanel.classList.add('active');
      }
    });
  });
}

function initAdminButton() {
  const adminBtn = $('admin-btn');
  if (!adminBtn) return;

  if (user && user.role === 'admin') {
    adminBtn.classList.remove('hidden');
    adminBtn.addEventListener('click', () => {
      window.location.href = 'admin-dashboard.html';
    });
  }
}

function initLogout() {
  const logoutBtn = $('logout-btn');
  if (!logoutBtn) return;

  logoutBtn.addEventListener('click', () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    window.location.href = 'index.html';
  });
}

function initSaveProfileButton() {
  const saveBtn = $('save-profile-btn');
  if (!saveBtn) return;

  saveBtn.addEventListener('click', () => {
    showMessage('profile-message', 'Изменения сохранены локально');
  });
}

async function loadProfile() {
  try {
    const response = await fetch(`${API_URL}/account/me`, {
      headers: {
        Authorization: `Bearer ${token}`
      }
    });

    const data = await response.json();

    if (!response.ok) return;

    if ($('profile-name')) $('profile-name').value = data.user?.name || '';
    if ($('profile-lastname')) $('profile-lastname').value = data.user?.lastname || '';
    if ($('profile-email')) $('profile-email').value = data.user?.email || '';
    if ($('profile-phone')) $('profile-phone').value = data.user?.phone || '';
    if ($('profile-birthday')) $('profile-birthday').value = data.user?.birthday || '';
    if ($('profile-city')) $('profile-city').value = data.user?.city || '';
    if ($('profile-street')) $('profile-street').value = data.user?.street || '';
    if ($('profile-house')) $('profile-house').value = data.user?.house || '';
    if ($('profile-flat')) $('profile-flat').value = data.user?.flat || '';

    if (data.user?.gender) {
      const genderInput = document.querySelector(`input[name="gender"][value="${data.user.gender}"]`);
      if (genderInput) genderInput.checked = true;
    }
  } catch (error) {
    console.error('Ошибка загрузки профиля:', error);
  }
}

async function loadOrders() {
  const block = $('orders-block');
  if (!block) return;

  try {
    const response = await fetch(`${API_URL}/account/orders`, {
      headers: {
        Authorization: `Bearer ${token}`
      }
    });

    const data = await response.json();

    if (!response.ok) {
      block.innerHTML = '<div class="empty-box">Не удалось загрузить заказы</div>';
      return;
    }

    if (!data.orders || !data.orders.length) {
      block.innerHTML = '<div class="empty-box">Заказов пока нет</div>';
      return;
    }

    block.innerHTML = data.orders.map((order) => `
      <div class="order-row">
        <div>
          <div class="order-row-title">Заказ #${order.id}</div>
          <div class="order-row-meta">Статус: ${order.status}</div>
          <div class="order-row-meta">${order.created_at ? new Date(order.created_at).toLocaleString('ru-RU') : ''}</div>
        </div>
        <div class="order-row-price">${Number(order.total_amount).toLocaleString('ru-RU')} ₽</div>
      </div>
    `).join('');
  } catch (error) {
    console.error('Ошибка загрузки заказов:', error);
    block.innerHTML = '<div class="empty-box">Ошибка загрузки заказов</div>';
  }
}

document.addEventListener('DOMContentLoaded', () => {
  fillBaseProfile();
  initTabs();
  initAdminButton();
  initLogout();
  initSaveProfileButton();
  loadProfile();
  loadOrders();
});