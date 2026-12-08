import type { ContactInfo } from "@/types/academy";

export const CONTACT_INFO: ContactInfo = {
  brandName: "VFX ACADEMY",
  companyLegalName: "Công ty TNHH VFXGROUP",
  taxId: "0110033939",
  address: "42/111 Nguyễn Xiển, Hà Nội",
  mapsQueryUrl:
    "https://www.google.com/maps/search/?api=1&query=42%2F111+Nguy%E1%BB%85n+Xi%E1%BB%83n%2C+H%C3%A0+N%E1%BB%99i",
  hotlineDisplay: "097 538 88 86",
  hotlineHref: "tel:0975388886",
  zaloHref: "https://zalo.me/0975388886",
  // Điền email chính thức tại đây khi cần hiển thị
  email: undefined,
  scheduleSummary: "Thứ 2 – Thứ 3 – Thứ 4 – Thứ 5",
  shiftSummary: "Ca sáng hoặc Ca chiều (Linh hoạt theo lớp)",
};

export const NAV_LINKS = [
  { label: "Vấn đề", href: "/#van-de" },
  { label: "3 Cấp độ", href: "/#lo-trinh" },
  { label: "Nội dung học", href: "/#giao-trinh" },
  { label: "Quy chuẩn", href: "/#quy-chuan" },
  { label: "Hỏi đáp", href: "/#faq" },
] as const;
