"use client";

import Link from "next/link";
import { ArrowRight, Check, Clock } from "lucide-react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { COURSES } from "@/data/courses";
import type { CourseLevel } from "@/types/academy";

interface CourseTiersSectionProps {
  onSelectSyllabus: (courseId: CourseLevel) => void;
  onOpenRegister: (courseId: CourseLevel) => void;
}

export function CourseTiersSection({
  onSelectSyllabus,
  onOpenRegister,
}: CourseTiersSectionProps) {
  return (
    <section id="lo-trinh" className="relative bg-[#09172A] py-14 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-8">
        <SectionHeading
          eyebrow="Hệ thống đào tạo 3 cấp độ"
          title="Chọn Đúng Lộ Trình"
          highlight="Phù Hợp Mục Tiêu."
          description="3 cấp độ rõ ràng cho người mới, người làm video bán hàng và người theo nghề Media."
        />

        <div className="mt-8 grid gap-5 sm:mt-10 sm:gap-6 lg:grid-cols-3 lg:items-stretch">
          {COURSES.map((course) => {
            const isDark = Boolean(course.darkCard);
            const isFeatured = Boolean(course.featured);

            return (
              <article
                key={course.id}
                className={`relative flex flex-col overflow-hidden rounded-xl p-5 sm:p-6 transition-all duration-300 lg:hover:-translate-y-0.5 ${
                  isDark
                    ? "bg-[#070E20] text-white border border-[#22D3EE]/35 shadow-[0_18px_48px_rgba(4,8,20,0.28)]"
                    : isFeatured
                    ? "bg-[#0B1938] text-[#F4FAFF] border-2 border-[#22D3EE] shadow-[0_14px_36px_rgba(0,87,255,0.1)]"
                    : "bg-[#0B1938] text-[#F4FAFF] border border-white/10 shadow-[0_1px_4px_rgba(15,23,42,0.04)] hover:border-white/20"
                }`}
              >
                {isDark && (
                  <div
                    className="pointer-events-none absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r from-[#22D3EE] via-[#3B82F6] to-[#A855F7]"
                    aria-hidden="true"
                  />
                )}
                {isFeatured && (
                  <div
                    className="pointer-events-none absolute inset-x-0 top-0 h-[3px] bg-gradient-to-r from-[#22D3EE] to-[#7C3AED]"
                    aria-hidden="true"
                  />
                )}

                {/* Formal editorial header — no puffy decorative icon boxes */}
                <div className="flex flex-wrap items-center justify-between gap-2 border-b pb-3.5 border-current/10">
                  <div>
                    <span
                      className={`font-num text-[11px] font-bold uppercase tracking-[0.16em] ${
                        isDark ? "text-[#22D3EE]" : "text-[#22D3EE]"
                      }`}
                    >
                      {course.code} — {course.levelLabel}
                    </span>
                    <p
                      className={`mt-0.5 text-xs font-medium ${
                        isDark ? "text-slate-400" : "text-slate-500"
                      }`}
                    >
                      {course.tagline}
                    </p>
                  </div>

                  {course.roleBadge && (
                    <span
                      className={`inline-flex shrink-0 items-center whitespace-nowrap rounded-md px-2.5 py-1 text-[10.5px] font-bold uppercase tracking-wider ${
                        isDark
                          ? "bg-[#22D3EE]/12 text-[#22D3EE] border border-[#22D3EE]/30"
                          : "bg-[#22D3EE]/10 text-[#22D3EE] border border-[#22D3EE]/20"
                      }`}
                    >
                      {course.roleBadge}
                    </span>
                  )}
                </div>

                {/* Title */}
                <h3
                  className={`mt-4 font-display text-[17px] font-extrabold leading-snug tracking-[-0.015em] sm:text-[19px] ${
                    isDark ? "text-white" : "text-[#F4FAFF]"
                  }`}
                >
                  {course.title}
                </h3>

                {/* Crisp Price + Duration Row */}
                <div
                  className={`mt-3.5 flex flex-wrap items-baseline justify-between gap-2 rounded-lg px-3.5 py-2.5 ${
                    isDark
                      ? "bg-[#0B1938]/[0.05] border border-white/12"
                      : "bg-[#09172A] border border-white/10"
                  }`}
                >
                  <span
                    className={`font-num text-[22px] font-extrabold tracking-tight sm:text-[26px] ${
                      isDark ? "text-white" : "text-[#F4FAFF]"
                    }`}
                  >
                    {course.priceFormatted}
                  </span>
                  <span
                    className={`inline-flex items-center gap-1.5 text-xs font-bold ${
                      isDark ? "text-[#22D3EE]" : "text-slate-200"
                    }`}
                  >
                    <Clock className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                    <span>{course.duration}</span>
                  </span>
                </div>

                {/* Target Audience */}
                <p
                  className={`mt-3 text-[13px] leading-relaxed sm:text-[13.5px] ${
                    isDark ? "text-slate-300" : "text-slate-300"
                  }`}
                >
                  {course.targetAudience}
                </p>

                {/* Key Outcomes */}
                <ul className="mt-4 flex-1 space-y-2 border-t border-dashed border-current/10 pt-3.5">
                  {course.outcomes.slice(0, 3).map((outcome) => (
                    <li
                      key={outcome}
                      className={`flex items-start gap-2 text-[13px] leading-snug ${
                        isDark ? "text-slate-200" : "text-slate-200"
                      }`}
                    >
                      <Check
                        className={`mt-0.5 h-3.5 w-3.5 shrink-0 ${
                          isDark ? "text-[#22D3EE]" : "text-[#22D3EE]"
                        }`}
                        aria-hidden="true"
                      />
                      <span>{outcome}</span>
                    </li>
                  ))}
                </ul>

                {/* Actions */}
                <div className="mt-5 flex flex-col gap-2">
                  <button
                    type="button"
                    onClick={() => onOpenRegister(course.id)}
                    className={`inline-flex min-h-11 w-full cursor-pointer items-center justify-center gap-2 rounded-lg px-4 py-2.5 text-sm font-bold transition-all hover:-translate-y-0.5 ${
                      isDark
                        ? "bg-gradient-to-r from-[#06B6D4] via-[#2563EB] to-[#7C3AED] text-white shadow-[0_8px_24px_rgba(34,211,238,0.22)]"
                        : isFeatured
                        ? "bg-gradient-cta text-white"
                        : "bg-[#070E20] text-white hover:bg-[#22D3EE] hover:text-[#04111F]"
                    }`}
                  >
                    <span>Đăng ký tư vấn khóa này</span>
                    <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
                  </button>

                  <div className="grid grid-cols-2 gap-2">
                    <button
                      type="button"
                      onClick={() => onSelectSyllabus(course.id)}
                      className={`inline-flex min-h-9 cursor-pointer items-center justify-center whitespace-nowrap rounded-lg px-2.5 py-1.5 text-xs font-semibold transition-colors ${
                        isDark
                          ? "border border-white/15 bg-[#0B1938]/[0.04] text-slate-200 hover:bg-[#0B1938]/10"
                          : "border border-white/10 bg-[#0B1938] text-slate-200 hover:border-white/20 hover:bg-[#0A1729]"
                      }`}
                    >
                      Xem nội dung
                    </button>
                    <Link
                      href={`/khoa-hoc/${course.slug}`}
                      className={`inline-flex min-h-9 items-center justify-center whitespace-nowrap rounded-lg px-2.5 py-1.5 text-xs font-semibold transition-colors ${
                        isDark
                          ? "border border-white/15 bg-[#0B1938]/[0.04] text-[#22D3EE] hover:bg-[#0B1938]/10"
                          : "border border-white/10 bg-[#0B1938] text-[#22D3EE] hover:border-[#22D3EE]/40 hover:bg-[#0A1729]"
                      }`}
                    >
                      Trang chi tiết
                    </Link>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
