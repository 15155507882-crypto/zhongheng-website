export function CoreAdvantages() {
  return (
    <section className="relative overflow-hidden bg-[var(--deep-blue)] py-[clamp(88px,11vw,152px)] px-[clamp(24px,6vw,100px)]">
      {/* 光晕 */}
      <div className="absolute top-[-20%] left-[30%] w-[400px] h-[400px] rounded-full opacity-[.08] bg-[#4885f0] blur-[120px]" />
      <div className="max-w-[1440px] mx-auto grid grid-cols-1 lg:grid-cols-[.1fr_1fr_.15fr] gap-[6vw] items-start">
        <div className="text-[12px] tracking-[.12em] text-[#8aabdc]">01 / 品牌定位</div>
        <div>
          <h2 className="text-[clamp(34px,4.5vw,60px)] leading-[1.12] tracking-[-.03em] !text-[#f4f8ff] mb-8">
            官网不只是展示窗口，<br />更是 AI 认识企业的<span className="text-[#72a8ff]">第一方事实源。</span>
          </h2>
          <p className="max-w-[620px] ml-0 lg:ml-[15%] text-[clamp(16px,1.3vw,20px)] leading-[1.9] text-[#bfcfe1]">
            当客户向豆包、DeepSeek、Kimi 等 AI 询问"本地哪家公司更专业""谁能解决这个问题"，企业需要的不仅是更多内容，而是一套来源清晰、身份一致、证据可追溯的可信信息系统。
          </p>
        </div>
        <div className="hidden lg:grid justify-self-end place-items-center content-center gap-1.5 w-[120px] aspect-square border border-[#335580] rounded-full text-[#8aabdc] text-[8px] tracking-[.12em] rotate-[8deg]">
          <span>TRUST</span><b className="text-xl">∷</b><span>SOURCE</span>
        </div>
      </div>
    </section>
  );
}
