import { getSiteSettings } from "@/lib/data";
import { StructuredData, organizationSchema } from "@/components/shared/StructuredData";

export const dynamic = "force-dynamic";

export default async function AboutPage() {
  const settings = await getSiteSettings();

  return (
    <>
      <StructuredData data={organizationSchema()} />
      <section className="pt-[120px] pb-20 px-[clamp(24px,6vw,100px)]">
        <div className="max-w-[900px] mx-auto">
          <p className="text-[13px] tracking-[.14em] text-[var(--accent)] font-medium mb-4">About</p>
          <h1 className="text-[clamp(36px,5vw,64px)] leading-[1.12] tracking-[-.03em] text-[var(--text)] mb-12">关于我们</h1>

          <div className="mb-12">
            <h2 className="text-2xl text-[var(--text)] mb-6" style={{ fontFamily: '"STKaiti","KaiTi","Noto Serif SC",serif' }}>品牌故事</h2>
            <div className="space-y-4 text-[15px] text-[var(--text2)] leading-[1.9] max-w-[720px]">
              <p>{settings?.companyName || "安徽中恒蜂创技术有限公司"}是一家国家高新技术企业，专注于人工智能应用、软件研发、智能化系统集成及企业数字化建设，为政府、教育、制造业及中小企业提供从咨询规划、软件开发、系统集成到 AI 落地的一站式解决方案。</p>
              <p>公司拥有国家高新技术企业、电子与智能化工程专业承包二级、安防工程企业三级等多项资质，累计拥有 29 项软件著作权、8 项实用新型专利及 9 项注册商标，连续六年获评税务 A 级信用企业。</p>
              <p>未来，公司将持续推动 AI 与行业场景深度融合，围绕企业 AI 落地、GEO 生成式搜索优化、软件定制开发及智慧校园建设，为客户创造持续价值。</p>
            </div>
          </div>

          <div className="mb-12">
            <h2 className="text-2xl text-[var(--text)] mb-6" style={{ fontFamily: '"STKaiti","KaiTi","Noto Serif SC",serif' }}>企业实力</h2>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
              {[{n:"29+",d:"软件著作权"},{n:"8+",d:"实用新型专利"},{n:"9+",d:"注册商标"},{n:"2 项",d:"工程施工资质"},{n:"国家",d:"高新技术企业"},{n:"6 年",d:"A 级纳税信用"}].map(item=><div key={item.d} className="bg-[var(--surface)] border border-[var(--border)] p-5 text-center"><div className="text-[clamp(24px,3vw,36px)] font-bold text-[var(--accent)]">{item.n}</div><div className="text-xs text-[var(--text2)] mt-2">{item.d}</div></div>)}
            </div>
          </div>

          <div className="mb-12">
            <h2 className="text-2xl text-[var(--text)] mb-6" style={{ fontFamily: '"STKaiti","KaiTi","Noto Serif SC",serif' }}>发展方向</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3">
              {[{t:"AI 企业数字化",d:"智能助手 · 知识库 · Agent · 流程自动化"},{t:"GEO 生成式搜索优化",d:"AI 信源建设 · 语义优化 · 流量运营"},{t:"软件研发与定制",d:"29 项著作权 · 全栈自研 · 持续迭代"},{t:"智慧校园解决方案",d:"管理平台 · 家校协同 · 安全校园"},{t:"智能化工程建设",d:"电子智能化二级 · 安防三级 · 全流程交付"},{t:"7×24 运维服务",d:"全年托管 · 定期巡检 · 快速响应"}].map(item=><div key={item.t} className="bg-[var(--surface)] border border-[var(--border)] p-4"><h3 className="text-sm font-semibold text-[var(--text)] mb-1.5">{item.t}</h3><p className="text-xs text-[var(--text2)] leading-[1.6]">{item.d}</p></div>)}
            </div>
          </div>

          <div className="mb-12">
            <h2 className="text-2xl text-[var(--text)] mb-6" style={{ fontFamily: '"STKaiti","KaiTi","Noto Serif SC",serif' }}>我们的优势</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {[{t:"自主研发",d:"29 项软件著作权，持续打造自主知识产权产品矩阵"},{t:"AI 企业落地",d:"可落地、可持续创造价值的知识库 · Agent · Workflow"},{t:"软件定制开发",d:"从需求到交付的全流程定制化服务"},{t:"智能化工程",d:"设计 · 施工 · 集成 · 运维一站式服务"},{t:"GEO 运营",d:"帮助企业建立 AI 可信信源，抢占生成式搜索流量"},{t:"资质完备",d:"国家高新技术企业 · 电子智能化二级 · 安防三级"}].map(item=><div key={item.t} className="flex gap-3 items-start bg-[var(--surface)] border border-[var(--border)] p-4"><span className="text-[var(--accent)] text-base shrink-0 mt-0.5">✓</span><div><h3 className="text-sm font-semibold text-[var(--text)] mb-0.5">{item.t}</h3><p className="text-xs text-[var(--text2)] leading-[1.6]">{item.d}</p></div></div>)}
            </div>
          </div>

          {/* 使命 · 愿景 — 紧凑两列 */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-[var(--surface)] border border-[var(--border)] p-8">
              <p className="text-[11px] font-semibold text-[var(--accent)] uppercase tracking-[.1em] mb-3">企业使命</p>
              <p className="text-[14px] text-[var(--text2)] leading-[1.6]">以技术创新驱动行业发展，以人工智能赋能企业成长，让数字化真正创造价值。</p>
            </div>
            <div className="bg-[var(--surface)] border border-[var(--border)] p-8">
              <p className="text-[11px] font-semibold text-[var(--accent)] uppercase tracking-[.1em] mb-3">企业愿景</p>
              <p className="text-[14px] text-[var(--text2)] leading-[1.6]">成为值得客户长期信赖的人工智能与数字化综合服务商。</p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
