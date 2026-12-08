import type { EvaluationCriterion, EvaluationTier } from "@/types/academy";

export const EVALUATION_CRITERIA: EvaluationCriterion[] = [
  {
    name: "Kỹ thuật quay",
    weight: 20,
    description:
      "Làm chủ thông số máy quay (khẩu độ, tốc độ, ISO), lấy nét, ổn định và chuyển động máy.",
  },
  {
    name: "Bố cục và ánh sáng",
    weight: 20,
    description:
      "Ngôn ngữ khung hình, góc máy, chiều sâu hậu cảnh và kiểm soát ánh sáng điện ảnh.",
  },
  {
    name: "Dựng và chỉnh màu",
    weight: 20,
    description:
      "Nhịp dựng (pacing), kể chuyện hình ảnh (storytelling), cân bằng màu sắc và hoàn thiện hậu kỳ.",
  },
  {
    name: "Kịch bản và nội dung",
    weight: 15,
    description:
      "Cấu trúc kịch bản bán hàng/review/TVC, thông điệp rõ ràng và tính ứng dụng thương mại.",
  },
  {
    name: "Tác phong sản xuất",
    weight: 15,
    description:
      "Kỷ luật tiến độ, phối hợp ekip trên set, chuẩn bị thiết bị và xử lý tình huống thực tế.",
  },
  {
    name: "Âm thanh",
    weight: 10,
    description:
      "Chất lượng thu âm sạch, xử lý tạp âm, nhạc nền và hiệu ứng Foley hài hòa.",
  },
];

export const EVALUATION_TIERS: EvaluationTier[] = [
  {
    range: "95 – 100 điểm",
    label: "Xuất sắc",
    description:
      "Đủ năng lực đảm nhận dự án thương mại độc lập & ưu tiên xét thực tập tại VFXGROUP.",
    tone: "accent",
  },
  {
    range: "85 – 94 điểm",
    label: "Khá",
    description:
      "Vững tay nghề quay – dựng – chỉnh màu, sẵn sàng tham gia ekip Media chuyên nghiệp.",
    tone: "primary",
  },
  {
    range: "70 – 84 điểm",
    label: "Đạt yêu cầu",
    description:
      "Nắm chắc quy trình sản xuất cơ bản, hoàn thiện sản phẩm đúng tiêu chuẩn đầu ra.",
    tone: "info",
  },
  {
    range: "Dưới 70 điểm",
    label: "Cần học bổ sung",
    description:
      "Được giảng viên định hướng kèm bổ sung các kỹ năng còn yếu trước khi cấp chứng nhận.",
    tone: "warning",
  },
];
