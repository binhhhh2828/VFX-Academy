# 04. Bố cục Giao diện & Wireframe (UI Layout & Page Blueprint)

Tài liệu này mô tả chi tiết cấu trúc các trang, thứ tự từng Section trên Landing Page, cách phân bổ nội dung 3 khóa học theo đúng tinh thần của **Ảnh tham chiếu 1 (bố cục giáo dục tinh gọn, dễ đọc)** và **Ảnh tham chiếu 2 (thị giác Creative Agency hiện đại, tương phản cao)**.

---

## 1. Sơ đồ điều hướng (Sitemap & Navigation)

### Thanh điều hướng (Floating Glass Navbar — Học từ Ảnh 1)
- **Kiểu dáng:** Thanh nổi bo góc (`rounded-2xl` / `rounded-full`), đặt cách mép trên `16px`, hiệu ứng kính mờ (`backdrop-blur-md`).
- **Trái:** Logo `vfxgroup-academy-transparent.png` (khi ở trên nền sáng) hoặc Biểu tượng `vfxgroup-mark.jpg` + chữ `VFXGROUP ACADEMY` (khi ở đầu trang nền tối).
- **Giữa (5 mục gọn gàng):**
  1. `Lộ trình 3 Cấp độ` (`#lo-trinh`)
  2. `Chương trình học` (`#giao-trinh`)
  3. `Quy chuẩn đào tạo` (`#quy-chuan`)
  4. `Đánh giá đầu ra` (`#danh-gia`)
  5. `Hệ sinh thái VFX` (`#he-sinh-thai`)
- **Phải:** Nút Pill CTA Gradient **"Đăng ký tư vấn"** (mở Modal hoặc cuộn xuống form đăng ký).

### Các trang trong hệ thống
1. **`/` (Trang chủ — Landing Page chính):** Chứa trọn vẹn hành trình thuyết phục từ tổng quan → 3 khóa → chi tiết giáo trình → quy chuẩn → đánh giá 100 điểm → dự án thực chiến & đăng ký.
2. **`/khoa-hoc/[slug]` (Trang chi tiết từng khóa — tùy chọn mở rộng/SEO):**
   - `/khoa-hoc/co-ban`
   - `/khoa-hoc/nang-cao`
   - `/khoa-hoc/nghe-media`
   *(Giúp chạy quảng cáo Facebook/Google Ads trỏ thẳng vào từng khóa cụ thể mà không làm nhiễu thông tin).*

---

## 2. Bố cục chi tiết Trang chủ (Section-by-Section Wireframe)

```text
┌─────────────────────────────────────────────────────────────────────────┐
│ [FLOATING NAVBAR]  Logo VFXGROUP ACADEMY   Menu (5 mục)   [Đăng ký ngay]│
├─────────────────────────────────────────────────────────────────────────┤
│ SECTION 1: HERO (Nền tối Navy + Prism Light Beams — Kết hợp Ảnh 1 & 2)  │
│  Trái: Pill Badge "VFX ACADEMY • ĐÀO TẠO NGHỀ MEDIA"                    │
│        H1: "Học để làm nghề                                             │
│             [Media Chuyên Nghiệp]" (Gradient Cyan -> Blue -> Violet)    │
│        Subtitle: Lộ trình 3 cấp độ rõ ràng: Học để biết – Học để làm    │
│                  tốt – Học để trở thành người làm nghề chuyên nghiệp.   │
│        CTA: [Khám phá 3 Khóa học]  [Nhận tư vấn lộ trình]               │
│  Phải: Khung ảnh Studio / Ekip quay thực tế bo góc lớn (như Ảnh 1)      │
│        + Floating Glass Stats: "70% Thực hành" | "5–8 HV/Lớp"           │
│  Đáy:  Dải ticker: QUAY PHIM • SẢN XUẤT • HẬU KỲ • AI MEDIA • THỰC CHIẾN│
├─────────────────────────────────────────────────────────────────────────┤
│ SECTION 2: TƯ DUY ĐÀO TẠO & KHÁC BIỆT (Nền sáng — Bố cục 2 cột Ảnh 1)  │
│  Trái: Ảnh thực hành thiết bị thật (máy quay, gimbal, đèn) bo góc       │
│  Phải: Eyebrow "Hệ sinh thái VFXGROUP"                                  │
│        H2: "Đào Tạo Thực Chiến Cho Thế Hệ Media Mới."                   │
│        Gạch accent ngắn + Mô tả 5 điểm khác biệt cốt lõi                │
│        2 KPI lớn: "30/70" (Lý thuyết/Thực hành) | "100%" (Thiết bị thật)│
├─────────────────────────────────────────────────────────────────────────┤
│ SECTION 3: HỆ THỐNG 3 CẤP ĐỘ KHÓA HỌC (Nền Soft Ice #F4F6FB — Ảnh 1)   │
│  Header giữa: "Hệ Thống Đào Tạo 3 Cấp Độ." + mô tả ngắn                 │
│  Lưới 3 cột (Desktop) / Xếp dọc (Mobile):                               │
│   ┌───────────────┐  ┌─────────────────────┐  ┌─────────────────────┐   │
│   │ KHÓA 01       │  │ KHÓA 02 ★ Chủ lực   │  │ KHÓA 03 (Dark Card) │   │
│   │ CƠ BẢN        │  │ NÂNG CAO            │  │ NGHỀ MEDIA          │   │
│   │ 6.000.000đ    │  │ 12.000.000đ         │  │ 22.000.000đ         │   │
│   │ 8 buổi học    │  │ 14 buổi học         │  │ 1 tháng (4 tuần)    │   │
│   │ [Xem chi tiết]│  │ [Xem chi tiết]      │  │ [Xem chi tiết]      │   │
│   └───────────────┘  └─────────────────────┘  └─────────────────────┘   │
├─────────────────────────────────────────────────────────────────────────┤
│ SECTION 4: TRÌNH XEM GIÁO TRÌNH CHI TIẾT (Nền Trắng — Interactive Tabs) │
│  Segmented Tabs: [Khóa 01: 8 buổi] [Khóa 02: 14 buổi] [Khóa 03: 4 tuần] │
│  Bố cục 2 cột (70% / 30%):                                              │
│   - Cột trái: Danh sách từng buổi (01..08 / 01..14) hoặc 4 Tuần chi tiết│
│   - Cột phải (Sticky): Thẻ "Mục tiêu & Đầu ra cam kết" + Học phí + CTA  │
├─────────────────────────────────────────────────────────────────────────┤
│ SECTION 5: QUY CHUẨN TỔ CHỨC ĐÀO TẠO (Nền Soft Ice — Bento Grid)        │
│  Hiển thị trực quan 7 hạng mục: Lịch học (T2-T5), Ca học (Sáng/Chiều),  │
│  Phương pháp (30/70), Sĩ số (5-8 HV), Thiết bị thực tế, Kiểm tra từng   │
│  buổi, Dự án tốt nghiệp hoàn chỉnh.                                     │
├─────────────────────────────────────────────────────────────────────────┤
│ SECTION 6: HỆ THỐNG ĐÁNH GIÁ ĐẦU RA 100 ĐIỂM (Nền Trắng)                │
│  - Trái: 6 Thanh trọng số trực quan (20+20+10+15+20+15 = 100 điểm)      │
│  - Phải: 4 Mức xếp loại (<70, 70–84, 85–94, 95–100) giải thích rõ       │
├─────────────────────────────────────────────────────────────────────────┤
│ SECTION 7: DỰ ÁN TỐT NGHIỆP & HỆ SINH THÁI VFXGROUP (Dark Banner +      │
│            2 Floating Cards chồng mép dưới — Lấy cảm hứng trực tiếp từ  │
│            phần cuối Ảnh 1 + ánh sáng Ảnh 2)                            │
│  - Banner nền tối: Nhấn mạnh Dự án tốt nghiệp thực tế theo ekip +       │
│    Cơ hội thực tập tại VFXGROUP + Xây dựng Portfolio đi làm.            │
│  - 2 Floating Cards bên dưới:                                           │
│    [Card 1: Lịch học & Quy chuẩn lớp]  [Card 2: Đăng ký tư vấn / Liên hệ]│
├─────────────────────────────────────────────────────────────────────────┤
│ FOOTER (Nền Navy #050B18)                                               │
│  Logo VFXGROUP ACADEMY, Links nhanh 3 khóa, Thông tin liên hệ, Copyright│
└─────────────────────────────────────────────────────────────────────────┘
```

