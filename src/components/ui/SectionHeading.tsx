interface SectionHeadingProps {
  eyebrow: string;
  title: string;
  highlight?: string;
  titleSuffix?: string;
  description?: string;
  align?: "left" | "center";
  theme?: "light" | "dark";
}

export function SectionHeading({
  eyebrow,
  title,
  highlight,
  titleSuffix,
  description,
  align = "center",
  theme = "light",
}: SectionHeadingProps) {
  const isCenter = align === "center";
  const isDark = theme === "dark";

  return (
    <div
      className={`flex flex-col ${
        isCenter
          ? "items-center text-center mx-auto max-w-2xl"
          : "items-start text-left max-w-2xl"
      }`}
    >
      <span
        className={`text-[11px] font-bold uppercase tracking-[0.18em] ${
          isDark ? "text-[#22D3EE]" : "text-[#0057FF]"
        }`}
      >
        {eyebrow}
      </span>

      <h2
        className={`mt-2.5 text-2xl sm:text-3xl lg:text-[40px] font-extrabold tracking-[-0.025em] leading-[1.2] ${
          isDark ? "text-white" : "text-slate-950"
        }`}
      >
        {title}{" "}
        {highlight && (
          <span
            className={`inline-block pb-0.5 ${
              isDark ? "text-gradient-agency" : "text-gradient-light"
            }`}
          >
            {highlight}
          </span>
        )}
        {titleSuffix ? ` ${titleSuffix}` : ""}
      </h2>

      <div
        className={`mt-3 h-[2px] w-10 rounded-full ${
          isDark
            ? "bg-gradient-to-r from-[#22D3EE] to-[#8B5CF6]"
            : "bg-gradient-to-r from-[#0057FF] to-[#7C3AED]"
        }`}
        aria-hidden="true"
      />

      {description && (
        <p
          className={`mt-3 text-sm sm:text-[16px] leading-relaxed ${
            isDark ? "text-slate-300" : "text-slate-600"
          }`}
        >
          {description}
        </p>
      )}
    </div>
  );
}
