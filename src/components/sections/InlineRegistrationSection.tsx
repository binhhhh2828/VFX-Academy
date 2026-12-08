"use client";

import { useId, useRef, useState } from "react";
import {
  ArrowUpRight,
  Check,
  CheckCircle2,
  MapPin,
  Phone,
  Send,
} from "lucide-react";
import { CONTACT_INFO } from "@/data/contact";
import { COURSES } from "@/data/courses";
import type { SelectedCourseOption } from "@/components/sections/RegistrationModal";

interface InlineRegistrationSectionProps {
  defaultCourse?: SelectedCourseOption;
}

export function InlineRegistrationSection({
  defaultCourse = "trial",
}: InlineRegistrationSectionProps) {
  const fullNameRef = useRef<HTMLInputElement>(null);
  const phoneRef = useRef<HTMLInputElement>(null);
  const nameErrId = useId();
  const phoneErrId = useId();

  const [fullName, setFullName] = useState("");
  const [phone, setPhone] = useState("");
  const [course, setCourse] = useState<SelectedCourseOption>(defaultCourse);
  const [shift, setShift] = useState<"sang" | "chieu" | "linh-hoat">("sang");
  const [note, setNote] = useState("");
  const [website, setWebsite] = useState("");
  const [errors, setErrors] = useState<{ fullName?: string; phone?: string }>({});
  const [submitting, setSubmitting] = useState(false);
  const [serverError, setServerError] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState<{
    fullName: string;
    courseLabel: string;
  } | null>(null);

  const validateField = (field: "fullName" | "phone", value: string) => {
    if (field === "fullName") {
      return value.trim().length < 2
        ? "Vui lòng nhập họ và tên (tối thiểu 2 ký tự)."
        : undefined;
    }
    const cleaned = value.replace(/[\s.-]/g, "");
    return !/^(\+84|0)[0-9]{8,10}$/.test(cleaned)
      ? "Vui lòng nhập số điện thoại / Zalo hợp lệ."
      : undefined;
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setServerError(null);

    const nameError = validateField("fullName", fullName);
    const phoneError = validateField("phone", phone);
    if (nameError || phoneError) {
      setErrors({ fullName: nameError, phone: phoneError });
      if (nameError) fullNameRef.current?.focus();
      else if (phoneError) phoneRef.current?.focus();
      return;
    }

    setSubmitting(true);
    try {
      const res = await fetch("/api/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          fullName: fullName.trim(),
          phone: phone.trim(),
          course,
          shift,
          note: note.trim(),
          website,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setServerError(data.error || "Không thể gửi đăng ký. Vui lòng thử lại.");
        return;
      }

      const selectedCourseObj = COURSES.find((c) => c.id === course);
      setSubmitted({
        fullName: fullName.trim(),
        courseLabel:
          course === "trial"
            ? "1 buổi Học thử & Trải nghiệm thiết bị Miễn phí"
            : selectedCourseObj
            ? `${selectedCourseObj.code} – ${selectedCourseObj.levelLabel} (${selectedCourseObj.priceFormatted})`
            : "Tư vấn lộ trình phù hợp",
      });
    } catch {
      setServerError(
        `Kết nối gián đoạn. Vui lòng gọi trực tiếp Hotline ${CONTACT_INFO.hotlineDisplay}.`
      );
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section
      id="dang-ky-tu-van"
      className="bg-[#F7F8FA] py-14 sm:py-20 lg:py-24 border-t border-slate-200/80"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-8">
        <div className="grid gap-6 lg:grid-cols-12 lg:items-start">
          {/* Left 7 cols: Direct Inline Form */}
          <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-[0_4px_24px_rgba(11,25,56,0.06)] sm:p-7 lg:col-span-7">
            {submitted ? (
              <div className="py-6 text-center" role="status" aria-live="polite">
                <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-xl bg-emerald-50 text-emerald-600">
                  <CheckCircle2 className="h-7 w-7" />
                </div>
                <h2 className="mt-4 font-display text-2xl font-extrabold text-[#0B1938]">
                  Đã nhận đăng ký của bạn!
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">
                  Cảm ơn <strong className="text-[#0B1938]">{submitted.fullName}</strong>.
                  VFX ACADEMY đã ghi nhận mục{" "}
                  <strong className="text-[#0057FF]">{submitted.courseLabel}</strong> và sẽ liên hệ
                  xác nhận lịch sớm nhất qua Zalo/SĐT.
                </p>
                <div className="mt-6 flex flex-wrap justify-center gap-2.5">
                  <a
                    href={CONTACT_INFO.zaloHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-11 items-center justify-center gap-2 rounded-lg bg-[#0057FF] px-5 py-2.5 text-sm font-bold text-white"
                  >
                    Nhắn Zalo ngay ({CONTACT_INFO.hotlineDisplay})
                  </a>
                  <button
                    type="button"
                    onClick={() => {
                      setSubmitted(null);
                      setFullName("");
                      setPhone("");
                      setNote("");
                    }}
                    className="inline-flex min-h-11 cursor-pointer items-center justify-center rounded-lg border border-slate-200 px-5 py-2.5 text-sm font-semibold text-slate-700 hover:bg-slate-50"
                  >
                    Đăng ký thêm
                  </button>
                </div>
              </div>
            ) : (
              <>
                <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#0057FF]">
                  Bước đầu tiên không rủi ro
                </p>
                <h2 className="mt-1.5 font-display text-2xl font-extrabold tracking-tight text-[#0B1938] sm:text-[26px]">
                  Đăng ký Học thử Miễn phí hoặc Tư vấn Khóa 6tr
                </h2>
                <p className="mt-1.5 text-sm text-slate-600">
                  Để lại thông tin để giữ suất trải nghiệm thiết bị trực tiếp tại{" "}
                  <strong className="text-slate-800">{CONTACT_INFO.address}</strong>.
                </p>

                <form
                  onSubmit={handleSubmit}
                  method="POST"
                  action="/api/register"
                  noValidate
                  className="mt-5 space-y-3.5"
                >
                  <div className="visually-hidden" aria-hidden="true">
                    <label htmlFor="inline-website">Website</label>
                    <input
                      id="inline-website"
                      name="website"
                      type="text"
                      tabIndex={-1}
                      autoComplete="off"
                      value={website}
                      onChange={(e) => setWebsite(e.target.value)}
                    />
                  </div>

                  <div className="grid gap-3.5 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="inline-fullname"
                        className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-slate-700"
                      >
                        Họ và tên <span className="text-rose-600">*</span>
                      </label>
                      <input
                        ref={fullNameRef}
                        id="inline-fullname"
                        name="fullName"
                        type="text"
                        autoComplete="name"
                        enterKeyHint="next"
                        required
                        value={fullName}
                        aria-invalid={errors.fullName ? "true" : undefined}
                        aria-describedby={errors.fullName ? nameErrId : undefined}
                        onChange={(e) => {
                          setFullName(e.target.value);
                          if (errors.fullName) {
                            setErrors((p) => ({
                              ...p,
                              fullName: validateField("fullName", e.target.value),
                            }));
                          }
                        }}
                        onBlur={(e) => {
                          if (e.target.value.length > 0) {
                            setErrors((p) => ({
                              ...p,
                              fullName: validateField("fullName", e.target.value),
                            }));
                          }
                        }}
                        placeholder="Nguyễn Văn A"
                        className="min-h-11 w-full rounded-lg border border-slate-300 bg-white px-3.5 text-base text-slate-900 placeholder:text-slate-400 focus:border-[#0057FF] focus:outline-none focus:ring-2 focus:ring-[#0057FF]/15"
                      />
                      {errors.fullName && (
                        <p id={nameErrId} role="alert" className="mt-1 text-xs font-medium text-rose-600">
                          {errors.fullName}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="inline-phone"
                        className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-slate-700"
                      >
                        Số điện thoại / Zalo <span className="text-rose-600">*</span>
                      </label>
                      <input
                        ref={phoneRef}
                        id="inline-phone"
                        name="phone"
                        type="tel"
                        inputMode="tel"
                        autoComplete="tel"
                        enterKeyHint="next"
                        required
                        value={phone}
                        aria-invalid={errors.phone ? "true" : undefined}
                        aria-describedby={errors.phone ? phoneErrId : undefined}
                        onChange={(e) => {
                          setPhone(e.target.value);
                          if (errors.phone) {
                            setErrors((p) => ({
                              ...p,
                              phone: validateField("phone", e.target.value),
                            }));
                          }
                        }}
                        onBlur={(e) => {
                          if (e.target.value.length > 0) {
                            setErrors((p) => ({
                              ...p,
                              phone: validateField("phone", e.target.value),
                            }));
                          }
                        }}
                        placeholder="0975 388 886"
                        className="min-h-11 w-full rounded-lg border border-slate-300 bg-white px-3.5 text-base text-slate-900 placeholder:text-slate-400 focus:border-[#0057FF] focus:outline-none focus:ring-2 focus:ring-[#0057FF]/15"
                      />
                      {errors.phone && (
                        <p id={phoneErrId} role="alert" className="mt-1 text-xs font-medium text-rose-600">
                          {errors.phone}
                        </p>
                      )}
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="inline-course"
                      className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-slate-700"
                    >
                      Nhu cầu đăng ký
                    </label>
                    <select
                      id="inline-course"
                      name="course"
                      value={course}
                      onChange={(e) =>
                        setCourse(e.target.value as SelectedCourseOption)
                      }
                      className="min-h-11 w-full rounded-lg border border-slate-300 bg-white px-3.5 text-base text-slate-900 focus:border-[#0057FF] focus:outline-none focus:ring-2 focus:ring-[#0057FF]/15"
                    >
                      <option value="trial">
                        Đăng ký 1 buổi Học thử & Trải nghiệm thiết bị (Miễn phí)
                      </option>
                      <option value="basic">
                        Khóa 01 – Cơ bản (6.000.000đ · 8 buổi — Trọng tâm)
                      </option>
                      <option value="advanced">
                        Khóa 02 – Nâng cao (12.000.000đ · 14 buổi)
                      </option>
                      <option value="career">
                        Khóa 03 – Nghề Media (22.000.000đ · 1 tháng)
                      </option>
                      <option value="undecided">
                        Chưa rõ – Cần tư vấn chọn cấp độ
                      </option>
                    </select>
                  </div>

                  <fieldset>
                    <legend className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-slate-700">
                      Ca học dự kiến (Thứ 2 – Thứ 5)
                    </legend>
                    <div className="grid grid-cols-3 gap-2">
                      {[
                        { value: "sang", label: "Ca sáng" },
                        { value: "chieu", label: "Ca chiều" },
                        { value: "linh-hoat", label: "Linh hoạt" },
                      ].map((opt) => (
                        <label
                          key={opt.value}
                          className={`flex min-h-10 cursor-pointer items-center justify-center gap-1.5 rounded-lg border px-2 text-xs font-semibold transition-colors sm:text-sm ${
                            shift === opt.value
                              ? "border-[#0057FF] bg-[#0057FF]/8 text-[#0057FF]"
                              : "border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100"
                          }`}
                        >
                          <input
                            type="radio"
                            name="shift"
                            value={opt.value}
                            checked={shift === opt.value}
                            onChange={() =>
                              setShift(opt.value as "sang" | "chieu" | "linh-hoat")
                            }
                            className="accent-[#0057FF]"
                          />
                          <span>{opt.label}</span>
                        </label>
                      ))}
                    </div>
                  </fieldset>

                  <div>
                    <label
                      htmlFor="inline-note"
                      className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-slate-700"
                    >
                      Mục tiêu của bạn{" "}
                      <span className="font-normal normal-case text-slate-400">
                        (không bắt buộc)
                      </span>
                    </label>
                    <input
                      id="inline-note"
                      name="note"
                      type="text"
                      value={note}
                      onChange={(e) => setNote(e.target.value)}
                      placeholder="VD: Muốn tự quay dựng bán hàng trong 8 buổi..."
                      className="min-h-11 w-full rounded-lg border border-slate-300 bg-white px-3.5 text-base text-slate-900 placeholder:text-slate-400 focus:border-[#0057FF] focus:outline-none focus:ring-2 focus:ring-[#0057FF]/15"
                    />
                  </div>

                  {serverError && (
                    <p
                      role="alert"
                      className="rounded-lg bg-rose-50 px-3.5 py-2.5 text-xs font-medium text-rose-700"
                    >
                      {serverError}
                    </p>
                  )}

                  <button
                    type="submit"
                    disabled={submitting}
                    className="inline-flex min-h-12 w-full cursor-pointer items-center justify-center gap-2 rounded-lg bg-[#0057FF] px-6 py-3 text-sm font-bold text-white shadow-[0_8px_20px_rgba(0,87,255,0.24)] transition-all hover:bg-[#0046D5] disabled:cursor-not-allowed disabled:opacity-60"
                  >
                    <Send className="h-4 w-4" aria-hidden="true" />
                    <span>
                      {submitting
                        ? "Đang gửi đăng ký..."
                        : "Đăng ký học thử & nhận tư vấn"}
                    </span>
                  </button>
                </form>
              </>
            )}
          </div>

          {/* Right 5 cols: Value Stack + Real Contact Info */}
          <div className="space-y-4 lg:col-span-5">
            <div className="rounded-xl border border-slate-200 bg-white p-5 sm:p-6">
              <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#0F766E]">
                Bạn nhận được gì khi đăng ký?
              </p>
              <ul className="mt-3.5 space-y-2.5 text-[13.5px] leading-snug text-slate-700">
                {[
                  "Trải nghiệm cầm máy quay, lens, gimbal, đèn thực tế tại trung tâm.",
                  "Đánh giá nhu cầu 1–1 để chọn đúng Khóa Cơ Bản (6tr) hay lộ trình cao hơn.",
                  "Nhận lịch khai giảng gần nhất (Thứ 2 – Thứ 5, ca sáng hoặc chiều).",
                  "Không thu phí buổi trải nghiệm & không phát sinh chi phí ẩn.",
                ].map((item) => (
                  <li key={item} className="flex items-start gap-2.5">
                    <Check
                      className="mt-0.5 h-4 w-4 shrink-0 text-[#0F766E]"
                      aria-hidden="true"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-xl border border-slate-200 bg-[#0B1938] p-5 text-white sm:p-6">
              <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#22D3EE]">
                {CONTACT_INFO.companyLegalName}
              </p>
              <h3 className="mt-1 font-display text-lg font-extrabold">
                Cơ sở Đào tạo & Hotline trực tiếp
              </h3>
              <ul className="mt-4 space-y-3 text-sm text-slate-200">
                <li className="flex items-start gap-2.5">
                  <MapPin
                    className="mt-0.5 h-4 w-4 shrink-0 text-[#22D3EE]"
                    aria-hidden="true"
                  />
                  <a
                    href={CONTACT_INFO.mapsQueryUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-white"
                  >
                    {CONTACT_INFO.address}
                  </a>
                </li>
                <li className="flex items-center gap-2.5">
                  <Phone
                    className="h-4 w-4 shrink-0 text-[#22D3EE]"
                    aria-hidden="true"
                  />
                  <a
                    href={CONTACT_INFO.hotlineHref}
                    className="font-num font-bold text-white hover:text-[#22D3EE]"
                  >
                    {CONTACT_INFO.hotlineDisplay}
                  </a>
                </li>
              </ul>

              <div className="mt-5 grid grid-cols-2 gap-2.5">
                <a
                  href={CONTACT_INFO.hotlineHref}
                  className="inline-flex min-h-10 items-center justify-center gap-1.5 rounded-lg bg-white px-3 py-2 text-xs font-bold text-[#0B1938] transition-colors hover:bg-slate-100"
                >
                  <Phone className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Gọi ngay</span>
                </a>
                <a
                  href={CONTACT_INFO.zaloHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-10 items-center justify-center gap-1 rounded-lg border border-white/20 bg-white/10 px-3 py-2 text-xs font-semibold text-white hover:bg-white/20"
                >
                  <span>Nhắn Zalo</span>
                  <ArrowUpRight className="h-3.5 w-3.5 text-[#22D3EE]" aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
