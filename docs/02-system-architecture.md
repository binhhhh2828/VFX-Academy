# 02. Kiến trúc hệ thống (System Architecture)

Tài liệu này mô tả kiến trúc kỹ thuật, công nghệ đề xuất, cấu trúc thư mục và mô hình dữ liệu cho website **VFX ACADEMY**.

---

## 1. Tech Stack đề xuất

Vì mục tiêu là website giới thiệu thông tin khóa học chuyên nghiệp, tốc độ tải cực nhanh, tối ưu SEO (để học viên tìm kiếm trên Google) và dễ bảo trì/mở rộng:

| Thành phần | Công nghệ đề xuất | Lý do lựa chọn |
| :--- | :--- | :--- |
| **Framework** | **Next.js 15+ (App Router)** *(hoặc Vite + React 19 nếu chỉ deploy static đơn giản)* | Hỗ trợ SSG/SSR chuẩn SEO (Metadata, OpenGraph), tối ưu ảnh `next/image`, routing mượt cho trang chi tiết từng khóa học (`/khoa-hoc/[slug]`). |
| **Ngôn ngữ** | **TypeScript** | Đảm bảo an toàn kiểu dữ liệu cho toàn bộ giáo trình 3 khóa, tiêu chí chấm điểm và form đăng ký. |
| **Styling** | **Tailwind CSS v4** | Xây dựng Design Tokens (màu sắc, gradient, glassmorphism, typography) đồng nhất và responsive nhanh. |
| **Animation** | **Framer Motion** (hoặc CSS Scroll-driven + Transitions nhẹ) | Tạo chuyển động mượt mà kiểu Creative Agency (fade-up, tab indicator, prism glow) mà vẫn giữ Core Web Vitals xanh. |
| **Icons** | **Lucide React** | Bộ icon nét mảnh, hiện đại, đồng bộ với phong cách UI của cả 2 ảnh tham chiếu. |
| **Validation / Form** | **React Hook Form + Zod** | Kiểm tra dữ liệu form đăng ký tư vấn (Họ tên, SĐT, Khóa quan tâm, Ca học) chặt chẽ. |
| **Data Layer** | **Structured TypeScript Modules (`src/data/`)** | Giai đoạn 1 dùng dữ liệu tĩnh có cấu trúc chuẩn, dễ dàng nâng cấp lên Headless CMS (Sanity/Strapi) hoặc Database ở Giai đoạn 2. |

---

## 2. Sơ đồ kiến trúc tổng thể

```mermaid
flowchart TD
    User["Học viên / Khách truy cập"] --> CDN["Edge CDN & Static Assets (/public/brand)"]
    User --> App["Next.js App Router Frontend"]

    subgraph App["Frontend Application Layer"]
        Home["Landing Page (/)"]
        CourseDetail["Chi tiết Khóa học (/khoa-hoc/[slug])"]
        Curriculum["Interactive Syllabus & Comparison"]
        LeadForm["Form Đăng ký Tư vấn / Giữ chỗ"]
    end

    subgraph Data["Domain Data Layer (src/data)"]
        CoursesData["courses.ts (3 khóa học, 8/14 buổi, 4 tuần)"]
        StandardsData["training-standards.ts (Quy chuẩn & Lịch học)"]
        RubricData["evaluation-rubric.ts (Thang điểm 100)"]
        BrandData["brand.ts (USP, KPIs, VFXGROUP Ecosystem)"]
    end

    App --> Data
    LeadForm --> API["Route Handler (/api/register)"]
    API --> Notify["Webhook: Google Sheets / Telegram / Zalo / Email"]
```

---

## 3. Cấu trúc thư mục dự án (Directory Structure)

