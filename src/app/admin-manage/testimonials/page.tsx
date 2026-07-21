"use client";
import { useEffect, useState } from "react";

export default function TestimonialsAdminPage() {
  const [items, setItems] = useState<any[]>([]);
  const [edit, setEdit] = useState<any>(null);
  const [show, setShow] = useState(false);
  const [msg, setMsg] = useState("");
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const perPage = 15;
  const token = typeof window !== "undefined" ? localStorage.getItem("admin_token") : "";

  function load(p = 1) {
    setPage(p);
    fetch(`/api/testimonials?limit=${perPage}&page=${p}&sort=-createdAt`, { headers: { Authorization: `Bearer ${token}`,
        credentials: "include" } })
      .then((r) => r.json()).then((d) => { setItems(d.docs || []); setTotalPages(d.totalPages || 1); });
  }
  useEffect(() => { load(); }, []);

  async function save(e: React.FormEvent) {
    e.preventDefault();
    const m = edit.id ? "PATCH" : "POST";
    const u = edit.id ? `/api/testimonials/${edit.id}` : "/api/testimonials";
    const r = await fetch(u, { method: m, headers: { "Content-Type": "application/json", Authorization: `Bearer ${token}`,
        credentials: "include" }, body: JSON.stringify(edit) });
    if (r.ok) { setMsg("✅ 保存成功"); setShow(false); setEdit(null); load(page); } else setMsg("❌ 保存失败"); }
  async function del(id: number) { if (!confirm("确认删除？")) return; await fetch(`/api/testimonials/${id}`, { method: "DELETE", headers: { Authorization: `Bearer ${token}`,
        credentials: "include" } }); setMsg("✅ 已删除"); load(page); }

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <div><h1 className="text-2xl font-bold text-slate-800">客户评价</h1><p className="text-sm text-slate-500 mt-1">共 {items.length} 条（第 {page}/{totalPages} 页）</p></div>
        <button onClick={() => { setEdit({ author: "", role: "", content: "", stars: 5, isFeatured: false, order: 0 }); setShow(true); }} className="px-5 py-2.5 bg-blue-600 hover:bg-blue-700 text-white text-sm font-medium rounded">+ 新增评价</button>
      </div>
      {msg && <div className={`mb-4 p-3 text-sm rounded ${msg.includes("✅") ? "bg-green-50 text-green-700 border border-green-200" : "bg-red-50 text-red-700 border border-red-200"}`}>{msg}</div>}

      {show && (
        <div className="fixed inset-0 bg-black/40 z-50 flex items-start justify-center pt-20" onClick={() => { setShow(false); setEdit(null); }}>
          <div className="bg-white rounded-lg shadow-xl w-full max-w-lg p-6" onClick={(e) => e.stopPropagation()}>
            <h2 className="text-lg font-semibold text-slate-800 mb-4">{edit.id ? "编辑" : "新增"} 评价</h2>
            <form onSubmit={save} className="space-y-4">
              <div><label className="block text-xs text-slate-500 mb-1">客户名称 *</label><input value={edit.author} onChange={(e) => setEdit({ ...edit, author: e.target.value })} required className="w-full p-2.5 text-sm border border-slate-200 rounded" /></div>
              <div><label className="block text-xs text-slate-500 mb-1">职位/公司</label><input value={edit.role || ""} onChange={(e) => setEdit({ ...edit, role: e.target.value })} className="w-full p-2.5 text-sm border border-slate-200 rounded" /></div>
              <div><label className="block text-xs text-slate-500 mb-1">评价内容 *（支持 HTML 排版/图片）</label><textarea value={edit.content || ""} onChange={(e) => setEdit({ ...edit, content: e.target.value })} rows={4} className="w-full p-2.5 text-sm border border-slate-200 rounded font-mono" placeholder="<p>非常好...</p><img src='/api/media/...'/>" required /></div>
              <div className="grid grid-cols-3 gap-4">
                <div><label className="block text-xs text-slate-500 mb-1">星级</label><select value={edit.stars || 5} onChange={(e) => setEdit({ ...edit, stars: parseInt(e.target.value) })} className="w-full p-2.5 text-sm border border-slate-200 rounded">{[5,4,3,2,1].map((s) => <option key={s} value={s}>{s} 星</option>)}</select></div>
                <div><label className="block text-xs text-slate-500 mb-1">排序</label><input type="number" value={edit.order || 0} onChange={(e) => setEdit({ ...edit, order: parseInt(e.target.value) || 0 })} className="w-full p-2.5 text-sm border border-slate-200 rounded" /></div>
                <div className="flex items-end pb-2.5"><label className="flex items-center gap-2 text-sm text-slate-600"><input type="checkbox" checked={edit.isFeatured} onChange={(e) => setEdit({ ...edit, isFeatured: e.target.checked })} /> 首页推荐</label></div>
              </div>
              <div className="flex gap-3 pt-2"><button type="submit" className="flex-1 p-2.5 bg-blue-600 hover:bg-blue-700 text-white text-sm font-medium rounded">保存</button><button type="button" onClick={() => { setShow(false); setEdit(null); }} className="flex-1 p-2.5 border border-slate-200 text-slate-600 text-sm rounded hover:bg-slate-50">取消</button></div>
            </form>
          </div>
        </div>
      )}

      <div className="space-y-3">
        {items.map((item) => (
          <div key={item.id} className="bg-white border border-slate-200 rounded-lg p-4">
            <div className="flex justify-between items-start mb-2">
              <div className="flex items-center gap-3">
                <span className="text-yellow-500 text-sm">{"★".repeat(item.stars || 5)}{"☆".repeat(5 - (item.stars || 5))}</span>
                <span className="font-medium text-slate-800">{item.author}</span>
                {item.role && <span className="text-xs text-slate-400">— {item.role}</span>}
                {item.isFeatured && <span className="text-xs bg-blue-100 text-blue-700 px-1.5 py-0.5 rounded">推荐</span>}
              </div>
              <div className="flex gap-2 shrink-0"><button onClick={() => { setEdit(item); setShow(true); }} className="text-blue-600 text-xs">编辑</button><button onClick={() => del(item.id)} className="text-red-500 text-xs">删除</button></div>
            </div>
            <div className="text-sm text-slate-600 line-clamp-3" dangerouslySetInnerHTML={{ __html: item.content || "" }} />
          </div>
        ))}
        {items.length === 0 && <p className="text-center text-slate-400 py-12">暂无评价</p>}
      </div>
      {totalPages > 1 && <div className="flex justify-center gap-2 mt-6">{Array.from({ length: totalPages }, (_, i) => i + 1).map((p) => <button key={p} onClick={() => load(p)} className={`px-3 py-1.5 text-xs rounded ${p === page ? "bg-blue-600 text-white" : "border border-slate-200 text-slate-600 hover:bg-slate-50"}`}>{p}</button>)}</div>}
    </div>
  );
}
