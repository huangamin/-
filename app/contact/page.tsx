import type { Metadata } from "next";
import ContactInfo from "@/components/contact/ContactInfo";
import BookingForm from "@/components/contact/BookingForm";

export const metadata: Metadata = {
  title: "联系我们",
  description: "预约学引力免费学情诊断，或直接拨打 19800370192 与我们联系。",
};

export default function ContactPage() {
  return (
    <>
      {/* Page header */}
      <section className="pt-32 pb-12 bg-white">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <h1 className="text-6xl lg:text-7xl font-black text-neutral-950 leading-none">
            联系我们
          </h1>
        </div>
      </section>

      {/* Main content */}
      <section className="pb-24 bg-white">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
            <ContactInfo />

            <div className="bg-white border border-neutral-200 rounded-2xl p-8 shadow-sm">
              <div className="flex flex-col gap-2 mb-6">
                <h2 className="text-2xl font-black text-neutral-950">预约免费学情诊断</h2>
                <p className="text-sm text-neutral-500">
                  填写以下信息，我们会在48小时内主动联系你。
                </p>
              </div>
              <BookingForm />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
