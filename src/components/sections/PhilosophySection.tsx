import Image from "next/image";
import { CheckCircle2 } from "lucide-react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ACADEMY_DIFFERENTIATORS } from "@/data/standards";

const REAL_CLASS_PHOTOS = [
  {
    src: "/images/673469520_122126066841105066_5821532822373785603_n.jpg",
    alt: "Setup đèn Godox và quay video doanh nghiệp thực tế tại VFXGROUP",
    caption: "Setup ánh sáng & quay thực tế",
  },
  {
    src: "/images/675190083_122126066829105066_4860538765474781914_n.jpg",
    alt: "Học viên trực tiếp vận hành máy quay Sony, ống kính tele và micro boom tại trung tâm",
    caption: "Học viên cầm máy & thu âm",
  },
  {
    src: "/images/916522085_122152908801240298_6949762529772563851_n.jpg",
    alt: "Hậu trường setup đèn spotlight và kiểm tra khung hình trên màn hình rời",
    caption: "Kiểm tra khung hình & ánh sáng",
  },
];

export function PhilosophySection() {
  return (
    <section className="relative bg-white py-14 sm:py-20 lg:py-24 border-t border-slate-200/80">
      <div className="mx-auto max-w-7xl px-4 sm:px-8">
        <div className="grid items-center gap-8 sm:gap-12 lg:grid-cols-12 lg:gap-14">
          {/* Left Real Equipment Photo */}
          <div className="lg:col-span-5">
            <div className="overflow-hidden rounded-xl border border-slate-200 bg-slate-100 shadow-[0_14px_36px_rgba(11,25,56,0.08)]">
              <div className="relative aspect-[4/3] w-full">
                <Image
                  src="/images/913408989_122152900437240298_5117488379878247915_n.jpg"
                  alt="Máy quay Sony gắn màn hình rời và ống kính tele chuyên dụng tại trung tâm VFX ACADEMY"
                  fill
                  sizes="(max-width: 1024px) 100vw, 42vw"
                  className="object-cover"
                />
              </div>
              <div className="border-t border-slate-200 bg-[#F7F8FA] px-4 py-2.5 text-xs font-semibold text-slate-600">
                Thiết bị thực hành thực tế tại trung tâm VFXGROUP
              </div>
            </div>
          </div>

          {/* Right Narrative + Crisp KPIs */}
          <div className="lg:col-span-7">
            <SectionHeading
              align="left"
              eyebrow="Đào tạo chuẩn nghề · Hệ sinh thái VFXGROUP"
              title="Đào Tạo Thực Chiến Cho"
              highlight="Thế Hệ Media Mới."
              description="Học trực tiếp tại trung tâm với đầy đủ thiết bị quay phim chuyên dụng để thực hành."
            />

            <ul className="mt-6 space-y-2.5">
              {ACADEMY_DIFFERENTIATORS.map((item) => (
                <li key={item} className="flex items-start gap-2.5 text-slate-800">
                  <CheckCircle2
                    className="mt-0.5 h-4 w-4 shrink-0 text-[#0057FF]"
                    aria-hidden="true"
                  />
                  <span className="text-[14px] font-medium leading-relaxed sm:text-[15px]">
                    {item}
                  </span>
                </li>
              ))}
            </ul>

            <div className="mt-7 grid grid-cols-2 gap-6 border-t border-slate-200 pt-6 sm:max-w-md">
              <div>
                <p className="font-num text-3xl font-extrabold tracking-tight text-[#0B1938] sm:text-4xl">
                  30 / 70
                </p>
                <p className="mt-1 text-[11px] font-bold uppercase tracking-wider text-slate-500">
                  Lý thuyết / Thực hành
                </p>
              </div>
              <div>
                <p className="font-num text-3xl font-extrabold tracking-tight text-[#0057FF] sm:text-4xl">
                  100%
                </p>
                <p className="mt-1 text-[11px] font-bold uppercase tracking-wider text-slate-500">
                  Thiết bị chuyên dụng
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Real Classroom & Behind-the-Scenes 3-Photo Strip */}
        <div className="mt-10 grid gap-4 sm:mt-12 sm:grid-cols-3">
          {REAL_CLASS_PHOTOS.map((photo) => (
            <figure
              key={photo.src}
              className="overflow-hidden rounded-xl border border-slate-200 bg-white"
            >
              <div className="relative aspect-[4/3] w-full">
                <Image
                  src={photo.src}
                  alt={photo.alt}
                  fill
                  sizes="(max-width: 640px) 100vw, 33vw"
                  className="object-cover"
                />
              </div>
              <figcaption className="border-t border-slate-100 px-3.5 py-2.5 text-xs font-semibold text-slate-700">
                {photo.caption}
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
