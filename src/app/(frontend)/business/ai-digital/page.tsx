import Link from "next/link";

export default function BusinessAIPage() {
  return (
    <section className="min-h-screen pt-[120px] pb-[clamp(80px,10vw,160px)] px-[clamp(24px,6vw,100px)]">
      <div className="max-w-[900px] mx-auto">
        <p className="text-[13px] tracking-[.2em] text-[var(--gold-light)] uppercase mb-4">Business 01</p>
        <h1 className="text-[clamp(40px,5vw,72px)] leading-[1.12] tracking-[-.05em] font-extralight text-[var(--text)] mb-6">
          企业 AI 数字化落地实施
        </h1>
        <p className="text-[15px] text-[var(--text2)] leading-[1.85] mb-12 max-w-xl">
          面向传统企业，定制 AI 数字化落地实施方案、流程智能化改造方案，助力企业降本增效、智能升级。
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-12">
          {["需求诊断", "方案定制", "落地实施", "效果追踪"].map((m) => (
            <div key={m} className="border border-[var(--border)] p-6 hover:border-[var(--border2)] transition-colors">
              <h3 className="text-lg font-normal text-[var(--text)] mb-2">{m}</h3>
              <p className="text-[13px] text-[var(--text2)] leading-[1.75]">
                {m === "需求诊断" && "深入企业现场调研，梳理业务流程痛点，评估 AI 改造可行性与收益。"}
                {m === "方案定制" && "基于企业实际情况，量身定制 AI 数字化落地实施方案与实施路线图。"}
                {m === "落地实施" && "专业技术团队驻场实施，确保方案按照计划高效落地。"}
                {m === "效果追踪" && "建立持续监控与优化机制，确保 AI 改造持续产生价值。"}
              </p>
            </div>
          ))}
        </div>

        <h3 className="text-lg font-normal text-[var(--text)] mb-6">服务流程</h3>
        <div className="flex gap-3 flex-wrap mb-12">
          {["需求沟通", "方案设计", "现场实施", "验收交付", "持续运营"].map((step, i) => (
            <div key={step} className="flex-1 min-w-[100px] text-center p-5 border border-[var(--border)]">
              <div className="text-2xl font-bold text-[var(--gold-dim)] mb-2">{i + 1}</div>
              <div className="text-sm font-medium text-[var(--text2)]">{step}</div>
            </div>
          ))}
        </div>

        <Link href="/contact" className="inline-flex items-center gap-10 min-h-[56px] px-7 text-sm !text-white bg-[var(--accent)] hover:bg-[var(--accent-light)] hover:-translate-y-[2px] transition-all duration-300">
          咨询方案 <span>↗</span>
        </Link>
      </div>
    </section>
  );
}
