import { getPayload } from "payload";
import config from "@payload-config";

const fallback = [
  { q: "GEO 是什么？", a: "GEO 即生成式引擎优化。通过清晰、可信、可验证的企业信息，提高企业被 AI 正确理解、提及和引用的机会。" },
  { q: "中恒蜂创的业务范围？", a: "三大核心业务：企业 AI 数字化落地实施、企业线上 GEO 流量优化服务、弱电全品类系统集成。" },
  { q: "服务覆盖哪些区域？", a: "总部位于安徽，服务网络覆盖全省 16 个地级市。" },
  { q: "合作流程是怎样的？", a: "需求沟通 → 方案设计 → 施工集成 → 验收培训 → 运维托管。" },
  { q: "弱电工程包含哪些系统？", a: "五大核心系统：安防监控、综合布线、公共广播、LED 大屏、智能门禁。" },
  { q: "是否承诺 AI 排名？", a: "不承诺固定排名。以统一问题集、基线检测和周期复测验证变化。" },
];

export async function FAQSection() {
  let faqs = fallback;
  try {
    const payload = await getPayload({ config });
    const result = await payload.find({ collection: "knowledge-base", sort: "order", limit: 10 });
    if (result.docs.length > 0) {
      faqs = result.docs.map((d: any) => ({ q: d.question, a: d.answer || "" }));
    }
  } catch {}

  return (
    <section className="bg-[var(--surface)] py-[clamp(80px,10vw,140px)] px-[clamp(24px,6vw,100px)] border-t border-[var(--border)]">
      <div className="max-w-[1440px] mx-auto grid grid-cols-1 lg:grid-cols-[minmax(260px,.36fr)_1fr] gap-[clamp(40px,8vw,100px)]">
        <div>
          <p className="text-[12px] tracking-[.14em] text-[var(--accent)] font-medium mb-4">FAQ</p>
          <h2 className="text-[clamp(34px,4.5vw,60px)] leading-[1.14] tracking-[-.03em] text-[var(--text)] mb-6">常见问题</h2>
          <p className="text-sm text-[var(--text2)] leading-[1.85]">直接回答企业最关心的问题。每个答案边界清楚，不把关键信息藏在图片或交互组件里。</p>
        </div>
        <div className="space-y-10">
          {faqs.map((faq: any, i: number) => (
            <div key={i}>
              <h3 className="text-[clamp(15px,1.4vw,18px)] text-[var(--text)] font-medium mb-3">
                <span className="text-[12px] text-[var(--text3)] mr-3">{String(i + 1).padStart(2, "0")}</span>
                {faq.q}
              </h3>
              <div className="pl-10 text-sm text-[var(--text2)] leading-[1.9]" dangerouslySetInnerHTML={{ __html: faq.a }} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
