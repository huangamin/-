import Button from "@/components/ui/Button";

export default function CTASection() {
  return (
    <section className="bg-brand py-24 lg:py-32">
      <div className="max-w-7xl mx-auto px-6 lg:px-12 flex flex-col items-center text-center gap-8">
        <p className="text-blue-200 text-sm font-bold tracking-[0.15em] uppercase">
          广东佛山 · 初高中数学
        </p>
        <h2 className="text-5xl lg:text-7xl font-black text-white leading-none">
          准备好开始了吗？
        </h2>
        <p className="text-blue-100 text-lg max-w-xl leading-relaxed">
          联系我们，预约一次免费的学情诊断，看看引力教学法如何改变你对数学的感受。
        </p>
        <div className="flex flex-col sm:flex-row gap-4 mt-4">
          <a
            href="tel:19800370192"
            className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-full bg-white text-brand font-bold text-lg hover:bg-blue-50 transition-colors"
          >
            <svg
              className="w-5 h-5"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={2}
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"
              />
            </svg>
            拨打 19800370192
          </a>
          <Button href="/contact" size="lg" variant="outline" className="border-white text-white hover:bg-white hover:text-brand">
            在线预约
          </Button>
        </div>
      </div>
    </section>
  );
}
