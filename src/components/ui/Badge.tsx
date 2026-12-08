import type { ReactNode } from "react";

interface BadgeProps {
  children: ReactNode;
  variant?: "light" | "dark" | "accent";
  className?: string;
}

export function Badge({
  children,
  variant = "light",
  className = "",
}: BadgeProps) {
  const styles = {
    light:
      "bg-white/90 text-[#0057FF] border border-[#0057FF]/15 shadow-xs",
    dark:
      "bg-white/10 text-[#06D6F0] border border-white/15 backdrop-blur-md",
    accent:
      "bg-[#0057FF]/10 text-[#0057FF] border border-[#0057FF]/20",
  }[variant];

  return (
    <span
      className={`inline-flex items-center gap-2 rounded-full px-3.5 py-1.5 text-xs font-semibold tracking-wide ${styles} ${className}`}
    >
      {children}
    </span>
  );
}
