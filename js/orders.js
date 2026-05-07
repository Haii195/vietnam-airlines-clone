/* ============================================================
   ORDERS.JS — Order Management: List, Filter, Detail, Cancel
   ============================================================ */

// ─── Sample Seed Data ────────────────────────────────────────
const SEED_ORDERS = [
  {
    id: 'VN948271', flightId: 'VN201',
    from: 'Hồ Chí Minh', fromCode: 'SGN',
    to: 'Hà Nội', toCode: 'HAN',
    dep: '06:00', arr: '08:10', duration: '2h10m',
    date: '2026-05-20', seat: '12C', class: 'Phổ Thông',
    passengers: { adults: 2, children: 0, infants: 0 },
    passengerName: 'Ông NGUYEN VAN A',
    email: 'nguyenvana@email.com', phone: '0901234567',
    totalPrice: 2580000, status: 'confirmed',
    bookedAt: '2026-05-06T10:00:00Z'
  },
  {
    id: 'VN837164', flightId: 'VN301',
    from: 'Hồ Chí Minh', fromCode: 'SGN',
    to: 'Đà Nẵng', toCode: 'DAD',
    dep: '08:00', arr: '09:20', duration: '1h20m',
    date: '2026-05-15', seat: '5A', class: 'Phổ Thông Đặc Biệt',
    passengers: { adults: 1, children: 1, infants: 0 },
    passengerName: 'Bà TRAN THI B',
    email: 'tranthib@email.com', phone: '0987654321',
    totalPrice: 2400000, status: 'pending',
    bookedAt: '2026-05-05T14:30:00Z'
  },
  {
    id: 'VN726053', flightId: 'VN501',
    from: 'Hồ Chí Minh', fromCode: 'SGN',
    to: 'Phú Quốc', toCode: 'PQC',
    dep: '07:30', arr: '08:40', duration: '1h10m',
    date: '2026-04-10', seat: '8F', class: 'Thương Gia',
    passengers: { adults: 2, children: 0, infants: 0 },
    passengerName: 'Ông LE VAN C',
    email: 'levanc@email.com', phone: '0912345678',
    totalPrice: 3312000, status: 'completed',
    bookedAt: '2026-04-01T09:00:00Z'
  },
  {
    id: 'VN615942', flightId: 'VN211',
    from: 'Hà Nội', fromCode: 'HAN',
    to: 'Hồ Chí Minh', toCode: 'SGN',
    dep: '07:00', arr: '09:10', duration: '2h10m',
    date: '2026-04-01', seat: '15D', class: 'Phổ Thông',
    passengers: { adults: 1, children: 0, infants: 0 },
    passengerName: 'Cô PHAM THI D',
    email: 'phamthid@email.com', phone: '0934567890',
    totalPrice: 1190000, status: 'cancelled',
    bookedAt: '2026-03-28T11:00:00Z'
  },
];

// ─── State ───────────────────────────────────────────────────
let allOrders = [];
let currentFilter = 'all';
let searchQuery = '';
let selectedOrder = null;

// ─── DOM ─────────────────────────────────────────────────────
const $ = id => document.getElementById(id);

// ─── Init ─────────────────────────────────────────────────────
document.addEventListener('DOMContentLoaded', () => {
  loadOrders();
  renderStats();
  renderOrders();

  // Search
  $('orders-search-input')?.addEventListener('input', (e) => {
    searchQuery = e.target.value.toLowerCase();
    renderOrders();
  });

  // Filter tabs
  document.querySelectorAll('.filter-tab').forEach(tab => {
    tab.addEventListener('click', () => {
      document.querySelectorAll('.filter-tab').forEach(t => t.classList.remove('active'));
      tab.classList.add('active');
      currentFilter = tab.dataset.filter;
      renderOrders();
    });
  });

  // Close modal
  $('close-detail-modal')?.addEventListener('click', () => closeModal('order-detail-modal'));
  $('order-detail-modal')?.addEventListener('click', (e) => {
    if (e.target.id === 'order-detail-modal') closeModal('order-detail-modal');
  });
});

