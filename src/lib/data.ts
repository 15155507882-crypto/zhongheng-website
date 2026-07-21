/**
 * 服务端数据获取 — 从 Payload CMS 实时读取
 * 不使用缓存，每次请求都查询最新数据
 */
import { getPayload } from "payload";
import config from "@payload-config";

async function getPayloadClient() {
  return getPayload({ config });
}

export async function getSiteSettings() {
  const payload = await getPayloadClient();
  try {
    return await payload.findGlobal({ slug: "site-settings" });
  } catch {
    return null;
  }
}

export async function getBusinessLines() {
  const payload = await getPayloadClient();
  try {
    const result = await payload.find({ collection: "business-lines", sort: "order" });
    return result.docs;
  } catch { return []; }
}

export async function getSolutions(industry?: string) {
  const payload = await getPayloadClient();
  try {
    const result = await payload.find({
      collection: "solutions",
      where: industry ? { industry: { equals: industry } } : undefined,
    });
    return result.docs;
  } catch { return []; }
}

export async function getSolutionBySlug(slug: string) {
  const payload = await getPayloadClient();
  try {
    const result = await payload.find({
      collection: "solutions", where: { slug: { equals: slug } }, limit: 1,
    });
    return result.docs[0] || null;
  } catch { return null; }
}

export async function getCases(page = 1, limit = 18, category?: string) {
  const payload = await getPayloadClient();
  try {
    const result = await payload.find({
      collection: "cases",
      where: category ? { category: { equals: category } } : undefined,
      sort: "-completionDate", page, limit,
    });
    return { docs: result.docs, totalDocs: result.totalDocs, totalPages: result.totalPages, page: result.page };
  } catch { return { docs: [], totalDocs: 0, totalPages: 0, page: 1 }; }
}

export async function getTeam() {
  const payload = await getPayloadClient();
  try { const result = await payload.find({ collection: "team", sort: "order" }); return result.docs; } catch { return []; }
}

export async function getCertifications() {
  const payload = await getPayloadClient();
  try { const result = await payload.find({ collection: "certifications" }); return result.docs; } catch { return []; }
}

/** 通过 media ID 获取图片 URL */
export async function getMediaUrl(id: string | number): Promise<string> {
  if (!id) return "";
  const payload = await getPayloadClient();
  try {
    const media = await payload.findByID({ collection: "media", id: String(id) });
    return (media as any).url || `/api/media/file/${(media as any).filename}` || "";
  } catch { return ""; }
}
