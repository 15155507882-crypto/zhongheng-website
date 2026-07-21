/**
 * 种子数据脚本 — 首次部署时初始化数据库
 *
 * 使用方式：
 *   先启动 dev 服务器: npm run dev
 *   另开终端执行: npx tsx scripts/seed.ts
 *
 * 或通过 Payload Admin 手动添加数据。
 */

import { config as dotenvConfig } from "dotenv";
import { getPayload } from "payload";
import config from "../payload.config";

// 手动加载环境变量
dotenvConfig({ path: ".env.local" });
dotenvConfig({ path: ".env" });

async function seed() {
  console.log("🌱 开始写入种子数据...\n");

  const payload = await getPayload({ config });

  // ─── 1. 创建管理员账号 ───
  console.log("  👤 创建管理员账号...");
  try {
    await payload.create({
      collection: "users",
      data: {
        email: "admin@zhongheng.com",
        password: "Admin123!",
        role: "admin",
        displayName: "超级管理员",
      },
    });
    console.log("     ✅ 管理员账号创建成功");
  } catch (e: any) {
    if (e.message?.includes("duplicate") || e.message?.includes("already exists")) {
      console.log("     ⚠️  管理员账号已存在，跳过");
    } else {
      console.log(`     ⚠️  ${e.message}`);
    }
  }

  // ─── 2. 更新站点设置 ───
  console.log("  ⚙️  更新站点设置...");
  try {
    await payload.updateGlobal({
      slug: "site-settings",
      data: {
        siteName: "安徽中恒蜂创技术有限公司",
        companyName: "安徽中恒蜂创技术有限公司",
        tagline: "智能数字化落地 · AI 全域流量 · 弱电工程集成",
        serviceCities: [
          { city: "合肥" },
          { city: "芜湖" },
          { city: "蚌埠" },
          { city: "淮南" },
          { city: "马鞍山" },
          { city: "淮北" },
          { city: "铜陵" },
          { city: "安庆" },
          { city: "黄山" },
          { city: "滁州" },
          { city: "阜阳" },
          { city: "宿州" },
          { city: "六安" },
          { city: "亳州" },
          { city: "池州" },
          { city: "宣城" },
        ],
        serviceHotline: "400-XXX-XXXX",
        copyright: `© ${new Date().getFullYear()} 安徽中恒蜂创技术有限公司`,
      },
    });
    console.log("     ✅ 站点设置更新成功");
  } catch (e: any) {
    console.log(`     ⚠️  ${e.message}`);
  }

  // ─── 3. 创建业务线 ───
  console.log("  📊 创建业务线...");
  const businesses = [
    {
      name: "企业 AI 数字化落地实施",
      slug: "ai-digital",
      subtitle: "面向传统企业，定制 AI 数字化实施方案",
      order: 0,
    },
    {
      name: "企业线上 GEO 流量优化服务",
      slug: "geo-traffic",
      subtitle: "帮助企业在 AI 大模型中建立完整可信信源",
      order: 1,
    },
    {
      name: "弱电全品类系统集成",
      slug: "weak-current",
      subtitle: "一体化方案设计 · 现场施工 · 全年运维托管",
      order: 2,
    },
  ];

  for (const biz of businesses) {
    try {
      await payload.create({
        collection: "business-lines",
        data: biz,
      });
      console.log(`     ✅ ${biz.name}`);
    } catch (e: any) {
      if (e.message?.includes("duplicate")) {
        console.log(`     ⚠️  ${biz.name}: 已存在，跳过`);
      } else {
        console.log(`     ⚠️  ${biz.name}: ${e.message}`);
      }
    }
  }

  console.log("\n✅ 种子数据写入完成！");
}

seed()
  .then(() => {
    console.log("🎉 初始化完成\n");
    process.exit(0);
  })
  .catch((e) => {
    console.error("❌ 初始化失败:", e);
    process.exit(1);
  });
