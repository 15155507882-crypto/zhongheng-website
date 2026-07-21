export const dynamic = "force-dynamic";
import Link from "next/link";
import { getCases } from "@/lib/data";

const CAT_MAP: Record<string, string> = { "weak-current": "弱电工程", geo: "GEO 运营", "ai-digital": "AI 数字化" };

export default async function CasesPage({ searchParams }: { searchParams: Promise<{ page?: string; cat?: string }> }) {
  const sp = await searchParams;
  const page = Math.max(1, parseInt(sp.page || "1", 10) || 1);
  const cat = sp.cat || undefined;
  const { docs, totalDocs, totalPages } = await getCases(page, 18, cat);

  return (
    <section className="min-h-screen pt-[120px] pb-[clamp(80px,10vw,140px)] px-[clamp(24px,6vw,100px)]">
      <div className="max-w-[1440px] mx-auto">
        <p className="text-[13px] tracking-[.14em] text-[var(--accent)] font-medium mb-4">Portfolio</p>
        <h1 className="text-[clamp(36px,5vw,64px)] leading-[1.12] tracking-[-.03em] text-[var(--text)] mb-8">项目案例</h1>

        <div className="flex gap-2 flex-wrap mb-10">
          <Link href="/cases" className={`px-4 py-2 text-xs font-medium ${!cat?"bg-[var(--accent)] !text-white":"bg-[var(--bg-alt)] text-[var(--text2)] hover:text-[var(--accent)]"} transition-colors`}>全部 ({totalDocs})</Link>
          {Object.entries(CAT_MAP).map(([k,v])=><Link key={k} href={`/cases?cat=${k}`} className={`px-4 py-2 text-xs font-medium ${cat===k?"bg-[var(--accent)] !text-white":"bg-[var(--bg-alt)] text-[var(--text2)] hover:text-[var(--accent)]"} transition-colors`}>{v}</Link>)}
        </div>

        {docs.length===0?(
          <div className="text-center py-20 text-[var(--text3)]"><p className="text-lg mb-2">暂无案例</p><p className="text-sm">请通过后台管理系统添加</p></div>
        ):(
          <>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-px bg-[var(--border)]">
              {docs.map((c:any)=><Link key={c.id} href={`/cases/${c.slug||"#"}`} className="block bg-[var(--surface)] p-[clamp(32px,5vw,48px)] hover:bg-[var(--bg-alt)] group transition-colors"><span className="inline-block px-2.5 py-1 border border-[var(--border)] text-[var(--accent)] text-[12px] tracking-[.1em] mb-4">{CAT_MAP[c.category]||c.category}</span><h3 className="text-lg text-[var(--text)] mb-2 leading-[1.4] group-hover:text-[var(--accent)] transition-colors">{c.title}</h3>{c.summary&&<p className="text-[13px] text-[var(--text2)] leading-[1.7] mb-3 line-clamp-2">{c.summary}</p>}<div className="flex justify-between text-[13px] text-[var(--text3)] mt-4">{c.client&&<span>{c.client}</span>}{c.completionDate&&<span>{c.completionDate}</span>}</div></Link>)}
            </div>
            {totalPages>1&&<div className="flex items-center justify-center gap-2 mt-12">{page>1&&<Link href={`/cases?page=${page-1}${cat?`&cat=${cat}`:""}`} className="px-5 py-2.5 text-sm text-[var(--text2)] border border-[var(--border)] hover:border-[var(--accent)] hover:text-[var(--accent)] transition-colors">← 上一页</Link>}<span className="px-4 py-2.5 text-sm text-[var(--text3)]">{page}/{totalPages}</span>{page<totalPages&&<Link href={`/cases?page=${page+1}${cat?`&cat=${cat}`:""}`} className="px-5 py-2.5 text-sm text-[var(--text2)] border border-[var(--border)] hover:border-[var(--accent)] hover:text-[var(--accent)] transition-colors">下一页 →</Link>}</div>}
          </>
        )}
      </div>
    </section>
  );
}
