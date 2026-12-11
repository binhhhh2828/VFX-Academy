"use client";

import { ArrowRight, CheckCircle2 } from "lucide-react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { COURSES } from "@/data/courses";
import type { CourseLevel } from "@/types/academy";

interface SyllabusExplorerProps {
  activeCourseId: CourseLevel;
  onChangeCourse: (id: CourseLevel) => void;
  onOpenRegister: (courseId: CourseLevel) => void;
}

const MOBILE_SHORT_META: Record<CourseLevel, string> = {
  basic: "6tr · 8 buổi",
  advanced: "12tr · 14 buổi",
  career: "22tr · 4 tuần",
};

export function SyllabusExplorer({
  activeCourseId,
  onChangeCourse,
  onOpenRegister,
}: SyllabusExplorerProps) {
  const activeCourse =
    COURSES.find((c) => c.id === activeCourseId) ?? COURSES[0];

  return (
    <section id="giao-trinh" className="bg-[#0B1938] py-14 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-8">
        <SectionHeading
          eyebrow="Chương trình đào tạo chi tiết"
          title="Nội Dung Khóa Học"
          highlight="& Đầu Ra Cam Kết."
          description="Hệ thống kiến thức & kỹ năng thực hành — lộ trình có thể cá nhân hóa linh hoạt theo học viên."
        />

        {/* Crisp 3-column segmented control */}
        <div
          role="tablist"
          aria-label="Chọn khóa học để xem nội dung chi tiết"
          className="mx-auto mt-8 grid max-w-3xl grid-cols-3 gap-1.5 rounded-xl border border-white/10 bg-[#09172A] p-1.5 sm:mt-10 sm:gap-2"
        >
          {COURSES.map((course) => {
            const selected = course.id === activeCourse.id;
            return (
              <button
                key={course.id}
                type="button"
                role="tab"
                aria-selected={selected}
                aria-controls={`syllabus-panel-${course.id}`}
                onClick={() => onChangeCourse(course.id)}
                className={`flex min-h-11 cursor-pointer flex-col items-center justify-center rounded-lg px-1.5 py-2 text-center transition-all sm:px-4 ${
                  selected
                    ? "bg-[#070E20] text-white shadow-sm ring-1 ring-[#22D3EE]/30"
                    : "text-slate-200 hover:bg-[#0B1938] hover:text-[#F4FAFF]"
                }`}
              >
                <span className="font-display text-[11.5px] font-bold leading-tight min-[375px]:text-xs sm:text-sm">
                  <span className="sm:hidden">{course.levelLabel}</span>
                  <span className="hidden sm:inline">
                    {course.code} · {course.levelLabel}
                  </span>
                </span>
                <span
                  className={`font-num mt-0.5 text-[10px] font-semibold min-[375px]:text-[11px] sm:text-xs ${
                    selected ? "text-[#22D3EE]" : "text-slate-500"
                  }`}
                >
                  <span className="sm:hidden">{MOBILE_SHORT_META[course.id]}</span>
                  <span className="hidden sm:inline">
                    {course.duration} · {course.priceFormatted}
                  </span>
                </span>
              </button>
            );
          })}
        </div>

        {/* Active Course Panel */}
        <div
          id={`syllabus-panel-${activeCourse.id}`}
          role="tabpanel"
          className="mt-6 grid gap-6 sm:mt-8 lg:grid-cols-12 lg:items-start"
        >
          {/* Left 70%: Unified crisp bordered table/grid */}
          <div className="lg:col-span-8">
            <div className="mb-4 flex flex-col items-start justify-between gap-2 rounded-xl border border-white/10 bg-[#09172A] px-4 py-3.5 sm:flex-row sm:items-center sm:px-5">
              <div>
                <p className="font-num text-[11px] font-bold uppercase tracking-[0.14em] text-[#22D3EE]">
                  {activeCourse.code} — {activeCourse.levelLabel}
                </p>
                <h3 className="font-display text-base font-extrabold text-[#F4FAFF] sm:text-lg">
                  {activeCourse.title}
                </h3>
              </div>
              <span className="rounded-md bg-[#0B1938] px-3 py-1 text-xs font-semibold text-slate-200 ring-1 ring-slate-200">
                Mục tiêu: {activeCourse.goal}
              </span>
            </div>

            {activeCourse.syllabusType === "weeks" ? (
              <div className="overflow-hidden rounded-xl border border-white/10 bg-[#0B1938]">
                <div className="grid divide-y divide-white/10 sm:grid-cols-2 sm:divide-y-0">
                  {activeCourse.syllabus.map((week, idx) => (
                    <div
                      key={week.index}
                      className={`p-4 sm:p-5 ${
                        idx % 2 === 0 ? "sm:border-r sm:border-white/10" : ""
                      } ${idx < 2 ? "sm:border-b sm:border-white/10" : ""} ${
                        week.highlight ? "bg-[#09172A]/60" : "bg-[#0B1938]"
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-num rounded-md bg-[#070E20] px-2.5 py-0.5 text-[11px] font-bold text-[#22D3EE]">
                          {week.index}
                        </span>
                        {week.highlight && (
                          <span className="text-[11px] font-bold uppercase tracking-wider text-[#22D3EE]">
                            Trọng tâm
                          </span>
                        )}
                      </div>
                      <h4 className="mt-3 font-display text-[15px] font-extrabold text-[#F4FAFF]">
                        {week.title}
                      </h4>
                      <ul className="mt-2.5 space-y-1.5">
                        {week.topics.map((topic) => (
                          <li
                            key={topic}
                            className="flex items-start gap-2 text-[13px] leading-snug text-slate-300 sm:text-[13.5px]"
                          >
                            <span
                              className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#22D3EE]"
                              aria-hidden="true"
                            />
                            <span>{topic}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              </div>
            ) : (
              <div>
                <div className="overflow-hidden rounded-xl border border-white/10 bg-[#0B1938]">
                  <ul className="grid divide-y divide-white/10/80 sm:grid-cols-2 sm:divide-y-0">
                    {activeCourse.syllabus.map((item, idx) => (
                      <li
                        key={item.index}
                        className={`flex items-center justify-between gap-3 px-4 py-3 sm:border-b sm:border-white/10 ${
                          idx % 2 === 0 ? "sm:border-r" : ""
                        } ${item.highlight ? "bg-[#22D3EE]/[0.03]" : "bg-[#0B1938]"}`}
                      >
                        <div className="flex items-start gap-2.5 min-w-0">
                          <span
                            className={`mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full ${
                              item.highlight ? "bg-[#22D3EE]" : "bg-slate-400"
                            }`}
                            aria-hidden="true"
                          />
                          <p className="text-[13.5px] font-semibold leading-snug text-slate-100">
                            {item.topics[0]}
                          </p>
                        </div>
                        {item.highlight && (
                          <span className="shrink-0 rounded bg-[#22D3EE]/10 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-[#22D3EE]">
                            Trọng điểm
                          </span>
                        )}
                      </li>
                    ))}
                  </ul>
                </div>
                <p className="mt-3 text-xs text-slate-500">
                  * Thứ tự và tiến độ nội dung có thể được giảng viên cá nhân hóa linh hoạt theo mục tiêu thực tế của lớp.
                </p>
              </div>
            )}
          </div>

          {/* Right 30% Sticky Summary & Outcomes Box */}
          <aside className="lg:sticky lg:top-24 lg:col-span-4">
            <div className="relative overflow-hidden rounded-xl border border-[#22D3EE]/25 bg-[#070E20] p-5 text-white shadow-[0_20px_50px_rgba(4,8,20,0.28)] sm:p-6">
              <div
                className="pointer-events-none absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r from-[#22D3EE] via-[#3B82F6] to-[#A855F7]"
                aria-hidden="true"
              />
              <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-white/10 pb-4">
                <div>
                  <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-400">
                    Học phí trọn khóa
                  </p>
                  <p className="font-num mt-0.5 text-2xl font-extrabold text-white sm:text-[28px]">
                    {activeCourse.priceFormatted}
                  </p>
                </div>
                <span className="rounded-md bg-[#22D3EE]/15 px-2.5 py-1 text-xs font-bold text-[#22D3EE]">
                  {activeCourse.duration}
                </span>
              </div>

              <div className="mt-4">
                <h4 className="font-display text-xs font-bold uppercase tracking-wider text-[#22D3EE]">
                  Đầu ra sau khi hoàn thành
                </h4>
                <ul className="mt-3 space-y-2.5">
                  {activeCourse.outcomes.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2.5 text-[13px] leading-relaxed text-slate-200 sm:text-[13.5px]"
                    >
                      <CheckCircle2
                        className="mt-0.5 h-4 w-4 shrink-0 text-[#22D3EE]"
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {activeCourse.graduationProject && (
                <div className="mt-4 rounded-lg border border-[#22D3EE]/30 bg-[#0B1938]/[0.06] p-3.5">
                  <p className="text-[11px] font-bold uppercase tracking-wider text-[#22D3EE]">
                    Điểm khác biệt khóa Nghề Media
                  </p>
                  <p className="mt-1 text-xs leading-relaxed text-slate-200">
                    {activeCourse.graduationProject}
                  </p>
                </div>
              )}

              <button
                type="button"
                onClick={() => onOpenRegister(activeCourse.id)}
                className="bg-gradient-cta mt-5 inline-flex min-h-11 w-full cursor-pointer items-center justify-center gap-2 rounded-lg px-5 py-3 text-sm font-bold text-white transition-all hover:-translate-y-0.5"
              >
                <span>Đăng ký tư vấn khóa này</span>
                <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
              </button>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}
