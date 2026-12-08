# 03. Hệ thống Thiết kế & Giao diện (Design System & UI Kit)

Tài liệu này định nghĩa ngôn ngữ thị giác cho **VFX ACADEMY**, kết hợp hài hòa giữa **3 nguồn cảm hứng cốt lõi**:
1. **Nhận diện thương hiệu VFXGROUP (`public/brand/`):** Màu xanh Navy sâu (`#0B1938`), xanh dương điện (`#0057FF`), biểu tượng cánh chim sắc nét.
2. **Ảnh tham chiếu 1 (ARCH Education):** Bố cục giáo dục hiện đại, sáng sủa, khoảng thở rộng, navbar kính mờ nổi (floating glass), thẻ khóa học sạch sẽ, các thẻ KPI nổi tạo độ tin cậy cao.
3. **Ảnh tham chiếu 2 (Creative Agency):** Phong cách chữ đậm, sắc nét kiểu studio sáng tạo, dải màu gradient **Cyan → Electric Blue → Violet**, nền tối điện ảnh (Dark Navy) kèm hiệu ứng tia sáng dọc (prism light streaks) và lưới chấm (dot-matrix).

---

## 1. Triết lý thẩm mỹ: "Editorial Clarity meets Cinematic Media"

Thay vì làm toàn bộ trang tối (khó đọc giáo trình chi tiết 8–14 buổi) hoặc toàn bộ trang trắng nhạt (thiếu chất điện ảnh của ngành Media/VFX), website áp dụng chiến lược **Nhịp điệu Sáng – Tối (Light/Dark Rhythm)**:

- **Nền Tối Điện ảnh (`Dark Obsidian Navy`):** Dùng cho **Hero Section**, **Khối AI Media / Dự án Thực chiến**, và **Footer** để tạo ấn tượng thị giác mạnh, đúng chất studio quay dựng chuyên nghiệp (lấy cảm hứng từ Ảnh 2 + Logo `vfxgroup-mark.jpg`).
- **Nền Sáng Hiện đại (`Soft Ice / Pure White`):** Dùng cho **3 Cấp độ Khóa học**, **Trình xem Giáo trình chi tiết**, **Quy chuẩn đào tạo**, và **Thang điểm 100** giúp người đọc quét thông tin dễ dàng, rõ ràng, tạo cảm giác uy tín học thuật (lấy cảm hứng từ Ảnh 1).

---

## 2. Quy tắc sử dụng Logo (`public/brand/`)

| Asset | Đường dẫn | Quy tắc sử dụng |
| :--- | :--- | :--- |
| **Logo ngang trong suốt** | `/brand/vfxgroup-academy-transparent.png` | Dùng trên **nền sáng** (Floating Light Navbar khi cuộn trang, tài liệu in ấn, card trắng). *Lưu ý:* Chữ `VFXGROUP` trong file này là màu đen nên **không đặt trực tiếp trên nền tối**. |
| **Biểu tượng Mark nền Navy** | `/brand/vfxgroup-mark.jpg` | Dùng cho **Favicon**, **OpenGraph Share Image**, **Badge thương hiệu trên nền tối**, hoặc bo tròn (`rounded-full` / `rounded-2xl`) làm biểu tượng đi kèm text lockup chữ trắng `"VFXGROUP"` + `"ACADEMY"` màu Cyan/Blue trên nền tối (Hero / Footer). |

---

## 3. Bảng màu (Color System & Tokens)

### A. Brand & Gradient Accents (Lấy từ Logo VFXGROUP + Ảnh 2)
| Token | Mã màu | Vai trò |
| :--- | :--- | :--- |
| `--brand-navy-950` | `#050B18` | Nền tối sâu nhất (Hero / Footer / Dark Band) |
| `--brand-navy-900` | `#0B1938` | Nền xanh Navy chuẩn của logo `vfxgroup-mark.jpg` |
| `--brand-blue-600` | `#0057FF` | Xanh dương điện chuẩn chữ `ACADEMY` |
| `--accent-cyan` | `#06D6F0` | Điểm nhấn ánh sáng đầu dải gradient (Ảnh 2) |
| `--accent-violet` | `#7C3AED` | Điểm nhấn sáng tạo cuối dải gradient (Ảnh 1 & 2) |
| `--gradient-hero-text` | `linear-gradient(90deg, #06D6F0 0%, #2563EB 50%, #7C3AED 100%)` | Tô màu từ khóa tiêu điểm (VD: *"Nghề Media"*, *"Thực Chiến"*) |
| `--gradient-cta` | `linear-gradient(135deg, #0057FF 0%, #6D28D9 100%)` | Nút bấm CTA chính (Primary Button) |