---

## 3. Chi tiết trải nghiệm tương tác (UX & Micro-Interactions)

1. **Chuyển đổi mượt giữa 3 khóa học:**
   - Khi người dùng bấm **"Xem giáo trình"** trên bất kỳ Card nào ở Section 3, trang sẽ tự động cuộn mượt xuống **Section 4 (Syllabus Explorer)** và kích hoạt đúng Tab của khóa đó (`Cơ bản`, `Nâng cao` hoặc `Nghề Media`).
2. **Hiển thị rõ điểm nhấn Khóa 03 (Nghề Media – 22 triệu):**
   - Trong Tab Khóa 03, 4 tuần được trình bày dạng **4 khối lộ trình năng lực** (`Tuần 1: Kỹ thuật quay phim` → `Tuần 2: Sản xuất video` → `Tuần 3: Hậu kỳ & Dựng phim` → `Tuần 4: AI Media & Thực chiến`).
   - Có hộp nổi bật riêng cho **Dự án tốt nghiệp thực tế theo ekip** (yếu tố phân biệt đào tạo nghề với lớp quay dựng thông thường).
3. **Biểu mẫu Đăng ký Tư vấn thông minh (Registration Modal / Inline Form):**
   - Khi bấm **"Đăng ký tư vấn"** từ thẻ của một khóa học cụ thể, ô *"Khóa học quan tâm"* sẽ được tự động chọn sẵn đúng khóa đó (kèm lựa chọn *"Chưa rõ – Cần tư vấn chọn cấp độ"*).
   - Các trường tối giản để tăng tỷ lệ điền form: Họ và tên, Số điện thoại / Zalo, Khóa học quan tâm, Ca học ưu tiên (Sáng / Chiều).

---

## 4. Chiến lược Responsive (Mobile-First Adaptation)

| Breakpoint | Layout điều chỉnh |
| :--- | :--- |
| **Desktop (`≥ 1024px`)** | Hero 2 cột, 3 Card khóa học nằm ngang, Syllabus chia 2 cột (70/30 sticky), 2 Floating Cards cuối trang nằm ngang. |
| **Tablet (`768px – 1023px`)** | Hero 2 cột thu gọn, 3 Card khóa học chuyển dạng 1 cột nổi bật + 2 cột hoặc trượt ngang gọn, Syllabus 1 cột. |
| **Mobile (`< 768px`)** | Menu chuyển thành Drawer trượt kính mờ; Hero xếp dọc (Headline + CTA trước, Ảnh + Stats bên dưới); Segmented Tabs cho 3 khóa có thể chạm dễ dàng bằng ngón tay (`min-height: 44px`); Nút CTA nổi cố định nhỏ gọn dưới đáy màn hình (*"Đăng ký tư vấn"*). |
