"use client";

import { MessageCircle, Phone, Send } from "lucide-react";
import { CONTACT_INFO } from "@/data/contact";
import type { SelectedCourseOption } from "@/components/sections/RegistrationModal";

interface MobileStickyBarProps {
  defaultCourse?: SelectedCourseOption;
  onOpenRegister: (course?: SelectedCourseOption) => void;
}

export function MobileStickyBar({
  defaultCourse = "trial",
  onOpenRegister,
}: MobileStickyBarProps) {
  return (
    <div
      className="fixed inset-x-0 bottom-0 z-30 border-t border-white/10 bg-[#06101F]/95 px-3 pt-2 pb-[calc(0.5rem+env(safe-area-inset-bottom))] backdrop-blur-xl shadow-[0_-6px_24px_rgba(11,25,56,0.08)] lg:hidden"
      role="region"
      aria-label="Liên hệ nhanh"
    >
      <div className="mx-auto grid max-w-md grid-cols-12 gap-2">
        <a
          href={CONTACT_INFO.hotlineHref}
          className="col-span-3 inline-flex min-h-11 flex-col items-center justify-center rounded-lg border border-white/10 bg-[#0A1729] px-2 py-1 text-[11px] font-semibold text-[#EAF7FF] active:bg-[#10213A]"
        >
          <Phone className="h-4 w-4 text-[#22D3EE]" aria-hidden="true" />
          <span className="mt-0.5 leading-none">Gọi</span>
        </a>
        <a
          href={CONTACT_INFO.zaloHref}
          target="_blank"
          rel="noopener noreferrer"
          className="col-span-3 inline-flex min-h-11 flex-col items-center justify-center rounded-lg border border-white/10 bg-[#0A1729] px-2 py-1 text-[11px] font-semibold text-[#EAF7FF] active:bg-[#10213A]"
        >
          <MessageCircle className="h-4 w-4 text-[#22D3EE]" aria-hidden="true" />
          <span className="mt-0.5 leading-none">Zalo</span>
        </a>
        <button
          type="button"
          onClick={() => onOpenRegister(defaultCourse)}
          className="col-span-6 inline-flex min-h-11 cursor-pointer items-center justify-center gap-1.5 whitespace-nowrap rounded-lg bg-[#22D3EE] px-3 text-xs font-bold text-[#04111F] shadow-sm active:bg-[#0891B2]"
        >
          <Send className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
          <span>Học thử miễn phí</span>
        </button>
      </div>
    </div>
  );
}
