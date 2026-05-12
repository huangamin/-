import SectionTitle from "@/components/ui/SectionTitle";

const philosophies = [
  {
    num: "01",
    title: "理解优先于记忆",
    desc: '数学公式可以遗忘，但数学思维会伴随终身。我们的课堂从「为什么」出发，而非「怎么背」。当学生真正理解一个概念时，相关的题型自然就会了。',
  },
  {
    num: "02",
    title: "错误是最好的老师",
    desc: "我们创造安全的容错环境，让学生敢于犯错、乐于分析错误。每一次错误背后都藏着知识漏洞，找到它，填补它，成长就发生了。",
  },
  {
    num: "03",
    title: "慢即是快",
    desc: "我们拒绝刷题机器式教学。打好每一个概念的基础，后续学习才能加速。看似慢的前期投入，会在后期爆发出复利式的回报。",
  },
];

export default function Philosophy() {
  return (
    <section className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6 lg:px-12 flex flex-col gap-14">
        <SectionTitle
          label="教学理念"
          title="三个我们坚守的信念"
        />
        <div className="flex flex-col gap-12 lg:gap-8">
          {philosophies.map((p, i) => (
            <div
              key={p.num}
              className={`grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-16 items-start pb-12 ${
                i < philosophies.length - 1 ? "border-b border-neutral-100" : ""
              }`}
            >
              <div className="flex items-start gap-6">
                <span className="text-6xl font-black text-brand/20 leading-none flex-shrink-0">
                  {p.num}
                </span>
                <h3 className="text-3xl font-black text-neutral-950 leading-tight pt-2">
                  {p.title}
                </h3>
              </div>
              <p className="text-neutral-500 leading-relaxed lg:pt-2">{p.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
