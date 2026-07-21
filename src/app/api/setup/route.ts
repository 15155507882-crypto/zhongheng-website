import { NextResponse } from "next/server";
import { getPayload } from "payload";
import config from "@payload-config";

export async function GET() {
  try {
    const payload = await getPayload({ config });
    const user = await payload.create({
      collection: "users",
      data: {
        email: "admin@zhongheng.com",
        password: "Admin123!",
        role: "admin",
        displayName: "超级管理员",
      },
    });
    return NextResponse.json({ ok: true, email: user.email });
  } catch (e: any) {
    if (e.message?.includes("duplicate") || e.message?.includes("unique")) {
      return NextResponse.json({ ok: true, message: "已存在" });
    }
    return NextResponse.json({ ok: false, error: e.message }, { status: 500 });
  }
}
