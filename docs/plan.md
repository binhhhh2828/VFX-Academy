# Kế hoạch Triển khai Website — VFX ACADEMY (Đào tạo Nghề Media)

> **Tech Stack đã chốt:** Next.js (App Router) + TypeScript + Tailwind CSS (tối ưu SEO, hiệu năng cao, dễ mở rộng).  
> **Tài liệu thiết kế tham chiếu:** [docs/README.md](./docs/README.md) (`01` → `04`).

---

## 1. Thông tin liên hệ chính thức (Đã xác thực từ `comdothohoian.com`)

| Hạng mục | Dữ liệu thực tế | Ghi chú triển khai |
| :--- | :--- | :--- |
| **Đơn vị chủ quản** | **Công ty TNHH VFXGROUP** (MST: `0110033939`) | Hiển thị ở Footer & Metadata bản quyền |
| **Địa chỉ cơ sở đào tạo** | **42/111 Nguyễn Xiển, Hà Nội** | Hiển thị ở Floating Card cuối trang & Footer + link Google Maps |
| **Hotline / Zalo tư vấn** | **097 538 88 86** (`tel:0975388886`) | Nút gọi nhanh + liên kết Zalo (`https://zalo.me/0975388886`) |
| **Email** | *Chưa niêm yết trên `comdothohoian.com`* | Cấu hình biến tập trung trong `src/data/contact.ts` (ẩn hoặc điền bổ sung sau khi bạn cung cấp) |
| **Lịch học quy chuẩn** | **Thứ 2 – Thứ 3 – Thứ 4 – Thứ 5** (Ca sáng hoặc Ca chiều) | Hiển thị ở Floating Card Lịch học & Section Quy chuẩn |

---

## 2. Lộ trình triển khai chi tiết theo từng Task

### Phase 1: Khởi tạo dự án & Nền tảng Design System
- [ ] **Task 1.1 — Khởi tạo Next.js (App Router) + TypeScript + Tailwind CSS**
  - Cài đặt `next`, `react`, `react-dom`, `typescript`, `tailwindcss`, `lucide-react`, `zod`.
  - Giữ nguyên thư mục `public/brand/` (`vfxgroup-academy-transparent.png`, `vfxgroup-mark.jpg`) và `docs/`.
  - Cấu hình `next.config.ts` và `tsconfig.json` (`@/*` path alias).
- [ ] **Task 1.2 — Cấu hình Typography tiếng Việt & Design Tokens**
  - Nạp 3 font Google qua `next/font/google` trong `src/app/layout.tsx`: `Be Vietnam Pro` (Heading), `Plus Jakarta Sans` (Body), `Space Grotesk` (Số liệu/Mã buổi/Ticker).
  - Định nghĩa toàn bộ color tokens trong `src/app/globals.css`: Deep Navy (`#050B18`, `#0B1938`), Electric Blue (`#0057FF`), Cyan–Blue–Violet gradient, Soft Ice (`#F4F6FB`), hiệu ứng Prism Light Beams, Dot-Matrix và Glassmorphism.
- [ ] **Task 1.3 — Chuẩn bị hình ảnh minh họa Studio/Media (`public/images/`)**
  - Tạo/tối ưu bộ ảnh chất lượng cao mang phong cách điện ảnh cho:
    1. Hero studio quay phim / ekip media (`hero-studio.jpg`).
    2. Section Tư duy đào tạo — thiết bị thực tế: máy quay, lens, gimbal, đèn (`equipment-practice.jpg`).
    3. Banner Dự án tốt nghiệp & Hệ sinh thái VFXGROUP (`ecosystem-banner.jpg`).

---

### Phase 2: Tầng Dữ liệu & Kiểu dữ liệu (Domain Data Layer)
- [ ] **Task 2.1 — Định nghĩa TypeScript Interfaces (`src/types/academy.ts`)**
  - `CourseProgram`, `SyllabusItem`, `TrainingStandard`, `EvaluationCriterion`, `EvaluationTier`, `ContactInfo`, `RegistrationPayload`.
