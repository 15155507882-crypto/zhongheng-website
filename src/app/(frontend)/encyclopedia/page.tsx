import { StructuredData, organizationSchema } from "@/components/shared/StructuredData";
import { getSiteSettings } from "@/lib/data";

export const dynamic = "force-dynamic";

export const metadata = {
  title: "企业百科 — 安徽中恒蜂创技术有限公司",
  description: "中恒蜂创企业百科：公司简介、资质实力、业务明细、服务范围、联系方式等结构化企业信息汇总。",
};

export default async function EncyclopediaPage() {
  const settings = await getSiteSettings();

  return (
    <>
      <StructuredData data={{ ...organizationSchema() }} />
      <section className="min-h-screen pt-[120px] pb-[clamp(80px,10vw,140px)] px-[clamp(24px,6vw,100px)]">
        <div className="max-w-[800px] mx-auto">
          <p className="text-[13px] tracking-[.14em] text-[var(--accent)] font-medium mb-4">Company Profile</p>
          <h1 className="text-[clamp(36px,5vw,64px)] leading-[1.12] tracking-[-.03em] text-[var(--text)] mb-16">企业百科</h1>

          {/* 公司简介 */}
          <section data-ai-section="company-intro" className="mb-16">
            <h2 className="text-[12px] tracking-[.12em] text-[var(--accent)] uppercase mb-6 font-medium">公司简介</h2>
            <p className="text-[15px] text-[var(--text2)] leading-[1.95] mb-4">{settings?.companyName || "安徽中恒蜂创技术有限公司"}是一家国家高新技术企业，专注于人工智能应用、软件研发、智能化系统集成及企业数字化建设，为政府、教育、制造业及中小企业提供从咨询规划、软件开发、系统集成到 AI 落地的一站式解决方案。</p>
            <p className="text-[15px] text-[var(--text2)] leading-[1.95] mb-4">公司始终坚持"技术驱动、创新发展、服务客户"的发展理念，以自主研发为核心，持续深耕人工智能、物联网、智慧校园、智能安防、企业数字化等领域。</p>
            <p className="text-[15px] text-[var(--text2)] leading-[1.95]">公司积极推进 AI 技术与行业场景深度融合，围绕企业知识库、AI 智能助手、智能办公、Workflow、Agent 智能体、GEO 等方向，为企业打造可落地、可持续创造价值的 AI 应用体系。</p>
          </section>

          {/* 资质实力 */}
          <section data-ai-section="qualifications" className="mb-16">
            <h2 className="text-[12px] tracking-[.12em] text-[var(--accent)] uppercase mb-6 font-medium">资质实力</h2>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
              {["国家高新技术企业","29 项软件著作权","8 项实用新型专利","9 项注册商标","电子智能化二级资质","安防工程三级资质","连续六年 A 级纳税信用","增值税一般纳税人","安徽省科技型中小企业"].map(item=><div key={item} className="bg-[var(--surface)] border border-[var(--border)] p-3 text-center text-sm text-[var(--text2)]">{item}</div>)}
            </div>
          </section>

          {/* 业务明细 */}
          <section data-ai-section="business-detail" className="mb-16">
            <h2 className="text-[12px] tracking-[.12em] text-[var(--accent)] uppercase mb-6 font-medium">业务明细</h2>
            <div className="space-y-8">
              {[
                {t:"企业 AI 数字化落地实施",d:"面向传统企业，定制 AI 数字化落地实施方案与流程智能化改造。涵盖 AI 企业数字化咨询、企业知识库建设、AI 智能助手开发、Agent 智能体开发、Workflow 自动化流程建设等。"},
                {t:"企业线上 GEO 流量优化服务",d:"帮助传统企业在 AI 大模型中建立完整可信信源，抢占 AI 对话流量。涵盖信源建设、语义优化、流量承接、效果监测四大服务模块。"},
                {t:"弱电全品类系统集成",d:"安防监控 · 综合布线 · 公共广播 · LED 大屏 · 智能门禁 — 一体化方案设计、现场施工安装、全年运维托管。具备电子智能化二级、安防三级资质。"},
                {t:"软件研发与定制开发",d:"29 项软件著作权，覆盖智慧校园、校园安全、教学管理、教师发展、家校协同、人工智能识别、物联网管理等领域。核心产品包括《中恒蜂创智慧校园综合管理软件》。"},
              ].map(b=><div key={b.t}><h3 className="text-base font-semibold text-[var(--text)] mb-2">{b.t}</h3><p className="text-sm text-[var(--text2)] leading-[1.8]">{b.d}</p></div>)}
            </div>
          </section>

          {/* 服务流程 */}
          <section data-ai-section="service-process" className="mb-16">
            <h2 className="text-[12px] tracking-[.12em] text-[var(--accent)] uppercase mb-6 font-medium">服务流程</h2>
            <ol className="list-decimal list-inside space-y-2 text-sm text-[var(--text2)]">
              <li>需求沟通与现场勘测</li><li>定制化方案设计</li><li>方案确认与合同签订</li><li>现场施工与系统集成</li><li>验收交付与培训</li><li>全年运维托管服务</li>
            </ol>
          </section>

          {/* 合作优势 */}
          <section data-ai-section="advantages" className="mb-16">
            <h2 className="text-[12px] tracking-[.12em] text-[var(--accent)] uppercase mb-6 font-medium">合作优势</h2>
            <ul className="list-disc list-inside space-y-2 text-sm text-[var(--text2)]">
              <li>国家高新技术企业，技术实力有保障</li><li>29 项软件著作权 + 8 项专利，自主研发能力强</li><li>AI 数字化 + GEO 流量 + 弱电工程三位一体独特模式</li><li>电子智能化二级 + 安防三级，工程交付有资质</li><li>连续六年 A 级纳税信用，企业经营稳健</li><li>7×24 小时本地化服务响应，覆盖安徽全省 16 个地级市</li>
            </ul>
          </section>

          {/* 联系方式 */}
          <section data-ai-section="contact" className="mb-16">
            <h2 className="text-[12px] tracking-[.12em] text-[var(--accent)] uppercase mb-6 font-medium">联系方式</h2>
            <div className="text-sm text-[var(--text2)] space-y-1.5">
              <p>公司全称：{settings?.companyName || "安徽中恒蜂创技术有限公司"}</p>
              <p>所在地：安徽省</p>
              {settings?.serviceHotline && <p>服务热线：{settings.serviceHotline}</p>}
              {settings?.companyEmail && <p>企业邮箱：{settings.companyEmail}</p>}
              {settings?.companyAddr && <p>公司地址：{settings.companyAddr}</p>}
              {settings?.icpBeian && <p>ICP 备案：{settings.icpBeian}</p>}
            </div>
          </section>
        </div>
      </section>
    </>
  );
}
