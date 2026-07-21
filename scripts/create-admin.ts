import { getPayload } from "payload";
import config from "../payload.config";

async function main() {
  const payload = await getPayload({ config });
  try {
    const user = await payload.create({
      collection: "users",
      data: {
        email: "admin@zhongheng.com",
        password: "Admin123!",
        role: "admin",
        displayName: "超级管理员",
      },
    });
    console.log("✅ 管理员创建成功:", user.email);
  } catch (e: any) {
    if (e.message?.includes("duplicate") || e.message?.includes("unique")) {
      console.log("⚠️ 管理员已存在");
    } else {
      console.log("⚠️", e.message);
    }
  }
  process.exit(0);
}

main();
