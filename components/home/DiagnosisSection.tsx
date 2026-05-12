import Button from "@/components/ui/Button";
import SectionTitle from "@/components/ui/SectionTitle";

const promises = [
  "完全免费，无任何附加条件",
  "48小时内获得专属诊断报告",
  "一对一电话解读（19800370192）",
];

export default function DiagnosisSection() {
  return (
    <section className="py-24 lg:py-32 bg-brand-muted">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Text */}
          <div className="flex flex-col gap-8">
            <SectionTitle
              label="学情诊断"
              title="先诊断，再学习"
              subtitle="20分钟，看清你的数学全貌。AI辅助分析 + 老师解读，生成专属学习路线图。"
            />

            <ul className="flex flex-col gap-3">
              {promises.map((p) => (
                <li key={p} className="flex items-start gap-3 text-neutral-700">
                  <span className="mt-0.5 flex-shrink-0 w-5 h-5 rounded-full bg-brand flex items-center justify-center">
                    <svg
                      className="w-3 h-3 text-white"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                      strokeWidth={3}
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M5 13l4 4L19 7"
                      />
                    </svg>
                  </span>
                  <span className="text-sm">{p}</span>
                </li>
              ))}
            </ul>

            <div>
              <Button href="/contact" size="lg" variant="primary">
                立即预约免费诊断
              </Button>
            </div>
          </div>

          {/* Visual */}
          <div className="hidden lg:flex items-center justify-center">
            <div className="w-80 h-80 rounded-3xl bg-white shadow-sm flex flex-col items-center justify-center gap-6 p-8">
              <div className="w-16 h-16 rounded-2xl bg-brand flex items-center justify-center">
                <svg
                  className="w-8 h-8 text-white"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth={2}
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2"
                  />
                </svg>
              </div>
              <div className="text-center">
                <p className="text-4xl font-black text-neutral-950">20</p>
                <p className="text-sm text-neutral-500 font-medium">分钟完成诊断</p>
              </div>
              <div className="w-full bg-neutral-100 rounded-full h-2">
                <div className="bg-brand h-2 rounded-full w-4/5" />
              </div>
              <p className="text-xs text-neutral-400 text-center">
                已有 2000+ 学生完成诊断
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
