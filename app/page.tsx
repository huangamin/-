import type { Metadata } from "next";
import HeroSection from "@/components/home/HeroSection";
import StatsSection from "@/components/home/StatsSection";
import CoursesPreview from "@/components/home/CoursesPreview";
import MethodSection from "@/components/home/MethodSection";
import DiagnosisSection from "@/components/home/DiagnosisSection";
import CTASection from "@/components/home/CTASection";

export const metadata: Metadata = {
  title: "学引力 — 知识引力场，让探索自然发生",
};

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <StatsSection />
      <CoursesPreview />
      <MethodSection />
      <DiagnosisSection />
      <CTASection />
    </>
  );
}