// ─── Load Orders ──────────────────────────────────────────────
function loadOrders() {
  const stored = JSON.parse(localStorage.getItem('vna_orders') || '[]');
  // Merge seed + real orders (avoid duplicates)
  const ids = new Set(stored.map(o => o.id));
  allOrders = [...stored, ...SEED_ORDERS.filter(o => !ids.has(o.id))];
  // Sort newest first
  allOrders.sort((a, b) => new Date(b.bookedAt) - new Date(a.bookedAt));
}

// ─── Stats ───────────────────────────────────────────────────
function renderStats() {
  const counts = { total: allOrders.length, confirmed: 0, pending: 0, cancelled: 0 };
  allOrders.forEach(o => { if (counts[o.status] !== undefined) counts[o.status]++; });

  $('stat-total')?.textContent && ($('stat-total').textContent = counts.total);
  $('stat-confirmed')?.textContent && ($('stat-confirmed').textContent = counts.confirmed);
  $('stat-pending')?.textContent && ($('stat-pending').textContent = counts.pending);
  $('stat-cancelled')?.textContent && ($('stat-cancelled').textContent = counts.cancelled);

  // Update tab counts
  document.querySelectorAll('.filter-tab[data-filter]').forEach(tab => {
    const countEl = tab.querySelector('.count');
    if (!countEl) return;
    const f = tab.dataset.filter;
    if (f === 'all') countEl.textContent = counts.total;
    else countEl.textContent = counts[f] || 0;
  });
}

// ─── Render Orders ────────────────────────────────────────────
function renderOrders() {
  const container = $('orders-list');
  if (!container) return;

  let filtered = allOrders;
  if (currentFilter !== 'all') filtered = filtered.filter(o => o.status === currentFilter);
  if (searchQuery) {
    filtered = filtered.filter(o =>
      o.id.toLowerCase().includes(searchQuery) ||
      o.from.toLowerCase().includes(searchQuery) ||
      o.to.toLowerCase().includes(searchQuery) ||
      o.passengerName.toLowerCase().includes(searchQuery) ||
      o.flightId.toLowerCase().includes(searchQuery)
    );
  }

  if (filtered.length === 0) {
    container.innerHTML = `
      <div class="empty-state">
        <i class="fa-solid fa-ticket"></i>
        <h3>Không tìm thấy đơn hàng</h3>
        <p>${searchQuery ? 'Thử từ khóa khác.' : 'Bạn chưa có đơn đặt vé nào trong danh mục này.'}</p>
        <a href="booking.html" class="btn btn-primary">
          <i class="fa-solid fa-plus"></i> Đặt Vé Ngay
        </a>
      </div>`;
    return;
  }

  container.innerHTML = filtered.map(order => renderOrderCard(order)).join('');
}

