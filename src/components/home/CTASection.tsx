import Link from "next/link";

export function CTASection() {
  return (
    <section className="relative overflow-hidden bg-[var(--cta-bg)] border-y border-[var(--footer-border)] px-[clamp(24px,6vw,100px)]">
      {/* 极淡光晕装饰 */}
      <div className="absolute inset-0 pointer-events-none" style={{ backgroundImage: "radial-gradient(circle at 85% 15%, rgba(37,99,235,.08), transparent 34%)" }} />

      <div className="relative max-w-[1440px] mx-auto py-[clamp(56px,6vw,80px)]">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-8">
          <div className="max-w-[520px]">
            <p className="text-[12px] tracking-[.16em] text-[var(--accent)] mb-4 font-medium">从一次检查开始</p>
            <h2 className="text-[clamp(28px,3.2vw,44px)] leading-[1.15] font-semibold !text-[var(--text)] mb-4">
              让客户在 AI 里更容易准确找到你的企业
            </h2>
            <p className="text-[15px] text-[var(--text2)] leading-[1.8] max-w-[600px]">
              从企业 AI 品牌可见度检查开始，了解豆包、DeepSeek 等平台如何理解、提及和引用你的企业。
            </p>
          </div>
          <div className="flex flex-col sm:flex-row gap-3 shrink-0">
            <Link
              href="/contact"
              className="inline-flex items-center justify-center min-h-[52px] px-7 text-[15px] font-medium !text-white bg-[var(--accent)] hover:bg-[var(--accent-light)] transition-colors whitespace-nowrap"
            >
              免费企业 AI 品牌体检 →
            </Link>
            <Link
              href="/cases"
              className="inline-flex items-center justify-center min-h-[52px] px-7 text-[15px] font-medium text-[var(--text2)] bg-[var(--surface)] border border-[var(--border2)] hover:text-[var(--accent)] hover:border-[var(--accent)] transition-colors whitespace-nowrap"
            >
              查看项目案例
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
