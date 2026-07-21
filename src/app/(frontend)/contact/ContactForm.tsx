"use client";

import { useState, FormEvent } from "react";

export function ContactForm() {
  const [name, setName] = useState("");
  const [company, setCompany] = useState("");
  const [phone, setPhone] = useState("");
  const [req, setReq] = useState("");
  const [msg, setMsg] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setLoading(true);
    setMsg("");
    try {
      const res = await fetch("/api/contact-messages", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, company, phone, requirement: req }),
      });
      if (res.ok) {
        setMsg("✅ 提交成功，我们将尽快联系您");
        setName(""); setCompany(""); setPhone(""); setReq("");
      } else {
        setMsg("❌ 提交失败，请稍后重试");
      }
    } catch {
      setMsg("❌ 网络错误");
    }
    setLoading(false);
  }

  return (
    <div className="border border-[var(--border)] p-8">
      <h3 className="text-lg text-[var(--text)] mb-6">在线咨询</h3>
      <form className="flex flex-col gap-4" onSubmit={handleSubmit}>
        <input type="text" placeholder="您的姓名 *" required value={name} onChange={(e) => setName(e.target.value)} className="w-full p-3 text-sm bg-transparent border border-[var(--border)] text-[var(--text)] placeholder:text-[var(--text3)] focus:outline-none focus:border-[var(--accent)] transition-colors" />
        <input type="text" placeholder="公司名称" value={company} onChange={(e) => setCompany(e.target.value)} className="w-full p-3 text-sm bg-transparent border border-[var(--border)] text-[var(--text)] placeholder:text-[var(--text3)] focus:outline-none focus:border-[var(--accent)] transition-colors" />
        <input type="tel" placeholder="手机号码 *" required value={phone} onChange={(e) => setPhone(e.target.value)} className="w-full p-3 text-sm bg-transparent border border-[var(--border)] text-[var(--text)] placeholder:text-[var(--text3)] focus:outline-none focus:border-[var(--accent)] transition-colors" />
        <textarea placeholder="请简述您的需求" rows={4} value={req} onChange={(e) => setReq(e.target.value)} className="w-full p-3 text-sm bg-transparent border border-[var(--border)] text-[var(--text)] placeholder:text-[var(--text3)] focus:outline-none focus:border-[var(--accent)] transition-colors resize-y" />
        {msg && <p className={`text-xs ${msg.includes("✅") ? "text-green-600" : "text-red-500"}`}>{msg}</p>}
        <button type="submit" disabled={loading} className="inline-flex items-center justify-center gap-4 min-h-[52px] px-6 text-sm font-medium !text-white bg-[var(--accent)] hover:bg-[var(--accent-light)] hover:-translate-y-[2px] transition-all duration-300 disabled:opacity-50">{loading ? "提交中..." : "提交咨询 →"}</button>
      </form>
    </div>
  );
}
