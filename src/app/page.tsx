import { HomeClient } from "@/components/HomeClient";
import { CONTACT_INFO } from "@/data/contact";
import { COURSES } from "@/data/courses";

export default function HomePage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "EducationalOrganization",
    name: "VFX ACADEMY — Đào tạo Nghề Media",
    legalName: CONTACT_INFO.companyLegalName,
    telephone: CONTACT_INFO.hotlineDisplay,
    address: {
      "@type": "PostalAddress",
      streetAddress: "42/111 Nguyễn Xiển",
      addressLocality: "Hà Nội",
      addressCountry: "VN",
    },
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Hệ thống đào tạo nghề Media 3 cấp độ",
      itemListElement: COURSES.map((course, idx) => ({
        "@type": "Course",
        position: idx + 1,
        name: `${course.code} – ${course.levelLabel}: ${course.title}`,
        description: `${course.targetAudience} Mục tiêu: ${course.goal}`,
        provider: {
          "@type": "Organization",
          name: CONTACT_INFO.companyLegalName,
        },
        offers: {
          "@type": "Offer",
          price: course.price,
          priceCurrency: "VND",
        },
      })),
    },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <HomeClient />
    </>
  );
}