- [ ] **Task 2.2 — Nhập đầy đủ nội dung 3 khóa học & quy chuẩn (`src/data/`)**
  - `src/data/courses.ts`:
    - **Khóa 01 – Cơ bản** (`6.000.000đ` · 8 buổi chi tiết `01`–`08` · Đầu ra video 30–60s).
    - **Khóa 02 – Nâng cao** (`12.000.000đ` · 14 buổi chi tiết `01`–`14` · Đầu ra bán hàng/xây kênh/AI · Badge *Sản phẩm chủ lực*).
    - **Khóa 03 – Nghề Media** (`22.000.000đ` · 1 tháng / 4 tuần năng lực · Đầu ra Portfolio + Dự án tốt nghiệp thực tế + Thực tập VFXGROUP).
  - `src/data/standards.ts`: 7 quy chuẩn tổ chức đào tạo (T2–T5, Sáng/Chiều, 30/70, 5–8 HV/lớp, Thiết bị, Kiểm tra từng buổi, Dự án tốt nghiệp) + 5 điểm khác biệt USP.
  - `src/data/evaluation.ts`: 6 tiêu chí trọng số tổng 100 điểm (`20 + 20 + 10 + 15 + 20 + 15`) và 4 mức xếp loại (`<70`, `70–84`, `85–94`, `95–100`).
  - `src/data/contact.ts`: Thông tin liên hệ thật của **Công ty TNHH VFXGROUP** (`42/111 Nguyễn Xiển, Hà Nội`, Hotline `097 538 88 86`, MST `0110033939`).

---

### Phase 3: Xây dựng UI Kit & Layout khung
- [ ] **Task 3.1 — Bộ UI Components dùng chung (`src/components/ui/`)**
  - `Button.tsx` (Primary Gradient Pill, Secondary Light, Secondary Dark).
  - `Badge.tsx` (Pill Eyebrow Badge).
  - `SectionHeading.tsx` (Tiêu đề 2 tông màu + gạch accent ngắn).
  - `BrandLogo.tsx` (Tự động chọn `vfxgroup-academy-transparent.png` cho nền sáng và `vfxgroup-mark.jpg` + text lockup trắng cho nền tối).
- [ ] **Task 3.2 — Navigation & Footer (`src/components/layout/`)**
  - `Navbar.tsx`: Floating glass header học theo Ảnh 1, đổi tông mượt khi cuộn từ Hero tối xuống nội dung sáng, kèm Mobile Menu Drawer.
  - `Footer.tsx`: Nền Navy `#050B18`, thông tin pháp lý Công ty TNHH VFXGROUP, địa chỉ `42/111 Nguyễn Xiển, Hà Nội`, hotline `097 538 88 86`, links nhanh 3 khóa học.

---

### Phase 4: Xây dựng 7 Section Trang chủ (`src/components/sections/`)
- [ ] **Task 4.1 — `HeroSection.tsx`**
  - Nền Dark Navy + Prism Light Beams & Dot-Matrix (Ảnh 2) kết hợp bố cục 2 cột + Floating Photo & Glass KPI Card (`70% Thực hành` | `5–8 HV/Lớp`) (Ảnh 1) + dải ticker cuối Hero.
- [ ] **Task 4.2 — `PhilosophySection.tsx`**
  - Bố cục 2 cột nền sáng (Ảnh 1): Ảnh thiết bị thật bên trái, 5 điểm khác biệt VFX ACADEMY + 2 KPI lớn (`30/70`, `100%`) bên phải.
- [ ] **Task 4.3 — `CourseTiersSection.tsx`**
  - Nền Soft Ice `#F4F6FB`, lưới 3 thẻ khóa học cân đối:
    - Khóa 01 (Trắng sạch) · Khóa 02 (Nổi bật viền xanh/tím + Badge *Sản phẩm chủ lực*) · Khóa 03 (Dark Navy Premium Card viền Cyan–Violet).
  - Nút **"Xem giáo trình"** tự động cuộn và chọn đúng Tab ở Section 4; nút **"Đăng ký tư vấn"** mở Form và chọn sẵn khóa đó.
