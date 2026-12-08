import Image from "next/image";
import Link from "next/link";

interface BrandLogoProps {
  variant?: "light" | "dark";
  className?: string;
}

/**
 * Tự động chọn đúng tài nguyên logo theo nền:
 * - variant="light" (nền sáng): dùng `vfxgroup-academy-transparent.png`
 * - variant="dark" (nền tối): dùng biểu tượng `vfxgroup-mark.jpg` bo tròn + text lockup đồng bộ font geometric
 */
export function BrandLogo({ variant = "light", className = "" }: BrandLogoProps) {
  if (variant === "light") {
    return (
      <Link
        href="/"
        className={`inline-flex items-center focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#0057FF] rounded-lg ${className}`}
        aria-label="VFXGROUP ACADEMY — Trang chủ"
      >
        <Image
          src="/brand/vfxgroup-academy-transparent.png"
          alt="VFXGROUP ACADEMY"
          width={210}
          height={52}
          priority
          className="h-8 sm:h-10 w-auto object-contain"
        />
      </Link>
    );
  }

  return (
    <Link
      href="/"
      className={`inline-flex items-center gap-2.5 sm:gap-3 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#22D3EE] rounded-lg shrink-0 ${className}`}
      aria-label="VFXGROUP ACADEMY — Trang chủ"
    >
      <span className="relative h-8 w-8 sm:h-10 sm:w-10 overflow-hidden rounded-full ring-1 ring-white/20 shadow-md shrink-0">
        <Image
          src="/brand/vfxgroup-mark.jpg"
          alt="Biểu tượng VFXGROUP"
          fill
          sizes="(max-width: 640px) 32px, 40px"
          className="object-cover"
        />
      </span>
      <span className="flex flex-col leading-none">
        <span className="font-display text-[15px] sm:text-lg font-extrabold tracking-[-0.01em] text-white">
          VFXGROUP
        </span>
        <span className="font-sans text-[9.5px] sm:text-[10.5px] font-extrabold tracking-[0.28em] text-[#22D3EE] mt-0.5">
          ACADEMY
        </span>
      </span>
    </Link>
  );
}
