import Link from "next/link";

const industries = [
  { label: "教育校园", value: "education" },
  { label: "产业园区", value: "industrial-park" },
  { label: "工厂企业", value: "factory" },
  { label: "商业写字楼", value: "commercial" },
];

export default function SolutionsPage() {
  return (
    <section className="min-h-screen pt-[120px] pb-[clamp(80px,10vw,160px)] px-[clamp(24px,6vw,100px)]">
      <div className="max-w-[900px] mx-auto">
        <p className="text-[13px] tracking-[.2em] text-[var(--gold-light)] uppercase mb-4">Solutions</p>
        <h1 className="text-[clamp(40px,5vw,72px)] leading-[1.12] tracking-[-.05em] font-extralight text-[var(--text)] mb-12">
          解决方案
        </h1>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {industries.map((ind) => (
            <Link
              key={ind.value}
              href={`/solutions/${ind.value}`}
              className="block p-8 border border-[var(--border)] hover:border-[var(--border2)] transition-colors no-underline"
            >
              <h3 className="text-lg font-normal text-[var(--text)] mb-2">{ind.label}</h3>
              <p className="text-[13px] text-[var(--text3)]">查看方案 →</p>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
