/* app.js — interaksi untuk versi static (front-end demo) */

/* ---------- Toast ---------- */
function toast(msg) {
  let t = document.getElementById('toast');
  if (!t) {
    t = document.createElement('div');
    t.id = 'toast';
    t.style.cssText =
      'position:fixed;left:50%;bottom:28px;transform:translateX(-50%) translateY(20px);' +
      'background:#1e4620;color:#fff;padding:12px 20px;border-radius:999px;font-weight:600;' +
      'font-size:.9rem;box-shadow:0 10px 30px rgba(23,58,24,.3);opacity:0;transition:.25s;z-index:200;' +
      'font-family:Inter,sans-serif;max-width:90vw;text-align:center;';
    document.body.appendChild(t);
  }
  t.textContent = msg;
  requestAnimationFrame(() => { t.style.opacity = '1'; t.style.transform = 'translateX(-50%) translateY(0)'; });
  clearTimeout(t._h);
  t._h = setTimeout(() => { t.style.opacity = '0'; t.style.transform = 'translateX(-50%) translateY(20px)'; }, 2600);
}

/* ---------- Modal (dashboard) ---------- */
function openModal() {
  const m = document.getElementById('postModal');
  if (m) { m.classList.add('open'); document.body.style.overflow = 'hidden'; }
}
function closeModal() {
  const m = document.getElementById('postModal');
  if (m) { m.classList.remove('open'); document.body.style.overflow = ''; }
}

/* ---------- Password eye (login) ---------- */
const EYE = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12Z"/><circle cx="12" cy="12" r="3"/></svg>';
const EYE_OFF = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M9.9 5A10 10 0 0 1 22 12a13 13 0 0 1-2 2.5M6.6 6.6A13 13 0 0 0 2 12s4 7 10 7a10 10 0 0 0 4-.8"/><path d="m2 2 20 20"/></svg>';

document.addEventListener('DOMContentLoaded', () => {
  /* eye toggle */
  const eyeBtn = document.getElementById('eyeBtn');
  const pw = document.getElementById('pw');
  if (eyeBtn && pw) {
    eyeBtn.addEventListener('click', () => {
      const show = pw.type === 'password';
      pw.type = show ? 'text' : 'password';
      eyeBtn.innerHTML = show ? EYE_OFF : EYE;
    });
  }

  /* modal backdrop + escape */
  const modal = document.getElementById('postModal');
  if (modal) {
    modal.addEventListener('click', e => { if (e.target === modal) closeModal(); });
    document.addEventListener('keydown', e => { if (e.key === 'Escape') closeModal(); });
    const fileInput = document.getElementById('itemPhoto');
    if (fileInput) fileInput.addEventListener('change', function () {
      const fn = document.getElementById('fileName');
      if (fn) fn.textContent = this.files[0] ? this.files[0].name : 'JPG, JPEG, PNG, atau WEBP · maks 4 MB';
    });
  }

  /* profile tabs */
  const tabs = document.querySelectorAll('.tab');
  const panels = document.querySelectorAll('.tab-panel');
  if (tabs.length) {
    const activate = name => {
      tabs.forEach(t => t.classList.toggle('active', t.dataset.tab === name));
      panels.forEach(p => p.classList.toggle('active', p.id === 'tab-' + name));
    };
    tabs.forEach(t => t.addEventListener('click', () => activate(t.dataset.tab)));
    if (location.hash === '#incoming') activate('incoming');
  }

  /* form navigasi (login/register) */
  const loginForm = document.getElementById('loginForm');
  if (loginForm) loginForm.addEventListener('submit', e => { e.preventDefault(); window.location.href = 'dashboard.html'; });
  const registerForm = document.getElementById('registerForm');
  if (registerForm) registerForm.addEventListener('submit', e => { e.preventDefault(); toast('Pendaftaran berhasil (demo). Silakan login.'); setTimeout(() => location.href = 'index.html', 1200); });

  /* aksi demo (tidak menyimpan data) */
  document.querySelectorAll('.demo-form').forEach(f => f.addEventListener('submit', e => {
    e.preventDefault();
    toast(f.dataset.msg || 'Ini demo front-end — data tidak benar-benar tersimpan.');
    if (f.closest('#postModal')) closeModal();
  }));
  document.querySelectorAll('[data-demo]').forEach(b => b.addEventListener('click', e => {
    e.preventDefault();
    toast(b.dataset.demo || 'Ini demo front-end.');
  }));
});
