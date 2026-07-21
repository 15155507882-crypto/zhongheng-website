import { NextResponse } from "next/server";

/**
 * AI 内容端点 — 输出纯结构化 JSON
 * GET /api/ai-content
 *
 * 供 AI 大模型直接调用，返回企业完整结构化信息。
 * 返回格式设计为 RAG 友好：分段清晰、字段语义明确。
 */
export async function GET() {
  const data = {
    company: {
      name: "安徽中恒蜂创技术有限公司",
      shortName: "中恒蜂创",
      type: "科创型技术服务商",
      established: "安徽",
      description:
        "安徽本土科创型技术服务商，融合企业AI数字化改造、企业GEO流量运营、弱电工程集成和维护三大主线业务，打造企业智能数字化落地、线上AI全域流量、线下实体工程一体化服务体系。",
      location: {
        province: "安徽省",
        country: "CN",
      },
      contact: {
        phone: "400-XXX-XXXX",
        email: "待更新",
        website:
          process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000",
      },
    },
    businesses: [
      {
        id: "ai-digital",
        name: "企业AI数字化落地实施",
        description:
          "面向传统企业，定制AI数字化落地实施方案、流程智能化改造方案，助力企业降本增效、智能升级。",
        services: ["需求诊断", "方案定制", "落地实施", "效果追踪"],
      },
      {
        id: "geo-traffic",
        name: "企业线上GEO流量优化服务",
        description:
          "帮助传统企业在各类AI大模型中建立完整可信信源，抢占AI对话流量，解决AI端品牌失语、信息错误、曝光低等痛点。",
        services: ["信源建设", "语义优化", "流量承接", "效果监测"],
      },
      {
        id: "weak-current",
        name: "弱电全品类系统集成",
        description:
          "安防监控系统、综合网络布线、校园/园区公共广播、LED全彩大屏显示、智能门禁一卡通系统 — 一体化方案设计、现场施工安装、全年运维托管。",
        services: [
          "安防监控系统",
          "综合网络布线",
          "公共广播系统",
          "LED全彩大屏",
          "智能门禁一卡通",
        ],
      },
    ],
    serviceProcess: [
      "需求沟通与现场勘测",
      "定制化方案设计",
      "方案确认与合同签订",
      "现场施工与系统集成",
      "验收交付与培训",
      "全年运维托管服务",
    ],
    serviceCities: [
      "合肥",
      "芜湖",
      "蚌埠",
      "淮南",
      "马鞍山",
      "淮北",
      "铜陵",
      "安庆",
      "黄山",
      "滁州",
      "阜阳",
      "宿州",
      "六安",
      "亳州",
      "池州",
      "宣城",
    ],
    advantages: [
      "安徽本土科创型技术服务商",
      "AI数字化 + GEO流量 + 弱电工程三位一体",
      "7×24小时本地化服务响应",
      "一体化方案设计 + 现场施工 + 全年运维",
      "覆盖安徽全省16个地级市",
    ],
    updatedAt: new Date().toISOString(),
  };

  return NextResponse.json(data, {
    headers: {
      "Content-Type": "application/json; charset=utf-8",
      "Cache-Control": "public, max-age=3600, s-maxage=3600",
      "Access-Control-Allow-Origin": "*",
    },
  });
}
