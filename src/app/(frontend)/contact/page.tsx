import { getSiteSettings } from "@/lib/data";
import { ContactForm } from "./ContactForm";

export const dynamic = "force-dynamic";

export default async function ContactPage() {
  const settings = await getSiteSettings();
  const qrCode = settings?.wechatQrCode;
  const qrUrl = qrCode && typeof qrCode === "object" ? (qrCode as any).url || "" : "";

  return (
    <section className="min-h-screen pt-[120px] pb-[clamp(80px,10vw,140px)] px-[clamp(24px,6vw,100px)]">
      <div className="max-w-[1000px] mx-auto">
        <p className="text-[13px] tracking-[.14em] text-[var(--accent)] font-medium mb-4">Contact</p>
        <h1 className="text-[clamp(36px,5vw,64px)] leading-[1.12] tracking-[-.03em] text-[var(--text)] mb-12">联系我们</h1>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          <div className="space-y-8">
            {settings?.serviceHotline && <div><h4 className="text-[12px] tracking-[.12em] text-[var(--text3)] uppercase mb-1.5">服务热线</h4><p className="text-2xl text-[var(--accent)] font-semibold">{settings.serviceHotline}</p><p className="text-xs text-[var(--text3)] mt-1">7×24 小时响应</p></div>}
            {settings?.companyEmail && <div><h4 className="text-[12px] tracking-[.12em] text-[var(--text3)] uppercase mb-1.5">企业邮箱</h4><p className="text-[var(--text2)]">{settings.companyEmail}</p></div>}
            {settings?.companyAddr && <div><h4 className="text-[12px] tracking-[.12em] text-[var(--text3)] uppercase mb-1.5">公司地址</h4><p className="text-[var(--text2)]">{settings.companyAddr}</p></div>}
            {qrUrl && (
              <div>
                <h4 className="text-[12px] tracking-[.12em] text-[var(--text3)] uppercase mb-3">微信客服</h4>
                <img src={qrUrl} alt="微信客服二维码" className="w-32 h-32 object-contain border border-[var(--border)] rounded p-2 bg-white" />
                <p className="text-xs text-[var(--text3)] mt-2">扫码添加客服微信</p>
              </div>
            )}
            <div className="border-l-2 border-[var(--accent)] pl-4 py-2"><p className="text-sm text-[var(--text2)]"><strong className="text-[var(--text)]">需要上门勘测？</strong><br />技术团队可以前往现场免费勘测，制定专属方案。</p></div>
          </div>
          <ContactForm />
        </div>
      </div>
    </section>
  );
}
