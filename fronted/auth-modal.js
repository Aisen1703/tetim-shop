const API_URL = 'http://localhost:4000/api';

function initAuthModal() {
  const overlay = document.getElementById('auth-overlay');
  const closeBtn = document.getElementById('auth-close-btn');

  const loginTabBtn = document.getElementById('tab-login-btn');
  const registerTabBtn = document.getElementById('tab-register-btn');

  const loginForm = document.getElementById('login-form');
  const registerForm = document.getElementById('register-form');

  const authTitle = document.getElementById('auth-title');
  const authSubtitle = document.getElementById('auth-subtitle');
  const authMessage = document.getElementById('auth-message');

  if (!overlay || !loginForm || !registerForm) return;

  function openAuthModal(mode = 'login') {
    overlay.classList.remove('hidden');
    document.body.classList.add('modal-open');
    switchAuthMode(mode);
  }

  function closeAuthModal() {
    overlay.classList.add('hidden');
    document.body.classList.remove('modal-open');
    hideAuthMessage();
  }

  function showAuthMessage(text, isError = false) {
    if (!authMessage) return;
    authMessage.textContent = text;
    authMessage.classList.remove('hidden');
    authMessage.classList.toggle('error', isError);
  }

  function hideAuthMessage() {
    if (!authMessage) return;
    authMessage.textContent = '';
    authMessage.classList.add('hidden');
    authMessage.classList.remove('error');
  }

  function switchAuthMode(mode) {
    hideAuthMessage();

    if (mode === 'login') {
      loginTabBtn?.classList.add('active');
      registerTabBtn?.classList.remove('active');

      loginForm.classList.remove('hidden');
      registerForm.classList.add('hidden');

      if (authTitle) authTitle.textContent = 'Вход или регистрация';
      if (authSubtitle) {
        authSubtitle.textContent = 'Войдите в аккаунт, чтобы быстрее оформлять заказы и видеть историю покупок';
      }
    } else {
      registerTabBtn?.classList.add('active');
      loginTabBtn?.classList.remove('active');

      registerForm.classList.remove('hidden');
      loginForm.classList.add('hidden');

      if (authTitle) authTitle.textContent = 'Регистрация';
      if (authSubtitle) {
        authSubtitle.textContent = 'Создайте аккаунт для заказов, кабинета и персональных предложений';
      }
    }
  }

  function saveAuth(data) {
    localStorage.setItem('token', data.token);
    localStorage.setItem('user', JSON.stringify(data.user));
  }

  document.addEventListener('click', (e) => {
    const openBtn = e.target.closest('#open-auth-btn, .open-auth-trigger, #login-btn');
    if (openBtn) {
      e.preventDefault();
      openAuthModal('login');
      return;
    }

    const closeButton = e.target.closest('#auth-close-btn');
    if (closeButton) {
      e.preventDefault();
      closeAuthModal();
      return;
    }

    if (e.target === overlay) {
      closeAuthModal();
    }
  });

  loginTabBtn?.addEventListener('click', () => switchAuthMode('login'));
  registerTabBtn?.addEventListener('click', () => switchAuthMode('register'));

  loginForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    hideAuthMessage();

    const payload = {
      email: document.getElementById('login-email').value.trim(),
      password: document.getElementById('login-password').value.trim()
    };

    try {
      const response = await fetch(`${API_URL}/auth/login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || 'Ошибка входа');
      }

      saveAuth(data);
      showAuthMessage('Успешный вход');

      if (typeof window.updateHeaderAuth === 'function') {
        window.updateHeaderAuth();
      }

      setTimeout(() => {
        closeAuthModal();
        window.location.href = data.user.role === 'admin'
          ? 'admin-dashboard.html'
          : 'account.html';
      }, 500);
    } catch (error) {
      showAuthMessage(error.message, true);
    }
  });

  registerForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    hideAuthMessage();

    const payload = {
      name: document.getElementById('register-name').value.trim(),
      email: document.getElementById('register-email').value.trim(),
      phone: document.getElementById('register-phone').value.trim(),
      password: document.getElementById('register-password').value.trim()
    };

    try {
      const response = await fetch(`${API_URL}/auth/register`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || 'Ошибка регистрации');
      }

      showAuthMessage('Аккаунт создан. Теперь войдите.');
      registerForm.reset();

      setTimeout(() => {
        switchAuthMode('login');
      }, 700);
    } catch (error) {
      showAuthMessage(error.message, true);
    }
  });

  window.openAuthModal = openAuthModal;
  window.closeAuthModal = closeAuthModal;
}