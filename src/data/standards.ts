import type { TrainingStandard } from "@/types/academy";

export const TRAINING_STANDARDS: TrainingStandard[] = [
  {
    label: "Lịch học",
    value: "Thứ 2 – 3 – 4 – 5",
    detail: "Duy trì nhịp thực hành liên tục, dễ sắp xếp công việc cá nhân.",
    icon: "calendar",
  },
  {
    label: "Ca học",
    value: "Sáng hoặc Chiều",
    detail: "Linh hoạt lựa chọn khung giờ phù hợp với sinh viên & người đi làm.",
    icon: "clock",
  },
  {
    label: "Phương pháp",
    value: "30% Lý thuyết – 70% Thực hành",
    detail: "Tập trung cầm máy, setup ánh sáng và dựng phim ngay tại lớp.",
    icon: "layers",
  },
  {
    label: "Sĩ số tinh gọn",
    value: "5–8 học viên / lớp",
    detail: "Giảng viên kèm sát từng góc máy, thông số và nhịp dựng.",
    icon: "users",
  },
  {
    label: "Thiết bị thực tế",
    value: "Máy quay, Lens, Gimbal, Đèn, Mic",
    detail: "Học trực tiếp trên hệ thống thiết bị sản xuất chuyên nghiệp.",
    icon: "camera",
  },
  {
    label: "Kiểm tra năng lực",
    value: "Bài thực hành từng buổi",
    detail: "Mỗi buổi học đều có sản phẩm cụ thể và nhận xét trực tiếp.",
    icon: "check",
  },
  {
    label: "Tốt nghiệp",
    value: "Dự án video hoàn chỉnh",
    detail: "Bảo vệ sản phẩm cuối khóa theo thang chuẩn 100 điểm.",
    icon: "award",
  },
];

export const ACADEMY_DIFFERENTIATORS: string[] = [
  "Học trực tiếp trên thiết bị quay phim, lens, gimbal, đèn, mic thực tế.",
  "Không chỉ học lý thuyết — mỗi buổi học đều có sản phẩm thực hành.",
  "Tham gia môi trường sản xuất thực tế theo đúng quy trình ekip chuyên nghiệp.",
  "Cơ hội thực tập và cộng tác ngay trong hệ sinh thái VFXGROUP.",
  "Xây dựng Portfolio hoàn chỉnh để ứng tuyển doanh nghiệp hoặc nhận dự án riêng.",
];
