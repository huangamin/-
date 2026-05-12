export default function AboutHero() {
  return (
    <section className="pt-32 pb-20 bg-white">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <div className="max-w-4xl flex flex-col gap-6">
          <span className="text-xs font-bold tracking-[0.2em] uppercase text-brand">
            关于学引力
          </span>
          <h1 className="text-6xl lg:text-7xl font-black text-neutral-950 leading-none">
            我们为什么
            <br />
            只做数学？
          </h1>
          <p className="text-xl text-neutral-500 leading-relaxed max-w-2xl">
            因为数学是所有理科的引力中心。学好数学，不只是为了考试，更是在训练一种看世界的方式。
          </p>
          <div className="mt-4 p-6 rounded-2xl bg-brand-muted border-l-4 border-brand">
            <p className="text-neutral-700 leading-relaxed italic">
              "学引力成立于2016年，扎根广东佛山。我们相信，好的数学教育不是让孩子做更多题，
              而是让他们理解题目背后的思维方式。"
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