function renderOrderCard(order) {
  const statusMap = {
    pending:   { label: 'Chờ Xác Nhận', cls: 'pending' },
    confirmed: { label: 'Đã Xác Nhận',  cls: 'confirmed' },
    completed: { label: 'Hoàn Thành',   cls: 'completed' },
    cancelled: { label: 'Đã Hủy',       cls: 'cancelled' },
  };
  const s = statusMap[order.status] || statusMap.pending;
  const canCancel = ['pending', 'confirmed'].includes(order.status);
  const totalPax = order.passengers.adults + (order.passengers.children || 0);

  return `
  <div class="order-card" id="order-${order.id}">
    <div class="order-header">
      <div class="order-id-group">
        <div class="airline-logo" style="width:32px;height:32px;border-radius:8px;background:var(--gradient-primary);display:flex;align-items:center;justify-content:center;color:white;font-size:0.7rem;font-weight:800">VNA</div>
        <div>
          <div class="order-id"># ${order.id}</div>
          <div class="order-date">Đặt ngày ${formatDateTime(order.bookedAt)}</div>
        </div>
      </div>
      <div class="order-header-right">
        <span class="status-badge ${s.cls}">${s.label}</span>
      </div>
    </div>
    <div class="order-body">
      <div class="order-flight-info">
        <div class="flight-endpoint">
          <div class="city">${order.fromCode}</div>
          <div class="airport">${order.from}</div>
          <div class="time">${order.dep}</div>
          <div class="date">${formatDate(order.date)}</div>
        </div>
        <div class="flight-middle">
          <div class="flight-arrow-line"><i class="fa-solid fa-plane"></i></div>
          <div class="flight-duration-label">${order.duration}</div>
          <div class="flight-direct">Bay thẳng</div>
        </div>
        <div class="flight-endpoint" style="text-align:right">
          <div class="city">${order.toCode}</div>
          <div class="airport">${order.to}</div>
          <div class="time">${order.arr}</div>
          <div class="date">${formatDate(order.date)}</div>
        </div>
      </div>
      <div class="order-meta">
        <div class="order-meta-item"><i class="fa-solid fa-plane"></i> ${order.flightId}</div>
        <div class="order-meta-item"><i class="fa-solid fa-chair"></i> Ghế ${order.seat}</div>
        <div class="order-meta-item"><i class="fa-solid fa-star"></i> ${order.class}</div>
        <div class="order-meta-item"><i class="fa-solid fa-users"></i> ${totalPax} hành khách</div>
        <div class="order-meta-item"><i class="fa-solid fa-user"></i> ${order.passengerName}</div>
      </div>
    </div>
    <div class="order-footer">
      <div class="order-total">
        <span class="label">Tổng tiền:</span>
        <span class="amount">${formatUSD(order.totalPrice)}</span>
      </div>
      <div class="order-actions">
        <button class="btn btn-outline btn-sm" onclick="viewOrderDetail('${order.id}')">
          <i class="fa-solid fa-eye"></i> Chi Tiết
        </button>
        ${canCancel ? `
        <button class="btn btn-sm" style="background:rgba(229,62,62,0.08);color:var(--clr-error);border:1px solid rgba(229,62,62,0.2)" onclick="cancelOrder('${order.id}')">
          <i class="fa-solid fa-times"></i> Hủy Vé
        </button>` : ''}
        <button class="btn btn-primary btn-sm" onclick="downloadTicket('${order.id}')">
          <i class="fa-solid fa-download"></i> Vé
        </button>
      </div>
    </div>
  </div>`;
}

// ─── View Detail ──────────────────────────────────────────────
function viewOrderDetail(orderId) {
  selectedOrder = allOrders.find(o => o.id === orderId);
  if (!selectedOrder) return;
  const o = selectedOrder;

  const statusMap = { pending: 'Chờ Xác Nhận', confirmed: 'Đã Xác Nhận', completed: 'Hoàn Thành', cancelled: 'Đã Hủy' };

  const content = $('order-detail-content');
  if (content) {
    content.innerHTML = `
      <div class="ticket-design">
        <div class="ticket-header">
          <div class="ticket-airline">
            <div class="ticket-airline-logo">VNA</div>
            <div>
              <div class="ticket-airline-name">Vietnam Airlines</div>
              <div style="font-size:0.72rem;opacity:0.7">${o.flightId}</div>
            </div>
          </div>
          <div class="ticket-class">${o.class}</div>
        </div>
        <div class="ticket-body">
          <div class="ticket-route">
            <div class="ticket-city-block">
              <div class="ticket-city">${o.fromCode}</div>
              <div class="ticket-airport-code">${o.from}</div>
              <div class="ticket-city-name">${o.dep}</div>
            </div>
            <div class="ticket-center">
              <div class="ticket-plane">✈</div>
              <div class="ticket-flight-num">${o.duration}</div>
            </div>
            <div class="ticket-city-block" style="text-align:right">
              <div class="ticket-city">${o.toCode}</div>
              <div class="ticket-airport-code">${o.to}</div>
              <div class="ticket-city-name">${o.arr}</div>
            </div>
          </div>
          <div class="ticket-info-grid">
            <div class="ticket-info-item">
              <label>Ngày Bay</label>
              <value>${formatDate(o.date)}</value>
            </div>
            <div class="ticket-info-item">
              <label>Hành Khách</label>
              <value>${o.passengerName}</value>
            </div>
            <div class="ticket-info-item">
              <label>Số Ghế</label>
              <value>${o.seat}</value>
            </div>
            <div class="ticket-info-item">
              <label>Trạng Thái</label>
              <value>${statusMap[o.status] || o.status}</value>
            </div>
          </div>
        </div>
        <div class="ticket-footer">
          <div class="barcode">||| || ||| || | ||| || |||| || ||| |</div>
          <div class="booking-ref">Mã ĐC: ${o.id}</div>
        </div>
      </div>
      <div style="display:grid;grid-template-columns:1fr 1fr;gap:12px;font-size:0.85rem">
        <div><strong>Email:</strong> ${o.email}</div>
        <div><strong>Điện thoại:</strong> ${o.phone}</div>
        <div><strong>Tổng tiền:</strong> <span style="color:var(--clr-primary);font-weight:700">${formatUSD(o.totalPrice)}</span></div>
        <div><strong>Đặt ngày:</strong> ${formatDateTime(o.bookedAt)}</div>
      </div>`;
  }

  openModal('order-detail-modal');
}

