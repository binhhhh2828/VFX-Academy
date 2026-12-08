"use client";

import { useState } from "react";
import { ArrowRight, Check } from "lucide-react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import type { SelectedCourseOption } from "@/components/sections/RegistrationModal";

interface PainDiagnosticSectionProps {
  onOpenRegister: (course?: SelectedCourseOption) => void;
}

const PAIN_ITEMS = [
  {
    id: "amateur",
    title: "Quay xong nhìn vẫn nghiệp dư",
    symptom: "Khung hình rối, thiếu ánh sáng, chuyển động máy bị rung dù dùng máy xịn.",
    solution: "Nắm chắc khẩu độ, tốc độ, ISO, bố cục & ánh sáng chuẩn ngay trong các buổi đầu.",
  },
  {
    id: "product",
    title: "Có sản phẩm tốt nhưng không biết quay",
    symptom: "Muốn tự quay sản phẩm, chân dung, cửa hàng để bán hàng nhưng không biết đặt góc máy.",
    solution: "Thực hành trực tiếp quay chân dung, sản phẩm, không gian ngay tại trung tâm.",
  },
  {
    id: "youtube",
    title: "Tự mày mò trên mạng nhưng rời rạc",
    symptom: "Xem rất nhiều video hướng dẫn nhưng khi bắt tay làm thực tế vẫn không ra sản phẩm hoàn chỉnh.",
    solution: "Học theo hệ thống cô đọng 8 buổi — mỗi buổi đều có bài thực hành và sản phẩm cụ thể.",
  },
  {
    id: "gear",
    title: "Chưa có thiết bị quay phim chuyên dụng",
    symptom: "Ngại đầu tư vài chục triệu mua máy quay, lens, gimbal, đèn khi chưa biết mình có hợp không.",
    solution: "Trung tâm trang bị sẵn máy quay, lens, gimbal, đèn, mic chuyên dụng để bạn tập trực tiếp.",
  },
  {
    id: "editing",
    title: "Ngại dựng video vì quá rối & mất thời gian",
    symptom: "Quay được một đống file nhưng mở phần mềm lên cắt ghép, chỉnh âm thanh, chỉnh màu mất cả ngày.",
    solution: "Hướng dẫn quy trình dựng gọn: A-roll, B-roll, cắt ghép, âm thanh, hiệu ứng, màu sắc chuẩn.",
  },
  {
    id: "fast",
    title: "Cần học nhanh gọn để áp dụng ngay",
    symptom: "Không có thời gian theo các khóa dài lê thê, chỉ cần lộ trình thực tế để tự quay dựng sớm.",
    solution: "Khóa Cơ Bản 6.000.000đ chỉ 8 buổi — học xong tự sản xuất video 30–60 giây hoàn chỉnh.",
  },
] as const;

export function PainDiagnosticSection({
  onOpenRegister,
}: PainDiagnosticSectionProps) {
  const [checkedIds, setCheckedIds] = useState<string[]>(["amateur", "youtube"]);

  const toggleItem = (id: string) => {
    setCheckedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const count = checkedIds.length;

  return (
    <section id="van-de" className="bg-white py-14 sm:py-20 lg:py-24 border-b border-slate-200/80">
      <div className="mx-auto max-w-7xl px-4 sm:px-8">
        <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeading
            align="left"
            eyebrow="Tự kiểm tra nhanh"
            title="Bạn Có Đang Gặp"
            highlight="Những Vấn Đề Này?"
            description="Chạm để tích chọn các tình huống đúng với bạn hiện tại và xem cách VFX ACADEMY xử lý."
          />

          {/* Live Diagnostic Counter Pill (inspired by nhansuaiagent.com/hoc) */}
          <div className="flex items-center justify-between gap-4 rounded-xl border border-slate-200 bg-[#F7F8FA] px-4 py-3 lg:min-w-[290px]">
            <div>
              <p className="text-[11px] font-bold uppercase tracking-wider text-slate-500">
                Mức độ phù hợp
              </p>
              <p className="mt-0.5 text-xs font-semibold text-[#0B1938]">
                {count === 0
                  ? "Chạm chọn tình huống bên dưới"
                  : `Bạn đang gặp ${count}/6 vấn đề`}
              </p>
            </div>
            <span className="font-num flex h-11 w-14 shrink-0 items-center justify-center rounded-lg bg-[#0B1938] text-base font-extrabold text-white">
              {count}/6
            </span>
          </div>
        </div>

        {/* 6 Interactive Diagnostic Cards */}
        <div className="mt-8 grid gap-3.5 sm:grid-cols-2 lg:grid-cols-3">
          {PAIN_ITEMS.map((item) => {
            const checked = checkedIds.includes(item.id);
            return (
              <button
                key={item.id}
                type="button"
                role="checkbox"
                aria-checked={checked}
                onClick={() => toggleItem(item.id)}
                className={`group flex cursor-pointer flex-col justify-between rounded-xl border p-4 text-left transition-all sm:p-5 ${
                  checked
                    ? "border-[#0057FF] bg-[#F7F9FF] shadow-[0_6px_20px_rgba(0,87,255,0.08)]"
                    : "border-slate-200 bg-white hover:border-slate-300"
                }`}
              >
                <div>
                  <div className="flex items-start justify-between gap-3">
                    <h3 className="font-display text-[15px] font-extrabold leading-snug text-[#0B1938]">
                      {item.title}
                    </h3>
                    <span
                      className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded border transition-colors ${
                        checked
                          ? "border-[#0057FF] bg-[#0057FF] text-white"
                          : "border-slate-300 bg-white text-transparent"
                      }`}
                      aria-hidden="true"
                    >
                      <Check className="h-3.5 w-3.5 stroke-[3]" />
                    </span>
                  </div>
                  <p className="mt-2 text-[13px] leading-relaxed text-slate-600">
                    {item.symptom}
                  </p>
                </div>

                {/* Teal Solution Reveal when toggled */}
                <div
                  className={`mt-3.5 rounded-lg border px-3 py-2.5 text-xs leading-relaxed transition-all ${
                    checked
                      ? "border-[#0F766E]/25 bg-[#0F766E]/[0.06] text-[#0F766E]"
                      : "border-slate-100 bg-slate-50 text-slate-500"
                  }`}
                >
                  <span className="block text-[10px] font-bold uppercase tracking-wider">
                    {checked ? "Tại VFX ACADEMY:" : "Chạm để xem giải pháp"}
                  </span>
                  {checked && (
                    <span className="mt-0.5 block font-medium text-slate-800">
                      {item.solution}
                    </span>
                  )}
                </div>
              </button>
            );
          })}
        </div>

        {/* Bottom Diagnostic Bridge CTA */}
        <div className="mt-7 flex flex-col items-start justify-between gap-3 rounded-xl border border-slate-200 bg-[#F7F8FA] p-4 sm:flex-row sm:items-center sm:px-6">
          <p className="text-sm font-medium text-slate-700">
            <strong className="font-bold text-[#0B1938]">
              Vấn đề không nằm ở việc bạn thiếu năng khiếu.
            </strong>{" "}
            Chỉ cần đúng lộ trình thực hành 8 buổi có người kèm sát trên thiết bị thật.
          </p>
          <button
            type="button"
            onClick={() => onOpenRegister("trial")}
            className="inline-flex min-h-10 shrink-0 cursor-pointer items-center gap-1.5 rounded-lg bg-[#0B1938] px-4 py-2 text-xs font-bold text-white transition-colors hover:bg-[#0057FF]"
          >
            <span>Đăng ký học thử miễn phí</span>
            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
        </div>
      </div>
    </section>
  );
}
