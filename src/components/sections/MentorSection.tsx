import Image from "next/image";
import { ArrowRight, Check } from "lucide-react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import type { SelectedCourseOption } from "@/components/sections/RegistrationModal";

interface MentorSectionProps {
  onOpenRegister: (course?: SelectedCourseOption) => void;
}

const MENTOR_HIGHLIGHTS = [
  "Founder & Giám đốc Công ty TNHH VFXGROUP — trực tiếp định hướng chương trình đào tạo 3 cấp độ.",
  "Kinh nghiệm điều hành đội ngũ sản xuất video thương mại, quảng cáo và xây dựng kênh đa ngành.",
  "Đào tạo theo tư duy thực chiến: nắm chắc kỹ thuật quay dựng để tạo ra sản phẩm bán được hàng và làm nghề bền vững.",
];

export function MentorSection({ onOpenRegister }: MentorSectionProps) {
  return (
    <section
      id="mentor"
      className="bg-[#071426] py-14 sm:py-20 lg:py-24 border-t border-white/10"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-8">
        <div className="overflow-hidden rounded-xl border border-white/10 bg-[#0B1938] shadow-[0_6px_28px_rgba(11,25,56,0.06)]">
          <div className="grid items-stretch lg:grid-cols-12">
            {/* Mentor Portrait */}
            <div className="relative bg-[#1A1C20] lg:col-span-5">
              <div className="relative aspect-[4/4] w-full lg:h-full lg:aspect-auto min-h-[300px]">
                <Image
                  src="/images/1796715155641_2690155425635483805_2690155425635483805_3180d84c9ee4710c5883b52e74893712.jpg"
                  alt="Mentor Nguyễn Khương Duy — Founder & Giám đốc Công ty TNHH VFXGROUP"
                  fill
                  sizes="(max-width: 1024px) 100vw, 42vw"
                  className="object-cover object-top"
                />
              </div>
            </div>

            {/* Mentor Authority Content */}
            <div className="flex flex-col justify-center p-5 sm:p-8 lg:col-span-7 lg:p-10">
              <SectionHeading
                align="left"
                eyebrow="Người sáng lập & Định hướng chuyên môn"
                title="Mentor"
                highlight="Nguyễn Khương Duy"
                description="Founder & Giám đốc Công ty TNHH VFXGROUP · Xây dựng hệ thống đào tạo nghề Media thực chiến."
              />

              <ul className="mt-5 space-y-2.5 border-t border-white/10 pt-5">
                {MENTOR_HIGHLIGHTS.map((item) => (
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

              <blockquote className="mt-5 border-l-2 border-[#22D3EE] bg-[#071426] px-4 py-3 text-[13.5px] font-medium italic text-[#EAF7FF]">
                &ldquo;Mục tiêu của VFX ACADEMY rất rõ ràng: học viên bước ra phải tự cầm máy quay được, dựng được và biết cách tạo ra thu nhập từ nghề Media.&rdquo;
              </blockquote>

              <div className="mt-6">
                <button
                  type="button"
                  onClick={() => onOpenRegister("trial")}
                  className="inline-flex min-h-11 w-full sm:w-auto cursor-pointer items-center justify-center gap-2 rounded-lg bg-[#0B1938] px-5 py-2.5 text-sm font-bold text-white transition-colors hover:bg-[#22D3EE] hover:text-[#04111F]"
                >
                  <span>Đăng ký trải nghiệm & gặp đội ngũ giảng viên</span>
                  <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
