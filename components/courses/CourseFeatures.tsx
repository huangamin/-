import SectionTitle from "@/components/ui/SectionTitle";

const features = [
  {
    icon: "👥",
    title: "小班精讲",
    desc: "每班不超过8人，老师可以关注到每一位学生的思维过程，而不只是作业结果。",
  },
  {
    icon: "📍",
    title: "广东本土化",
    desc: "深度研究广东中考和高考出题规律，教学内容高度贴合本地考纲，减少无效学习。",
  },
  {
    icon: "📒",
    title: "错题档案",
    desc: "为每位学生建立专属错题档案，每月安排错题复盘课，把错误变成最好的老师。",
  },
  {
    icon: "📊",
    title: "家长周报",
    desc: "每周发送结构化学习简报，让家长实时掌握学情，家校协同让进步更快。",
  },
  {
    icon: "💬",
    title: "工作日答疑",
    desc: "工作日晚间线上答疑通道，绝不让疑问过夜，保持学习动力不中断。",
  },
];

export default function CourseFeatures() {
  return (
    <section className="bg-neutral-950 py-24 lg:py-32">
      <div className="max-w-7xl mx-auto px-6 lg:px-12 flex flex-col gap-14">
        <SectionTitle
          label="课程特色"
          title="为什么选择学引力"
          subtitle="我们的每一个设计都有原因。"
          center
          light
        />
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((f) => (
            <div
              key={f.title}
              className="bg-neutral-900 rounded-2xl p-8 flex flex-col gap-4"
            >
              <span className="text-3xl">{f.icon}</span>
              <h3 className="text-white font-black text-xl">{f.title}</h3>
              <p className="text-neutral-400 text-sm leading-relaxed">{f.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