- [ ] **Task 4.4 — `SyllabusExplorer.tsx`**
  - Segmented Tabs chuyển mượt giữa 3 khóa học.
  - Cột trái (70%): Bảng/Timeline chi tiết 8 buổi, 14 buổi hoặc 4 tuần (đánh dấu nổi bật buổi AI Media, Tổ chức sản xuất, Bảo vệ sản phẩm).
  - Cột phải (30%, Sticky): Hộp Mục tiêu, Đầu ra cam kết, Dự án tốt nghiệp (Khóa 03), Học phí & CTA.
- [ ] **Task 4.5 — `StandardsSection.tsx`**
  - Bento Grid trực quan hóa 7 hạng mục Quy chuẩn tổ chức đào tạo.
- [ ] **Task 4.6 — `EvaluationSection.tsx`**
  - Cột trái: 6 thanh trọng số trực quan (tổng 100 điểm).
  - Cột phải: 4 thẻ mức xếp loại đầu ra (`< 70`, `70–84`, `85–94`, `95–100`).
- [ ] **Task 4.7 — `EcosystemCtaSection.tsx`**
  - Dark Cinematic Banner nhấn mạnh **Dự án tốt nghiệp thực tế** & **Thực tập trong hệ sinh thái VFXGROUP**.
  - 2 Floating Cards chồng mép dưới (học trực tiếp từ cuối Ảnh 1):
    - **Card 1 — Tham quan cơ sở & Liên hệ:** `42/111 Nguyễn Xiển, Hà Nội` · Hotline/Zalo `097 538 88 86`.
    - **Card 2 — Lịch học & Đăng ký tư vấn nhanh:** Thứ 2 – Thứ 5 (Ca sáng / Ca chiều) + nút mở Form / điền Form trực tiếp.

---

### Phase 5: Form Đăng ký Tư vấn, Trang chi tiết SEO & Kiểm thử
- [ ] **Task 5.1 — Form Đăng ký Tư vấn & API Route**
  - `RegistrationModal.tsx` + Form inline với validation `Zod` (Họ tên, Số điện thoại/Zalo, Khóa quan tâm, Ca học Sáng/Chiều, Ghi chú).
  - `src/app/api/register/route.ts`: Validate server-side, lưu log/sẵn sàng gắn Webhook (Google Sheets / Telegram / Zalo OA), trả về trạng thái xác nhận đẹp kèm nút gọi/nhắn Zalo ngay.
- [ ] **Task 5.2 — Trang chi tiết từng khóa học (`/khoa-hoc/[slug]/page.tsx`)**
  - Static Generation (`generateStaticParams`) cho `/khoa-hoc/co-ban`, `/khoa-hoc/nang-cao`, `/khoa-hoc/nghe-media`.
  - Metadata SEO động (`generateMetadata`) + JSON-LD Schema `Course` riêng cho từng khóa để tối ưu hiển thị Google & chạy Ads.
- [ ] **Task 5.3 — Kiểm thử Build, SEO & Responsive**
  - Chạy `npm run build` & `npm run lint` đảm bảo 0 lỗi TypeScript/ESLint.
  - Kiểm tra hiển thị thực tế trên trình duyệt (Desktop 1440px & Mobile 390px), kiểm tra tương phản logo, chuyển Tab giáo trình, submit Form tư vấn.

---

## 3. Tiêu chí hoàn thành (Definition of Done)
- Toàn bộ nội dung 3 khóa học (8 buổi, 14 buổi, 4 tuần), quy chuẩn đào tạo, thang điểm 100 và thông tin liên hệ thật (`42/111 Nguyễn Xiển, Hà Nội` · `097 538 88 86` · `Công ty TNHH VFXGROUP`) hiển thị chính xác 100%.
- Giao diện kết hợp nhuần nhuyễn bố cục sạch của Ảnh 1 và chất chữ/màu/ánh sáng điện ảnh của Ảnh 2 + Logo VFXGROUP.
- Form tư vấn hoạt động mượt, chọn sẵn khóa học theo nút bấm, có thông báo xác nhận rõ ràng.
- `next build` thành công không lỗi, chuẩn SEO Metadata + JSON-LD + Responsive Mobile/Desktop.
