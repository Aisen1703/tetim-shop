async function loadAuthModal() {
  const root = document.getElementById('auth-modal-root');
  if (!root) return;

  const res = await fetch('auth-modal.html');
  const html = await res.text();
  root.innerHTML = html;

  if (typeof initAuthModal === 'function') {
    initAuthModal();
  }
}

loadAuthModal();