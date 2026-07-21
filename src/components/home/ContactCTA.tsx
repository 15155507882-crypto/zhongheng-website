import Link from "next/link";
import { getSiteSettings } from "@/lib/data";

export async function ContactCTA() {
  const settings = await getSiteSettings();

  return (
    <section className="relative overflow-hidden py-[clamp(80px,10vw,140px)] px-[clamp(24px,6vw,100px)] bg-[var(--bg-alt)]">
      <div className="absolute top-[-20%] left-[50%] w-[500px] h-[500px] rounded-full opacity-[.06] bg-[var(--accent)] blur-[120px] -translate-x-1/2" />
      <div className="max-w-[800px] mx-auto text-center relative z-10">
        <p className="text-[12px] tracking-[.14em] text-[var(--accent)] font-medium mb-4">GET STARTED</p>
        <h2 className="text-[clamp(36px,5vw,64px)] leading-[1.12] tracking-[-.03em] text-[var(--text)] mb-6">准备好开启数字化转型了吗？</h2>
        <p className="max-w-[520px] mx-auto mb-10 text-[15px] leading-[1.85] text-[var(--text2)]">无论是弱电工程、GEO 流量优化还是 AI 数字化改造，我们的技术团队随时为您提供专业咨询和上门勘测服务。</p>
        <div className="flex flex-col sm:flex-row items-center justify-center gap-5">
          <Link href="/contact" className="inline-flex items-center gap-6 min-h-[54px] px-8 text-sm font-medium !text-white bg-[var(--accent)] hover:bg-[var(--accent-light)] hover:-translate-y-[2px] transition-all duration-300">立即预约咨询 <span>→</span></Link>
          <div className="text-center sm:text-left">
            {settings?.serviceHotline && <div><p className="text-[12px] text-[var(--text3)] mb-1">7×24 小时服务热线</p><p className="text-xl text-[var(--accent)] font-semibold">{settings.serviceHotline}</p></div>}
          </div>
        </div>
      </div>
    </section>
  );
}
