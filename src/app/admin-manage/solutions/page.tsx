"use client";
import { useEffect, useState } from "react";

export default function SolutionsPage() {
  const [items, setItems] = useState<any[]>([]);
  const [categories, setCategories] = useState<any[]>([]);
  const [edit, setEdit] = useState<any>(null);
  const [show, setShow] = useState(false);
  const [msg, setMsg] = useState("");
  const token = typeof window !== "undefined" ? localStorage.getItem("admin_token") : "";
  const headers = () => ({ "Content-Type": "application/json", Authorization: `Bearer ${token}` });

  function load() {
    fetch("/api/solutions?limit=50", { headers: { Authorization: `Bearer ${token}` }, credentials: "include" })
      .then((r) => r.json()).then((d) => setItems(d.docs || []));
    fetch("/api/industry-categories?limit=50&sort=order", { headers: { Authorization: `Bearer ${token}` }, credentials: "include" })
      .then((r) => r.json()).then((d) => setCategories(d.docs || []));
  }
  useEffect(() => { load(); }, []);

  async function save(e: React.FormEvent) {
    e.preventDefault();
    const m = edit.id ? "PATCH" : "POST";
    const u = edit.id ? `/api/solutions/${edit.id}` : "/api/solutions";
    const r = await fetch(u, { method: m, headers: headers(), credentials: "include", body: JSON.stringify({ ...edit, slug: edit.slug || edit.title?.toLowerCase().replace(/\s+/g, "-") }) });
    if (r.ok) { setMsg("✅ 保存成功"); setShow(false); setEdit(null); load(); } else setMsg("❌ 保存失败");
  }
  async function del(id: number) { if (!confirm("确认删除？")) return; await fetch(`/api/solutions/${id}`, { method: "DELETE", headers: headers(), credentials: "include" }); setMsg("✅ 已删除"); load(); }

  return (
    <div>
      <div className="flex justify-between items-center mb-8">
        <div><h1 className="text-2xl font-bold text-slate-800">解决方案</h1><p className="text-sm text-slate-500 mt-1">共 {items.length} 条</p></div>
        <button onClick={() => { setEdit({ title: "", industry: categories[0]?.name || "", slug: "" }); setShow(true); }} className="px-5 py-2.5 bg-blue-600 hover:bg-blue-700 text-white text-sm font-medium rounded">+ 新增方案</button>
      </div>
      {msg && <div className={`mb-4 p-3 text-sm rounded ${msg.includes("✅") ? "bg-green-50 text-green-700 border border-green-200" : "bg-red-50 text-red-700 border border-red-200"}`}>{msg}</div>}

      {show && (
        <div className="fixed inset-0 bg-black/40 z-50 flex items-start justify-center pt-20" onClick={() => { setShow(false); setEdit(null); }}>
          <div className="bg-white rounded-lg shadow-xl w-full max-w-lg p-6" onClick={(e) => e.stopPropagation()}>
            <h2 className="text-lg font-semibold text-slate-800 mb-4">{edit.id ? "编辑" : "新增"} 方案</h2>
            <form onSubmit={save} className="space-y-4">
              <div><label className="block text-xs text-slate-500 mb-1">标题 *</label><input value={edit.title} onChange={(e) => setEdit({ ...edit, title: e.target.value })} required className="w-full p-2.5 text-sm border border-slate-200 rounded" /></div>
              <div><label className="block text-xs text-slate-500 mb-1">行业分类 *</label>
                <input value={edit.industry || ""} onChange={(e) => setEdit({ ...edit, industry: e.target.value })} list="industry-list" className="w-full p-2.5 text-sm border border-slate-200 rounded" placeholder="输入或选择行业分类" />
                <datalist id="industry-list">{categories.map((c: any) => <option key={c.id} value={c.name} />)}</datalist>
              </div>
              <div><label className="block text-xs text-slate-500 mb-1">描述</label><textarea value={edit.description || ""} onChange={(e) => setEdit({ ...edit, description: e.target.value })} rows={3} className="w-full p-2.5 text-sm border border-slate-200 rounded" /></div>
              <div className="flex gap-3 pt-2"><button type="submit" className="flex-1 p-2.5 bg-blue-600 hover:bg-blue-700 text-white text-sm font-medium rounded">保存</button><button type="button" onClick={() => { setShow(false); setEdit(null); }} className="flex-1 p-2.5 border border-slate-200 text-slate-600 text-sm rounded hover:bg-slate-50">取消</button></div>
            </form>
          </div>
        </div>
      )}

      <div className="bg-white border border-slate-200 rounded-lg overflow-hidden">
        <table className="w-full text-sm">
          <thead className="bg-slate-50 border-b border-slate-200"><tr><th className="text-left p-3 text-xs text-slate-500 font-medium">标题</th><th className="text-left p-3 text-xs text-slate-500 font-medium hidden md:table-cell">行业</th><th className="text-right p-3 text-xs text-slate-500 font-medium">操作</th></tr></thead>
          <tbody>
            {items.map((item) => (<tr key={item.id} className="border-b border-slate-100 hover:bg-slate-50"><td className="p-3 font-medium text-slate-700">{item.title}</td><td className="p-3 text-slate-500 hidden md:table-cell">{item.industry}</td><td className="p-3 text-right"><button onClick={() => { setEdit(item); setShow(true); }} className="text-blue-600 hover:text-blue-800 text-xs mr-3">编辑</button><button onClick={() => del(item.id)} className="text-red-500 hover:text-red-700 text-xs">删除</button></td></tr>))}
            {items.length === 0 && <tr><td colSpan={3} className="p-8 text-center text-slate-400">暂无数据</td></tr>}
          </tbody>
        </table>
      </div>
    </div>
  );
}
