const advantages = [
  { title: "安徽本土团队", desc: "16 个地级市全覆盖，本地化快速响应，上门勘测施工一站式服务" },
  { title: "三位一体模式", desc: "AI 数字化 + GEO 流量 + 弱电工程，从线上到线下完整技术闭环" },
  { title: "全流程交付", desc: "需求沟通 → 方案设计 → 现场实施 → 验收培训 → 运维托管" },
  { title: "7×24 保障", desc: "全天候响应机制，售后工单快速处理，定期巡检与系统升级" },
];

export function AdvantagesSection() {
  return (
    <section className="bg-[var(--bg-alt)] py-[clamp(80px,10vw,140px)] px-[clamp(24px,6vw,100px)]">
      <div className="max-w-[1440px] mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-[1fr_minmax(280px,.38fr)] gap-[8vw] items-end mb-[clamp(48px,5vw,80px)]">
          <div>
            <p className="text-[12px] tracking-[.14em] text-[var(--accent)] font-medium mb-3">Why Choose Us</p>
            <h2 className="text-[clamp(34px,4.5vw,60px)] leading-[1.14] tracking-[-.03em] text-[var(--text)]">为什么选择中恒蜂创</h2>
          </div>
          <p className="text-sm text-[var(--text2)] leading-[1.85]">以技术实力和服务品质赢得客户信赖</p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {advantages.map((a, index) => (
            <div key={a.title} className="border-t border-[var(--border2)] pt-5">
              <span className="block text-[11px] tracking-[.16em] text-[var(--accent)] mb-5">{String(index + 1).padStart(2, "0")}</span>
              <h3 className="text-lg text-[var(--text)] mb-2">{a.title}</h3>
              <p className="text-sm text-[var(--text2)] leading-[1.7]">{a.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
