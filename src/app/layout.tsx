import type { Metadata } from "next";
import { getSiteSettings } from "@/lib/data";
import "./globals.css";

export async function generateMetadata(): Promise<Metadata> {
  const settings = await getSiteSettings();
  const favObj = settings?.favicon;
  const favUrl = favObj && typeof favObj === "object" ? (favObj as any).url || "" : "";
  const logoObj = settings?.logo;
  const logoUrl = logoObj && typeof logoObj === "object" ? (logoObj as any).url || "" : "";

  return {
    title: {
      default: settings?.siteName || "中恒蜂创｜AI 数字化 · GEO 流量 · 弱电集成",
      template: `%s — ${settings?.siteName || "中恒蜂创"}`,
    },
    description: settings?.tagline || "安徽中恒蜂创技术有限公司，融合 AI 数字化改造、GEO 流量运营、弱电工程集成三大业务。",
    keywords: "中恒蜂创,AI数字化,弱电工程,GEO优化,安防监控,企业数字化,安徽",
    robots: "index, follow",
    icons: favUrl ? { icon: favUrl } : { icon: "/favicon.ico" },
    openGraph: {
      type: "website",
      locale: "zh_CN",
      siteName: settings?.siteName || "中恒蜂创",
      title: settings?.siteName || "中恒蜂创 — AI 数字化 · GEO 流量 · 弱电集成",
      description: settings?.tagline || "安徽本土科创型技术服务商",
      ...(logoUrl ? { images: [logoUrl] } : {}),
    },
  };
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="zh-CN" className="h-full">
      <body className="min-h-full flex flex-col bg-[var(--bg)] text-[var(--text)] antialiased">
        {children}
      </body>
    </html>
  );
}
