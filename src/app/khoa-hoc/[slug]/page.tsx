import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { CourseDetailClient } from "@/components/CourseDetailClient";
import { CONTACT_INFO } from "@/data/contact";
import { COURSES, getCourseBySlug } from "@/data/courses";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return COURSES.map((course) => ({ slug: course.slug }));
}

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const course = getCourseBySlug(slug);

  if (!course) {
    return { title: "Không tìm thấy khóa học" };
  }

  return {
    title: `${course.code} – ${course.levelLabel}: ${course.title}`,
    description: `${course.targetAudience} Học phí ${course.priceFormatted} (${course.duration}). Mục tiêu: ${course.goal}`,
    openGraph: {
      title: `${course.code} – ${course.levelLabel}: ${course.title} | VFX ACADEMY`,
      description: `${course.priceFormatted} · ${course.duration}. ${course.goal}`,
      images: ["/brand/vfxgroup-mark.jpg"],
    },
  };
}

export default async function CourseDetailPage({ params }: PageProps) {
  const { slug } = await params;
  const course = getCourseBySlug(slug);

  if (!course) {
    notFound();
  }

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Course",
    name: `${course.code} – ${course.levelLabel}: ${course.title}`,
    description: `${course.targetAudience} ${course.goal}`,
    provider: {
      "@type": "Organization",
      name: CONTACT_INFO.companyLegalName,
      address: CONTACT_INFO.address,
    },
    offers: {
      "@type": "Offer",
      price: course.price,
      priceCurrency: "VND",
    },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <CourseDetailClient course={course} />
    </>
  );
}
