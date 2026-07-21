import { getPayload } from "payload";
import config from "@payload-config";

const fallback = [
  { author: "张先生", role: "合肥某产业园", content: "团队非常专业，从勘测到施工每个环节都让人放心。系统运行半年零故障。", stars: 5 },
  { author: "李总", role: "安徽某制造企业", content: "GEO 优化效果超出预期，线索质量明显提升。", stars: 5 },
  { author: "王主任", role: "安徽某高校", content: "工期紧要求高，施工团队按时交付，质量完全达标。", stars: 5 },
];

export async function TestimonialsSection() {
  let items = fallback;
  let featured: any = null;
  try {
    const payload = await getPayload({ config });
    const result = await payload.find({ collection: "testimonials", sort: "-createdAt", limit: 10 });
    if (result.docs.length > 0) {
      items = result.docs.map((d: any) => ({ author: d.author, role: d.role || "", content: d.content || "", stars: d.stars || 5 }));
      featured = result.docs.find((d: any) => d.isFeatured) || result.docs[0];
    }
  } catch {}

  const main = featured || items[0];
  const side = items.slice(1, 4);

  return (
    <section className="bg-[var(--surface-blue)] py-[clamp(80px,10vw,140px)] px-[clamp(24px,6vw,100px)]">
      <div className="max-w-[1440px] mx-auto">
        <div className="text-center mb-[clamp(48px,5vw,80px)]">
          <p className="text-[12px] tracking-[.14em] text-[var(--accent)] font-medium mb-3">客户评价</p>
          <h2 className="text-[clamp(34px,4.5vw,60px)] leading-[1.14] tracking-[-.03em] text-[var(--text)] mb-4">信任，来自每一次交付</h2>
          <p className="text-sm text-[var(--text2)] max-w-md mx-auto">来自不同行业的真实合作反馈</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="bg-[var(--surface)] border border-[var(--border)] p-[clamp(36px,5vw,56px)] flex flex-col justify-between">
            <div>
              <div className="text-[var(--gold)] text-base tracking-[.2em] mb-6">{"★".repeat(main.stars)}</div>
              <div className="text-[clamp(18px,2vw,26px)] leading-[1.5] text-[var(--text)] mb-8" dangerouslySetInnerHTML={{ __html: main.content }} />
            </div>
            <div><p className="text-sm text-[var(--accent)] font-medium">{main.author}</p><p className="text-xs text-[var(--text3)] mt-1">{main.role}</p></div>
          </div>
          <div className="grid grid-cols-1 gap-4">
            {side.map((t: any, i: number) => (
              <div key={i} className="bg-[var(--surface)] border border-[var(--border)] p-6">
                <div className="text-[var(--gold)] text-sm tracking-[.15em] mb-3">{"★".repeat(t.stars)}</div>
                <div className="text-sm text-[var(--text2)] leading-[1.75] mb-4" dangerouslySetInnerHTML={{ __html: t.content }} />
                <div><p className="text-xs text-[var(--text)] font-medium">{t.author}</p><p className="text-[12px] text-[var(--text3)] mt-0.5">{t.role}</p></div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
