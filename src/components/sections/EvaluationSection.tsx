import { SectionHeading } from "@/components/ui/SectionHeading";
import { EVALUATION_CRITERIA, EVALUATION_TIERS } from "@/data/evaluation";

const TIER_STYLES = {
  accent: {
    bar: "bg-[#7C3AED]",
    badge: "text-[#6D28D9] bg-[#7C3AED]/10",
  },
  primary: {
    bar: "bg-[#22D3EE]",
    badge: "text-[#22D3EE] bg-[#22D3EE]/10",
  },
  info: {
    bar: "bg-sky-500",
    badge: "text-sky-700 bg-sky-500/10",
  },
  warning: {
    bar: "bg-amber-500",
    badge: "text-amber-800 bg-amber-500/10",
  },
} as const;

export function EvaluationSection() {
  return (
    <section id="danh-gia" className="bg-[#0B1938] py-14 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-8">
        <SectionHeading
          eyebrow="Hệ thống đánh giá đầu ra"
          title="Thang Chuẩn Năng Lực"
          highlight="100 Điểm."
          description="Chấm điểm minh bạch theo 6 tiêu chí nghề nghiệp cốt lõi."
        />

        <div className="mt-8 grid gap-6 sm:mt-10 lg:grid-cols-12 lg:items-start">
          {/* Left: Compact 6-Criteria Weight Table */}
          <div className="rounded-xl border border-white/10 bg-[#09172A] p-4 sm:p-6 lg:col-span-7">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 pb-3.5">
              <h3 className="font-display text-sm font-extrabold uppercase tracking-wider text-slate-100 sm:text-[15px]">
                6 Tiêu chí đánh giá sản phẩm
              </h3>
              <span className="font-num shrink-0 rounded-md bg-[#070E20] px-2.5 py-1 text-xs font-bold text-[#22D3EE]">
                Tổng: 100 điểm
              </span>
            </div>

            <div className="mt-4 divide-y divide-white/10/80">
              {EVALUATION_CRITERIA.map((criterion) => (
                <div key={criterion.name} className="py-3 first:pt-0 last:pb-0">
                  <div className="flex items-baseline justify-between gap-3">
                    <span className="font-display text-[13.5px] font-bold text-[#F4FAFF] sm:text-sm">
                      {criterion.name}
                    </span>
                    <span className="font-num shrink-0 text-[13.5px] font-bold text-[#22D3EE] sm:text-sm">
                      {criterion.weight} điểm
                    </span>
                  </div>
                  <div className="mt-1.5 h-1.5 w-full overflow-hidden rounded-full bg-[#19304D]">
                    <div
                      className="h-full rounded-full bg-gradient-to-r from-[#06B6D4] via-[#22D3EE] to-[#7C3AED]"
                      style={{ width: `${(criterion.weight / 20) * 100}%` }}
                      aria-hidden="true"
                    />
                  </div>
                  <p className="mt-1.5 text-xs leading-snug text-slate-300">
                    {criterion.description}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Right: Unified Formal 4-Tier Classification List */}
          <div className="overflow-hidden rounded-xl border border-white/10 bg-[#0B1938] lg:col-span-5">
            <div className="border-b border-white/10 bg-[#09172A] px-4 py-3.5 sm:px-5">
              <h3 className="font-display text-sm font-extrabold uppercase tracking-wider text-slate-100 sm:text-[15px]">
                Xếp loại tốt nghiệp
              </h3>
            </div>
            <div className="divide-y divide-white/10/90">
              {EVALUATION_TIERS.map((tier) => {
                const style = TIER_STYLES[tier.tone];
                return (
                  <div
                    key={tier.label}
                    className="relative py-3.5 pl-5 pr-4 sm:py-4 sm:pl-6 sm:pr-5"
                  >
                    <span
                      className={`absolute inset-y-3 left-0 w-1 rounded-r ${style.bar}`}
                      aria-hidden="true"
                    />
                    <div className="flex items-center justify-between gap-3">
                      <h4 className="font-display text-[15px] font-extrabold text-[#F4FAFF]">
                        {tier.label}
                      </h4>
                      <span
                        className={`font-num inline-flex shrink-0 items-center rounded-md px-2.5 py-0.5 text-xs font-bold ${style.badge}`}
                      >
                        {tier.range}
                      </span>
                    </div>
                    <p className="mt-1.5 text-xs leading-relaxed text-slate-300 sm:text-[13px]">
                      {tier.description}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