### B. Light Surfaces & Neutrals (Lấy từ Ảnh 1)
| Token | Mã màu | Vai trò |
| :--- | :--- | :--- |
| `--surface-white` | `#FFFFFF` | Nền Card khóa học, Modal, Table |
| `--surface-soft` | `#F4F6FB` | Nền phân vùng nhẹ (Section nền sáng xen kẽ, giống nền tím-trắng nhạt ở Ảnh 1) |
| `--surface-glass-light` | `rgba(255, 255, 255, 0.78)` | Navbar nổi & Floating Stats Card trên nền sáng (`backdrop-filter: blur(16px)`) |
| `--surface-glass-dark` | `rgba(11, 25, 56, 0.65)` | Floating Card trên nền tối (`border: 1px solid rgba(255,255,255,0.12)`) |
| `--text-primary` | `#0F172A` | Chữ tiêu đề & nội dung chính trên nền sáng |
| `--text-secondary` | `#475569` | Mô tả phụ, caption trên nền sáng |
| `--border-subtle` | `#E2E8F0` | Viền card, bảng giáo trình |

### C. Semantic Colors (Cho Thang điểm 100 & Trạng thái)
- **Xuất sắc (95–100đ):** `#7C3AED` (Violet) / Gradient Cyan–Violet
- **Khá (85–94đ):** `#0057FF` (Electric Blue)
- **Đạt yêu cầu (70–84đ):** `#0EA5E9` (Sky Cyan)
- **Cần bổ sung (< 70đ):** `#F59E0B` (Amber)

---

## 4. Hệ thống Typography (Hỗ trợ tiếng Việt chuẩn đẹp)

Học hỏi phong cách chữ đậm, chắc chắn, khoảng cách chữ (tracking) hẹp ở tiêu đề lớn và sạch sẽ ở văn bản từ cả 2 ảnh, đồng thời đảm bảo **dấu tiếng Việt sắc nét, không bị lệch font**:

- **Font Tiêu đề (Display / Heading):** **`Be Vietnam Pro`** (Weight `700`, `800`) — Thiết kế tối ưu riêng cho dấu tiếng Việt, nét hình học hiện đại tương đồng với font trong Ảnh 1 & Ảnh 2.
- **Font Nội dung (Body / UI):** **`Plus Jakarta Sans`** (Weight `400`, `500`, `600`) — Hiện đại, thoáng, dễ đọc cho bảng giáo trình và mô tả dài.
- **Font Số liệu / Mã buổi / Tagline:** **`Space Grotesk`** (Weight `600`, `700`) — Tạo cảm giác công nghệ/điện ảnh cho các con số học phí (`6.000.000đ`), số buổi (`01`–`14`), điểm số (`100 điểm`), và dải chữ giãn cách (`QUAY PHIM • DỰNG PHIM • AI MEDIA • THỰC CHIẾN`).

### Quy chuẩn kích thước chữ (Type Scale)
| Cấp độ | Desktop | Mobile | Line-Height | Tracking | Ghi chú |
| :--- | :---: | :---: | :---: | :---: | :--- |
| **Hero H1** | `64px` (4rem) | `38px` (2.375rem) | `1.08` | `-0.03em` | Kết hợp 1 dòng/từ khóa tô Gradient (như *"Creative"* ở Ảnh 2 / *"Smarter"* ở Ảnh 1) |
| **Section H2** | `42px` (2.625rem) | `30px` (1.875rem) | `1.15` | `-0.025em` | Có thanh gạch ngang accent ngắn (`48px × 3px`) ngay dưới như Ảnh 1 |
| **Card Title H3** | `22px` (1.375rem) | `20px` (1.25rem) | `1.3` | `-0.015em` | Đậm (`700`) |
| **Body Lead** | `18px` (1.125rem) | `16px` (1rem) | `1.65` | `0` | Dùng cho mô tả dưới H1/H2 |
| **Body Regular** | `15px–16px` | `15px` | `1.6` | `0` | Nội dung giáo trình, đầu ra |
| **Micro / Eyebrow** | `12px–13px` | `12px` | `1.2` | `+0.12em` | Chữ in hoa hoặc pill badge nhỏ trên đầu mỗi section |

