import CourseCard from "./CourseCard";
import SectionTitle from "@/components/ui/SectionTitle";

const seniorCourses = [
  {
    name: "高一衔接班",
    grade: "高一",
    topics: ["集合与逻辑推理", "函数概念与性质", "三角函数与解三角形", "初高数学思维衔接"],
  },
  {
    name: "高二专题班",
    grade: "高二",
    topics: ["数列与数学归纳法", "概率与统计", "导数及其应用", "圆锥曲线专项"],
    highlight: true,
  },
  {
    name: "高考备考班",
    grade: "高三",
    topics: ["广东高考真题全解", "大题得分策略", "选择填空速解技巧", "冲刺模拟与精准复盘"],
  },
  {
    name: "数学竞赛入门班",
    grade: "高一 / 高二",
    topics: ["数学联赛基础模块", "组合数学与数论入门", "几何综合证明", "拔尖学生重点培养"],
  },
];

export default function SeniorCourses() {
  return (
    <div className="flex flex-col gap-8">
      <SectionTitle
        label="高中阶段"
        title="高中数学课程"
        subtitle="深度覆盖高中核心考点，以数学思想为主线，突破高考难关。"
      />
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {seniorCourses.map((c) => (
          <CourseCard key={c.name} {...c} />
        ))}
      </div>
    </div>
  );
}
