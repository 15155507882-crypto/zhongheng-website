"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";

const MENU = [
  { key: "dashboard", label: "概览", icon: "📊", href: "/admin-manage" },
  { key: "media", label: "图片管理", icon: "🖼️", href: "/admin-manage/media" },
  { key: "settings", label: "站点设置", icon: "⚙️", href: "/admin-manage/settings" },
  { key: "cases", label: "项目案例", icon: "📁", href: "/admin-manage/cases" },
  { key: "solutions", label: "解决方案", icon: "📋", href: "/admin-manage/solutions" },
  { key: "industries", label: "行业分类", icon: "🏷️", href: "/admin-manage/industries" },
  { key: "business", label: "业务线", icon: "🏢", href: "/admin-manage/business" },
  { key: "encyclopedia", label: "企业百科", icon: "📖", href: "/admin-manage/encyclopedia" },
  { key: "messages", label: "咨询留言", icon: "💬", href: "/admin-manage/messages" },
  { key: "faq", label: "FAQ", icon: "❓", href: "/admin-manage/faq" },
  { key: "testimonials", label: "客户评价", icon: "⭐", href: "/admin-manage/testimonials" },
];

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  const [authed, setAuthed] = useState(false);
  const [loading, setLoading] = useState(true);
  const router = useRouter();

  useEffect(() => {
    const token = localStorage.getItem("admin_token");
    if (!token) {
      router.push("/admin-login");
    } else {
      setAuthed(true);
    }
    setLoading(false);
  }, [router]);

  if (loading) return null;
  if (!authed) return null;

  function logout() {
    localStorage.removeItem("admin_token");
    localStorage.removeItem("admin_user");
    router.push("/admin-login");
  }

  return (
    <div className="min-h-screen bg-slate-50 flex">
      <aside className="w-56 bg-slate-900 text-white flex flex-col shrink-0">
        <div className="p-5 border-b border-slate-700">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 bg-blue-500 rounded flex items-center justify-center text-xs font-bold">中</div>
            <div><div className="text-sm font-semibold">中恒蜂创</div><div className="text-[10px] text-slate-400">内容管理系统</div></div>
          </div>
        </div>
        <nav className="flex-1 p-3 space-y-0.5">
          {MENU.map(m => (
            <Link key={m.key} href={m.href} className="flex items-center gap-3 px-3 py-2.5 text-sm text-slate-300 hover:text-white hover:bg-slate-800 rounded transition-colors">
              <span className="text-base">{m.icon}</span>{m.label}
            </Link>
          ))}
        </nav>
        <div className="p-3 border-t border-slate-700">
          <button onClick={logout} className="w-full flex items-center gap-3 px-3 py-2.5 text-sm text-slate-400 hover:text-red-400 rounded transition-colors"><span>🚪</span> 退出登录</button>
        </div>
      </aside>
      <main className="flex-1 overflow-auto"><div className="max-w-5xl mx-auto p-6 lg:p-10">{children}</div></main>
    </div>
  );
}
