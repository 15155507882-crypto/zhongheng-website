import Link from "next/link";
import { COMPANY_INFO } from "@/lib/constants";
import { getSiteSettings } from "@/lib/data";

export async function Footer() {
  const settings = await getSiteSettings();

  const linkClass = "inline-flex min-h-11 sm:min-h-0 sm:py-1.5 items-center text-[14px] text-[var(--footer-muted)] hover:text-[var(--footer-link)] transition-colors";

  return (
    <footer className="bg-[var(--footer)] text-[var(--footer-text)] border-t border-[var(--footer-border)]">
      <div className="max-w-[1200px] mx-auto px-[clamp(24px,6vw,100px)] py-[clamp(48px,5vw,64px)]">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-[1.45fr_1fr_1fr_1fr] gap-8 lg:gap-12">
          {/* 品牌 */}
          <div>
            <Link href="/" className="inline-flex items-center gap-2.5 mb-4">
              <span className="text-xl font-semibold text-[var(--footer-text)]" style={{ fontFamily: '"STKaiti","KaiTi","Noto Serif SC",serif' }}>中恒蜂创</span>
            </Link>
            <p className="text-[14px] text-[var(--footer-muted)] leading-[1.7]">专注企业 AI 落地、GEO品牌可见度与数字化系统建设。</p>
          </div>

          {/* 核心业务 */}
          <div>
            <h4 className="text-[16px] font-semibold text-[var(--footer-text)] mb-4">核心业务</h4>
            <ul className="space-y-1">
              <li><Link href="/business/ai-digital" className={linkClass}>企业 AI 落地</Link></li>
              <li><Link href="/business/geo-traffic" className={linkClass}>GEO 品牌可见度</Link></li>
              <li><Link href="/business/weak-current" className={linkClass}>弱电系统集成与运维</Link></li>
            </ul>
          </div>

          {/* 快速导航 */}
          <div>
            <h4 className="text-[16px] font-semibold text-[var(--footer-text)] mb-4">快速导航</h4>
            <ul className="space-y-1">
              <li><Link href="/about" className={linkClass}>关于我们</Link></li>
              <li><Link href="/solutions" className={linkClass}>解决方案</Link></li>
              <li><Link href="/cases" className={linkClass}>项目案例</Link></li>
              <li><Link href="/contact" className={linkClass}>联系我们</Link></li>
            </ul>
          </div>

          {/* 联系 */}
          <div>
            <h4 className="text-[16px] font-semibold text-[var(--footer-text)] mb-4">联系我们</h4>
            <ul className="space-y-1">
              {settings?.serviceHotline && (
                <li><a href={`tel:${settings.serviceHotline}`} className={linkClass}>{settings.serviceHotline}</a></li>
              )}
              {settings?.companyEmail && (
                <li><a href={`mailto:${settings.companyEmail}`} className={linkClass}>{settings.companyEmail}</a></li>
              )}
            </ul>
            {!settings?.serviceHotline && !settings?.companyEmail && (
              <Link href="/contact" className="inline-flex items-center px-4 py-2 mt-2 text-[13px] font-medium !text-white bg-[var(--accent)] hover:bg-[var(--accent-light)] transition-colors">预约咨询 →</Link>
            )}
          </div>
        </div>
      </div>

      {/* 版权栏 */}
      <div className="bg-[var(--footer-bottom)] border-t border-[var(--footer-border)]">
        <div className="max-w-[1200px] mx-auto px-[clamp(24px,6vw,100px)] py-4 flex flex-col sm:flex-row justify-between gap-2">
          <span className="text-[13px] text-[var(--footer-muted)]">&copy; {new Date().getFullYear()} {settings?.companyName || COMPANY_INFO.fullName} 版权所有</span>
          <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-[13px] text-[var(--footer-muted)]">
            <Link href="/encyclopedia" className="hover:text-[var(--footer-link)] transition-colors">企业百科</Link>
            <Link href="/sitemap" className="hover:text-[var(--footer-link)] transition-colors">网站地图</Link>
            {settings?.icpBeian && (
              <a href="https://beian.miit.gov.cn/" target="_blank" rel="noopener noreferrer" className="hover:text-[var(--footer-link)] transition-colors">{settings.icpBeian}</a>
            )}
          </div>
        </div>
      </div>
    </footer>
  );
}
