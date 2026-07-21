import { NAV_ITEMS } from "@/lib/constants";
import Link from "next/link";

export default function SitemapPage() {
  return (
    <section className="min-h-screen pt-[120px] pb-[clamp(80px,10vw,160px)] px-[clamp(24px,6vw,100px)]">
      <div className="max-w-[400px] mx-auto">
        <p className="text-[11px] tracking-[.2em] text-[var(--gold-light)] uppercase mb-4">Sitemap</p>
        <h1 className="text-[clamp(40px,5vw,72px)] leading-[1.12] tracking-[-.05em] font-extralight text-[var(--text)] mb-12">
          网站地图
        </h1>
        <ul className="space-y-4">
          {NAV_ITEMS.map((item) => {
            if ("children" in item && item.children) {
              return (
                <li key={item.label} className="space-y-2">
                  <p className="text-sm text-[var(--gold-light)]" style={{ fontFamily: "var(--font-sans)" }}>
                    {item.label}
                  </p>
                  <ul className="ml-4 space-y-1.5">
                    {item.children.map((child) => (
                      <li key={child.href}>
                        <Link href={child.href} className="text-sm text-[var(--text2)] hover:text-[var(--gold-light)] transition-colors">
                          {child.label}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </li>
              );
            }
            return (
              <li key={item.href}>
                <Link href={item.href} className="text-sm text-[var(--text2)] hover:text-[var(--gold-light)] transition-colors">
                  {item.label}
                </Link>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
