/**
 * 中恒蜂创 — 全局常量定义
 * 这些值在数据库中建立后，优先从 SiteSettings 读取
 */

export const SITE_NAME = "安徽中恒蜂创技术有限公司";

export const SITE_DESCRIPTION =
  "安徽中恒蜂创技术有限公司 — 安徽本土科创型技术服务商，" +
  "融合企业AI数字化改造、企业GEO流量运营、弱电工程集成和维护三大主线业务，" +
  "打造企业智能数字化落地、线上AI全域流量、线下实体工程一体化服务体系。";

export const COMPANY_INFO = {
  fullName: "安徽中恒蜂创技术有限公司",
  shortName: "中恒蜂创",
  tagline: "智能数字化落地 · AI 全域流量 · 弱电工程集成",
  location: "安徽省",
  serviceHotline: "400-XXX-XXXX",
};

export const NAV_ITEMS = [
  { label: "首页", href: "/" },
  { label: "关于我们", href: "/about" },
  {
    label: "核心业务",
    href: "#",
    children: [
      { label: "AI 数字化落地实施", href: "/business/ai-digital" },
      { label: "GEO 流量优化服务", href: "/business/geo-traffic" },
      { label: "弱电全品类系统集成", href: "/business/weak-current" },
    ],
  },
  { label: "解决方案", href: "/solutions" },
  { label: "项目案例", href: "/cases" },
  { label: "联系我们", href: "/contact" },
];

export const FOOTER_LINKS = {
  about: [
    { label: "公司简介", href: "/about" },
    { label: "联系我们", href: "/contact" },
    { label: "企业百科", href: "/encyclopedia" },
  ],
  business: [
    { label: "AI 数字化", href: "/business/ai-digital" },
    { label: "GEO 流量优化", href: "/business/geo-traffic" },
    { label: "弱电系统集成", href: "/business/weak-current" },
  ],
  resources: [
    { label: "解决方案", href: "/solutions" },
    { label: "项目案例", href: "/cases" },
    { label: "网站地图", href: "/sitemap" },
  ],
};
