import Link from "next/link";
import { notFound } from "next/navigation";
import { getPayload } from "payload";
import config from "@payload-config";

const CAT_MAP: Record<string, string> = {
  "weak-current": "弱电工程",
  geo: "GEO 运营",
  "ai-digital": "AI 数字化",
};

export default async function CaseDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;

  try {
    const payload = await getPayload({ config });
    const result = await payload.find({ collection: "cases", where: { slug: { equals: slug } }, limit: 1 });
    const item = result.docs[0];

    if (!item) notFound();

    return (
      <section className="min-h-screen pt-[120px] pb-[clamp(80px,10vw,140px)] px-[clamp(24px,6vw,100px)]">
        <div className="max-w-[800px] mx-auto">
          <Link href="/cases" className="inline-flex items-center gap-2 text-xs text-[var(--text3)] hover:text-[var(--accent)] transition-colors mb-8">← 返回案例列表</Link>
          <span className="inline-block px-2.5 py-1 border border-[var(--border)] text-[var(--accent)] text-[12px] tracking-[.1em] mb-4">{CAT_MAP[item.category as string] || String(item.category)}</span>
          <h1 className="text-[clamp(32px,4.5vw,56px)] leading-[1.12] tracking-[-.03em] text-[var(--text)] mb-6">{item.title as string}</h1>

          {item.summary && <p className="text-[var(--text2)] leading-[1.85] mb-8">{item.summary as string}</p>}

          <div className="flex gap-8 text-sm text-[var(--text3)] mb-12 pb-8 border-b border-[var(--border)]">
            {item.client && <span>客户：{item.client as string}</span>}
            {item.completionDate && <span>完成时间：{item.completionDate as string}</span>}
          </div>

          {item.content && (
            <div className="text-[var(--text2)] leading-[1.85] mb-12" dangerouslySetInnerHTML={{ __html: typeof item.content === "string" ? item.content : "" }} />
          )}

          {item.tags && Array.isArray(item.tags) && item.tags.length > 0 && (
            <div className="flex flex-wrap gap-2 mb-12">
              {(item.tags as any[]).map((t: any, i: number) => (
                <span key={i} className="px-3 py-1 text-xs border border-[var(--border)] text-[var(--text2)]">{t.tag || String(t)}</span>
              ))}
            </div>
          )}

          <Link href="/contact" className="inline-flex items-center gap-6 min-h-[54px] px-7 text-sm font-medium !text-white bg-[var(--accent)] hover:bg-[var(--accent-light)] hover:-translate-y-[2px] transition-all duration-300">
            咨询类似方案 <span>→</span>
          </Link>
        </div>
      </section>
    );
  } catch {
    notFound();
  }
}
