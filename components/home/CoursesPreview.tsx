import Link from "next/link";
import SectionTitle from "@/components/ui/SectionTitle";

const courses = [
  {
    level: "初中数学",
    grade: "七至九年级",
    tags: ["代数基础", "几何直觉", "中考冲刺"],
    desc: "从基础概念到解题策略，系统构建初中数学知识体系，专项攻克广东中考重难点。",
    dark: false,
  },
  {
    level: "高中数学",
    grade: "高一至高三",
    tags: ["函数专题", "概率统计", "高考备考"],
    desc: "深度覆盖高中数学核心考点，以数学思想为主线，强化高考真题训练与解题思维。",
    dark: true,
  },
];

export default function CoursesPreview() {
  return (
    <section className="py-24 lg:py-32 bg-white">
      <div className="max-w-7xl mx-auto px-6 lg:px-12 flex flex-col gap-14">
        <SectionTitle
          label="核心课程"
          title="只做数学，只为广东学生"
          subtitle="从初一到高三，精准对应广东中考和高考考纲，不走弯路。"
        />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {courses.map((course) => (
            <div
              key={course.level}
              className={`rounded-2xl p-10 flex flex-col gap-6 ${
                course.dark
                  ? "bg-brand text-white"
                  : "bg-white border border-neutral-200"
              }`}
            >
              <div className="flex flex-col gap-1">
                <span
                  className={`text-xs font-bold tracking-widest uppercase ${
                    course.dark ? "text-brand-light" : "text-brand"
                  }`}
                >
                  {course.grade}
                </span>
                <h3
                  className={`text-3xl font-black ${
                    course.dark ? "text-white" : "text-neutral-950"
                  }`}
                >
                  {course.level}
                </h3>
              </div>

              <div className="flex flex-wrap gap-2">
                {course.tags.map((tag) => (
                  <span
                    key={tag}
                    className={`px-3 py-1 rounded-full text-xs font-semibold ${
                      course.dark
                        ? "bg-white/20 text-white"
                        : "bg-brand-muted text-brand"
                    }`}
                  >
                    {tag}
                  </span>
                ))}
              </div>

              <p
                className={`text-sm leading-relaxed ${
                  course.dark ? "text-blue-100" : "text-neutral-500"
                }`}
              >
                {course.desc}
              </p>

              <Link
                href="/courses"
                className={`mt-auto text-sm font-semibold underline underline-offset-4 ${
                  course.dark ? "text-white" : "text-brand"
                }`}
              >
                查看详情 →
              </Link>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
