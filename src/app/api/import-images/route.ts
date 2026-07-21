import { NextResponse } from "next/server";
import { getPayload } from "payload";
import config from "@payload-config";
import fs from "fs";
import path from "path";

const MANIFEST_PATH = "/Users/grandy/code/codex/中恒蜂创官网/zcode-starter-images";
const IMG_DIR = path.join(MANIFEST_PATH, "originals");

export async function GET() {
  const manifest = JSON.parse(fs.readFileSync(path.join(MANIFEST_PATH, "import-manifest.json"), "utf-8"));
  const results: string[] = [];
  const payload = await getPayload({ config });

  for (const asset of manifest.assets) {
    const filePath = path.join(IMG_DIR, path.basename(asset.file));
    if (!fs.existsSync(filePath)) { results.push("❌ 文件不存在: " + asset.file); continue; }

    try {
      const existing = await payload.find({ collection: "media", where: { importKey: { equals: asset.file } }, limit: 1 });
      if (existing.docs.length > 0) { results.push("⏭️ 已存在: " + asset.file + " (ID: " + existing.docs[0].id + ")"); continue; }
    } catch {}

    try {
      const buf = fs.readFileSync(filePath);
      const media = await payload.create({
        collection: "media",
        data: {
          title: asset.title, alt: asset.alt, category: asset.category,
          isIllustrative: asset.isIllustrative || false, sourceType: "ai-generated",
          importKey: asset.file, focalPointX: asset.focalPoint?.x ?? 0.5,
          focalPointY: asset.focalPoint?.y ?? 0.5, originalSize: buf.length,
          usageNotes: "首发 AI 场景示意图，后续可替换为真实图片",
        },
        file: { name: path.basename(asset.file), data: buf, mimetype: "image/png", size: buf.length },
      });
      results.push("✅ " + asset.file + " → ID: " + media.id + " [" + asset.suggestedSlot + "]");
    } catch (e: any) { results.push("❌ " + asset.file + ": " + e.message); }
  }
  return NextResponse.json({ ok: true, results });
}
