import Image from "next/image";
import Link from "next/link";

interface BrandLogoProps {
  variant?: "light" | "dark";
  className?: string;
}

/**
 * VFX Academy is a project within VFX Group. Keep the compact brand lockup
 * consistent across light and dark page regions.
 */
export function BrandLogo({ variant = "light", className = "" }: BrandLogoProps) {
  const logoSize = variant === "light" ? 194 : 160;

  return (
    <Link
      href="/"
      className={`inline-flex items-center focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#22D3EE] rounded-lg shrink-0 ${className}`}
      aria-label="VFX Academy — Dự án thuộc VFX Group — Trang chủ"
    >
      <span className={variant === "light" ? "relative block h-20 w-[120px] shrink-0 overflow-hidden sm:h-16 sm:w-16" : "block h-36 w-36 shrink-0 sm:h-40 sm:w-40"}>
        <Image
          src="/images/logo.png"
          alt="VFX Academy"
          width={logoSize}
          height={variant === "light" ? 167 : logoSize}
          priority={variant === "light"}
          className={variant === "light" ? "absolute left-[-35px] top-[-28px] h-[167px] w-[194px] max-w-none object-fill sm:static sm:h-16 sm:w-16 sm:max-w-full sm:object-contain" : "h-36 w-36 object-contain sm:h-40 sm:w-40"}
        />
      </span>
    </Link>
  );
}
