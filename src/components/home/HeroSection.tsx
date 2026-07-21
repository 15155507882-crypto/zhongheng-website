import Link from "next/link";
import { COMPANY_INFO } from "@/lib/constants";

export function HeroSection() {
  const [companyPrefix, companySuffix = ""] = COMPANY_INFO.fullName.split("技术");

  return (
    <section className="relative min-h-[min(920px,100svh)] overflow-hidden isolate pt-[140px] pb-10 px-[clamp(24px,6vw,100px)] flex flex-col justify-between bg-[var(--bg)] border-b border-[var(--border)]">
      {/* 蓝网格 */}
      <div className="absolute inset-0 -z-10 opacity-60" style={{ backgroundImage: "linear-gradient(rgba(37,99,235,.07) 1px, transparent 1px), linear-gradient(90deg, rgba(37,99,235,.07) 1px, transparent 1px)", backgroundSize: "80px 80px", maskImage: "linear-gradient(to bottom, black, transparent 86%)" }} />
      {/* 光晕 */}
      <div className="absolute top-[-18%] right-[-8%] w-[680px] h-[680px] rounded-full opacity-[.12] bg-[var(--accent)] blur-[140px] -z-10" />
      <div className="absolute bottom-[-30%] left-[-12%] w-[520px] h-[520px] rounded-full opacity-[.08] bg-[#56a3ff] blur-[130px] -z-10" />

      {/* 顶栏 */}
      <div className="flex justify-between text-[13px] tracking-[.2em] text-[var(--text3)] mb-8">
        <span className="max-w-[240px] sm:max-w-none truncate">ENTERPRISE AI · GEO · WEAK-CURRENT</span>
        <span className="hidden sm:block py-1 px-3 border border-[var(--border)] text-[var(--accent)]">PREMIUM 2026</span>
      </div>

      <div className="max-w-[1000px]">
        <p className="text-xs tracking-[.16em] text-[var(--accent)] uppercase mb-6 font-medium">让企业成为 AI 时代的可信选择</p>
        <h1 className="max-w-full text-[clamp(40px,7vw,100px)] leading-[1.08] tracking-[-.04em] text-[var(--text)]">
          {companyPrefix}
          <span className="block sm:inline">技术{companySuffix}</span>
        </h1>
        <p className="max-w-[580px] mt-7 mb-10 text-[clamp(15px,1.1vw,18px)] leading-[1.9] text-[var(--text2)]">融合 AI 数字化改造、GEO 流量运营、弱电工程集成三大主线业务，打造智能数字化落地、线上 AI 全域流量、线下实体工程一体化服务体系。</p>
        <div className="flex items-center gap-6 flex-wrap">
          <Link href="/contact" className="inline-flex items-center gap-6 min-h-[54px] px-7 text-sm font-medium !text-white bg-[var(--accent)] hover:bg-[var(--accent-light)] hover:-translate-y-[2px] transition-all duration-300">预约免费咨询 <span>→</span></Link>
        </div>
      </div>

      <div className="hidden sm:flex justify-between text-[13px] tracking-[.2em] text-[var(--text3)] pb-4"><span>SCROLL TO EXPLORE</span><span>ZHONGHENG · ANHUI</span></div>
    </section>
  );
}
