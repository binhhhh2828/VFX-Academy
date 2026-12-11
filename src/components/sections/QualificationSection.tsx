import { Check, X } from "lucide-react";
import { SectionHeading } from "@/components/ui/SectionHeading";

const FIT_CRITERIA = [
  "Người mới bắt đầu, chưa từng cầm máy quay hoặc chưa biết dựng video.",
  "Chủ shop, người kinh doanh, creator muốn tự quay dựng video bán hàng & xây kênh.",
  "Muốn học nhanh gọn (Khóa Cơ Bản 8 buổi – 6tr) và làm ra sản phẩm thực tế từng buổi.",
  "Người muốn có nền tảng vững để học lên Nâng Cao (12tr) hoặc Nghề Media (22tr).",
];

const NOT_FIT_CRITERIA = [
  "Chỉ muốn ngồi nghe lý thuyết suông, ngại cầm máy thực hành và làm bài tập.",
  "Tìm kiếm mẹo 'làm video triệu view sau 1 đêm' mà không muốn rèn kỹ thuật căn bản.",
  "Không sắp xếp được lịch học trực tiếp tại trung tâm (Thứ 2 – Thứ 5, ca sáng hoặc chiều).",
];

export function QualificationSection() {
  return (
    <section className="bg-[#0B1938] py-14 sm:py-20 lg:py-24 border-t border-white/10">
      <div className="mx-auto max-w-5xl px-4 sm:px-8">
        <SectionHeading
          eyebrow="Rõ ràng trước khi đăng ký"
          title="Chương Trình Này"
          highlight="Dành Cho Ai?"
          description="Nói thẳng để bạn chọn đúng ngay từ đầu, không tốn thời gian và học phí."
        />

        <div className="mt-8 overflow-hidden rounded-xl border border-white/10 bg-[#0B1938] sm:mt-10">
          <div className="grid divide-y divide-white/10 md:grid-cols-2 md:divide-x md:divide-y-0">
            {/* Left: Fit */}
            <div className="p-5 sm:p-7">
              <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#22D3EE]">
                Phù hợp với bạn nếu
              </p>
              <ul className="mt-4 space-y-3">
                {FIT_CRITERIA.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2.5 text-[13.5px] leading-relaxed text-slate-200 sm:text-sm"
                  >
                    <Check
                      className="mt-0.5 h-4 w-4 shrink-0 text-[#22D3EE]"
                      aria-hidden="true"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Right: Not Fit */}
            <div className="bg-[#071426] p-5 sm:p-7">
              <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-slate-500">
                Chưa phù hợp nếu
              </p>
              <ul className="mt-4 space-y-3">
                {NOT_FIT_CRITERIA.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2.5 text-[13.5px] leading-relaxed text-slate-300 sm:text-sm"
                  >
                    <X
                      className="mt-0.5 h-4 w-4 shrink-0 text-slate-400"
                      aria-hidden="true"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