---

## 5. Hình khối, Khoảng cách & Hiệu ứng thị giác

- **Container Max-Width:** `1280px` (`max-w-7xl`), padding ngang `24px` (mobile) / `32px` (desktop).
- **Section Spacing:** `96px – 120px` (desktop), `64px` (mobile) để giữ độ thoáng sang trọng giống Ảnh 1.
- **Border Radius:**
  - Floating Navbar & Buttons: `9999px` (Full pill) hoặc `16px` cho thanh navbar nổi.
  - Main Cards (Course, Info, Photo Frame): `24px` (`rounded-3xl`) — đồng bộ với bo góc mềm mại của Ảnh 1.
  - Icon Badges & Inner Pills: `12px` (`rounded-xl`).
- **Hiệu ứng đặc trưng (Signature Visual Motifs lấy từ Ảnh 2):**
  - **Prism Light Beams:** Các dải ánh sáng dọc mờ màu Cyan/Blue/Violet đặt ở nền Hero và Dark CTA Band.
  - **Dot-Matrix Pattern:** Lưới chấm nhỏ opacity `10%–15%` ở góc các khối dark section.
  - **Editorial Accent Rule:** Thanh ngang nhỏ `40px × 2px` màu Cyan/Blue đi kèm câu tuyên ngôn ngắn (VD: *"Không chỉ dạy công cụ."* / *"Đào tạo để làm nghề."* — học trực tiếp từ *"Not just designers. / Growth partners."* trong Ảnh 2).
  - **Bottom Brand Ticker:** Dải chữ in hoa giãn cách ở cuối Hero & Footer: `QUAY PHIM  •  SẢN XUẤT  •  HẬU KỲ  •  AI MEDIA  •  THỰC CHIẾN`.

---

## 6. Bộ Component cốt lõi (UI Component Kit)

1. **Buttons:**
   - `Primary`: Nền `--gradient-cta`, chữ trắng, bo pill (`rounded-full`), hover nâng nhẹ `-translate-y-0.5` + đổ bóng xanh/tím mềm.
   - `Secondary Light`: Nền trắng/glass, viền nhẹ, chữ Navy đậm (như nút *"Explore Courses"* ở Ảnh 1).
   - `Secondary Dark`: Nền trong suốt, viền `white/20`, chữ trắng, hover sáng viền Cyan.
2. **Course Tier Card (3 biến thể):**
   - **Khóa 01 (Cơ bản):** Nền trắng sạch, icon badge xanh nhạt, viền `#E2E8F0`.
   - **Khóa 02 (Nâng cao — Sản phẩm chủ lực):** Nổi bật nhẹ với viền gradient hoặc badge *"Phổ biến nhất"*, shadow sâu hơn.
   - **Khóa 03 (Nghề Media — Cao cấp):** Thẻ phiên bản **Dark Navy Premium** (`#0B1938`) với viền ánh sáng Cyan–Violet, chữ trắng, làm nổi bật vị thế đào tạo nghề 1 tháng & Dự án tốt nghiệp thực tế.
3. **Interactive Syllabus Tabs + Session Rows:**
   - Thanh chuyển đổi 3 khóa dạng pill segmented control.
   - Hiển thị danh sách buổi học (`01`–`08`, `01`–`14`) hoặc lộ trình 4 tuần (`Tuần 1`–`Tuần 4`) dạng lưới 2 cột hoặc timeline sạch sẽ, đi kèm hộp **"Đầu ra cam kết"** ở cột bên cạnh (sticky trên desktop).
4. **Evaluation Rubric Bar (Thang 100 điểm):**
   - Thanh tiến trình ngang trực quan (Progress Bar) hiển thị tỷ trọng từng tiêu chí (`20đ`, `20đ`, `10đ`, `15đ`, `20đ`, `15đ`) + 4 thẻ xếp loại bên dưới.
