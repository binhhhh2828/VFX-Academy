"use client";

import { useEffect, useId, useRef, useState } from "react";
import { CheckCircle2, Phone, Send, X } from "lucide-react";
import { CONTACT_INFO } from "@/data/contact";
import { COURSES } from "@/data/courses";
import type { CourseLevel } from "@/types/academy";

export type SelectedCourseOption = CourseLevel | "trial" | "undecided";

interface RegistrationModalProps {
  open: boolean;
  defaultCourse?: SelectedCourseOption;
  onClose: () => void;
}

interface FieldErrors {
  fullName?: string;
  phone?: string;
  course?: string;
}

export function RegistrationModal({
  open,
  defaultCourse = "undecided",
  onClose,
}: RegistrationModalProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const fullNameRef = useRef<HTMLInputElement>(null);
  const phoneRef = useRef<HTMLInputElement>(null);
  const titleId = useId();
  const nameErrId = useId();
  const phoneErrId = useId();

  const [fullName, setFullName] = useState("");
  const [phone, setPhone] = useState("");
  const [course, setCourse] = useState<SelectedCourseOption>(defaultCourse);
  const [shift, setShift] = useState<"sang" | "chieu" | "linh-hoat">("sang");
  const [note, setNote] = useState("");
  const [website, setWebsite] = useState(""); // honeypot
  const [errors, setErrors] = useState<FieldErrors>({});
  const [touched, setTouched] = useState<{ fullName?: boolean; phone?: boolean }>({});
  const [submitting, setSubmitting] = useState(false);
  const [serverError, setServerError] = useState<string | null>(null);
  const [submittedData, setSubmittedData] = useState<{
    fullName: string;
    courseLabel: string;
  } | null>(null);

  useEffect(() => {
    setCourse(defaultCourse);
  }, [defaultCourse]);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (open && !dialog.open) {
      dialog.showModal();
    } else if (!open && dialog.open) {
      dialog.close();
    }
  }, [open]);

  // Fallback for light-dismiss where `closedby="any"` is not yet supported (Safari)
  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog || "closedBy" in HTMLDialogElement.prototype) return;

    const isOutside = (e: PointerEvent) => {
      const r = dialog.getBoundingClientRect();
      return (
        e.clientX < r.left ||
        e.clientX > r.right ||
        e.clientY < r.top ||
        e.clientY > r.bottom
      );
    };

    let pressedOutside = false;
    const onPointerDown = (e: PointerEvent) => {
      pressedOutside = isOutside(e);
    };
    const onPointerUp = (e: PointerEvent) => {
      if (pressedOutside && isOutside(e)) {
        dialog.close();
      }
    };

    dialog.addEventListener("pointerdown", onPointerDown);
    dialog.addEventListener("pointerup", onPointerUp);
    return () => {
      dialog.removeEventListener("pointerdown", onPointerDown);
      dialog.removeEventListener("pointerup", onPointerUp);
    };
  }, []);

  const validateField = (field: "fullName" | "phone", value: string) => {
    if (field === "fullName") {
      if (value.trim().length < 2) {
        return "Vui lòng nhập họ và tên (tối thiểu 2 ký tự).";
      }
      return undefined;
    }
    if (field === "phone") {
      const cleaned = value.replace(/[\s.-]/g, "");
      if (!/^(\+84|0)[0-9]{8,10}$/.test(cleaned)) {
        return "Vui lòng nhập số điện thoại / Zalo hợp lệ (VD: 0975388886).";
      }
      return undefined;
    }
    return undefined;
  };

  const handleClose = () => {
    if (dialogRef.current) {
      dialogRef.current.returnValue = "";
    }
    setServerError(null);
    onClose();
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setServerError(null);

    const nameError = validateField("fullName", fullName);
    const phoneError = validateField("phone", phone);

    if (nameError || phoneError) {
      setErrors({ fullName: nameError, phone: phoneError });
      setTouched({ fullName: true, phone: true });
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
      setSubmittedData({
        fullName: fullName.trim(),
        courseLabel:
          course === "trial"
            ? "1 buổi Học thử & Trải nghiệm thiết bị Miễn phí"
            : selectedCourseObj
            ? `${selectedCourseObj.code} – ${selectedCourseObj.levelLabel} (${selectedCourseObj.priceFormatted})`
            : "Tư vấn chọn cấp độ phù hợp",
      });
    } catch {
      setServerError(
        "Kết nối gián đoạn. Bạn có thể gọi trực tiếp Hotline 097 538 88 86 để được hỗ trợ ngay."
      );
    } finally {
      setSubmitting(false);
    }
  };

  const resetAndClose = () => {
    setSubmittedData(null);
    setFullName("");
    setPhone("");
    setNote("");
    setErrors({});
    setTouched({});
    handleClose();
  };

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby={titleId}
      onClose={handleClose}
      {...({ closedby: "any" } as Record<string, string>)}
      className="m-auto max-h-[92dvh] w-[calc(100%-1.25rem)] max-w-lg overflow-y-auto rounded-2xl border border-white/10 bg-[#0B1938] p-0 text-slate-100 shadow-2xl sm:rounded-3xl"
    >
      <div className="relative p-4 sm:p-7">
        <button
          type="button"
          onClick={resetAndClose}
          aria-label="Đóng hộp thoại đăng ký"
          className="absolute right-5 top-5 inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-white/10 bg-[#0B1938] text-slate-500 transition-colors hover:bg-[#10213A] hover:text-slate-100"
        >
          <X className="h-5 w-5" />
        </button>

        {submittedData ? (
          <div className="py-4 text-center" role="status" aria-live="polite">
            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-emerald-50 text-emerald-600">
              <CheckCircle2 className="h-8 w-8" />
            </div>
            <h1
              id={titleId}
              className="mt-4 font-display text-2xl font-extrabold text-slate-100"
            >
              Đã nhận thông tin tư vấn!
            </h1>
            <p className="mt-2 text-sm leading-relaxed text-slate-300">
              Cảm ơn <strong className="text-slate-100">{submittedData.fullName}</strong>.
              Đội ngũ <strong className="text-[#22D3EE]">VFX ACADEMY</strong> đã ghi nhận nhu cầu{" "}
              <strong className="text-slate-100">{submittedData.courseLabel}</strong> và sẽ liên hệ
              trong thời gian sớm nhất.
            </p>
            <div className="mt-6 flex flex-col gap-2.5 sm:flex-row sm:justify-center">
              <a
                href={CONTACT_INFO.zaloHref}
                target="_blank"
                rel="noopener noreferrer"
                className="bg-gradient-cta inline-flex min-h-12 items-center justify-center gap-2 whitespace-nowrap rounded-full px-5 py-3 text-sm font-semibold text-white shadow-md"
              >
                Nhắn Zalo ({CONTACT_INFO.hotlineDisplay})
              </a>
              <button
                type="button"
                onClick={resetAndClose}
                className="inline-flex min-h-12 cursor-pointer items-center justify-center whitespace-nowrap rounded-full border border-white/10 px-5 py-3 text-sm font-semibold text-slate-200 hover:bg-[#0A1729]"
              >
                Xem tiếp khóa học
              </button>
            </div>
          </div>
        ) : (
          <>
            <span className="inline-flex max-w-[calc(100%-3rem)] items-center rounded-full bg-[#22D3EE]/10 px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-[#22D3EE] sm:text-xs">
              VFX ACADEMY · Tư vấn 1–1
            </span>
            <h1
              id={titleId}
              className="mt-3 font-display text-2xl font-extrabold tracking-tight text-slate-100"
            >
              Đăng ký tư vấn khóa học
            </h1>
            <p className="mt-1.5 text-sm text-slate-300">
              Để lại thông tin để nhận lịch khai giảng mới nhất tại{" "}
              <strong className="text-slate-200">{CONTACT_INFO.address}</strong>.
            </p>

            <form onSubmit={handleSubmit} method="POST" action="/api/register" noValidate className="mt-4 space-y-3.5">
              {/* Honeypot chống spam */}
              <div className="visually-hidden" aria-hidden="true">
                <label htmlFor="modal-website">Website</label>
                <input
                  id="modal-website"
                  name="website"
                  type="text"
                  tabIndex={-1}
                  autoComplete="off"
                  value={website}
                  onChange={(e) => setWebsite(e.target.value)}
                />
              </div>

              <div>
                <label
                  htmlFor="reg-fullname"
                  className="mb-1.5 block text-sm font-semibold text-slate-200"
                >
                  Họ và tên <span className="text-rose-600" aria-hidden="true">*</span>
                </label>
                <input
                  ref={fullNameRef}
                  id="reg-fullname"
                  name="fullName"
                  type="text"
                  autoComplete="name"
                  enterKeyHint="next"
                  required
                  autoFocus
                  value={fullName}
                  aria-invalid={errors.fullName ? "true" : undefined}
                  aria-describedby={errors.fullName ? nameErrId : undefined}
                  onChange={(e) => {
                    setFullName(e.target.value);
                    if (errors.fullName) {
                      setErrors((prev) => ({
                        ...prev,
                        fullName: validateField("fullName", e.target.value),
                      }));
                    }
                  }}
                  onBlur={(e) => {
                    setTouched((prev) => ({ ...prev, fullName: true }));
                    if (e.target.value.length > 0 || touched.fullName) {
                      setErrors((prev) => ({
                        ...prev,
                        fullName: validateField("fullName", e.target.value),
                      }));
                    }
                  }}
                  placeholder="Nguyễn Văn A"
                  className="min-h-12 w-full rounded-xl border border-white/20 bg-[#0B1938] px-4 text-base text-slate-100 placeholder:text-slate-400 focus:border-[#22D3EE] focus:outline-none focus:ring-2 focus:ring-[#22D3EE]/20"
                />
                {errors.fullName && (
                  <p id={nameErrId} role="alert" className="mt-1 text-xs font-medium text-rose-600">
                    {errors.fullName}
                  </p>
                )}
              </div>

              <div>
                <label
                  htmlFor="reg-phone"
                  className="mb-1.5 block text-sm font-semibold text-slate-200"
                >
                  Số điện thoại / Zalo <span className="text-rose-600" aria-hidden="true">*</span>
                </label>
                <input
                  ref={phoneRef}
                  id="reg-phone"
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
                      setErrors((prev) => ({
                        ...prev,
                        phone: validateField("phone", e.target.value),
                      }));
                    }
                  }}
                  onBlur={(e) => {
                    setTouched((prev) => ({ ...prev, phone: true }));
                    if (e.target.value.length > 0 || touched.phone) {
                      setErrors((prev) => ({
                        ...prev,
                        phone: validateField("phone", e.target.value),
                      }));
                    }
                  }}
                  placeholder="0975 388 886"
                  className="min-h-12 w-full rounded-xl border border-white/20 bg-[#0B1938] px-4 text-base text-slate-100 placeholder:text-slate-400 focus:border-[#22D3EE] focus:outline-none focus:ring-2 focus:ring-[#22D3EE]/20"
                />
                {errors.phone && (
                  <p id={phoneErrId} role="alert" className="mt-1 text-xs font-medium text-rose-600">
                    {errors.phone}
                  </p>
                )}
              </div>

              <div>
                <label
                  htmlFor="reg-course"
                  className="mb-1.5 block text-sm font-semibold text-slate-200"
                >
                  Khóa học quan tâm
                </label>
                <select
                  id="reg-course"
                  name="course"
                  value={course}
                  onChange={(e) => setCourse(e.target.value as SelectedCourseOption)}
                  className="min-h-12 w-full rounded-xl border border-white/20 bg-[#0B1938] px-4 text-base text-slate-100 focus:border-[#22D3EE] focus:outline-none focus:ring-2 focus:ring-[#22D3EE]/20"
                >
                  <option value="trial">Đăng ký 1 buổi Học thử & Trải nghiệm thiết bị (Miễn phí)</option>
                  <option value="basic">Khóa 01 – Cơ bản (6.000.000đ · 8 buổi)</option>
                  <option value="advanced">Khóa 02 – Nâng cao (12.000.000đ · 14 buổi)</option>
                  <option value="career">Khóa 03 – Nghề Media (22.000.000đ · 1 tháng)</option>
                  <option value="undecided">Chưa rõ – Cần tư vấn chọn cấp độ</option>
                </select>
              </div>

              <fieldset>
                <legend className="mb-1.5 block text-sm font-semibold text-slate-200">
                  Ca học dự kiến (Thứ 2 – Thứ 5)
                </legend>
                <div className="grid grid-cols-3 gap-1.5 sm:gap-2">
                  {[
                    { value: "sang", label: "Ca sáng" },
                    { value: "chieu", label: "Ca chiều" },
                    { value: "linh-hoat", label: "Linh hoạt" },
                  ].map((opt) => (
                    <label
                      key={opt.value}
                      className={`flex min-h-11 cursor-pointer items-center justify-center gap-1.5 rounded-xl border px-2 text-xs font-semibold transition-colors sm:gap-2 sm:px-3 sm:text-sm ${
                        shift === opt.value
                          ? "border-[#22D3EE] bg-[#22D3EE]/8 text-[#22D3EE]"
                          : "border-white/10 bg-[#0A1729] text-slate-200 hover:bg-[#10213A]"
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
                        className="accent-[#22D3EE]"
                      />
                      <span>{opt.label}</span>
                    </label>
                  ))}
                </div>
              </fieldset>

              <div>
                <label
                  htmlFor="reg-note"
                  className="mb-1.5 block text-sm font-semibold text-slate-200"
                >
                  Mục tiêu của bạn <span className="font-normal text-slate-400">(không bắt buộc)</span>
                </label>
                <textarea
                  id="reg-note"
                  name="note"
                  rows={2}
                  value={note}
                  onChange={(e) => setNote(e.target.value)}
                  placeholder="VD: Muốn tự quay dựng bán hàng / muốn theo nghề Media đi làm..."
                  className="w-full rounded-xl border border-white/20 bg-[#0B1938] px-4 py-3 text-base text-slate-100 placeholder:text-slate-400 focus:border-[#22D3EE] focus:outline-none focus:ring-2 focus:ring-[#22D3EE]/20"
                />
              </div>

              {serverError && (
                <p role="alert" className="rounded-xl bg-rose-50 px-3.5 py-2.5 text-xs font-medium text-rose-700">
                  {serverError}
                </p>
              )}

              <button
                type="submit"
                disabled={submitting}
                className="bg-gradient-cta inline-flex min-h-12 w-full cursor-pointer items-center justify-center gap-2 rounded-full px-6 py-3.5 text-sm font-bold text-white shadow-[0_10px_24px_rgba(0,87,255,0.28)] transition-all hover:-translate-y-0.5 disabled:cursor-not-allowed disabled:opacity-60"
              >
                <Send className="h-4 w-4" aria-hidden="true" />
                <span>{submitting ? "Đang gửi thông tin..." : "Gửi đăng ký nhận tư vấn"}</span>
              </button>

              <p className="flex items-center justify-center gap-1.5 text-xs text-slate-500">
                <Phone className="h-3.5 w-3.5 text-[#22D3EE]" aria-hidden="true" />
                <span>
                  Hoặc gọi ngay Hotline:{" "}
                  <a href={CONTACT_INFO.hotlineHref} className="font-num font-bold text-slate-200 hover:text-[#22D3EE]">
                    {CONTACT_INFO.hotlineDisplay}
                  </a>
                </span>
              </p>
            </form>
          </>
        )}
      </div>
    </dialog>
  );
}
