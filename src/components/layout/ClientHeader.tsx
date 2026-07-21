"use client";

import Link from "next/link";
import { useState, useEffect } from "react";
import { NAV_ITEMS } from "@/lib/constants";

export function ClientHeader({ logoUrl }: { logoUrl: string }) {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className="fixed inset-x-0 top-0 z-50 h-[72px] md:h-[80px] flex items-center justify-between px-5 md:px-[clamp(24px,5vw,80px)] transition-all duration-400 border-b"
      style={{
        background: scrolled ? "rgba(255,255,255,0.95)" : "rgba(255,255,255,0.85)",
        backdropFilter: "blur(16px)",
        borderColor: "var(--border)",
      }}
    >
      <Link href="/" className="flex items-center gap-3 group">
        {logoUrl ? (
          <img src={logoUrl} alt="中恒蜂创" className="h-9 object-contain max-w-[88px] sm:max-w-[120px]" />
        ) : (
          <span className="w-9 h-9 bg-[var(--accent)] grid place-items-center rotate-[30deg] transition-transform duration-500 group-hover:rotate-90">
            <span className="w-3 h-3 border border-white" />
          </span>
        )}
        <span className="flex flex-col gap-0.5">
          <b className="text-[20px] sm:text-[22px] tracking-[.08em] block text-[var(--text)]" style={{ fontFamily: '"STKaiti","KaiTi","Noto Serif SC",serif' }}>中恒蜂创</b>
          <small className="hidden sm:block text-[13px] tracking-[.14em] text-[var(--text3)]">ZHONGHENG BEE INNOVATION</small>
        </span>
      </Link>

      <nav className="hidden lg:flex gap-[clamp(20px,3vw,44px)] text-[16px] font-medium">
        {NAV_ITEMS.map((item) =>
          "children" in item && item.children ? (
            <div key={item.label} className="relative group/nav">
              <span className="relative py-[28px] block cursor-pointer text-[var(--text2)] hover:text-[var(--accent)] transition-colors">{item.label}</span>
              <div className="absolute top-full left-0 mt-0 min-w-[180px] bg-[var(--surface)] border border-[var(--border)] shadow-lg opacity-0 invisible group-hover/nav:opacity-100 group-hover/nav:visible transition-all duration-200">
                {item.children.map((child) => (
                  <Link key={child.href} href={child.href} className="block px-4 py-3 text-[15px] text-[var(--text2)] hover:text-[var(--accent)] hover:bg-[var(--surface-hover)] transition-colors">{child.label}</Link>
                ))}
              </div>
            </div>
          ) : (
            <Link key={item.href} href={item.href} className="relative py-[28px] text-[var(--text2)] hover:text-[var(--accent)] transition-colors">{item.label}</Link>
          )
        )}
      </nav>

      <Link href="/contact" className="hidden md:inline-flex items-center gap-2 px-5 py-2.5 text-[15px] font-medium !text-white bg-[var(--accent)] hover:bg-[var(--accent-light)] transition-colors">预约咨询 <span>→</span></Link>
    </header>
  );
}
