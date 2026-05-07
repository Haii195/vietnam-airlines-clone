# 🛫 VietSky Airlines Website

Dự án website hàng không theo phong cách Vietnam Airlines đã hoàn thành!

## 🚀 Cách Chạy Website

### Cách 1: Dùng Python (Khuyến nghị)
```bash
cd d:\Website
python -m http.server 8080
```
Sau đó mở trình duyệt: **http://localhost:8080**

### Cách 2: Mở Trực Tiếp
Mở file `d:\Website\index.html` bằng trình duyệt (double-click)

---

## ⚠️ Cần Làm Thêm: Copy Ảnh

Ảnh được tạo bằng AI nhưng cần copy thủ công vào thư mục `assets/images/`:

```powershell
# Chạy lệnh này trong PowerShell
New-Item -ItemType Directory -Force -Path "d:\Website\assets\images"

Copy-Item "C:\Users\LEGION\.gemini\antigravity\brain\599e3a2a-881a-4e92-962c-9021cd25733d\hero_banner_1778044077701.png" "d:\Website\assets\images\hero_banner.png"

Copy-Item "C:\Users\LEGION\.gemini\antigravity\brain\599e3a2a-881a-4e92-962c-9021cd25733d\airplane_promo_1778044092679.png" "d:\Website\assets\images\airplane_promo.png"

Copy-Item "C:\Users\LEGION\.gemini\antigravity\brain\599e3a2a-881a-4e92-962c-9021cd25733d\destination_hanoi_1778044114909.png" "d:\Website\assets\images\hanoi.png"

Copy-Item "C:\Users\LEGION\.gemini\antigravity\brain\599e3a2a-881a-4e92-962c-9021cd25733d\destination_danang_1778044132216.png" "d:\Website\assets\images\danang.png"

Copy-Item "C:\Users\LEGION\.gemini\antigravity\brain\599e3a2a-881a-4e92-962c-9021cd25733d\destination_phuquoc_1778044146994.png" "d:\Website\assets\images\phuquoc.png"
```

---

## 📁 Cấu Trúc Dự Án

```
d:\Website\
├── index.html          ← Trang chủ (Hero + Search + Destinations)
├── booking.html        ← Đặt vé (4 bước)
├── orders.html         ← Quản lý đơn hàng
├── about.html          ← Giới thiệu công ty
├── services.html       ← Dịch vụ & hạng vé
├── contact.html        ← Liên hệ & FAQ
├── css/
│   ├── style.css       ← Design system toàn cục
│   ├── home.css        ← Style trang chủ
│   ├── booking.css     ← Style trang đặt vé
│   └── orders.css      ← Style quản lý đơn
├── js/
│   ├── main.js         ← Navigation, toast, animations
│   ├── booking.js      ← Logic đặt vé 4 bước
│   └── orders.js       ← CRUD quản lý đơn hàng
└── assets/images/      ← Ảnh (cần copy thủ công)
```

---

## ✅ Tính Năng Đã Xây Dựng

### Yêu cầu từ ảnh:
- ✅ **Giới thiệu doanh nghiệp** → `about.html` (lịch sử, đội bay, giải thưởng)
- ✅ **Giới thiệu sản phẩm** → `services.html` (3 hạng vé, tiện ích, chương trình tích dặm)
- ✅ **Quy trình đặt hàng** → `booking.html` (4 bước: tìm chuyến → chọn ghế → thông tin → xác nhận)
- ✅ **Quản lý đơn đặt hàng** → `orders.html` (xem, filter, hủy, chi tiết ticket)

### Tính năng kỹ thuật:
- ✅ Thiết kế màu đỏ-vàng như Vietnam Airlines
- ✅ Responsive mobile
- ✅ Scroll animations
- ✅ Toast notifications
- ✅ Bản đồ ghế máy bay tương tác
- ✅ LocalStorage để lưu đơn hàng
- ✅ 10 chuyến bay mẫu có thể tìm kiếm
- ✅ 4 đơn hàng seed data sẵn
