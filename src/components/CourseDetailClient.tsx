"use client";

import { useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Clock,
  MapPin,
  Phone,
} from "lucide-react";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { MobileStickyBar } from "@/components/layout/MobileStickyBar";
import {
  RegistrationModal,
  type SelectedCourseOption,
} from "@/components/sections/RegistrationModal";
import { CONTACT_INFO } from "@/data/contact";
import { COURSES } from "@/data/courses";
import type { CourseProgram } from "@/types/academy";

interface CourseDetailClientProps {
  course: CourseProgram;
}

export function CourseDetailClient({ course }: CourseDetailClientProps) {
  const [modalOpen, setModalOpen] = useState(false);
  const [selectedCourse, setSelectedCourse] = useState<SelectedCourseOption>(
    course.id
  );

  const openModal = (c: SelectedCourseOption = course.id) => {
    setSelectedCourse(c);
    setModalOpen(true);
  };

  const otherCourses = COURSES.filter((item) => item.id !== course.id);

  return (
    <>
      <Navbar onOpenRegister={openModal} />

      <main>
        {/* Editorial Light Hero Header */}
        <section className="relative overflow-hidden border-b border-slate-200/80 bg-[#F7F8FA] pt-24 pb-12 sm:pt-28 sm:pb-16">
          <div className="relative mx-auto max-w-7xl px-4 sm:px-8">
            <Link
              href="/#lo-trinh"
              className="inline-flex items-center gap-2 text-xs font-semibold text-slate-600 transition-colors hover:text-[#0057FF]"
            >
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              <span>Quay lại hệ thống 3 cấp độ</span>
            </Link>

            <div className="mt-5 grid gap-8 lg:grid-cols-12 lg:items-end">
              <div className="lg:col-span-8">
                <p className="font-num text-[11px] font-bold uppercase tracking-[0.16em] text-[#0057FF]">
                  {course.code} — {course.levelLabel} · {course.tagline}
                </p>

                <h1 className="mt-2.5 font-display text-2xl font-extrabold leading-tight tracking-tight text-[#0B1938] sm:text-4xl lg:text-5xl">
                  {course.title}
                </h1>

                <p className="mt-3 max-w-2xl text-sm leading-relaxed text-slate-600 sm:text-base">
                  {course.targetAudience}
                </p>
              </div>

              <div className="lg:col-span-4">
                <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
                  <p className="text-[11px] font-bold uppercase tracking-wider text-slate-500">
                    Học phí trọn khóa
                  </p>
                  <p className="font-num mt-1 text-3xl font-extrabold text-[#0B1938]">
                    {course.priceFormatted}
                  </p>
                  <p className="mt-1.5 inline-flex items-center gap-1.5 text-xs font-semibold text-[#0057FF]">
                    <Clock className="h-4 w-4" aria-hidden="true" />
                    <span>{course.duration} · Lịch học Thứ 2 – Thứ 5</span>
                  </p>
                  <div className="mt-4 flex flex-col gap-2">
                    <button
                      type="button"
                      onClick={() => openModal("trial")}
                      className="inline-flex min-h-11 w-full cursor-pointer items-center justify-center gap-2 rounded-lg bg-[#0057FF] px-4 py-2.5 text-sm font-bold text-white transition-colors hover:bg-[#0046D5]"
                    >
                      <span>Đăng ký học thử miễn phí</span>
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </button>
                    <button
                      type="button"
                      onClick={() => openModal(course.id)}
                      className="inline-flex min-h-10 w-full cursor-pointer items-center justify-center rounded-lg border border-slate-200 bg-white px-4 py-2 text-xs font-bold text-[#0B1938] hover:bg-slate-50"
                    >
                      Đăng ký tư vấn khóa này
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Detailed Syllabus & Outcomes */}
        <section className="bg-white py-16 sm:py-20">
          <div className="mx-auto max-w-7xl px-6 sm:px-8">
            <div className="grid gap-10 lg:grid-cols-12 lg:items-start">
              <div className="lg:col-span-8">
                <h2 className="font-display text-2xl font-extrabold text-slate-900 sm:text-3xl">
                  Chương trình đào tạo chi tiết
                </h2>
                <p className="mt-2 text-sm text-slate-600">
                  Mục tiêu cốt lõi: <strong className="text-slate-900">{course.goal}</strong>
                </p>

                {course.syllabusType === "weeks" ? (
                  <div className="mt-8 grid gap-5 sm:grid-cols-2">
                    {course.syllabus.map((week) => (
                      <div
                        key={week.index}
                        className="rounded-2xl border border-slate-200 bg-[#F4F6FB] p-6"
                      >
                        <span className="font-num rounded-lg bg-[#0B1938] px-3 py-1 text-xs font-bold text-[#06D6F0]">
                          {week.index}
                        </span>
                        <h3 className="mt-3.5 font-display text-lg font-extrabold text-slate-900">
                          {week.title}
                        </h3>
                        <ul className="mt-3 space-y-2">
                          {week.topics.map((topic) => (
                            <li
                              key={topic}
                              className="flex items-start gap-2.5 text-sm text-slate-700"
                            >
                              <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#0057FF]" />
                              <span>{topic}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="mt-6">
                    <div className="overflow-hidden rounded-xl border border-slate-200 bg-white">
                      <ul className="divide-y divide-slate-200/80">
                        {course.syllabus.map((item) => (
                          <li
                            key={item.index}
                            className={`flex items-center justify-between gap-3 px-4 py-3 ${
                              item.highlight ? "bg-[#0057FF]/[0.03]" : "bg-white"
                            }`}
                          >
                            <div className="flex items-start gap-2.5 min-w-0">
                              <span
                                className={`mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full ${
                                  item.highlight ? "bg-[#0057FF]" : "bg-slate-400"
                                }`}
                                aria-hidden="true"
                              />
                              <p className="text-[13.5px] font-semibold text-slate-900 sm:text-sm">
                                {item.topics[0]}
                              </p>
                            </div>
                            {item.highlight && (
                              <span className="shrink-0 rounded bg-[#0057FF]/10 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-[#0057FF]">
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

              <aside className="space-y-6 lg:sticky lg:top-28 lg:col-span-4">
                <div className="rounded-3xl border border-slate-200 bg-[#F4F6FB] p-6">
                  <h3 className="font-display text-lg font-extrabold text-slate-900">
                    Đầu ra cam kết
                  </h3>
                  <ul className="mt-4 space-y-3">
                    {course.outcomes.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2.5 text-sm text-slate-700"
                      >
                        <CheckCircle2
                          className="mt-0.5 h-4 w-4 shrink-0 text-[#0057FF]"
                          aria-hidden="true"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>

                  {course.graduationProject && (
                    <div className="mt-5 rounded-2xl bg-[#0B1938] p-4 text-white">
                      <p className="text-xs font-bold uppercase tracking-wider text-[#06D6F0]">
                        Dự án tốt nghiệp thực tế
                      </p>
                      <p className="mt-1.5 text-xs leading-relaxed text-slate-200">
                        {course.graduationProject}
                      </p>
                    </div>
                  )}
                </div>

                <div className="rounded-3xl border border-slate-200 bg-white p-6">
                  <h3 className="font-display text-base font-extrabold text-slate-900">
                    Liên hệ trực tiếp VFX ACADEMY
                  </h3>
                  <div className="mt-4 space-y-3 text-sm text-slate-700">
                    <p className="flex items-start gap-2.5">
                      <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#0057FF]" />
                      <span>{CONTACT_INFO.address}</span>
                    </p>
                    <p className="flex items-center gap-2.5">
                      <Phone className="h-4 w-4 shrink-0 text-[#0057FF]" />
                      <a
                        href={CONTACT_INFO.hotlineHref}
                        className="font-num font-bold text-slate-900 hover:text-[#0057FF]"
                      >
                        {CONTACT_INFO.hotlineDisplay}
                      </a>
                    </p>
                  </div>
                </div>
              </aside>
            </div>

            {/* Other Courses Navigation */}
            <div className="mt-16 border-t border-slate-200 pt-12">
              <h2 className="font-display text-xl font-extrabold text-slate-900">
                Tham khảo các cấp độ khác
              </h2>
              <div className="mt-6 grid gap-5 md:grid-cols-2">
                {otherCourses.map((other) => (
                  <Link
                    key={other.id}
                    href={`/khoa-hoc/${other.slug}`}
                    className="group flex items-center justify-between gap-4 rounded-2xl border border-slate-200 bg-[#F4F6FB] p-6 transition-all hover:border-[#0057FF]/40 hover:bg-white hover:shadow-md"
                  >
                    <div>
                      <p className="font-num text-xs font-bold uppercase tracking-wider text-[#0057FF]">
                        {other.code} – {other.levelLabel} · {other.duration}
                      </p>
                      <h3 className="mt-1 font-display text-base font-extrabold text-slate-900 group-hover:text-[#0057FF]">
                        {other.title}
                      </h3>
                      <p className="font-num mt-1 text-sm font-bold text-slate-700">
                        {other.priceFormatted}
                      </p>
                    </div>
                    <ArrowRight className="h-5 w-5 shrink-0 text-slate-400 transition-transform group-hover:translate-x-1 group-hover:text-[#0057FF]" />
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
      <MobileStickyBar defaultCourse={course.id} onOpenRegister={openModal} />

      <RegistrationModal
        open={modalOpen}
        defaultCourse={selectedCourse}
        onClose={() => setModalOpen(false)}
      />
    </>
  );
}
