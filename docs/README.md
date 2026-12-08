# VFX ACADEMY — Tài liệu Thiết kế & Kiến trúc Website

Bộ tài liệu thiết kế kỹ thuật, nhận diện giao diện và bố cục cho website giới thiệu hệ thống đào tạo **VFX ACADEMY – ĐÀO TẠO NGHỀ MEDIA** (thuộc hệ sinh thái **VFXGROUP**).

---

## Mục lục tài liệu

| STT | Tài liệu | Nội dung chính |
| :---: | :--- | :--- |
| **01** | [01-product-overview.md](./01-product-overview.md) | Tổng quan sản phẩm, mục tiêu website, định vị 3 cấp độ khóa học, USP và định hướng mở rộng. |
| **02** | [02-system-architecture.md](./02-system-architecture.md) | Kiến trúc hệ thống, Tech Stack đề xuất (Next.js + TypeScript + Tailwind CSS), cấu trúc thư mục, Data Schema & SEO. |
| **03** | [03-design-system.md](./03-design-system.md) | Hệ thống thiết kế UI: quy tắc dùng logo `public/brand/`, bảng màu Hybrid (Light/Dark + Gradient Cyan–Blue–Violet), Typography tiếng Việt, UI Kit. |
| **04** | [04-ui-layout-and-wireframes.md](./04-ui-layout-and-wireframes.md) | Sơ đồ trang, bố cục chi tiết 7 section trang chủ (Wireframe), trải nghiệm tương tác và chuẩn Responsive. |
| **05** | [plan.md](../plan.md) | Kế hoạch triển khai chi tiết từng task (Next.js App Router + TypeScript + Tailwind CSS) kèm thông tin liên hệ thật từ `comdothohoian.com`. |

---

## Tài nguyên thương hiệu hiện có

- `public/brand/vfxgroup-academy-transparent.png` — Logo ngang nền trong suốt (dùng cho nền sáng).
- `public/brand/vfxgroup-mark.jpg` — Biểu tượng cánh chim nền xanh Navy đậm `#0B1938` (dùng cho nền tối, favicon, OpenGraph).

---

## Kế hoạch triển khai (Implementation Roadmap)

1. **Giai đoạn 1 — Khởi tạo & Design Foundation:** Khởi tạo dự án Next.js + TypeScript + Tailwind CSS, cấu hình font chữ (`Be Vietnam Pro`, `Plus Jakarta Sans`, `Space Grotesk`) và Design Tokens.
2. **Giai đoạn 2 — Data Layer:** Chuẩn hóa toàn bộ dữ liệu 3 khóa học (8 buổi, 14 buổi, 4 tuần), quy chuẩn tổ chức và thang điểm đánh giá 100 điểm vào `src/data/`.
3. **Giai đoạn 3 — Giao diện Landing Page & Tương tác:** Xây dựng 7 section chuẩn bố cục, trình xem giáo trình tương tác (Tabs), biểu đồ trọng số điểm và Modal đăng ký tư vấn.
4. **Giai đoạn 4 — Trang chi tiết khóa học & Tối ưu:** Tạo trang `/khoa-hoc/[slug]`, tối ưu responsive trên Mobile/Tablet, SEO Metadata & kiểm thử hiển thị.

---

## Các thông tin cần chốt trước khi code

1. **Tech Stack:** Xác nhận dùng **Next.js (App Router) + TypeScript + Tailwind CSS** (tối ưu SEO & dễ mở rộng) hay chỉ cần **Vite + React** (static SPA)?
2. **Thông tin liên hệ hiển thị ở Footer & Floating Card:** Địa chỉ cơ sở đào tạo, Số điện thoại / Zalo hotline, Email, link Fanpage/TikTok/YouTube (nếu chưa có sẽ dùng placeholder dễ thay thế sau).
3. **Hình ảnh minh họa:** Bạn có ảnh thực tế lớp học/studio không, hay muốn tạo bộ ảnh minh họa studio chuyên nghiệp trước để lên layout hoàn chỉnh?
