"use client";

import { useEffect, useState } from "react";

const SO = [
  { v: "company-intro", l: "公司简介" },
  { v: "business-detail", l: "业务明细" },
  { v: "service-process", l: "服务流程" },
  { v: "cases", l: "落地案例" },
  { v: "advantages", l: "合作优势" },
  { v: "service-area", l: "服务区域" },
  { v: "contact", l: "联系方式" },
];

export default function EncyclopediaPage() {
  const [items, setItems] = useState<any[]>([]);
  const [edit, setEdit] = useState<any>(null);
  const [show, setShow] = useState(false);
  const [msg, setMsg] = useState("");
  const token = typeof window !== "undefined" ? localStorage.getItem("admin_token") : "";

  function load() {
    fetch("/api/ai-source-content?limit=50", { headers: { Authorization: `Bearer ${token}`,
        credentials: "include" } })
      .then((r) => r.json()).then((d) => setItems(d.docs || []));
  }
  useEffect(() => { load(); }, []);

  async function save(e: React.FormEvent) {
    e.preventDefault();
    const m = edit.id ? "PATCH" : "POST";
    const u = edit.id ? `/api/ai-source-content/${edit.id}` : "/api/ai-source-content";
    const r = await fetch(u, { method: m, headers: { "Content-Type": "application/json", Authorization: `Bearer ${token}`,
        credentials: "include" }, body: JSON.stringify(edit) });
    if (r.ok) { setMsg("✅ 保存成功"); setShow(false); setEdit(null); load(); } else setMsg("❌ 保存失败");
  }
  async function del(id: number) { if (!confirm("确认删除？")) return; await fetch(`/api/ai-source-content/${id}`, { method: "DELETE", headers: { Authorization: `Bearer ${token}`,
        credentials: "include" } }); setMsg("✅ 已删除"); load(); }

  return (
    <div>
      <div className="flex justify-between items-center mb-8">
        <div><h1 className="text-2xl font-bold text-slate-800">企业百科</h1><p className="text-sm text-slate-500 mt-1">共 {items.length} 条</p></div>
        <button onClick={() => { setEdit({ title: "", section: "company-intro", priority: 0, isActive: true }); setShow(true); }} className="px-5 py-2.5 bg-blue-600 hover:bg-blue-700 text-white text-sm font-medium rounded">+ 新增条目</button>
      </div>
      {msg && <div className={`mb-4 p-3 text-sm rounded ${msg.includes("✅") ? "bg-green-50 text-green-700 border border-green-200" : "bg-red-50 text-red-700 border border-red-200"}`}>{msg}</div>}

      {show && (
        <div className="fixed inset-0 bg-black/40 z-50 flex items-start justify-center pt-20" onClick={() => { setShow(false); setEdit(null); }}>
          <div className="bg-white rounded-lg shadow-xl w-full max-w-lg p-6" onClick={(e) => e.stopPropagation()}>
            <h2 className="text-lg font-semibold text-slate-800 mb-4">{edit.id ? "编辑条目" : "新增条目"}</h2>
            <form onSubmit={save} className="space-y-4">
              <div><label className="block text-xs text-slate-500 mb-1">分区</label><select value={edit.section} onChange={(e) => setEdit({ ...edit, section: e.target.value })} className="w-full p-2.5 text-sm border border-slate-200 rounded">{SO.map((c) => <option key={c.v} value={c.v}>{c.l}</option>)}</select></div>
              <div><label className="block text-xs text-slate-500 mb-1">标题 *</label><input value={edit.title} onChange={(e) => setEdit({ ...edit, title: e.target.value })} required className="w-full p-2.5 text-sm border border-slate-200 rounded" /></div>
              <div><label className="block text-xs text-slate-500 mb-1">正文</label><textarea value={edit.body || ""} onChange={(e) => setEdit({ ...edit, body: e.target.value })} rows={4} className="w-full p-2.5 text-sm border border-slate-200 rounded" /></div>
              <div className="grid grid-cols-2 gap-4">
                <div><label className="block text-xs text-slate-500 mb-1">优先级</label><input type="number" value={edit.priority || 0} onChange={(e) => setEdit({ ...edit, priority: parseInt(e.target.value) || 0 })} className="w-full p-2.5 text-sm border border-slate-200 rounded" /></div>
                <div className="flex items-end pb-2.5"><label className="flex items-center gap-2 text-sm text-slate-600"><input type="checkbox" checked={edit.isActive} onChange={(e) => setEdit({ ...edit, isActive: e.target.checked })} />启用</label></div>
              </div>
              <div className="flex gap-3 pt-2"><button type="submit" className="flex-1 p-2.5 bg-blue-600 hover:bg-blue-700 text-white text-sm font-medium rounded">保存</button><button type="button" onClick={() => { setShow(false); setEdit(null); }} className="flex-1 p-2.5 border border-slate-200 text-slate-600 text-sm rounded hover:bg-slate-50">取消</button></div>
            </form>
          </div>
        </div>
      )}

      <div className="bg-white border border-slate-200 rounded-lg overflow-hidden">
        <table className="w-full text-sm">
          <thead className="bg-slate-50 border-b border-slate-200"><tr><th className="text-left p-3 text-xs text-slate-500 font-medium">标题</th><th className="text-left p-3 text-xs text-slate-500 font-medium hidden md:table-cell">分区</th><th className="text-right p-3 text-xs text-slate-500 font-medium">操作</th></tr></thead>
          <tbody>
            {items.map((item) => (<tr key={item.id} className="border-b border-slate-100 hover:bg-slate-50"><td className="p-3 font-medium text-slate-700">{item.title}</td><td className="p-3 text-slate-500 hidden md:table-cell">{SO.find((c) => c.v === item.section)?.l || item.section}</td><td className="p-3 text-right"><button onClick={() => { setEdit(item); setShow(true); }} className="text-blue-600 hover:text-blue-800 text-xs mr-3">编辑</button><button onClick={() => del(item.id)} className="text-red-500 hover:text-red-700 text-xs">删除</button></td></tr>))}
            {items.length === 0 && <tr><td colSpan={3} className="p-8 text-center text-slate-400">暂无数据</td></tr>}
          </tbody>
        </table>
      </div>
    </div>
  );
}
