import SectionTitle from "@/components/ui/SectionTitle";

const comparison = [
  { traditional: "题海战术", learngravity: "精准靶向练习" },
  { traditional: "统一进度", learngravity: "个性化学习轨道" },
  { traditional: "家长旁观", learngravity: "三方协同周报" },
  { traditional: "结果导向", learngravity: "过程+结果双驱动" },
  { traditional: "大班授课", learngravity: "小班精讲（≤8人）" },
];

export default function MethodDetail() {
  return (
    <section className="py-24 bg-brand-muted">
      <div className="max-w-7xl mx-auto px-6 lg:px-12 flex flex-col gap-14">
        <SectionTitle
          label="引力教学法"
          title="不只是教，是陪你建构"
          subtitle="引力教学法基于认知负荷理论与概念图谱学习法，分三个阶段帮助学生建立深度数学认知。"
        />

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {[
            {
              phase: "诊断期",
              duration: "第1–2周",
              content:
                "完成学情诊断测评，老师分析错误模式，制定个性化学习计划，确定优先突破的知识节点。",
            },
            {
              phase: "构建期",
              duration: "持续进行",
              content:
                '以概念网络为主线授课，每节课聚焦1–2个核心概念，配合例题变式训练，建立知识间的「引力联系」。',
            },
            {
              phase: "巩固期",
              duration: "每两周复盘",
              content:
                "定期学情复盘，分析错题档案，调整学习轨道。家长收到结构化周报，三方协同保持同频。",
            },
          ].map((stage) => (
            <div
              key={stage.phase}
              className="bg-white rounded-2xl p-8 flex flex-col gap-4"
            >
              <div>
                <span className="text-xs font-bold text-brand tracking-widest uppercase">
                  {stage.duration}
                </span>
                <h3 className="text-2xl font-black text-neutral-950 mt-1">
                  {stage.phase}
                </h3>
              </div>
              <p className="text-neutral-500 text-sm leading-relaxed">{stage.content}</p>
            </div>
          ))}
        </div>

        {/* Comparison */}
        <div className="bg-white rounded-2xl overflow-hidden">
          <div className="grid grid-cols-2">
            <div className="bg-neutral-100 px-6 py-4">
              <p className="text-sm font-bold text-neutral-500">传统机构</p>
            </div>
            <div className="bg-brand px-6 py-4">
              <p className="text-sm font-bold text-white">学引力</p>
            </div>
          </div>
          {comparison.map((row, i) => (
            <div
              key={row.traditional}
              className={`grid grid-cols-2 ${
                i < comparison.length - 1 ? "border-b border-neutral-100" : ""
              }`}
            >
              <div className="px-6 py-4 flex items-center gap-2 text-neutral-400 text-sm">
                <span className="text-neutral-300">✗</span>
                {row.traditional}
              </div>
              <div className="px-6 py-4 flex items-center gap-2 text-neutral-700 text-sm font-medium border-l border-neutral-100">
                <span className="text-brand">✓</span>
                {row.learngravity}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
