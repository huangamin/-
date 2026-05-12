"use client";

import { useState, FormEvent } from "react";

const grades = [
  "初一", "初二", "初三（中考备考）",
  "高一", "高二", "高三（高考备考）",
];

const preferTimes = [
  "工作日上午（9:00–12:00）",
  "工作日下午（14:00–18:00）",
  "工作日晚间（18:00–21:00）",
  "周末均可",
];

interface FormData {
  studentName: string;
  grade: string;
  phone: string;
  weakness: string;
  preferTime: string;
}

export default function BookingForm() {
  const [form, setForm] = useState<FormData>({
    studentName: "",
    grade: "",
    phone: "",
    weakness: "",
    preferTime: "",
  });
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!/^1[3-9]\d{9}$/.test(form.phone)) {
      setError("请输入正确的手机号码");
      return;
    }
    setError("");
    setLoading(true);
    try {
      await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      setSubmitted(true);
    } catch {
      setError("提交失败，请直接拨打 19800370192");
    } finally {
      setLoading(false);
    }
  };

  if (submitted) {
    return (
      <div className="bg-brand-muted rounded-2xl p-10 flex flex-col items-center text-center gap-4">
        <div className="w-16 h-16 rounded-full bg-brand flex items-center justify-center">
          <svg className="w-8 h-8 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
          </svg>
        </div>
        <h3 className="text-2xl font-black text-neutral-950">预约成功！</h3>
        <p className="text-neutral-500 leading-relaxed">
          我们已收到你的预约信息，会在 <strong>48小时内</strong> 通过电话联系你。
          <br />
          如有急需，可直接拨打{" "}
          <a href="tel:19800370192" className="text-brand font-bold">
            19800370192
          </a>
          。
        </p>
      </div>
    );
  }

  const inputClass =
    "w-full rounded-xl border border-neutral-200 px-4 py-3 text-sm text-neutral-900 focus:outline-none focus:ring-2 focus:ring-brand focus:border-transparent transition";

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-4">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div className="flex flex-col gap-1.5">
          <label className="text-xs font-semibold text-neutral-500">学生姓名 *</label>
          <input
            name="studentName"
            value={form.studentName}
            onChange={handleChange}
            required
            placeholder="请输入学生姓名"
            className={inputClass}
          />
        </div>
        <div className="flex flex-col gap-1.5">
          <label className="text-xs font-semibold text-neutral-500">年级 *</label>
          <select
            name="grade"
            value={form.grade}
            onChange={handleChange}
            required
            className={inputClass}
          >
            <option value="">请选择年级</option>
            {grades.map((g) => (
              <option key={g} value={g}>{g}</option>
            ))}
          </select>
        </div>
      </div>

      <div className="flex flex-col gap-1.5">
        <label className="text-xs font-semibold text-neutral-500">家长手机号 *</label>
        <input
          name="phone"
          value={form.phone}
          onChange={handleChange}
          required
          placeholder="请输入手机号"
          type="tel"
          className={inputClass}
        />
      </div>

      <div className="flex flex-col gap-1.5">
        <label className="text-xs font-semibold text-neutral-500">希望联系时间 *</label>
        <select
          name="preferTime"
          value={form.preferTime}
          onChange={handleChange}
          required
          className={inputClass}
        >
          <option value="">请选择</option>
          {preferTimes.map((t) => (
            <option key={t} value={t}>{t}</option>
          ))}
        </select>
      </div>

      <div className="flex flex-col gap-1.5">
        <label className="text-xs font-semibold text-neutral-500">数学薄弱点（选填）</label>
        <textarea
          name="weakness"
          value={form.weakness}
          onChange={handleChange}
          rows={3}
          placeholder="例如：函数、几何证明、应用题..."
          className={inputClass}
        />
      </div>

      {error && <p className="text-red-500 text-sm">{error}</p>}

      <button
        type="submit"
        disabled={loading}
        className="w-full rounded-full bg-brand text-white py-4 font-bold text-base hover:bg-brand-dark transition-colors disabled:opacity-60 disabled:cursor-not-allowed"
      >
        {loading ? "提交中..." : "立即预约免费学情诊断"}
      </button>

      <p className="text-xs text-neutral-400 text-center">
        提交即表示同意我们用于联系目的。信息不会对外共享。
      </p>
    </form>
  );
}
