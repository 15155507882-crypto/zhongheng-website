import Link from "next/link";
import { getPayload } from "payload";
import config from "@payload-config";

const fallback = [
  { no:"01",name:"企业 AI 数字化落地实施",sub:"AI DIGITAL TRANSFORMATION",desc:"面向传统企业，定制 AI 数字化落地实施方案与流程智能化改造，助力降本增效。",tags:["需求诊断","方案定制","落地实施","效果追踪"],href:"/business/ai-digital"},
  { no:"02",name:"企业线上 GEO 流量优化服务",sub:"GEO TRAFFIC OPTIMIZATION",desc:"帮助企业在 AI 大模型建立可信信源，抢占 AI 对话流量，解决品牌失语与信息错误。",tags:["信源建设","语义优化","流量承接","效果监测"],href:"/business/geo-traffic"},
  { no:"03",name:"弱电全品类系统集成",sub:"WEAK-CURRENT INTEGRATION",desc:"安防监控 · 综合布线 · 公共广播 · LED 大屏 · 智能门禁 — 一体化设计+施工+运维。",tags:["方案设计","现场施工","系统集成","运维托管"],href:"/business/weak-current"},
];

export async function BusinessOverview() {
  let businesses = fallback;
  try {
    const payload = await getPayload({ config });
    const result = await payload.find({ collection: "business-lines", sort: "order", limit: 10 });
    if (result.docs.length > 0) {
      businesses = result.docs.map((d: any, i: number) => ({
        no: String(i + 1).padStart(2, "0"),
        name: d.name || "",
        sub: "",
        desc: d.subtitle || "",
        tags: [],
        href: `/business/${d.slug || ""}`,
      }));
    }
  } catch {}

  return (
    <section className="bg-[var(--surface)] py-[clamp(80px,10vw,140px)] px-[clamp(24px,6vw,100px)]">
      <div className="max-w-[1440px] mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-[1fr_minmax(260px,.34fr)] gap-[8vw] items-end mb-[clamp(48px,5vw,80px)]">
          <div><p className="text-[12px] tracking-[.14em] text-[var(--accent)] font-medium mb-3">中恒蜂创 · 核心业务</p>
            <h2 className="text-[clamp(34px,4.5vw,60px)] leading-[1.14] tracking-[-.03em] text-[var(--text)]">三大业务线，<br />一体化服务体系</h2>
          </div>
          <p className="text-sm text-[var(--text2)] leading-[1.85]">AI 数字化 + GEO 流量 + 弱电工程三位一体的独特模式</p>
        </div>
        <div className="border-t border-[var(--border)]">
          {businesses.map((sv: any) => (
            <div key={sv.no} className="grid grid-cols-[36px_1fr] md:grid-cols-[50px_.28fr_.28fr_.28fr_44px] gap-[3vw] items-center min-h-[auto] md:min-h-[160px] py-8 md:py-0 border-b border-[var(--border)] hover:bg-[var(--surface)] transition-colors duration-300 group">
              <span className="text-[#6b7fa8] text-xs">{sv.no}</span>
              <div><h3 className="text-[clamp(18px,2vw,28px)] text-[var(--text)] mb-1">{sv.name}</h3></div>
              <p className="text-[13px] text-[var(--text2)] leading-[1.75]">{sv.desc}</p>
              <ul className="columns-2 text-[11px] leading-[2.2] text-[var(--text2)]">{sv.tags?.map((t: string) => <li key={t}>{t}</li>)}</ul>
              <Link href={sv.href} className="w-9 h-9 md:w-11 md:h-11 grid place-items-center border border-[var(--border2)] text-lg text-[var(--text2)] group-hover:bg-[var(--accent)] group-hover:!text-white group-hover:border-[var(--accent)] transition-all duration-300">→</Link>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
