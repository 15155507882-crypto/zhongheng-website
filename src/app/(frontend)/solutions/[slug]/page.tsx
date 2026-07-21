import Link from "next/link";
import { notFound } from "next/navigation";
import { getSolutionBySlug } from "@/lib/data";

export default async function SolutionDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const solution = await getSolutionBySlug(slug);

  if (!solution) {
    // Fallback: show a generic page for the four known industries
    const industryNames: Record<string, string> = {
      education: "教育校园",
      "industrial-park": "产业园区",
      factory: "工厂企业",
      commercial: "商业写字楼",
    };
    const industryDescs: Record<string, string> = {
      education: "智慧校园整体解决方案 — 整合校园安防监控、公共广播、综合布线及 AI 数字化管理平台，为学校提供从弱电基础设施到智能化管理的完整服务。",
      "industrial-park": "产业园区智能化升级方案 — 园区级安防监控、LED 信息发布、智能门禁及 GEO 流量运营，帮助园区提升管理效率与品牌曝光。",
      factory: "工厂 AI 数字化改造方案 — 结合弱电系统集成与 AI 流程智能化，提供从产线监控、数据采集到智能分析的端到端解决方案。",
      commercial: "商业写字楼弱电集成方案 — 综合布线、安防监控、智能门禁一卡通及 LED 大屏显示系统，为写字楼提供安全、高效、智能的基础设施。",
    };

    const name = industryNames[slug];
    if (!name) notFound();

    return (
      <section className="min-h-screen pt-[120px] pb-[clamp(80px,10vw,140px)] px-[clamp(24px,6vw,100px)]">
        <div className="max-w-[800px] mx-auto">
          <p className="text-[13px] tracking-[.14em] text-[var(--accent)] font-medium mb-4">Solution</p>
          <h1 className="text-[clamp(36px,5vw,64px)] leading-[1.12] tracking-[-.03em] text-[var(--text)] mb-8">{name}</h1>
          <p className="text-[15px] text-[var(--text2)] leading-[1.9] mb-12">{industryDescs[slug]}</p>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-12">
            {["弱电系统集成", "GEO 流量优化", "AI 数字化改造"].map((biz) => (
              <div key={biz} className="border border-[var(--border)] p-5">
                <h3 className="text-sm font-medium text-[var(--text)] mb-1">{biz}</h3>
                <p className="text-xs text-[var(--text3)]">组合方案 · 按需定制</p>
              </div>
            ))}
          </div>

          <h2 className="text-2xl text-[var(--text)] mb-6">典型应用场景</h2>
          <ul className="list-disc list-inside space-y-2 text-sm text-[var(--text2)] mb-12">
            {slug === "education" && (<><li>校园安防监控全覆盖</li><li>教学楼/宿舍综合布线</li><li>校园广播与应急系统</li><li>智慧教室 AI 管理平台</li></>)}
            {slug === "industrial-park" && (<><li>园区周界安防与车辆管理</li><li>园区信息发布 LED 大屏</li><li>企业 GEO 品牌信源建设</li><li>园区数据中台与 AI 分析</li></>)}
            {slug === "factory" && (<><li>产线 AI 视觉质检</li><li>工厂安防与门禁管理</li><li>设备数据采集与监控</li><li>企业 GEO 流量获客</li></>)}
            {slug === "commercial" && (<><li>写字楼综合布线系统</li><li>人脸识别门禁与访客管理</li><li>大堂 LED 信息发布屏</li><li>楼层安防监控全覆盖</li></>)}
          </ul>

          <Link href="/contact" className="inline-flex items-center gap-6 min-h-[54px] px-7 text-sm font-medium !text-white bg-[var(--accent)] hover:bg-[var(--accent-light)] hover:-translate-y-[2px] transition-all duration-300">
            获取专属方案 <span>→</span>
          </Link>
        </div>
      </section>
    );
  }

  // Solution from Payload CMS
  return (
    <section className="min-h-screen pt-[120px] pb-[clamp(80px,10vw,140px)] px-[clamp(24px,6vw,100px)]">
      <div className="max-w-[800px] mx-auto">
        <p className="text-[13px] tracking-[.14em] text-[var(--accent)] font-medium mb-4">
          {solution.industry === "education" ? "教育校园" : solution.industry === "industrial-park" ? "产业园区" : solution.industry === "factory" ? "工厂企业" : "商业写字楼"}
        </p>
        <h1 className="text-[clamp(36px,5vw,64px)] leading-[1.12] tracking-[-.03em] text-[var(--text)] mb-6">{solution.title}</h1>
        <p className="text-[15px] text-[var(--text2)] leading-[1.9] mb-12">{solution.description}</p>

        {solution.content && (
          <div
            className="prose prose-slate max-w-none text-[var(--text2)] leading-[1.85] mb-12"
            dangerouslySetInnerHTML={{ __html: typeof solution.content === "string" ? solution.content : "" }}
          />
        )}

        <Link href="/contact" className="inline-flex items-center gap-6 min-h-[54px] px-7 text-sm font-medium !text-white bg-[var(--accent)] hover:bg-[var(--accent-light)] hover:-translate-y-[2px] transition-all duration-300">
          获取专属方案 <span>→</span>
        </Link>
      </div>
    </section>
  );
}