```text
d:\VFX Academy\
├── docs/                                # Tài liệu dự án (Product, Architecture, Design, UI)
├── public/
│   ├── brand/
│   │   ├── vfxgroup-academy-transparent.png   # Logo ngang (dùng trên nền sáng)
│   │   └── vfxgroup-mark.jpg                  # Biểu tượng nền xanh đậm (dùng cho dark/favicon/OG)
│   └── images/                          # Ảnh thực hành studio, thiết bị, học viên (WebP/AVIF)
├── src/
│   ├── app/
│   │   ├── layout.tsx                   # Root layout, Google Fonts, Metadata SEO
│   │   ├── globals.css                  # Design tokens, custom utilities, gradient classes
│   │   ├── page.tsx                     # Trang chủ tổng hợp toàn bộ hệ thống đào tạo
│   │   ├── khoa-hoc/
│   │   │   └── [slug]/page.tsx          # Trang chi tiết riêng cho từng khóa (SEO deep-link)
│   │   └── api/
│   │       └── register/route.ts        # API nhận form đăng ký tư vấn
│   ├── components/
│   │   ├── layout/
│   │   │   ├── Navbar.tsx               # Floating glass header (học từ ảnh 1)
│   │   │   └── Footer.tsx               # Dark cinematic footer + brand strip (học từ ảnh 2)
│   │   ├── sections/
│   │   │   ├── HeroSection.tsx          # Split/Full-bleed Hero + Floating Stats Card
│   │   │   ├── PhilosophySection.tsx    # 3 Cấp độ & Tư duy đào tạo VFXGROUP
│   │   │   ├── CourseTiersSection.tsx   # 3 Card khóa học nổi bật (Cơ bản / Nâng cao / Nghề)
│   │   │   ├── SyllabusExplorer.tsx     # Trình xem giáo trình chi tiết (Tabs 3 khóa + Accordion)
│   │   │   ├── StandardsSection.tsx     # Quy chuẩn tổ chức đào tạo (Lịch học, 30/70, Thiết bị)
│   │   │   ├── EvaluationSection.tsx    # Hệ thống đánh giá đầu ra 100 điểm & Xếp loại
│   │   │   ├── EcosystemCtaSection.tsx  # Dự án tốt nghiệp, Thực tập VFXGROUP + Floating Cards
│   │   │   └── RegistrationModal.tsx    # Form đăng ký tư vấn nhanh
│   │   └── ui/
│   │       ├── Button.tsx               # Primary Gradient, Secondary Glass, Outline
│   │       ├── Badge.tsx                # Pill eyebrow badge
│   │       ├── GlassCard.tsx            # Card bo góc + hiệu ứng kính mờ
│   │       └── SectionHeading.tsx       # Tiêu đề 2 tông màu (Dark + Gradient/Accent keyword)
│   ├── data/
│   │   ├── courses.ts                   # Dữ liệu chi tiết 3 khóa học
│   │   ├── standards.ts                 # Quy chuẩn tổ chức & thiết bị
│   │   ├── evaluation.ts                # 6 tiêu chí chấm điểm & 4 mức xếp loại
│   │   └── navigation.ts                # Menu links, thông tin liên hệ
│   └── types/
│       └── academy.ts                   # TypeScript interfaces
├── package.json
├── tsconfig.json
└── next.config.ts
```

---

## 4. Mô hình dữ liệu cốt lõi (Data Schema)

File `src/types/academy.ts` sẽ chuẩn hóa toàn bộ thông tin nghiệp vụ để tái sử dụng xuyên suốt các component (Card so sánh, Tab giáo trình, Trang chi tiết, Form đăng ký):

```typescript
export type CourseLevel = 'basic' | 'advanced' | 'career';

export interface SyllabusItem {
  index: string;          // "01", "02" hoặc "Tuần 1"
  title: string;          // Tiêu đề buổi/tuần
  topics: string[];       // Danh sách nội dung đào tạo
  highlight?: boolean;    // Đánh dấu buổi quan trọng (AI, Bảo vệ sản phẩm...)
}

export interface CourseProgram {
  id: CourseLevel;
  slug: string;           // "co-ban" | "nang-cao" | "nghe-media"
  code: string;           // "KHÓA 01" | "KHÓA 02" | "KHÓA 03"
  levelLabel: string;     // "CƠ BẢN" | "NÂNG CAO" | "NGHỀ MEDIA"
  tagline: string;        // "Học để biết" | "Học để làm tốt" | "Học để thành chuyên gia"
  title: string;          // "LÀM CHỦ KỸ THUẬT QUAY & EDIT"
  price: number;          // 6000000 | 12000000 | 22000000
  priceFormatted: string; // "6.000.000đ"
  duration: string;       // "8 buổi học" | "14 buổi học" | "1 tháng (4 tuần)"
  targetAudience: string;
  goal: string;
  roleBadge?: string;     // "Phổ biến nhất" (Khóa 02) / "Cam kết Portfolio & Ekip" (Khóa 03)
  featured?: boolean;
  syllabusType: 'sessions' | 'weeks';
  syllabus: SyllabusItem[];
  outcomes: string[];
  graduationProject?: string; // Nhấn mạnh dự án tốt nghiệp thực tế cho Khóa 03
}

export interface EvaluationCriterion {
  name: string;           // "Kỹ thuật quay", "Bố cục và ánh sáng"...
  weight: number;         // 20, 20, 10, 15, 20, 15 (Tổng = 100)
  description: string;
}

export interface EvaluationTier {
  range: string;          // "< 70 điểm", "70–84 điểm", "85–94 điểm", "95–100 điểm"
  label: string;          // "Cần học bổ sung", "Đạt yêu cầu", "Khá", "Xuất sắc"
  colorToken: 'warning' | 'info' | 'primary' | 'accent';
}
```

---

## 5. Hiệu năng, SEO & Bảo mật (Non-Functional Requirements)

- **SEO tiếng Việt:** Title, Meta Description, OpenGraph sử dụng `vfxgroup-mark.jpg`, cấu trúc Heading chuẩn (`H1` duy nhất ở Hero, `H2` cho mỗi section, `H3` cho từng khóa học), JSON-LD Schema loại `Course` cho 3 khóa học.
- **Hiệu năng (Core Web Vitals):**
  - Hình ảnh tối ưu bằng `next/image` với `priority` cho Hero và `loading="lazy"` cho các section dưới.
  - Font chữ load qua `next/font/google` (không gây nhảy layout CLS).
- **Bảo mật Form:** Validate đầu vào bằng Zod cả Client & Server, chống spam cơ bản bằng honeypot field + rate limiting nhẹ ở API route.
