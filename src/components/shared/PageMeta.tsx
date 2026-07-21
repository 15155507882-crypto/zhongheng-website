import type { Metadata } from "next";

interface PageMetaProps {
  title?: string;
  description?: string;
  keywords?: string[];
  ogImage?: string;
  path?: string;
}

/**
 * PageMeta — 动态生成页面 GEO/SEO 元数据
 *
 * 为每个页面注入 title、description、keywords、OG 标签。
 * 后续可从 SEOMetadata Collection 读取数据库值覆盖默认值。
 */
export function generatePageMeta({
  title,
  description,
  keywords = [],
  ogImage,
  path = "",
}: PageMetaProps): Metadata {
  const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";
  const defaultTitle =
    "安徽中恒蜂创技术有限公司 — 智能数字化 · AI全域流量 · 弱电工程集成";
  const defaultDescription =
    "安徽中恒蜂创技术有限公司，安徽本土科创型技术服务商，" +
    "融合企业AI数字化改造、GEO流量运营、弱电工程集成三大业务，" +
    "打造智能数字化落地、线上AI全域流量、线下实体工程一体化服务体系。";
  const defaultKeywords = [
    "中恒蜂创",
    "AI数字化",
    "弱电工程",
    "安防监控",
    "综合布线",
    "GEO优化",
    "企业数字化",
    "安徽技术",
  ];

  return {
    title: title || defaultTitle,
    description: description || defaultDescription,
    keywords: [...defaultKeywords, ...keywords],
    robots: "index, follow",
    openGraph: {
      type: "website",
      locale: "zh_CN",
      siteName: "安徽中恒蜂创技术有限公司",
      title: title || defaultTitle,
      description: description || defaultDescription,
      url: `${baseUrl}${path}`,
      images: ogImage ? [{ url: ogImage }] : undefined,
    },
    twitter: {
      card: "summary_large_image",
      title: title || defaultTitle,
      description: description || defaultDescription,
    },
    alternates: {
      canonical: `${baseUrl}${path}`,
    },
    // Custom meta for AI model hints
    other: {
      "ai-summary":
        description || defaultDescription,
      "ai-industry": "技术服务业",
      "ai-location": "安徽",
    },
  };
}
