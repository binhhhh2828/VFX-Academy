"use client";

import Image from "next/image";
import { ArrowRight, ArrowUpRight, MapPin, Phone } from "lucide-react";
import { CONTACT_INFO } from "@/data/contact";
import type { CourseLevel } from "@/types/academy";

interface EcosystemCtaSectionProps {
  onOpenRegister: (course?: CourseLevel | "undecided") => void;
}

export function EcosystemCtaSection({ onOpenRegister }: EcosystemCtaSectionProps) {
  return (
    <section id="he-sinh-thai" className="relative bg-[#F5F7FC] pb-14 sm:pb-20">
      {/* Full-bleed Dark Cinematic Banner */}
      <div className="relative overflow-hidden bg-[#040814] pt-14 pb-24 sm:pt-20 sm:pb-36">
        <Image
          src="/images/ecosystem-banner.jpg"
          alt="Ekip sản xuất phim chuyên nghiệp tại hệ sinh thái VFXGROUP"
          fill
          sizes="100vw"
          className="object-cover opacity-40"
        />
        <div
          className="absolute inset-0 bg-gradient-to-r from-[#040814] via-[#040814]/88 to-[#040814]/55"
          aria-hidden="true"
        />
        <div
          className="pointer-events-none absolute inset-0 prism-beams opacity-60"
          aria-hidden="true"
        />

        <div className="relative mx-auto max-w-7xl px-4 sm:px-8">
          <div className="max-w-2xl">
            <span className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#22D3EE]">
              Hệ sinh thái VFXGROUP · Thực tập & Portfolio
            </span>

            <h2 className="mt-3 font-display text-2xl font-extrabold leading-[1.18] tracking-[-0.025em] text-white sm:text-4xl lg:text-[44px]">
              Trải Nghiệm Sản Xuất Thực Tế.
              <span className="mt-1 block pb-1.5 text-gradient-agency">
                Sẵn Sàng Đi Làm Ngay.
              </span>
            </h2>

            <p className="mt-3 text-sm leading-relaxed text-slate-300 sm:text-base">
              Tham gia <strong className="text-white">dự án tốt nghiệp thực tế theo ekip</strong> ở Khóa Nghề Media, hoàn thiện Portfolio và có cơ hội thực tập tại{" "}
              <strong className="text-[#22D3EE]">VFXGROUP</strong>.
            </p>

            <div className="mt-6 flex flex-col gap-2.5 min-[420px]:flex-row min-[420px]:flex-wrap sm:mt-7 sm:gap-3">
              <button
                type="button"
                onClick={() => onOpenRegister("career")}
                className="bg-gradient-cta inline-flex min-h-11 w-full min-[420px]:w-auto cursor-pointer items-center justify-center gap-2 rounded-lg px-6 py-3 text-sm font-bold text-white transition-all hover:-translate-y-0.5"
              >
                <span>Đăng ký tư vấn ngay</span>
                <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
              </button>
              <a
                href={CONTACT_INFO.zaloHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-11 w-full min-[420px]:w-auto items-center justify-center gap-2 rounded-lg border border-white/20 bg-white/10 px-5 py-3 text-sm font-semibold text-white backdrop-blur-md transition-colors hover:bg-white/20"
              >
                <span>Nhắn Zalo tư vấn</span>
                <ArrowUpRight className="h-4 w-4 text-[#22D3EE]" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* 2 Compact, Formal Overlapping Cards — no decorative icon squares */}
      <div
        id="dang-ky-tu-van"
        className="relative z-10 mx-auto -mt-14 max-w-5xl px-4 sm:-mt-20 sm:px-8"
      >
        <div className="grid gap-4 md:grid-cols-2 sm:gap-6">
          {/* Card 1: Cơ sở & Liên hệ */}
          <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-[0_2px_6px_rgba(15,23,42,0.05),0_16px_40px_rgba(4,8,20,0.1)] sm:p-6">
            <div className="border-b border-slate-200/80 pb-3.5">
              <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#0057FF]">
                {CONTACT_INFO.companyLegalName}
              </p>
              <h3 className="mt-1 font-display text-lg font-extrabold text-slate-950">
                Cơ sở Đào tạo & Liên hệ
              </h3>
            </div>

            <ul className="mt-4 space-y-3 text-sm text-slate-700">
              <li className="flex items-start gap-2.5">
                <MapPin
                  className="mt-0.5 h-4 w-4 shrink-0 text-[#0057FF]"
                  aria-hidden="true"
                />
                <a
                  href={CONTACT_INFO.mapsQueryUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-medium hover:text-[#0057FF]"
                >
                  {CONTACT_INFO.address}
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone
                  className="h-4 w-4 shrink-0 text-[#0057FF]"
                  aria-hidden="true"
                />
                <a
                  href={CONTACT_INFO.hotlineHref}
                  className="font-num font-bold text-slate-950 hover:text-[#0057FF]"
                >
                  Hotline / Zalo: {CONTACT_INFO.hotlineDisplay}
                </a>
              </li>
            </ul>

            <div className="mt-5 grid grid-cols-2 gap-2.5">
              <a
                href={CONTACT_INFO.hotlineHref}
                className="inline-flex min-h-10 items-center justify-center gap-1.5 rounded-lg bg-[#070E20] px-3 py-2 text-xs font-bold text-white transition-colors hover:bg-[#0057FF]"
              >
                <Phone className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Gọi ngay</span>
              </a>
              <a
                href={CONTACT_INFO.mapsQueryUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-10 items-center justify-center gap-1 rounded-lg border border-slate-200 px-3 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50"
              >
                <span>Xem bản đồ</span>
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </div>
          </div>

          {/* Card 2: Lịch học & Đăng ký */}
          <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-[0_2px_6px_rgba(15,23,42,0.05),0_16px_40px_rgba(4,8,20,0.1)] sm:p-6">
            <div className="border-b border-slate-200/80 pb-3.5">
              <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#7C3AED]">
                Sĩ số giới hạn 5–8 học viên / lớp
              </p>
              <h3 className="mt-1 font-display text-lg font-extrabold text-slate-950">
                Lịch học & Giữ chỗ
              </h3>
            </div>

            <dl className="mt-4 divide-y divide-slate-100 text-[13.5px]">
              <div className="flex items-center justify-between py-2 first:pt-0">
                <dt className="text-slate-500">Ngày học</dt>
                <dd className="font-semibold text-slate-950">
                  {CONTACT_INFO.scheduleSummary}
                </dd>
              </div>
              <div className="flex items-center justify-between py-2">
                <dt className="text-slate-500">Ca học</dt>
                <dd className="font-semibold text-slate-950">Sáng hoặc Chiều</dd>
              </div>
              <div className="flex items-center justify-between py-2 last:pb-0">
                <dt className="text-slate-500">Hình thức</dt>
                <dd className="font-semibold text-[#0057FF]">
                  Trực tiếp tại Trung tâm VFXGROUP
                </dd>
              </div>
            </dl>

            <button
              type="button"
              onClick={() => onOpenRegister("undecided")}
              className="bg-gradient-cta mt-4 inline-flex min-h-10 w-full cursor-pointer items-center justify-center gap-2 rounded-lg px-4 py-2 text-xs font-bold text-white transition-all hover:-translate-y-0.5"
            >
              <span>Điền form tư vấn & nhận lịch khai giảng</span>
              <ArrowRight className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
