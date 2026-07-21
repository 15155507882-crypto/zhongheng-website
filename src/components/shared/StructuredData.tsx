/**
 * StructuredData — 注入 Schema.org JSON-LD 结构化数据
 *
 * 每个页面嵌入对应的 Schema 类型：
 * - 首页：Organization + WebSite
 * - 关于/联系：Organization + LocalBusiness + ContactPoint
 * - 业务页：Service
 * - FAQ：FAQPage
 * - 方案/案例：Article
 */

interface BaseSchema {
  "@context": "https://schema.org";
  "@type": string;
}

export function StructuredData({ data }: { data: object }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify({
          "@context": "https://schema.org",
          ...data,
        }),
      }}
    />
  );
}

/** Organization Schema — 用于首页、企业百科 */
export function organizationSchema() {
  return {
    "@type": "Organization",
    name: "安徽中恒蜂创技术有限公司",
    alternateName: "中恒蜂创",
    description:
      "安徽本土科创型技术服务商，融合企业AI数字化改造、GEO流量运营、弱电工程集成三大业务",
    url: process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000",
    logo: `${process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000"}/favicon.ico`,
    contactPoint: {
      "@type": "ContactPoint",
      telephone: "400-XXX-XXXX",
      contactType: "customer service",
      availableLanguage: "Chinese",
    },
    address: {
      "@type": "PostalAddress",
      addressLocality: "安徽省",
      addressCountry: "CN",
    },
    makesOffer: [
      {
        "@type": "Service",
        name: "企业AI数字化落地实施",
        description: "面向传统企业定制AI数字化实施方案、流程智能化改造",
      },
      {
        "@type": "Service",
        name: "企业线上GEO流量优化服务",
        description: "帮助企业在AI大模型中建立完整可信信源，抢占AI对话流量",
      },
      {
        "@type": "Service",
        name: "弱电全品类系统集成",
        description:
          "安防监控、综合布线、公共广播、LED大屏、智能门禁，一体化设计施工运维",
      },
    ],
  };
}

/** WebSite Schema */
export function webSiteSchema() {
  return {
    "@type": "WebSite",
    name: "安徽中恒蜂创技术有限公司",
    url: process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000",
  };
}

/** LocalBusiness Schema — 用于联系我们页 */
export function localBusinessSchema() {
  return {
    "@type": "LocalBusiness",
    name: "安徽中恒蜂创技术有限公司",
    description:
      "安徽本土科创型技术服务商，弱电工程集成、GEO流量优化、AI数字化改造",
    telephone: "400-XXX-XXXX",
    address: {
      "@type": "PostalAddress",
      addressLocality: "安徽省",
      addressCountry: "CN",
    },
    openingHours: "Mo-Su 00:00-23:59",
  };
}

/** Service Schema — 用于业务页 */
export function serviceSchema(name: string, description: string) {
  return {
    "@type": "Service",
    name,
    description,
    provider: {
      "@type": "Organization",
      name: "安徽中恒蜂创技术有限公司",
    },
  };
}

/** FAQPage Schema */
export function faqPageSchema(
  questions: { question: string; answer: string }[]
) {
  return {
    "@type": "FAQPage",
    mainEntity: questions.map((q) => ({
      "@type": "Question",
      name: q.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: q.answer,
      },
    })),
  };
}
