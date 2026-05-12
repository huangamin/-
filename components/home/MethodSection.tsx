import SectionTitle from "@/components/ui/SectionTitle";

const steps = [
  {
    num: "01",
    title: "诊断引力点",
    desc: "每位学生都有独特的知识盲区。我们用20分钟学情诊断，精准定位你的薄弱环节，不浪费一分钟在已掌握的内容上。",
  },
  {
    num: "02",
    title: "构建知识场",
    desc: '数学不是孤立公式的堆砌。引力教学法以「概念网络」为核心，帮你看见知识点之间的联系，一点突破，全面贯通。',
  },
  {
    num: "03",
    title: "持续轨道修正",
    desc: "每两周一次学情复盘，实时调整学习轨道。老师、学生、家长三方同频，确保每一步都走在对的方向。",
  },
];

export default function MethodSection() {
  return (
    <section className="bg-neutral-950 py-24 lg:py-32">
      <div className="max-w-7xl mx-auto px-6 lg:px-12 flex flex-col gap-16">
        <SectionTitle
          label="引力教学法"
          title="不是填鸭，是激发"
          subtitle="我们相信每个学生都有自己的引力点。找到它，学习就会自然发生。"
          light
        />

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 lg:gap-12">
          {steps.map((step) => (
            <div key={step.num} className="flex flex-col gap-4">
              <span className="text-7xl font-black text-brand/40 leading-none">
                {step.num}
              </span>
              <h3 className="text-2xl font-black text-white">{step.title}</h3>
              <p className="text-neutral-400 leading-relaxed text-sm">{step.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
