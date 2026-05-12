import type { Metadata } from "next";
import JuniorCourses from "@/components/courses/JuniorCourses";
import SeniorCourses from "@/components/courses/SeniorCourses";
import CourseFeatures from "@/components/courses/CourseFeatures";
import Button from "@/components/ui/Button";

export const metadata: Metadata = {
  title: "课程介绍",
  description: "学引力初高中数学课程介绍，含初一至高三全阶段课程，专项对应广东中考和高考。",
};

export default function CoursesPage() {
  return (
    <>
      {/* Hero */}
      <section className="pt-32 pb-16 bg-white">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <div className="flex flex-col gap-6 max-w-3xl">
            <span className="text-xs font-bold tracking-[0.2em] uppercase text-brand">
              初中 · 高中
            </span>
            <h1 className="text-6xl lg:text-7xl font-black text-neutral-950 leading-none">
              从初一到高三，
              <br />
              我们只做数学。
            </h1>
            <p className="text-lg text-neutral-500 leading-relaxed">
              学引力的每一门课程都对应广东本地考纲，由专注数学教育超过8年的老师设计，小班精讲，不走弯路。
            </p>
            <div>
              <Button href="/contact" variant="primary" size="lg">
                预约免费学情诊断
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Courses */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-6 lg:px-12 flex flex-col gap-24">
          <JuniorCourses />
          <SeniorCourses />
        </div>
      </section>

      <CourseFeatures />

      {/* CTA */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-6 lg:px-12 text-center flex flex-col items-center gap-6">
          <h2 className="text-4xl font-black text-neutral-950">
            不知道选哪个课？
          </h2>
          <p className="text-neutral-500 text-lg max-w-lg">
            先做一次免费学情诊断，我们帮你找到最合适的课程方向。
          </p>
          <Button href="/contact" variant="primary" size="lg">
            免费诊断，按需推荐
          </Button>
        </div>
      </section>
    </>
  );
}
