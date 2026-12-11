"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Menu, Phone, X } from "lucide-react";
import { BrandLogo } from "@/components/ui/BrandLogo";
import { CONTACT_INFO, NAV_LINKS } from "@/data/contact";
import type { SelectedCourseOption } from "@/components/sections/RegistrationModal";

interface NavbarProps {
  onOpenRegister?: (course?: SelectedCourseOption) => void;
}

export function Navbar({ onOpenRegister }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [readProgress, setReadProgress] = useState(0);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 24);
      const docHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      if (docHeight > 0) {
        setReadProgress(
          Math.min(100, Math.max(0, (window.scrollY / docHeight) * 100))
        );
      }
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const handleRegisterClick = () => {
    setMobileOpen(false);
    const el = document.getElementById("dang-ky-tu-van");
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    } else if (onOpenRegister) {
      onOpenRegister("trial");
    }
  };

  return (
    <header
      className={`fixed inset-x-0 top-0 z-40 transition-all duration-300 ${
        scrolled || mobileOpen
          ? "bg-[#06101F]/95 backdrop-blur-xl border-b border-white/10 shadow-[0_4px_20px_rgba(11,25,56,0.06)]"
          : "bg-[#071426]/85 backdrop-blur-md border-b border-white/10"
      }`}
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-8">
        <div className="flex h-20 items-center justify-between gap-2 sm:h-[68px]">
          <BrandLogo variant="light" />

          <nav aria-label="Điều hướng chính" className="hidden lg:flex items-center gap-7">
            {NAV_LINKS.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="text-[13.5px] font-semibold text-slate-200 transition-colors hover:text-[#22D3EE] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#22D3EE] rounded"
              >
                {item.label}
              </Link>
            ))}
          </nav>

          <div className="hidden lg:flex items-center gap-3">
            <a
              href={CONTACT_INFO.hotlineHref}
              className="inline-flex items-center gap-1.5 rounded-lg px-3 py-2 text-[13.5px] font-semibold text-slate-200 transition-colors hover:bg-[#10213A] hover:text-[#22D3EE]"
            >
              <Phone className="h-3.5 w-3.5 text-[#22D3EE]" aria-hidden="true" />
              <span className="font-num">{CONTACT_INFO.hotlineDisplay}</span>
            </a>
            <button
              type="button"
              onClick={handleRegisterClick}
              className="inline-flex cursor-pointer items-center justify-center rounded-lg bg-[#22D3EE] px-4 py-2.5 text-[13.5px] font-bold text-[#04111F] shadow-[0_4px_14px_rgba(0,87,255,0.24)] transition-all hover:bg-[#0891B2] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#22D3EE]"
            >
              Học thử miễn phí
            </button>
          </div>

          {/* Mobile right actions */}
          <div className="flex items-center gap-2 lg:hidden">
            <button
              type="button"
              onClick={handleRegisterClick}
              className="inline-flex h-9 cursor-pointer items-center justify-center whitespace-nowrap rounded-lg bg-[#22D3EE] px-3 text-xs font-bold text-[#04111F] shadow-xs"
            >
              Học thử
            </button>
            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-expanded={mobileOpen}
              aria-controls="mobile-nav-panel"
              aria-label={mobileOpen ? "Đóng menu" : "Mở menu điều hướng"}
              className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-white/10 bg-[#0B1938] text-slate-200 transition-colors hover:bg-[#0A1729]"
            >
              {mobileOpen ? <X className="h-4.5 w-4.5" /> : <Menu className="h-4.5 w-4.5" />}
            </button>
          </div>
        </div>

        {mobileOpen && (
          <div
            id="mobile-nav-panel"
            className="mb-3 rounded-xl border border-white/10 bg-[#0B1938] p-3 shadow-xl lg:hidden"
          >
            <nav aria-label="Điều hướng di động" className="flex flex-col gap-0.5">
              {NAV_LINKS.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className="rounded-lg px-3 py-2.5 text-sm font-semibold text-slate-200 transition-colors hover:bg-[#10213A] hover:text-[#22D3EE]"
                >
                  {item.label}
                </Link>
              ))}
            </nav>

            <div className="mt-3 flex flex-col gap-2 border-t border-white/10 pt-3">
              <a
                href={CONTACT_INFO.hotlineHref}
                className="inline-flex min-h-10 items-center justify-center gap-2 rounded-lg border border-white/10 bg-[#0A1729] px-4 py-2 text-sm font-semibold text-slate-200"
              >
                <Phone className="h-4 w-4 text-[#22D3EE]" aria-hidden="true" />
                <span>Hotline: {CONTACT_INFO.hotlineDisplay}</span>
              </a>
              <button
                type="button"
                onClick={handleRegisterClick}
                className="inline-flex min-h-10 cursor-pointer items-center justify-center rounded-lg bg-[#22D3EE] px-5 py-2.5 text-sm font-bold text-[#04111F]"
              >
                Đăng ký học thử miễn phí
              </button>
            </div>
          </div>
        )}
      </div>

      {/* Hairline reading progress bar */}
      <div className="h-[2px] w-full bg-[#19304D]/70" aria-hidden="true">
        <div
          className="h-full bg-[#22D3EE] transition-[width] duration-150 ease-out"
          style={{ width: `${readProgress}%` }}
        />
      </div>
    </header>
  );
}
