import CourseCard from "./CourseCard";
import SectionTitle from "@/components/ui/SectionTitle";

const juniorCourses = [
  {
    name: "初一数学基础班",
    grade: "七年级",
    topics: ["有理数与代数表达式", "一次方程与不等式", "几何图形入门", "数据的收集与整理"],
  },
  {
    name: "初二培优班",
    grade: "八年级",
    topics: ["函数初步（一次函数）", "平行四边形与三角形", "全等三角形证明", "实数与勾股定理"],
    highlight: true,
  },
  {
    name: "中考冲刺班",
    grade: "九年级",
    topics: ["广东中考真题精讲", "压轴题解题策略", "代数与几何综合专项", "考前模拟与纠错"],
  },
  {
    name: "初中全程提升班",
    grade: "七至九年级",
    topics: ["小班制全程陪伴（≤8人）", "个性化学习计划", "每月学情评估报告", "家长定期沟通反馈"],
  },
];

export default function JuniorCourses() {
  return (
    <div className="flex flex-col gap-8">
      <SectionTitle
        label="初中阶段"
        title="初中数学课程"
        subtitle="对应广东中考考纲，系统训练代数与几何双线思维。"
      />
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {juniorCourses.map((c) => (
          <CourseCard key={c.name} {...c} />
        ))}
      </div>
    </div>
  );
}
