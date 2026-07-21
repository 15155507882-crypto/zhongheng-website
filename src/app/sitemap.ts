import { MetadataRoute } from "next";

/**
 * 动态生成 sitemap.xml
 * 自动包含所有公开页面
 */
export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";
  const lastModified = new Date();

  const pages = [
    { url: "/", priority: 1.0 },
    { url: "/about", priority: 0.8 },
    { url: "/business/ai-digital", priority: 0.8 },
    { url: "/business/geo-traffic", priority: 0.8 },
    { url: "/business/weak-current", priority: 0.8 },
    { url: "/solutions", priority: 0.7 },
    { url: "/cases", priority: 0.7 },
    { url: "/encyclopedia", priority: 0.9 },
    { url: "/contact", priority: 0.8 },
    { url: "/sitemap", priority: 0.3 },
  ];

  return pages.map((page) => ({
    url: `${baseUrl}${page.url}`,
    lastModified,
    changeFrequency: "weekly" as const,
    priority: page.priority,
  }));
}
