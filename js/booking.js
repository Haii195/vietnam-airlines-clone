/* ============================================================
   BOOKING.JS — Flight Search, Seat Selection, Passenger Form
   ============================================================ */

// ─── State ───────────────────────────────────────────────────
const state = {
  step: 1,
  tripType: 'oneway',
  from: '', to: '', depart: '', returnDate: '',
  passengers: { adults: 1, children: 0, infants: 0 },
  selectedFlight: null,
  returnFlight: null,
  selectedSeat: '',
  flightClass: 'economy',
  passengers_info: [],
  bookingRef: ''
};

// ─── Flight Data ──────────────────────────────────────────────
const FLIGHTS = [
  { id: 'VN201', from: 'Hồ Chí Minh', fromCode: 'SGN', to: 'Hà Nội', toCode: 'HAN', dep: '06:00', arr: '08:10', duration: '2h10m', price: 1290000, stops: 0 },
  { id: 'VN203', from: 'Hồ Chí Minh', fromCode: 'SGN', to: 'Hà Nội', toCode: 'HAN', dep: '09:30', arr: '11:45', duration: '2h15m', price: 990000, stops: 0 },
  { id: 'VN205', from: 'Hồ Chí Minh', fromCode: 'SGN', to: 'Hà Nội', toCode: 'HAN', dep: '14:00', arr: '16:20', duration: '2h20m', price: 850000, stops: 0 },
  { id: 'VN211', from: 'Hà Nội', fromCode: 'HAN', to: 'Hồ Chí Minh', toCode: 'SGN', dep: '07:00', arr: '09:10', duration: '2h10m', price: 1190000, stops: 0 },
  { id: 'VN213', from: 'Hà Nội', fromCode: 'HAN', to: 'Hồ Chí Minh', toCode: 'SGN', dep: '13:00', arr: '15:15', duration: '2h15m', price: 920000, stops: 0 },
  { id: 'VN301', from: 'Hồ Chí Minh', fromCode: 'SGN', to: 'Đà Nẵng', toCode: 'DAD', dep: '08:00', arr: '09:20', duration: '1h20m', price: 750000, stops: 0 },
  { id: 'VN303', from: 'Hồ Chí Minh', fromCode: 'SGN', to: 'Đà Nẵng', toCode: 'DAD', dep: '16:00', arr: '17:20', duration: '1h20m', price: 680000, stops: 0 },
  { id: 'VN401', from: 'Hà Nội', fromCode: 'HAN', to: 'Đà Nẵng', toCode: 'DAD', dep: '10:00', arr: '11:15', duration: '1h15m', price: 690000, stops: 0 },
  { id: 'VN501', from: 'Hồ Chí Minh', fromCode: 'SGN', to: 'Phú Quốc', toCode: 'PQC', dep: '07:30', arr: '08:40', duration: '1h10m', price: 590000, stops: 0 },
  { id: 'VN601', from: 'Hà Nội', fromCode: 'HAN', to: 'Phú Quốc', toCode: 'PQC', dep: '11:00', arr: '13:10', duration: '2h10m', price: 890000, stops: 0 },
];

const CITY_CODES = {
  'SGN': 'Hồ Chí Minh', 'HAN': 'Hà Nội', 'DAD': 'Đà Nẵng',
  'PQC': 'Phú Quốc', 'CXR': 'Nha Trang', 'HPH': 'Hải Phòng'
};

const CLASS_PRICES = { economy: 1, premium: 1.6, business: 2.8 };

// ─── DOM Helpers ─────────────────────────────────────────────
const $ = id => document.getElementById(id);
const $$ = sel => document.querySelectorAll(sel);

