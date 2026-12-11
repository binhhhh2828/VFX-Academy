import { BrandLogo } from "@/components/ui/BrandLogo";
import { CONTACT_INFO } from "@/data/contact";

export function Footer() {
  return (
    <footer className="bg-[#050B18] text-slate-300 border-t border-white/10">
      <div className="mx-auto max-w-6xl px-4 pt-10 pb-24 sm:px-8 sm:py-12 lg:pb-12">
        <div className="flex flex-col gap-6 md:flex-row md:items-start md:justify-between">
          <div>
            <BrandLogo variant="dark" />
            <p className="mt-3 text-xs leading-relaxed text-slate-400">
              VFX Academy là một dự án thuộc VFX Group, phát triển bởi {CONTACT_INFO.companyLegalName}.
            </p>
          </div>

          <div className="space-y-1.5 text-xs leading-relaxed text-slate-300 md:text-right">
            <p className="font-semibold text-white">
              {CONTACT_INFO.companyLegalName} · MST: {CONTACT_INFO.taxId}
            </p>
            <p>
              Địa chỉ:{" "}
              <a
                href={CONTACT_INFO.mapsQueryUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-slate-200 underline-offset-2 hover:text-white hover:underline"
              >
                {CONTACT_INFO.address}
              </a>
            </p>
            <p>
              Hotline / Zalo:{" "}
              <a
                href={CONTACT_INFO.hotlineHref}
                className="font-num font-bold text-white hover:text-[#22D3EE]"
              >
                {CONTACT_INFO.hotlineDisplay}
              </a>
              {" · "}
              <a
                href={CONTACT_INFO.zaloHref}
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#22D3EE] hover:underline"
              >
                Nhắn Zalo
              </a>
            </p>
            <p className="text-slate-400">
              Lịch đào tạo: {CONTACT_INFO.scheduleSummary} (Ca sáng hoặc Ca chiều)
            </p>
            {CONTACT_INFO.email && (
              <p>
                Email:{" "}
                <a
                  href={`mailto:${CONTACT_INFO.email}`}
                  className="hover:text-white"
                >
                  {CONTACT_INFO.email}
                </a>
              </p>
            )}
          </div>
        </div>

        <div className="mt-8 border-t border-white/10 pt-5 text-xs text-slate-500 flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {new Date().getFullYear()} {CONTACT_INFO.companyLegalName}. All rights reserved.
          </p>
          <p className="font-num text-[10.5px] uppercase tracking-[0.2em] text-slate-500">
            VFX ACADEMY · HÀ NỘI
          </p>
        </div>
      </div>
    </footer>
  );
}
