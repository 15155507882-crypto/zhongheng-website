import Link from "next/link";

export default function BusinessWeakCurrentPage() {
  const systems = [
    { name: "安防监控", desc: "视频监控 · 入侵报警 · 智能分析" },
    { name: "综合布线", desc: "网络布线 · 光纤 · 机房建设" },
    { name: "公共广播", desc: "校园广播 · 园区广播 · 应急广播" },
    { name: "LED 大屏", desc: "室内全彩 · 户外大屏 · 信息发布" },
    { name: "智能门禁", desc: "门禁控制 · 考勤管理 · 一卡通" },
  ];

  return (
    <section className="min-h-screen pt-[120px] pb-[clamp(80px,10vw,160px)] px-[clamp(24px,6vw,100px)]">
      <div className="max-w-[900px] mx-auto">
        <p className="text-[13px] tracking-[.2em] text-[var(--gold-light)] uppercase mb-4">Business 03</p>
        <h1 className="text-[clamp(40px,5vw,72px)] leading-[1.12] tracking-[-.05em] font-extralight text-[var(--text)] mb-6">
          弱电全品类系统集成
        </h1>
        <p className="text-[15px] text-[var(--text2)] leading-[1.85] mb-12 max-w-xl">
          一体化方案设计 + 现场施工安装 + 全年运维托管
        </p>

        <h3 className="text-lg font-normal text-[var(--text)] mb-6">五大核心系统</h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-5 gap-3 mb-12">
          {systems.map((s) => (
            <div key={s.name} className="border border-[var(--border)] p-5 text-center">
              <h3 className="text-base font-normal text-[var(--text)] mb-1.5">{s.name}</h3>
              <p className="text-[13px] text-[var(--text3)]">{s.desc}</p>
            </div>
          ))}
        </div>

        <h3 className="text-lg font-normal text-[var(--text)] mb-6">服务三阶段</h3>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-12">
          <div className="border border-[var(--border)] p-6">
            <h3 className="text-base font-normal text-[var(--text)] mb-2">方案设计</h3>
            <p className="text-[13px] text-[var(--text2)]">现场勘测，根据实际需求定制一体化弱电方案。</p>
          </div>
          <div className="border border-[var(--border)] p-6">
            <h3 className="text-base font-normal text-[var(--text)] mb-2">现场施工</h3>
            <p className="text-[13px] text-[var(--text2)]">标准化施工流程，严格质量控制，按时按质交付。</p>
          </div>
          <div className="border border-[var(--border)] p-6">
            <h3 className="text-base font-normal text-[var(--text)] mb-2">运维托管</h3>
            <p className="text-[13px] text-[var(--text2)]">全年 7×24 小时运维，定期巡检、故障响应。</p>
          </div>
        </div>

        <div className="flex flex-wrap gap-3 mb-12">
          {["教育校园", "产业园区", "工厂企业", "商业写字楼"].map((s) => (
            <span key={s} className="px-4 py-2 border border-[var(--border)] text-[13px] text-[var(--text2)]">{s}</span>
          ))}
        </div>

        <Link href="/contact" className="inline-flex items-center gap-10 min-h-[56px] px-7 text-sm !text-white bg-[var(--accent)] hover:bg-[var(--accent-light)] hover:-translate-y-[2px] transition-all duration-300">
          预约勘测 <span>↗</span>
        </Link>
      </div>
    </section>
  );
}
