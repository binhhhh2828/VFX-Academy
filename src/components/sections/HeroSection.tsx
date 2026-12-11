"use client";

import Image from "next/image";
import { ArrowRight } from "lucide-react";
import type { SelectedCourseOption } from "@/components/sections/RegistrationModal";

interface HeroSectionProps {
  onOpenRegister: (course?: SelectedCourseOption) => void;
}

export function HeroSection({ onOpenRegister }: HeroSectionProps) {
  return (
    <section className="relative overflow-hidden border-b border-white/10 bg-[#071426] pt-[98px] pb-10 sm:pt-24 sm:pb-14 lg:pt-28 lg:pb-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-8">
        <div className="grid items-center gap-8 sm:gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Editorial Content Column */}
          <div className="lg:col-span-6">
            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center rounded-full border border-[#22D3EE]/30 bg-[#0B1938] px-2.5 py-0.5 text-[10.5px] font-bold uppercase tracking-[0.14em] text-[#22D3EE]">
                Dành cho
              </span>
              <span className="text-xs font-medium text-slate-300 sm:text-[13px]">
                Người mới · Chủ shop · Creator muốn tự quay dựng
              </span>
            </div>

            {/* Balanced, punchy H1 — zero orphan words on mobile */}
            <h1 className="mt-3 font-display text-[38px] min-[375px]:text-[42px] font-extrabold leading-[1.12] tracking-[-0.03em] text-[#EAF7FF] sm:text-[52px] lg:text-[60px]">
              <span className="block">Tự Quay &amp; Dựng</span>
              <span className="block pb-1">Video Chuyên Nghiệp.</span>
            </h1>

            {/* Accent Outcome Promise Line (Inspired by Reference Hero) */}
            <p className="mt-2.5 max-w-lg font-display text-[17px] font-semibold leading-snug text-[#22D3EE] sm:text-[20px]">
              Sau 8 buổi Khóa Cơ Bản (6tr), bạn tự tay sản xuất video 30–60 giây hoàn chỉnh.
            </p>

            {/* Entry-bait primary CTA + anchor secondary CTA */}
            <div className="mt-6 flex flex-col gap-2.5 min-[420px]:flex-row min-[420px]:flex-wrap sm:gap-3">
              <button
                type="button"
                onClick={() => onOpenRegister("trial")}
                className="inline-flex min-h-12 w-full min-[420px]:w-auto cursor-pointer items-center justify-center gap-2 rounded-lg bg-[#22D3EE] px-6 py-3 text-sm font-bold text-[#04111F] shadow-[0_8px_22px_rgba(0,87,255,0.25)] transition-all hover:-translate-y-0.5 hover:bg-[#0891B2] sm:px-7"
              >
                <span>Đăng ký học thử miễn phí</span>
                <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
              </button>
              <a
                href="#lo-trinh"
                className="inline-flex min-h-12 w-full min-[420px]:w-auto items-center justify-center gap-2 rounded-lg border border-white/20 bg-[#0B1938] px-5 py-3 text-sm font-semibold text-[#EAF7FF] transition-colors hover:border-[#0B1938] hover:bg-[#0A1729]"
              >
                <span>Xem 3 Cấp độ</span>
              </a>
            </div>

            <p className="mt-2.5 text-xs font-medium text-slate-500">
              Trải nghiệm thiết bị thật tại{" "}
              <strong className="font-semibold text-slate-200">
                42/111 Nguyễn Xiển, Hà Nội
              </strong>
              .
            </p>

            {/* Compact Founder Intro right at the top (Inspired by Screenshot 1) */}
            <div className="mt-6 flex items-center gap-4 pt-1">
              <div className="relative h-20 w-20 shrink-0 overflow-hidden rounded-xl border border-white/10 bg-[#1A1C20] shadow-xs sm:h-[88px] sm:w-[88px]">
                <Image
                  src="/images/1796715155641_2690155425635483805_2690155425635483805_3180d84c9ee4710c5883b52e74893712.jpg"
                  alt="Mentor Nguyễn Khương Duy — Founder & Giám đốc VFXGROUP"
                  fill
                  sizes="88px"
                  className="object-cover object-top"
                />
              </div>
              <div className="border-l-2 border-[#22D3EE] pl-3.5">
                <p className="font-display text-base font-extrabold text-[#EAF7FF] sm:text-[17px]">
                  Nguyễn Khương Duy
                </p>
                <p className="mt-0.5 text-[13px] leading-snug text-slate-300 sm:text-sm">
                  Founder &amp; Giám đốc VFXGROUP. Trực tiếp định hướng chương trình đào tạo thực chiến.
                </p>
              </div>
            </div>
          </div>

          {/* Right Real Brand Classroom Photo + Clean Metadata Strip */}
          <div className="relative lg:col-span-6">
            <div className="overflow-hidden rounded-xl border border-white/10 bg-[#0B1938] shadow-[0_14px_40px_rgba(11,25,56,0.08)]">
              <div className="relative aspect-[16/10] w-full">
                <Image
                  src="/images/916917125_122152909425240298_6577639302114143221_n.jpg"
                  alt="Lớp học thực hành quay phim và thiết bị thực tế tại VFX ACADEMY"
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover"
                />
              </div>

              <div className="border-t border-white/10 bg-[#0B1938] px-3 py-3.5 sm:px-5 sm:py-4">
                <div className="grid grid-cols-3 divide-x divide-white/10 text-center">
                  <div className="px-1.5 sm:px-2">
                    <p className="font-num text-lg font-extrabold tracking-tight text-[#EAF7FF] min-[375px]:text-xl sm:text-2xl">
                      8 buổi
                    </p>
                    <p className="mt-0.5 text-[10.5px] font-medium leading-tight text-slate-500 sm:text-xs">
                      Khóa Cơ Bản 6tr
                    </p>
                  </div>
                  <div className="px-1.5 sm:px-2">
                    <p className="font-num text-lg font-extrabold tracking-tight text-[#22D3EE] min-[375px]:text-xl sm:text-2xl">
                      70%
                    </p>
                    <p className="mt-0.5 text-[10.5px] font-medium leading-tight text-slate-500 sm:text-xs">
                      Thực hành cầm máy
                    </p>
                  </div>
                  <div className="px-1.5 sm:px-2">
                    <p className="font-num text-lg font-extrabold tracking-tight text-[#EAF7FF] min-[375px]:text-xl sm:text-2xl">
                      5–8 HV
                    </p>
                    <p className="mt-0.5 text-[10.5px] font-medium leading-tight text-slate-500 sm:text-xs">
                      Sĩ số kèm sát
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
