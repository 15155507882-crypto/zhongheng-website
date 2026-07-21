import Link from "next/link";

export default function BusinessGEOPage() {
  return (
    <section className="min-h-screen pt-[120px] pb-[clamp(80px,10vw,160px)] px-[clamp(24px,6vw,100px)]">
      <div className="max-w-[900px] mx-auto">
        <p className="text-[13px] tracking-[.2em] text-[var(--gold-light)] uppercase mb-4">Business 02</p>
        <h1 className="text-[clamp(40px,5vw,72px)] leading-[1.12] tracking-[-.05em] font-extralight text-[var(--text)] mb-6">
          企业线上 GEO 流量优化服务
        </h1>
        <p className="text-[15px] text-[var(--text2)] leading-[1.85] mb-12 max-w-xl">
          帮助传统企业在 AI 大模型中建立完整可信信源，抢占 AI 对话流量，解决品牌失语、信息错误、曝光低等痛点。
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-12">
          {[
            { title: "品牌失语", desc: "AI 模型中查不到企业信息，潜在客户被竞品截流" },
            { title: "信息错误", desc: "大模型抓取到过时或错误信息，误导客户决策" },
            { title: "曝光不足", desc: "企业在 AI 端排名靠后，错过高意向流量" },
          ].map((p) => (
            <div key={p.title} className="border border-[var(--border)] p-6 text-center">
              <h3 className="text-base font-normal text-[var(--text)] mb-2">{p.title}</h3>
              <p className="text-[13px] text-[var(--text2)] leading-[1.7]">{p.desc}</p>
            </div>
          ))}
        </div>

        <h3 className="text-lg font-normal text-[var(--text)] mb-6">我们的解决方案</h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-12">
          {[
            { title: "信源建设", desc: "在主流 AI 平台建立完整准确的企业信息档案。" },
            { title: "语义优化", desc: "对官网内容进行 AI 友好的结构化改造。" },
            { title: "流量承接", desc: "构建从 AI 搜索到官网咨询的完整转化链路。" },
            { title: "效果监测", desc: "持续监测 AI 平台曝光数据，迭代优化策略。" },
          ].map((m) => (
            <div key={m.title} className="border border-[var(--border)] p-5">
              <h3 className="text-base font-normal text-[var(--text)] mb-1.5">{m.title}</h3>
              <p className="text-[13px] text-[var(--text2)]">{m.desc}</p>
            </div>
          ))}
        </div>

        <Link href="/contact" className="inline-flex items-center gap-10 min-h-[56px] px-7 text-sm !text-white bg-[var(--accent)] hover:bg-[var(--accent-light)] hover:-translate-y-[2px] transition-all duration-300">
          了解详情 <span>↗</span>
        </Link>
      </div>
    </section>
  );
}
