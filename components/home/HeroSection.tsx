import Button from "@/components/ui/Button";

export default function HeroSection() {
  return (
    <section className="min-h-screen flex items-center pt-16 bg-white">
      <div className="max-w-7xl mx-auto px-6 lg:px-12 py-24 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Text */}
          <div className="flex flex-col gap-8">
            <div className="flex flex-col gap-2">
              <span className="text-xs font-bold tracking-[0.2em] uppercase text-brand">
                广东佛山 · 初高中数学
              </span>
              <h1 className="text-6xl sm:text-7xl lg:text-8xl font-black leading-none text-neutral-950">
                知识
                <span className="text-brand">引力</span>场
              </h1>
              <p className="text-3xl sm:text-4xl font-bold text-neutral-400 mt-2">
                让探索自然发生
              </p>
            </div>

            <p className="text-lg text-neutral-500 leading-relaxed max-w-lg">
              学引力扎根广东佛山，专注初高中数学教育。我们用独创的
              <strong className="text-neutral-700">引力教学法</strong>
              ，帮你看见数学的底层逻辑，而不只是背公式。
            </p>

            <div className="flex flex-col sm:flex-row gap-4">
              <Button href="/contact" size="lg" variant="primary">
                开始学情诊断（免费）
              </Button>
              <Button href="/courses" size="lg" variant="outline">
                了解课程
              </Button>
            </div>
          </div>

          {/* Decoration */}
          <div className="hidden lg:flex items-center justify-center">
            <div className="relative w-96 h-96">
              {/* Abstract math decoration */}
              <div className="absolute inset-0 rounded-full border-2 border-brand/10" />
              <div className="absolute inset-8 rounded-full border-2 border-brand/15" />
              <div className="absolute inset-16 rounded-full border-2 border-brand/20" />
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="text-center">
                  <div className="text-8xl font-black text-brand/10 select-none">
                    f(x)
                  </div>
                  <div className="text-4xl font-black text-brand/15 mt-2 select-none">
                    ∫∑√
                  </div>
                </div>
              </div>
              {/* Floating elements */}
              <div className="absolute top-4 right-8 w-12 h-12 rounded-lg bg-brand/8 flex items-center justify-center">
                <span className="text-brand font-black text-sm">π</span>
              </div>
              <div className="absolute bottom-8 left-4 w-10 h-10 rounded-lg bg-brand/8 flex items-center justify-center">
                <span className="text-brand font-black text-sm">e</span>
              </div>
              <div className="absolute top-1/3 left-0 w-8 h-8 rounded-full bg-brand/10" />
              <div className="absolute bottom-1/4 right-0 w-6 h-6 rounded-full bg-brand/15" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
