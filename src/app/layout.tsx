import type { Metadata } from "next";
import {
  Be_Vietnam_Pro,
  Plus_Jakarta_Sans,
  Space_Grotesk,
} from "next/font/google";
import "./globals.css";

const beVietnamPro = Be_Vietnam_Pro({
  subsets: ["latin", "vietnamese"],
  weight: ["600", "700", "800"],
  variable: "--font-be-vietnam-pro",
  display: "swap",
});

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ["latin", "vietnamese"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-plus-jakarta-sans",
  display: "swap",
});

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-space-grotesk",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://vfxacademy.vn"),
  title: {
    default: "VFX ACADEMY — Hệ thống Đào tạo Nghề Media 3 Cấp độ | VFXGROUP",
    template: "%s | VFX ACADEMY",
  },
  description:
    "Hệ thống đào tạo nghề Media thực chiến thuộc VFXGROUP: Khóa Cơ bản (6tr - 8 buổi), Khóa Nâng cao (12tr - 14 buổi), Khóa Nghề Media (22tr - 1 tháng). 70% thực hành trên thiết bị thật, dự án tốt nghiệp thực tế, cơ hội thực tập tại VFXGROUP.",
  keywords: [
    "VFX Academy",
    "VFXGROUP",
    "đào tạo nghề media",
    "khóa học quay dựng video",
    "khóa học sản xuất video bán hàng",
    "học quay phim dựng phim Hà Nội",
    "ứng dụng AI trong sản xuất video",
  ],
  icons: {
    icon: "/brand/vfxgroup-mark.jpg",
    apple: "/brand/vfxgroup-mark.jpg",
  },
  openGraph: {
    title: "VFX ACADEMY — Hệ thống Đào tạo Nghề Media 3 Cấp độ",
    description:
      "Học để biết – Học để làm tốt – Học để trở thành người làm nghề Media chuyên nghiệp. 30% lý thuyết, 70% thực hành thiết bị thật tại 42/111 Nguyễn Xiển, Hà Nội.",
    type: "website",
    locale: "vi_VN",
    images: [
      {
        url: "/brand/vfxgroup-mark.jpg",
        width: 1024,
        height: 1024,
        alt: "VFX ACADEMY — Công ty TNHH VFXGROUP",
      },
    ],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="vi"
      className={`${beVietnamPro.variable} ${plusJakartaSans.variable} ${spaceGrotesk.variable}`}
    >
      <body className="min-h-screen bg-white text-slate-900 antialiased selection:bg-[#0057FF]/15 selection:text-[#0057FF]">
        {children}
      </body>
    </html>
  );
}
