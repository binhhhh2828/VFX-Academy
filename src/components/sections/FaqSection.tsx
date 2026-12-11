import { ChevronDown } from "lucide-react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { CONTACT_INFO } from "@/data/contact";

const FAQ_ITEMS = [
  {
    q: "Chưa có máy quay hay thiết bị riêng có học được không?",
    a: "Hoàn toàn được. Trung tâm trang bị sẵn máy quay, lens, gimbal, đèn và micro chuyên dụng để học viên thực hành trực tiếp trong suốt khóa học. Bạn cũng có thể mang theo điện thoại hoặc máy cá nhân nếu muốn thực hành thêm trên thiết bị của mình.",
  },
  {
    q: "Người mới tinh chưa biết gì về quay dựng có theo kịp Khóa 8 buổi (6 triệu) không?",
    a: "Khóa Cơ Bản (6.000.000đ – 8 buổi) được thiết kế riêng cho người bắt đầu từ con số 0. Lớp chỉ giới hạn 5–8 học viên nên giảng viên kèm sát từng thao tác, giúp bạn tự quay dựng hoàn chỉnh video 30–60 giây ngay trong khóa.",
  },
  {
    q: "Buổi học thử & trải nghiệm thiết bị miễn phí gồm những gì?",
    a: "Bạn sẽ trực tiếp tới trung tâm tại 42/111 Nguyễn Xiển, Hà Nội để làm quen thiết bị quay phim chuyên dụng, xem quy trình giảng dạy thực tế và được tư vấn lộ trình 1–1 phù hợp với mục tiêu cá nhân trước khi quyết định đăng ký.",
  },
  {
    q: "Học phí 6.000.000đ có phát sinh thêm chi phí nào khác không?",
    a: "Không. Học phí trọn khóa đã bao gồm toàn bộ nội dung đào tạo, thực hành thiết bị tại trung tâm, chấm bài thực hành từng buổi và đánh giá sản phẩm cuối khóa.",
  },
  {
    q: "Học xong Khóa Cơ Bản (6tr) muốn học lên Nâng Cao (12tr) hoặc Nghề Media (22tr) thì sao?",
    a: "Hệ thống 3 cấp độ của VFX ACADEMY được thiết kế liên thông. Sau khi vững nền tảng ở Khóa 01, bạn có thể học nối tiếp lên Khóa 02 (Sản xuất video bán hàng & xây kênh) hoặc Khóa 03 (Nghề Media 1 tháng có dự án tốt nghiệp thực tế & cơ hội thực tập tại VFXGROUP).",
  },
  {
    q: "Lịch học Thứ 2 – Thứ 5 có linh hoạt chọn ca sáng hoặc chiều không?",
    a: "Có. Trung tâm tổ chức cả ca sáng và ca chiều để phù hợp với sinh viên, chủ shop và người đi làm. Khi đăng ký, bạn chỉ cần chọn khung giờ thuận tiện nhất để được xếp lớp.",
  },
];

export function FaqSection() {
  return (
    <section id="faq" className="bg-[#0B1938] py-14 sm:py-20 lg:py-24 border-t border-white/10">
      <div className="mx-auto max-w-4xl px-4 sm:px-8">
        <SectionHeading
          eyebrow="Giải đáp thắc mắc"
          title="Câu Hỏi"
          highlight="Thường Gặp."
          description="Những điều học viên thường hỏi trước khi đăng ký học thử hoặc ghi danh."
        />

        <div className="mt-8 overflow-hidden rounded-xl border border-white/10 bg-[#0B1938] divide-y divide-white/10 sm:mt-10">
          {FAQ_ITEMS.map((item) => (
            <details key={item.q} className="group">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 px-4 py-4 text-left font-display text-[14.5px] font-bold text-[#EAF7FF] transition-colors hover:bg-[#071426] sm:px-6 sm:text-[15.5px]">
                <span>{item.q}</span>
                <ChevronDown
                  className="h-4 w-4 shrink-0 text-slate-400 transition-transform duration-200 group-open:rotate-180 group-open:text-[#22D3EE]"
                  aria-hidden="true"
                />
              </summary>
              <div className="px-4 pb-4 text-[13.5px] leading-relaxed text-slate-300 sm:px-6 sm:pb-5 sm:text-sm">
                {item.a}
              </div>
            </details>
          ))}
        </div>

        <p className="mt-6 text-center text-xs text-slate-500">
          Cần giải đáp nhanh hơn? Gọi trực tiếp Hotline{" "}
          <a
            href={CONTACT_INFO.hotlineHref}
            className="font-num font-bold text-[#22D3EE] hover:underline"
          >
            {CONTACT_INFO.hotlineDisplay}
          </a>{" "}
          hoặc nhắn{" "}
          <a
            href={CONTACT_INFO.zaloHref}
            target="_blank"
            rel="noopener noreferrer"
            className="font-bold text-[#22D3EE] hover:underline"
          >
            Zalo VFX ACADEMY
          </a>
          .
        </p>
      </div>
    </section>
  );
}
