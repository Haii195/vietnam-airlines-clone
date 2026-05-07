/* ============================================================
   MAIN.JS — Shared Logic: Navigation, Scroll, Animations, Toast
   ============================================================ */

/* ─── Navigation ─── */
const header = document.getElementById('main-header');
const hamburger = document.getElementById('hamburger');
const mobileMenu = document.getElementById('mobile-menu');
const scrollTopBtn = document.getElementById('scroll-top');

// Mark active nav link
document.querySelectorAll('.nav-link, .mobile-nav-link').forEach(link => {
  if (link.href === window.location.href) link.classList.add('active');
});

// Scroll behavior
window.addEventListener('scroll', () => {
  const scrolled = window.scrollY > 50;
  header?.classList.toggle('scrolled', scrolled);
  scrollTopBtn?.classList.toggle('visible', window.scrollY > 400);
});

// Hamburger
hamburger?.addEventListener('click', () => {
  hamburger.classList.toggle('open');
  mobileMenu?.classList.toggle('open');
  document.body.style.overflow = mobileMenu?.classList.contains('open') ? 'hidden' : '';
});

// Scroll to top
scrollTopBtn?.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));

/* ─── Toast Notification ─── */
window.showToast = function(title, msg = '', type = 'info', duration = 3500) {
  const icons = { success: '✅', error: '❌', warning: '⚠️', info: '✈️' };
  const container = document.getElementById('toast-container') || (() => {
    const c = document.createElement('div');
    c.id = 'toast-container';
    document.body.appendChild(c);
    return c;
  })();

  const toast = document.createElement('div');
  toast.className = `toast ${type}`;
  toast.innerHTML = `
    <span class="toast-icon">${icons[type] || '✈️'}</span>
    <div class="toast-body">
      <div class="toast-title">${title}</div>
      ${msg ? `<div class="toast-msg">${msg}</div>` : ''}
    </div>
    <button onclick="this.parentElement.remove()" style="background:none;font-size:1rem;color:#718096;padding:4px;">×</button>
  `;
  container.appendChild(toast);
  setTimeout(() => toast.remove(), duration + 500);
};

/* ─── Scroll Animations ─── */
const animObserver = new IntersectionObserver((entries) => {
  entries.forEach(e => {
    if (e.isIntersecting) { e.target.classList.add('visible'); animObserver.unobserve(e.target); }
  });
}, { threshold: 0.1, rootMargin: '0px 0px -40px 0px' });

document.querySelectorAll('[data-anim]').forEach(el => animObserver.observe(el));

/* ─── Modal ─── */
window.openModal = function(id) {
  const overlay = document.getElementById(id);
  if (overlay) { overlay.classList.add('open'); document.body.style.overflow = 'hidden'; }
};
window.closeModal = function(id) {
  const overlay = document.getElementById(id);
  if (overlay) { overlay.classList.remove('open'); document.body.style.overflow = ''; }
};

// Close modal on overlay click
document.querySelectorAll('.modal-overlay').forEach(overlay => {
  overlay.addEventListener('click', (e) => {
    if (e.target === overlay) closeModal(overlay.id);
  });
});

// Close on Escape
document.addEventListener('keydown', e => {
  if (e.key === 'Escape') document.querySelectorAll('.modal-overlay.open').forEach(m => m.classList.remove('open'));
});

/* ─── Format Currency ─── */
window.formatVND = function(amount) {
  return new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(amount);
};
window.formatUSD = function(amount) {
  return new Intl.NumberFormat('vi-VN').format(amount) + ' đ';
};

/* ─── Hero Background Effect ─── */
const hero = document.querySelector('.hero');
if (hero) {
  window.addEventListener('load', () => hero.classList.add('loaded'));

  // Parallax on scroll
  window.addEventListener('scroll', () => {
    const scrolled = window.scrollY;
    const heroBg = hero.querySelector('.hero-bg');
    if (heroBg) heroBg.style.transform = `scale(1) translateY(${scrolled * 0.3}px)`;
  });
}

/* ─── Hero Search Tabs ─── */
document.querySelectorAll('.search-tab').forEach(tab => {
  tab.addEventListener('click', () => {
    document.querySelectorAll('.search-tab').forEach(t => t.classList.remove('active'));
    tab.classList.add('active');
    const type = tab.dataset.type;
    const returnField = document.getElementById('return-date-field');
    if (returnField) returnField.style.display = type === 'roundtrip' ? '' : 'none';
  });
});

/* ─── Swap airports ─── */
document.querySelectorAll('.swap-btn, .route-swap').forEach(btn => {
  btn.addEventListener('click', () => {
    const fromInput = document.getElementById('from') || document.getElementById('bk-from');
    const toInput   = document.getElementById('to')   || document.getElementById('bk-to');
    const fromCode  = document.getElementById('from-code');
    const toCode    = document.getElementById('to-code');
    if (fromInput && toInput) {
      [fromInput.value, toInput.value] = [toInput.value, fromInput.value];
      if (fromCode && toCode) [fromCode.textContent, toCode.textContent] = [toCode.textContent, fromCode.textContent];
    }
  });
});

/* ─── Newsletter ─── */
document.querySelectorAll('.newsletter-form').forEach(form => {
  form.addEventListener('submit', e => {
    e.preventDefault();
    const email = form.querySelector('input')?.value;
    if (email) showToast('Đăng ký thành công!', 'Bạn sẽ nhận được ưu đãi mới nhất từ chúng tôi.', 'success');
  });
});

/* ─── Counters Animation ─── */
function animateCounter(el) {
  const target = parseInt(el.dataset.target || el.textContent.replace(/\D/g, ''));
  const suffix = el.dataset.suffix || '';
  const duration = 1500;
  const step = target / (duration / 16);
  let current = 0;
  const timer = setInterval(() => {
    current = Math.min(current + step, target);
    el.textContent = Math.floor(current).toLocaleString('vi-VN') + suffix;
    if (current >= target) clearInterval(timer);
  }, 16);
}

const counterObserver = new IntersectionObserver((entries) => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      e.target.querySelectorAll('[data-counter]').forEach(animateCounter);
      counterObserver.unobserve(e.target);
    }
  });
}, { threshold: 0.5 });

document.querySelectorAll('.hero-stats, .stats-section').forEach(el => counterObserver.observe(el));

/* ─── Home quick search → booking ─── */
document.getElementById('quick-search-form')?.addEventListener('submit', (e) => {
  e.preventDefault();
  const from = document.getElementById('from')?.value;
  const to   = document.getElementById('to')?.value;
  const date = document.getElementById('depart')?.value;
  if (!from || !to) { showToast('Thiếu thông tin', 'Vui lòng nhập điểm đi và điểm đến.', 'warning'); return; }
  const params = new URLSearchParams({ from, to, date });
  window.location.href = `booking.html?${params}`;
});
