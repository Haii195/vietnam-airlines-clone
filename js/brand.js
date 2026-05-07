/* ============================================================
   BRAND.JS — Vietnam Airlines Identity
   Thiết kế chuẩn: Logo PNG xóa nền đặt trực tiếp lên header teal
   ============================================================ */

const LOGO_IMG = 'assets/images/z7796652728114_a22b0f00891710cb2ebdcec855689a1a-removebg-preview.png';

// ─── Inject CSS trước ────────────────────────────────────────
const styleTag = document.createElement('style');
styleTag.textContent = `
  /* ── Header ────────────────────────────────────────────── */
  #main-header,
  #main-header.scrolled,
  #main-header.solid {
    background: #006E8E !important;
  }

  /* ── Logo link: xóa mọi style cũ ──────────────────────── */
  a.logo {
    background: transparent !important;
    border-radius: 0 !important;
    padding: 0 !important;
    box-shadow: none !important;
    display: flex !important;
    align-items: center !important;
    text-decoration: none !important;
    gap: 0 !important;
  }

  /* ── Ảnh logo ──────────────────────────────────────────── */
  .vna-logo-img {
    height: 62px !important;
    width: auto !important;
    display: block !important;
    object-fit: contain !important;
  }

  /* ── Nav link màu trắng trên nền teal ─────────────────── */
  .nav-link { color: rgba(255,255,255,0.9) !important; }
  .nav-link:hover, .nav-link.active { color: #FFFFFF !important; }
  .nav-link.active::after { background: #F5C842 !important; }

  /* ── Buttons ───────────────────────────────────────────── */
  .btn-primary, .newsletter-btn {
    background: linear-gradient(135deg,#D4A832 0%,#B8891A 100%) !important;
    box-shadow: 0 6px 20px rgba(212,168,50,0.4) !important;
    color: #FFFFFF !important;
  }
  .btn-ghost { border-color: rgba(255,255,255,0.6) !important; color: #FFFFFF !important; }
  .btn-ghost:hover { background: rgba(255,255,255,0.15) !important; }

  /* ── Misc brand colors ─────────────────────────────────── */
  .label-tag { background: rgba(0,110,142,0.10) !important; color: #006E8E !important; }
  .section-dark, #main-footer { background: #003344 !important; }
  .cta-banner   { background: linear-gradient(135deg,#006E8E,#004F6B) !important; }
  .summary-header { background: linear-gradient(135deg,#006E8E,#004F6B) !important; }
  .ticket-design  { background: linear-gradient(135deg,#003344,#004F6B) !important; }
  .dest-badge     { background: #006E8E !important; }

  .step-item.active .step-circle,
  .step-item.done   .step-circle { background: #006E8E !important; border-color: #006E8E !important; }
  .seat.selected { background: #006E8E !important; border-color: #006E8E !important; }
  .filter-tab.active { color: #006E8E !important; border-bottom-color: #006E8E !important; }
  .service-card::after { background: linear-gradient(90deg,#006E8E,#D4A832) !important; }
  .why-feature-icon { background: rgba(0,110,142,0.10) !important; color: #006E8E !important; }
  .order-card:hover  { border-color: rgba(0,110,142,0.30) !important; }

  /* ── Footer logo → màu vàng vàng như hoa sen ────────────── */
  #main-footer .vna-logo-img {
    filter: sepia(100%) saturate(400%) hue-rotate(350deg) brightness(0.95) !important;
    height: 52px !important;
  }
  #main-footer .vna-name { color: #F5C842 !important; }
  #main-footer .vna-sub  { color: rgba(245,200,66,0.7) !important; }
`;
document.head.appendChild(styleTag);

// ─── Thay logo trên toàn site ─────────────────────────────
document.querySelectorAll('a.logo').forEach(logo => {
  logo.innerHTML = `
    <img src="${LOGO_IMG}" alt="Vietnam Airlines Logo" class="vna-logo-img" style="filter: sepia(100%) saturate(500%) hue-rotate(350deg) brightness(0.9);">
    <div class="vna-logo-text">
      <span class="vna-name">Vietnam Airlines</span>
      <span class="vna-sub">Hãng Hàng Không Quốc Gia Việt Nam</span>
    </div>
  `;
  logo.style.cssText = `
    display: flex !important;
    align-items: center !important;
    gap: 10px !important;
    background: transparent !important;
    padding: 0 !important;
    text-decoration: none !important;
  `;
});

// Thêm CSS cho phần text
const textStyle = document.createElement('style');
textStyle.textContent = `
  .vna-logo-text {
    display: flex;
    flex-direction: column;
    justify-content: center;
    line-height: 1.2;
  }
  .vna-name {
    font-family: 'Times New Roman', Georgia, serif;
    font-size: 1.3rem;
    font-weight: 400;
    color: #FFFFFF;
    letter-spacing: 0.01em;
    white-space: nowrap;
  }
  .vna-sub {
    font-family: Arial, sans-serif;
    font-size: 0.42rem;
    font-weight: 400;
    color: rgba(255,255,255,0.80);
    letter-spacing: 0.12em;
    text-transform: uppercase;
    white-space: nowrap;
  }
  #main-footer .vna-name { color: #FFFFFF !important; }
  #main-footer .vna-sub  { color: rgba(255,255,255,0.65) !important; }
`;
document.head.appendChild(textStyle);

// ─── Fix footer copyright ─────────────────────────────────
document.querySelectorAll('.footer-bottom p').forEach(p => {
  p.innerHTML = p.innerHTML.replace(/VietSky Airlines/g, 'Vietnam Airlines');
});
