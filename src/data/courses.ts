import type { CourseProgram } from "@/types/academy";

export const COURSES: CourseProgram[] = [
  {
    id: "basic",
    slug: "co-ban",
    code: "KHÓA 01",
    levelLabel: "CƠ BẢN",
    tagline: "Học để biết",
    title: "LÀM CHỦ KỸ THUẬT QUAY & EDIT",
    price: 6000000,
    priceFormatted: "6.000.000đ",
    duration: "8 buổi học",
    targetAudience:
      "Dành cho người mới bắt đầu, chưa có kinh nghiệm quay dựng.",
    customerNeed: "Muốn biết quay dựng",
    businessRole: "Thu hút học viên",
    goal: "Tự quay và dựng được video hoàn chỉnh.",
    roleBadge: "Trọng tâm · Nhanh gọn",
    featured: true,
    syllabusType: "sessions",
    syllabus: [
      {
        index: "01",
        title: "Tổng quan nghề Media & thiết bị nền tảng",
        topics: [
          "Tổng quan nghề Media, làm quen máy quay, điện thoại, phụ kiện",
        ],
      },
      {
        index: "02",
        title: "Cấu trúc máy quay & tam giác phơi sáng",
        topics: [
          "Cấu trúc máy quay, lens, khẩu độ, tốc độ màn trập, ISO",
        ],
      },
      {
        index: "03",
        title: "Bố cục khung hình & chuyển động máy",
        topics: [
          "Bố cục khung hình, góc máy, hậu cảnh, chuyển động máy",
        ],
      },
      {
        index: "04",
        title: "Kỹ thuật quay thực tế theo đối tượng",
        topics: [
          "Kỹ thuật quay chân dung, sản phẩm, không gian",
        ],
      },
      {
        index: "05",
        title: "Ánh sáng & Thu âm cơ bản",
        topics: [
          "Ánh sáng tự nhiên, ánh sáng nhân tạo, thu âm",
        ],
      },
      {
        index: "06",
        title: "Kịch bản video & Thực hành quay",
        topics: [
          "Kịch bản video, A-roll, B-roll, thực hành quay",
        ],
        highlight: true,
      },
      {
        index: "07",
        title: "Dựng video & xử lý hậu kỳ hoàn chỉnh",
        topics: [
          "Dựng video, cắt ghép, âm thanh, hiệu ứng, màu sắc",
        ],
      },
      {
        index: "08",
        title: "Hoàn thiện sản phẩm & Đánh giá năng lực",
        topics: [
          "Hoàn thiện sản phẩm, chấm bài và đánh giá năng lực",
        ],
        highlight: true,
      },
    ],
    outcomes: [
      "Tự sản xuất được video ngắn 30–60 giây hoàn chỉnh.",
      "Biết quay, dựng và xuất video đúng định dạng cho các nền tảng.",
      "Nắm vững nền tảng thiết bị, ánh sáng, bố cục để học lên nâng cao.",
    ],
  },
  {
    id: "advanced",
    slug: "nang-cao",
    code: "KHÓA 02",
    levelLabel: "NÂNG CAO",
    tagline: "Học để làm tốt",
    title: "SẢN XUẤT VIDEO BÁN HÀNG & XÂY KÊNH",
    price: 12000000,
    priceFormatted: "12.000.000đ",
    duration: "14 buổi học",
    targetAudience:
      "Dành cho người muốn làm video chuyên nghiệp, quảng cáo, review và phát triển kênh cá nhân.",
    customerNeed: "Muốn làm video kiếm tiền",
    businessRole: "Sản phẩm chủ lực",
    goal: "Làm chủ sản xuất video thương mại và xây dựng kênh.",
    roleBadge: "Nâng cao · Xây kênh",
    featured: false,
    syllabusType: "sessions",
    syllabus: [
      {
        index: "01",
        title: "Tư duy sản xuất video chuyên nghiệp",
        topics: ["Tư duy sản xuất video chuyên nghiệp"],
      },
      {
        index: "02",
        title: "Làm chủ máy quay, lens và thông số kỹ thuật",
        topics: ["Làm chủ máy quay, lens và thông số kỹ thuật"],
      },
      {
        index: "03",
        title: "Bố cục, góc máy và ngôn ngữ hình ảnh",
        topics: ["Bố cục, góc máy và ngôn ngữ hình ảnh"],
      },
      {
        index: "04",
        title: "Chuyển động máy quay chuyên nghiệp",
        topics: ["Chuyển động máy quay chuyên nghiệp"],
      },
      {
        index: "05",
        title: "Quay chân dung, phỏng vấn, nhân vật",
        topics: ["Quay chân dung, phỏng vấn, nhân vật"],
      },
      {
        index: "06",
        title: "Quay sản phẩm, món ăn, dịch vụ",
        topics: ["Quay sản phẩm, món ăn, dịch vụ"],
      },
      {
        index: "07",
        title: "Ánh sáng điện ảnh và setup bối cảnh",
        topics: ["Ánh sáng điện ảnh và setup bối cảnh"],
        highlight: true,
      },
      {
        index: "08",
        title: "Thu âm, xử lý âm thanh, Foley",
        topics: ["Thu âm, xử lý âm thanh, Foley"],
      },
      {
        index: "09",
        title: "Xây dựng kịch bản bán hàng, review, Vlog",
        topics: ["Xây dựng kịch bản bán hàng, review, Vlog"],
      },
      {
        index: "10",
        title: "Tổ chức sản xuất và quay thực tế",
        topics: ["Tổ chức sản xuất và quay thực tế"],
        highlight: true,
      },
      {
        index: "11",
        title: "Dựng video nâng cao, nhịp dựng, storytelling",
        topics: ["Dựng video nâng cao, nhịp dựng, storytelling"],
      },
      {
        index: "12",
        title: "Chỉnh màu, xử lý hình ảnh, âm thanh",
        topics: ["Chỉnh màu, xử lý hình ảnh, âm thanh"],
      },
      {
        index: "13",
        title: "Ứng dụng AI trong sản xuất video",
        topics: ["Ứng dụng AI trong sản xuất video"],
        highlight: true,
      },
      {
        index: "14",
        title: "Sản xuất video hoàn chỉnh, bảo vệ sản phẩm",
        topics: ["Sản xuất video hoàn chỉnh, bảo vệ sản phẩm"],
        highlight: true,
      },
    ],
    outcomes: [
      "Tự xây dựng kịch bản video bán hàng, review, Vlog thu hút.",
      "Quay video sản phẩm, món ăn, dịch vụ và quảng cáo chuẩn thương mại.",
      "Dựng video có nhịp điệu, storytelling và màu sắc chuyên nghiệp.",
      "Biết sản xuất nội dung phục vụ bán hàng, xây kênh và ứng dụng AI.",
    ],
  },
  {
    id: "career",
    slug: "nghe-media",
    code: "KHÓA 03",
    levelLabel: "NGHỀ MEDIA",
    tagline: "Học để làm nghề chuyên nghiệp",
    title: "ĐÀO TẠO TOÀN DIỆN – SẴN SÀNG ĐI LÀM",
    price: 22000000,
    priceFormatted: "22.000.000đ",
    duration: "1 tháng (4 tuần)",
    targetAudience:
      "Dành cho người muốn theo đuổi nghề Media, làm việc tại doanh nghiệp hoặc phát triển đội ngũ sản xuất riêng.",
    customerNeed: "Muốn theo nghề chuyên nghiệp",
    businessRole: "Đào tạo toàn diện · Thực chiến ekip",
    goal: "Đào tạo nhân sự có thể tham gia ekip Media và đi làm ngay.",
    roleBadge: "Đào tạo nghề",
    darkCard: true,
    syllabusType: "weeks",
    syllabus: [
      {
        index: "TUẦN 1",
        title: "KỸ THUẬT QUAY PHIM",
        topics: [
          "Làm chủ máy quay và thiết bị.",
          "Lens, khẩu độ, ISO, tốc độ màn trập.",
          "Bố cục và ngôn ngữ hình ảnh.",
          "Chuyển động máy chuyên nghiệp.",
          "Ánh sáng và âm thanh.",
        ],
      },
      {
        index: "TUẦN 2",
        title: "SẢN XUẤT VIDEO",
        topics: [
          "Xây dựng ý tưởng và kịch bản.",
          "Quay TVC, quảng cáo, review.",
          "Quay chân dung và phỏng vấn.",
          "Quay nhà hàng, thời trang, sản phẩm.",
          "Tổ chức ekip và sản xuất thực tế.",
        ],
        highlight: true,
      },
      {
        index: "TUẦN 3",
        title: "HẬU KỲ & DỰNG PHIM",
        topics: [
          "Dựng video chuyên nghiệp.",
          "Kỹ thuật cắt dựng và kể chuyện.",
          "Chỉnh màu và xử lý hình ảnh.",
          "Xử lý âm thanh và hiệu ứng.",
          "Kỹ thuật xuất bản đa nền tảng.",
        ],
      },
      {
        index: "TUẦN 4",
        title: "AI MEDIA & THỰC CHIẾN",
        topics: [
          "Ứng dụng AI trong sản xuất video.",
          "Viết Prompt hình ảnh và video.",
          "Sản xuất video AI.",
          "Xây dựng Portfolio cá nhân.",
          "Thực hiện dự án thực tế theo ekip.",
          "Đánh giá và định hướng việc làm.",
        ],
        highlight: true,
      },
    ],
    outcomes: [
      "Có khả năng quay và dựng video độc lập theo chuẩn thương mại.",
      "Biết sản xuất video quảng cáo, TVC, giới thiệu doanh nghiệp.",
      "Thành thạo ứng dụng công cụ AI trong quy trình sản xuất Media.",
      "Sở hữu Portfolio sản phẩm thực tế để ứng tuyển hoặc nhận dự án.",
      "Đủ năng lực tham gia ekip Media tại doanh nghiệp & cơ hội thực tập trong hệ sinh thái VFXGROUP.",
    ],
    graduationProject:
      "Dự án tốt nghiệp thực tế do học viên trực tiếp tham gia sản xuất theo ekip — yếu tố cốt lõi giúp phân biệt đào tạo nghề tại VFX ACADEMY với các lớp dạy quay dựng thông thường.",
  },
];

export function getCourseBySlug(slug: string): CourseProgram | undefined {
  return COURSES.find((course) => course.slug === slug);
}
