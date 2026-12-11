import { SectionHeading } from "@/components/ui/SectionHeading";
import { TRAINING_STANDARDS } from "@/data/standards";

export function StandardsSection() {
  return (
    <section id="quy-chuan" className="bg-[#09172A] py-14 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-5xl px-4 sm:px-8">
        <SectionHeading
          eyebrow="Quy chuẩn tổ chức đào tạo"
          title="Kỷ Luật Sản Xuất"
          highlight="Trong Từng Buổi Học."
          description="Tiêu chuẩn vận hành lớp học nghiêm ngặt để đảm bảo chất lượng đầu ra."
        />

        {/* Ultra-clean, formal key-value specification table */}
        <div className="mt-8 overflow-hidden rounded-xl border border-white/10 bg-[#0B1938] shadow-[0_1px_4px_rgba(15,23,42,0.04)] sm:mt-10">
          <dl className="divide-y divide-white/10/90">
            {TRAINING_STANDARDS.map((item, idx) => {
              const isLast = idx === TRAINING_STANDARDS.length - 1;
              return (
                <div
                  key={item.label}
                  className={`relative grid grid-cols-1 gap-1 px-4 py-3.5 sm:grid-cols-12 sm:items-center sm:gap-4 sm:px-6 sm:py-4 ${
                    isLast
                      ? "bg-[#070E20] text-white"
                      : "transition-colors hover:bg-[#09172A]/70"
                  }`}
                >
                  {isLast && (
                    <div
                      className="pointer-events-none absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r from-[#22D3EE] via-[#3B82F6] to-[#A855F7]"
                      aria-hidden="true"
                    />
                  )}

                  <dt className="flex items-center gap-2.5 sm:col-span-4">
                    <span
                      className={`font-num text-[11px] font-bold ${
                        isLast ? "text-white/40" : "text-slate-400"
                      }`}
                    >
                      0{idx + 1}
                    </span>
                    <span
                      className={`text-[11px] font-bold uppercase tracking-[0.14em] ${
                        isLast ? "text-[#22D3EE]" : "text-[#22D3EE]"
                      }`}
                    >
                      {item.label}
                    </span>
                  </dt>

                  <dd className="sm:col-span-8 sm:flex sm:items-baseline sm:justify-between sm:gap-4">
                    <span
                      className={`block font-display text-[15px] font-bold tracking-tight sm:text-base ${
                        isLast ? "text-white" : "text-[#F4FAFF]"
                      }`}
                    >
                      {item.value}
                    </span>
                    <span
                      className={`mt-0.5 block text-xs leading-snug sm:mt-0 sm:text-right ${
                        isLast ? "text-slate-300" : "text-slate-500"
                      }`}
                    >
                      {item.detail}
                    </span>
                  </dd>
                </div>
              );
            })}
          </dl>
        </div>
      </div>
    </section>
  );
}