// ─── Step Navigation ─────────────────────────────────────────
function goToStep(n) {
  state.step = n;
  // Update step indicators
  $$('.step-item').forEach((item, idx) => {
    item.classList.remove('active', 'done');
    if (idx + 1 < n)  item.classList.add('done');
    if (idx + 1 === n) item.classList.add('active');
  });
  $$('.step-connector').forEach((c, idx) => {
    c.classList.toggle('done', idx + 1 < n);
  });
  // Show/hide panels
  $$('.booking-step-panel').forEach((panel, idx) => {
    panel.style.display = idx + 1 === n ? '' : 'none';
  });
  // Update sidebar
  updateSummary();
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

// ─── Step 1: Flight Search ────────────────────────────────────
function searchFlights() {
  state.from   = $('bk-from')?.value || '';
  state.to     = $('bk-to')?.value   || '';
  state.depart = $('bk-depart')?.value || '';

  if (!state.from || !state.to || !state.depart) {
    showToast('Thiếu thông tin', 'Vui lòng điền đầy đủ thông tin tìm chuyến bay.', 'warning');
    return;
  }
  if (state.from === state.to) {
    showToast('Lỗi', 'Điểm đi và điểm đến không được trùng nhau.', 'error');
    return;
  }

  const results = FLIGHTS.filter(f =>
    f.from.toLowerCase().includes(state.from.toLowerCase()) ||
    f.fromCode.toLowerCase() === state.from.toLowerCase() ||
    f.to.toLowerCase().includes(state.to.toLowerCase()) ||
    f.toCode.toLowerCase() === state.to.toLowerCase()
  );

  renderFlightResults(results, 'flight-list-outbound');
}

function renderFlightResults(flights, containerId) {
  const container = $(containerId);
  if (!container) return;

  if (flights.length === 0) {
    container.innerHTML = `
      <div class="empty-state" style="padding:40px">
        <i class="fa-solid fa-plane-slash"></i>
        <h3>Không tìm thấy chuyến bay</h3>
        <p>Thử điều chỉnh điểm đi/đến hoặc ngày khởi hành.</p>
      </div>`;
    return;
  }

  const classMultiplier = CLASS_PRICES[state.flightClass] || 1;
  container.innerHTML = flights.map(f => {
    const price = Math.round(f.price * classMultiplier);
    return `
    <div class="flight-item" id="flight-${f.id}" onclick="selectFlight('${f.id}', ${price})">
      <div class="flight-info">
        <div class="flight-airline">
          <div class="airline-logo">VNA</div>
          <div>
            <div class="airline-name">Vietnam Airlines</div>
            <div style="font-size:0.72rem;color:var(--clr-text-3)">${f.id}</div>
          </div>
        </div>
        <div class="flight-time">
          <div class="time-block">
            <div class="time-val">${f.dep}</div>
            <div class="time-port">${f.fromCode}</div>
          </div>
          <div class="flight-duration">
            <div class="duration-line"><i class="fa-solid fa-plane"></i></div>
            <div class="duration-text">${f.duration}</div>
            <div class="stops-text">${f.stops === 0 ? 'Bay thẳng' : f.stops + ' điểm dừng'}</div>
          </div>
          <div class="time-block">
            <div class="time-val">${f.arr}</div>
            <div class="time-port">${f.toCode}</div>
          </div>
        </div>
      </div>
      <div class="flight-price">
        <div class="price-amount">${formatUSD(price)}</div>
        <div class="price-per">/khách</div>
        <div class="price-class">${classLabel(state.flightClass)}</div>
        <button class="btn btn-primary btn-sm flight-select-btn" onclick="selectFlight('${f.id}', ${price}); event.stopPropagation()">
          Chọn <i class="fa-solid fa-chevron-right"></i>
        </button>
      </div>
    </div>`;
  }).join('');
}

function classLabel(c) {
  return { economy: 'Phổ Thông', premium: 'Phổ Thông Đặc Biệt', business: 'Thương Gia' }[c] || c;
}

function selectFlight(flightId, price) {
  state.selectedFlight = FLIGHTS.find(f => f.id === flightId);
  state.selectedFlight._price = price;

  $$('.flight-item').forEach(item => item.classList.remove('selected'));
  $(`flight-${flightId}`)?.classList.add('selected');

  setTimeout(() => goToStep(2), 300);
}

// ─── Step 2: Seat Selection ───────────────────────────────────
function renderSeatMap() {
  const container = $('seat-map');
  if (!container) return;

  const rows = 25;
  const cols = ['A', 'B', 'C', 'D', 'E', 'F'];
  // Pre-occupied seats (random)
  const occupied = new Set(['2A','2B','5C','5D','8E','12F','15A','15B','18C','20D','22E','3F','7A','11B']);

  let html = `<div style="text-align:center;margin-bottom:12px;font-size:2.5rem;opacity:0.3">✈</div>`;

  // Business class (rows 1-4)
  html += `<div style="text-align:center;margin-bottom:8px"><span class="badge badge-warning">Hạng Thương Gia (1-4)</span></div>`;
  for (let r = 1; r <= 4; r++) {
    html += `<div class="seat-row"><span class="row-num">${r}</span>`;
    cols.forEach((c, i) => {
      if (i === 3) html += `<div class="seat-aisle"></div>`;
      const seatId = `${r}${c}`;
      const isOccupied = occupied.has(seatId);
      html += `<div class="seat business ${isOccupied ? 'occupied' : ''}" 
                    id="seat-${seatId}" data-seat="${seatId}" 
                    onclick="${isOccupied ? '' : `selectSeat('${seatId}')`}"
                    title="${isOccupied ? 'Đã đặt' : 'Ghế ' + seatId}">${c}</div>`;
    });
    html += `</div>`;
  }

  html += `<div style="text-align:center;margin:12px 0 8px"><span class="badge badge-info">Phổ Thông (5-25)</span></div>`;
  for (let r = 5; r <= rows; r++) {
    html += `<div class="seat-row"><span class="row-num">${r}</span>`;
    cols.forEach((c, i) => {
      if (i === 3) html += `<div class="seat-aisle"></div>`;
      const seatId = `${r}${c}`;
      const isOccupied = occupied.has(seatId);
      html += `<div class="seat ${isOccupied ? 'occupied' : ''}" 
                    id="seat-${seatId}" data-seat="${seatId}" 
                    onclick="${isOccupied ? '' : `selectSeat('${seatId}')`}"
                    title="${isOccupied ? 'Đã đặt' : 'Ghế ' + seatId}">${c}</div>`;
    });
    html += `</div>`;
  }

  container.innerHTML = html;
}

function selectSeat(seatId) {
  // Deselect previous
  if (state.selectedSeat) {
    const prev = $(`seat-${state.selectedSeat}`);
    prev?.classList.remove('selected');
  }
  state.selectedSeat = seatId;
  $(`seat-${seatId}`)?.classList.add('selected');
  $('selected-seat-display')?.textContent && ($('selected-seat-display').textContent = seatId);
  updateSummary();
}

// ─── Step 3: Passenger Form ───────────────────────────────────
function buildPassengerForms() {
  const container = $('passenger-forms');
  const tabsContainer = $('pax-tabs');
  if (!container) return;

  const total = state.passengers.adults + state.passengers.children;
  let tabsHTML = '', formsHTML = '';

  for (let i = 0; i < total; i++) {
    const isAdult = i < state.passengers.adults;
    const label = isAdult ? `Người lớn ${i + 1}` : `Trẻ em ${i - state.passengers.adults + 1}`;
    tabsHTML += `<button class="pax-tab ${i === 0 ? 'active' : ''}" onclick="switchPaxTab(${i})" id="pax-tab-${i}">${label}</button>`;
    formsHTML += `
      <div class="pax-form" id="pax-form-${i}" style="${i !== 0 ? 'display:none' : ''}">
        <div class="passenger-form-grid">
          <div class="form-group">
            <label class="form-label">Danh xưng</label>
            <select class="form-select" id="pax-title-${i}">
              <option value="mr">Ông (Mr.)</option>
              <option value="mrs">Bà (Mrs.)</option>
              <option value="ms">Cô (Ms.)</option>
            </select>
          </div>
          <div class="form-group">
            <label class="form-label">Họ *</label>
            <input type="text" class="form-input" id="pax-lastname-${i}" placeholder="NGUYEN" required>
          </div>
          <div class="form-group">
            <label class="form-label">Tên đệm & Tên *</label>
            <input type="text" class="form-input" id="pax-firstname-${i}" placeholder="VAN A" required>
          </div>
          <div class="form-group">
            <label class="form-label">Ngày sinh *</label>
            <input type="date" class="form-input" id="pax-dob-${i}" required>
          </div>
          <div class="form-group">
            <label class="form-label">Quốc tịch</label>
            <select class="form-select" id="pax-nationality-${i}">
              <option value="VN" selected>Việt Nam</option>
              <option value="US">Hoa Kỳ</option>
              <option value="JP">Nhật Bản</option>
              <option value="KR">Hàn Quốc</option>
              <option value="CN">Trung Quốc</option>
              <option value="GB">Anh</option>
            </select>
          </div>
          <div class="form-group">
            <label class="form-label">CMND/CCCD/Hộ chiếu *</label>
            <input type="text" class="form-input" id="pax-idnum-${i}" placeholder="012345678" required>
          </div>
          ${i === 0 ? `
          <div class="form-group span-2">
            <label class="form-label">Email liên hệ *</label>
            <input type="email" class="form-input" id="contact-email" placeholder="email@example.com" required>
          </div>
          <div class="form-group">
            <label class="form-label">Số điện thoại *</label>
            <input type="tel" class="form-input" id="contact-phone" placeholder="0901234567" required>
          </div>
          ` : ''}
        </div>
      </div>`;
  }

  if (tabsContainer) tabsContainer.innerHTML = tabsHTML;
  container.innerHTML = formsHTML;
}

function switchPaxTab(idx) {
  $$('.pax-tab').forEach((t, i) => t.classList.toggle('active', i === idx));
  $$('.pax-form').forEach((f, i) => f.style.display = i === idx ? '' : 'none');
}

// ─── Confirm Booking ─────────────────────────────────────────
function confirmBooking() {
  // Validate
  const email = $('contact-email')?.value;
  const phone = $('contact-phone')?.value;
  const lastname  = $('pax-lastname-0')?.value;
  const firstname = $('pax-firstname-0')?.value;

  if (!email || !phone || !lastname || !firstname) {
    showToast('Thiếu thông tin', 'Vui lòng điền đầy đủ thông tin hành khách.', 'warning');
    return;
  }

  // Generate booking reference
  state.bookingRef = 'VN' + Date.now().toString().slice(-6).toUpperCase();

  // Build order object
  const flight = state.selectedFlight;
  const totalPrice = flight._price * (state.passengers.adults + state.passengers.children);
  const order = {
    id: state.bookingRef,
    flightId: flight.id,
    from: flight.from, fromCode: flight.fromCode,
    to: flight.to, toCode: flight.toCode,
    dep: flight.dep, arr: flight.arr,
    duration: flight.duration,
    date: state.depart,
    seat: state.selectedSeat || 'Chưa chọn',
    class: classLabel(state.flightClass),
    passengers: { ...state.passengers },
    passengerName: `${$('pax-title-0')?.value === 'mr' ? 'Ông' : 'Bà'} ${lastname} ${firstname}`,
    email, phone,
    totalPrice,
    status: 'pending',
    bookedAt: new Date().toISOString()
  };

  // Save to localStorage
  const orders = JSON.parse(localStorage.getItem('vna_orders') || '[]');
  orders.unshift(order);
  localStorage.setItem('vna_orders', JSON.stringify(orders));

  // Show confirmation
  renderConfirmation(order);
  goToStep(4);
  showToast('Đặt vé thành công!', `Mã đặt chỗ: ${state.bookingRef}`, 'success');
}

function renderConfirmation(order) {
  const container = $('booking-confirmation');
  if (!container) return;
  container.innerHTML = `
    <div class="booking-confirmation">
      <div class="confirm-icon">✅</div>
      <h2 style="font-family:var(--font-display);font-size:1.8rem;font-weight:700">Đặt Vé Thành Công!</h2>
      <p style="color:var(--clr-text-2);margin-top:8px">Email xác nhận đã được gửi đến <strong>${order.email}</strong></p>
      <div class="confirm-code">${order.id}</div>
      <div class="confirm-ticket">
        <div class="ticket-row">
          <span class="t-label">Hành trình</span>
          <span class="t-value">${order.from} → ${order.to}</span>
        </div>
        <div class="ticket-row">
          <span class="t-label">Ngày bay</span>
          <span class="t-value">${formatDate(order.date)}</span>
        </div>
        <div class="ticket-row">
          <span class="t-label">Giờ khởi hành</span>
          <span class="t-value">${order.dep} → ${order.arr}</span>
        </div>
        <div class="ticket-row">
          <span class="t-label">Số hiệu</span>
          <span class="t-value">${order.flightId}</span>
        </div>
        <div class="ticket-row">
          <span class="t-label">Hành khách</span>
          <span class="t-value">${order.passengerName}</span>
        </div>
        <div class="ticket-row">
          <span class="t-label">Ghế</span>
          <span class="t-value">${order.seat}</span>
        </div>
        <div class="ticket-row">
          <span class="t-label">Hạng vé</span>
          <span class="t-value">${order.class}</span>
        </div>
        <div class="ticket-row">
          <span class="t-label">Tổng tiền</span>
          <span class="t-value" style="color:var(--clr-primary);font-size:1.1rem">${formatUSD(order.totalPrice)}</span>
        </div>
      </div>
      <div style="display:flex;gap:12px;justify-content:center;flex-wrap:wrap">
        <button class="btn btn-primary btn-lg" onclick="window.location.href='orders.html'">
          <i class="fa-solid fa-list-check"></i> Xem Đơn Hàng
        </button>
        <button class="btn btn-outline btn-lg" onclick="window.location.href='index.html'">
          <i class="fa-solid fa-home"></i> Về Trang Chủ
        </button>
      </div>
    </div>`;
}

// ─── Summary Sidebar ─────────────────────────────────────────
function updateSummary() {
  const flight = state.selectedFlight;
  if (!flight) return;

  const totalPax = state.passengers.adults + state.passengers.children + state.passengers.infants;
  const totalPrice = flight._price * (state.passengers.adults + state.passengers.children);

  const summaryRoute = $('summary-route');
  if (summaryRoute) {
    summaryRoute.innerHTML = `
      <span class="city">${flight.fromCode}</span>
      <i class="fa-solid fa-arrow-right"></i>
      <span class="city">${flight.toCode}</span>`;
  }

  const details = $('summary-details');
  if (details) {
    details.innerHTML = `
      <div class="summary-row"><span class="label">Chuyến bay</span><span class="value">${flight.id}</span></div>
      <div class="summary-row"><span class="label">Ngày</span><span class="value">${formatDate(state.depart)}</span></div>
      <div class="summary-row"><span class="label">Giờ</span><span class="value">${flight.dep} → ${flight.arr}</span></div>
      <div class="summary-row"><span class="label">Hạng</span><span class="value">${classLabel(state.flightClass)}</span></div>
      <div class="summary-row"><span class="label">Hành khách</span><span class="value">${totalPax} người</span></div>
      ${state.selectedSeat ? `<div class="summary-row"><span class="label">Ghế</span><span class="value">${state.selectedSeat}</span></div>` : ''}
      <div class="summary-divider"></div>
      <div class="summary-row"><span class="label">Vé (×${totalPax})</span><span class="value">${formatUSD(flight._price)} × ${totalPax}</span></div>
    `;
  }

  const totalEl = $('summary-total-amount');
  if (totalEl) totalEl.textContent = formatUSD(totalPrice);
}

// ─── Passenger Count Controls ─────────────────────────────────
function changePax(type, delta) {
  const min = type === 'adults' ? 1 : 0;
  const max = type === 'infants' ? state.passengers.adults : 9;
  const newVal = state.passengers[type] + delta;
  if (newVal < min || newVal > max) return;
  state.passengers[type] = newVal;
  const el = $(`pax-count-${type}`);
  if (el) el.textContent = newVal;
  updateSummary();
}

// ─── Helpers ─────────────────────────────────────────────────
function formatDate(dateStr) {
  if (!dateStr) return '---';
  const d = new Date(dateStr);
  return d.toLocaleDateString('vi-VN', { weekday: 'short', year: 'numeric', month: 'long', day: 'numeric' });
}

// ─── URL Params (pre-fill from home search) ──────────────────
function prefillFromParams() {
  const params = new URLSearchParams(window.location.search);
  const from = params.get('from'); const to = params.get('to'); const date = params.get('date');
  if (from && $('bk-from')) $('bk-from').value = from;
  if (to   && $('bk-to'))   $('bk-to').value   = to;
  if (date && $('bk-depart')) $('bk-depart').value = date;
  if (from && to) setTimeout(searchFlights, 300);
}

// ─── Class Selection ─────────────────────────────────────────
function selectClass(cls) {
  state.flightClass = cls;
  $$('.class-btn').forEach(b => b.classList.toggle('active', b.dataset.class === cls));
  // Re-render results if already searched
  const container = $('flight-list-outbound');
  if (container && container.children.length) searchFlights();
}

// ─── Init ─────────────────────────────────────────────────────
document.addEventListener('DOMContentLoaded', () => {
  // Set min date to today
  const today = new Date().toISOString().split('T')[0];
  $$('input[type="date"]').forEach(i => i.min = today);
  if ($('bk-depart')) $('bk-depart').value = today;

  goToStep(1);
  prefillFromParams();
  buildPassengerForms();

  // Step 2 render
  $('btn-go-step2')?.addEventListener('click', () => {
    if (!state.selectedFlight) { showToast('Chưa chọn chuyến bay', 'Vui lòng chọn một chuyến bay.', 'warning'); return; }
    goToStep(2); renderSeatMap();
  });

  // Step 2 → 3
  $('btn-go-step3')?.addEventListener('click', () => {
    buildPassengerForms(); goToStep(3);
  });

  // Back buttons
  $('btn-back-step1')?.addEventListener('click', () => goToStep(1));
  $('btn-back-step2')?.addEventListener('click', () => goToStep(2));

  // Search
  $('btn-search-flights')?.addEventListener('click', searchFlights);

  // Confirm
  $('btn-confirm-booking')?.addEventListener('click', confirmBooking);

  // Trip type toggle
  $$('.trip-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      $$('.trip-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      state.tripType = btn.dataset.type;
      const returnField = $('bk-return-field');
      if (returnField) returnField.style.display = state.tripType === 'roundtrip' ? '' : 'none';
    });
  });
});
