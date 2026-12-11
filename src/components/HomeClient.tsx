"use client";

import { useState } from "react";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { MobileStickyBar } from "@/components/layout/MobileStickyBar";
import { ScrollToTopButton } from "@/components/ui/ScrollToTopButton";
import { HeroSection } from "@/components/sections/HeroSection";
import { PainDiagnosticSection } from "@/components/sections/PainDiagnosticSection";
import { CourseTiersSection } from "@/components/sections/CourseTiersSection";
import { SyllabusExplorer } from "@/components/sections/SyllabusExplorer";
import { PhilosophySection } from "@/components/sections/PhilosophySection";
import { StandardsSection } from "@/components/sections/StandardsSection";
import { EvaluationSection } from "@/components/sections/EvaluationSection";
import { QualificationSection } from "@/components/sections/QualificationSection";
import { InlineRegistrationSection } from "@/components/sections/InlineRegistrationSection";
import { FaqSection } from "@/components/sections/FaqSection";
import {
  RegistrationModal,
  type SelectedCourseOption,
} from "@/components/sections/RegistrationModal";
import type { CourseLevel } from "@/types/academy";

export function HomeClient() {
  // Trọng tâm mặc định là Khóa 01 – Cơ bản (6.000.000đ · 8 buổi)
  const [activeCourseId, setActiveCourseId] = useState<CourseLevel>("basic");
  const [modalOpen, setModalOpen] = useState(false);
  const [modalCourse, setModalCourse] = useState<SelectedCourseOption>("trial");

  const handleSelectSyllabus = (courseId: CourseLevel) => {
    setActiveCourseId(courseId);
    const el = document.getElementById("giao-trinh");
    el?.scrollIntoView({ behavior: "smooth" });
  };

  const handleOpenRegister = (course: SelectedCourseOption = "trial") => {
    setModalCourse(course);
    setModalOpen(true);
  };

  return (
    <>
      <Navbar onOpenRegister={handleOpenRegister} />
      <main>
        <HeroSection onOpenRegister={handleOpenRegister} />
        <PainDiagnosticSection onOpenRegister={handleOpenRegister} />
        <CourseTiersSection
          onSelectSyllabus={handleSelectSyllabus}
          onOpenRegister={handleOpenRegister}
        />
        <SyllabusExplorer
          activeCourseId={activeCourseId}
          onChangeCourse={setActiveCourseId}
          onOpenRegister={handleOpenRegister}
        />
        <PhilosophySection />
        <StandardsSection />
        <EvaluationSection />
        <QualificationSection />
        <InlineRegistrationSection defaultCourse="trial" />
        <FaqSection />
      </main>
      <Footer />
      <MobileStickyBar defaultCourse="trial" onOpenRegister={handleOpenRegister} />
      <ScrollToTopButton />
      <RegistrationModal
        open={modalOpen}
        defaultCourse={modalCourse}
        onClose={() => setModalOpen(false)}
      />
    </>
  );
}