// ─── Cancel Order ─────────────────────────────────────────────
function cancelOrder(orderId) {
  if (!confirm('Bạn có chắc muốn hủy vé này? Phí hủy vé có thể được áp dụng.')) return;

  const idx = allOrders.findIndex(o => o.id === orderId);
  if (idx === -1) return;
  allOrders[idx].status = 'cancelled';

  // Update localStorage
  const stored = JSON.parse(localStorage.getItem('vna_orders') || '[]');
  const storedIdx = stored.findIndex(o => o.id === orderId);
  if (storedIdx !== -1) {
    stored[storedIdx].status = 'cancelled';
    localStorage.setItem('vna_orders', JSON.stringify(stored));
  }

  renderStats();
  renderOrders();
  showToast('Đã hủy vé', `Đơn hàng #${orderId} đã được hủy thành công.`, 'info');
}

// ─── Download Ticket (print) ─────────────────────────────────
function downloadTicket(orderId) {
  viewOrderDetail(orderId);
  setTimeout(() => {
    showToast('Đang chuẩn bị vé...', 'Tính năng tải vé sẽ mở hộp thoại in.', 'info');
  }, 400);
}

// ─── Helpers ─────────────────────────────────────────────────
function formatDate(dateStr) {
  if (!dateStr) return '---';
  const d = new Date(dateStr);
  return d.toLocaleDateString('vi-VN', { day: '2-digit', month: '2-digit', year: 'numeric' });
}
function formatDateTime(dateStr) {
  if (!dateStr) return '---';
  const d = new Date(dateStr);
  return d.toLocaleDateString('vi-VN', { day: '2-digit', month: '2-digit', year: 'numeric', hour: '2-digit', minute: '2-digit' });
}
function formatUSD(amount) {
  return new Intl.NumberFormat('vi-VN').format(amount) + ' đ';
}
function openModal(id) {
  const overlay = document.getElementById(id);
  if (overlay) { overlay.classList.add('open'); document.body.style.overflow = 'hidden'; }
}
function closeModal(id) {
  const overlay = document.getElementById(id);
  if (overlay) { overlay.classList.remove('open'); document.body.style.overflow = ''; }
}
function showToast(title, msg, type) {
  const icons = { success: '✅', error: '❌', warning: '⚠️', info: '✈️' };
  let container = document.getElementById('toast-container');
  if (!container) { container = document.createElement('div'); container.id = 'toast-container'; document.body.appendChild(container); }
  const toast = document.createElement('div');
  toast.className = `toast ${type}`;
  toast.innerHTML = `<span class="toast-icon">${icons[type]||'ℹ️'}</span><div class="toast-body"><div class="toast-title">${title}</div>${msg?`<div class="toast-msg">${msg}</div>`:''}</div><button onclick="this.parentElement.remove()" style="background:none;font-size:1rem;color:#718096;padding:4px;">×</button>`;
  container.appendChild(toast);
  setTimeout(() => toast.remove(), 4000);
}
