import type { Metadata } from "next";
import AboutHero from "@/components/about/AboutHero";
import Philosophy from "@/components/about/Philosophy";
import MethodDetail from "@/components/about/MethodDetail";
import Button from "@/components/ui/Button";

export const metadata: Metadata = {
  title: "关于我们",
  description: "学引力的教学理念、引力教学法详解，以及我们为什么只专注初高中数学教育。",
};

export default function AboutPage() {
  return (
    <>
      <AboutHero />
      <Philosophy />
      <MethodDetail />

      {/* CTA */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-6 lg:px-12 text-center flex flex-col items-center gap-6">
          <h2 className="text-4xl font-black text-neutral-950">
            认同我们的理念？
          </h2>
          <p className="text-neutral-500 text-lg max-w-lg">
            来一次免费学情诊断，感受引力教学法的不同之处。
          </p>
          <Button href="/contact" variant="primary" size="lg">
            预约免费诊断
          </Button>
        </div>
      </section>
    </>
  );
}
