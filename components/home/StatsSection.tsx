const stats = [
  { number: "2000+", label: "累计服务学生" },
  { number: "95%", label: "数学提分率" },
  { number: "8年", label: "专注数学教育" },
  { number: "30+", label: "平均提升分数" },
];

export default function StatsSection() {
  return (
    <section className="bg-brand-muted py-16 lg:py-20">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12">
          {stats.map((stat) => (
            <div key={stat.label} className="flex flex-col items-center text-center gap-2">
              <span className="text-5xl lg:text-6xl font-black text-brand">
                {stat.number}
              </span>
              <span className="text-sm text-neutral-500 font-medium">{stat.label}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
