"use client";

import { useEffect, useState, useRef } from "react";

const CATEGORIES = [
  { v: "hero", l: "首页 Hero" },
  { v: "about", l: "关于我们" },
  { v: "business-ai", l: "AI 数字化" },
  { v: "business-geo", l: "GEO 品牌可见度" },
  { v: "business-weak-current", l: "弱电集成" },
  { v: "solutions", l: "解决方案" },
  { v: "case", l: "案例" },
  { v: "qualification", l: "资质" },
  { v: "contact", l: "联系我们" },
];

export default function MediaPage() {
  const [items, setItems] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [msg, setMsg] = useState("");
  const [showUpload, setShowUpload] = useState(false);
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [catFilter, setCatFilter] = useState("");
  const perPage = 12;
  const fileRef = useRef<HTMLInputElement>(null);
  const token = typeof window !== "undefined" ? localStorage.getItem("admin_token") : "";

  const [form, setForm] = useState({
    title: "", alt: "", category: "hero", isIllustrative: false,
    sourceType: "ai-generated", focalPointX: 0.5, focalPointY: 0.5,
    usageNotes: "", importKey: "",
  });

  function load(p = 1) {
    setPage(p);
    setLoading(true);
    let url = `/api/media?limit=${perPage}&page=${p}&sort=-createdAt`;
    if (catFilter) url += `&where[category][equals]=${catFilter}`;
    fetch(url, { headers: { Authorization: `Bearer ${token}` }, credentials: "include" })
      .then((r) => r.json())
      .then((d) => { setItems(d.docs || []); setTotalPages(d.totalPages || 1); setLoading(false); });
  }
  useEffect(() => { load(); }, [catFilter]);

  async function upload() {
    const file = fileRef.current?.files?.[0];
    if (!file) { setMsg("❌ 请选择文件"); return; }
    if (file.size > 5 * 1024 * 1024) { setMsg("❌ 文件不超过 5MB"); return; }
    if (!form.title || !form.alt) { setMsg("❌ 标题和 Alt 必填"); return; }

    setLoading(true);
    const fd = new FormData();
    fd.append("file", file);
    fd.append("title", form.title);
    fd.append("alt", form.alt);
    fd.append("category", form.category);
    fd.append("isIllustrative", String(form.isIllustrative));
    fd.append("sourceType", form.sourceType);
    fd.append("focalPointX", String(form.focalPointX));
    fd.append("focalPointY", String(form.focalPointY));
    fd.append("usageNotes", form.usageNotes);
    if (form.importKey) fd.append("importKey", form.importKey);

    try {
      const r = await fetch("/api/media", {
        method: "POST", headers: { Authorization: `Bearer ${token}` },
        credentials: "include", body: fd,
      });
      const result = await r.json();
      if (result.doc?.id) {
        setMsg("✅ 上传成功 ID:" + result.doc.id);
        setShowUpload(false);
        setForm({ title: "", alt: "", category: "hero", isIllustrative: false, sourceType: "ai-generated", focalPointX: 0.5, focalPointY: 0.5, usageNotes: "", importKey: "" });
        load(page);
      } else {
        setMsg("❌ " + (result.errors?.[0]?.message || "上传失败"));
      }
    } catch { setMsg("❌ 网络错误"); }
    setLoading(false);
    if (fileRef.current) fileRef.current.value = "";
  }

  async function updateItem(id: number, field: string, value: any) {
    await fetch(`/api/media/${id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json", Authorization: `Bearer ${token}` },
      credentials: "include",
      body: JSON.stringify({ [field]: value }),
    });
    load(page);
  }

  async function del(id: number) {
    if (!confirm("确认删除？如果该图片被页面引用，删除后页面将无法显示。")) return;
    await fetch(`/api/media/${id}`, { method: "DELETE", headers: { Authorization: `Bearer ${token}` }, credentials: "include" });
    setMsg("✅ 已删除");
    load(page);
  }

  function imgUrl(m: any) {
    const u = m.url || (m.filename ? `/api/media/file/${m.filename}` : "");
    return u;
  }

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <div>
          <h1 className="text-2xl font-bold text-slate-800">图片管理</h1>
          <p className="text-sm text-slate-500 mt-1">共 {items.length} 张（第 {page}/{totalPages} 页）</p>
        </div>
        <button onClick={() => setShowUpload(true)} className="px-5 py-2.5 bg-blue-600 hover:bg-blue-700 text-white text-sm font-medium rounded">+ 上传图片</button>
      </div>

      {msg && <div className={`mb-4 p-3 text-sm rounded ${msg.includes("✅") ? "bg-green-50 text-green-700 border border-green-200" : "bg-red-50 text-red-700 border border-red-200"}`}>{msg}</div>}

      {/* Category filter */}
      <div className="flex gap-2 flex-wrap mb-6">
        <button onClick={() => setCatFilter("")} className={`px-3 py-1.5 text-xs rounded ${!catFilter ? "bg-blue-600 text-white" : "border border-slate-200 text-slate-600 hover:bg-slate-50"}`}>全部</button>
        {CATEGORIES.map((c) => (
          <button key={c.v} onClick={() => setCatFilter(c.v)} className={`px-3 py-1.5 text-xs rounded ${catFilter === c.v ? "bg-blue-600 text-white" : "border border-slate-200 text-slate-600 hover:bg-slate-50"}`}>{c.l}</button>
        ))}
      </div>

      {/* Upload modal */}
      {showUpload && (
        <div className="fixed inset-0 bg-black/40 z-50 flex items-start justify-center pt-16" onClick={() => setShowUpload(false)}>
          <div className="bg-white rounded-lg shadow-xl w-full max-w-lg p-6 max-h-[90vh] overflow-y-auto" onClick={(e) => e.stopPropagation()}>
            <h2 className="text-lg font-semibold text-slate-800 mb-4">上传图片</h2>
            <div className="space-y-4">
              <div><label className="block text-xs text-slate-500 mb-1">选择文件 *</label><input ref={fileRef} type="file" accept="image/*" className="w-full text-sm" /></div>
              <div><label className="block text-xs text-slate-500 mb-1">标题 *</label><input value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} className="w-full p-2.5 text-sm border border-slate-200 rounded" /></div>
              <div><label className="block text-xs text-slate-500 mb-1">Alt 描述 *</label><input value={form.alt} onChange={(e) => setForm({ ...form, alt: e.target.value })} className="w-full p-2.5 text-sm border border-slate-200 rounded" /></div>
              <div className="grid grid-cols-2 gap-4">
                <div><label className="block text-xs text-slate-500 mb-1">分类</label><select value={form.category} onChange={(e) => setForm({ ...form, category: e.target.value })} className="w-full p-2.5 text-sm border border-slate-200 rounded">{CATEGORIES.map((c) => <option key={c.v} value={c.v}>{c.l}</option>)}</select></div>
                <div><label className="block text-xs text-slate-500 mb-1">来源</label><select value={form.sourceType} onChange={(e) => setForm({ ...form, sourceType: e.target.value })} className="w-full p-2.5 text-sm border border-slate-200 rounded"><option value="real">真实拍摄</option><option value="ai-generated">AI 生成</option><option value="licensed">授权素材</option></select></div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div><label className="block text-xs text-slate-500 mb-1">焦点 X (0-1)</label><input type="number" step="0.01" min="0" max="1" value={form.focalPointX} onChange={(e) => setForm({ ...form, focalPointX: parseFloat(e.target.value) || 0.5 })} className="w-full p-2.5 text-sm border border-slate-200 rounded" /></div>
                <div><label className="block text-xs text-slate-500 mb-1">焦点 Y (0-1)</label><input type="number" step="0.01" min="0" max="1" value={form.focalPointY} onChange={(e) => setForm({ ...form, focalPointY: parseFloat(e.target.value) || 0.5 })} className="w-full p-2.5 text-sm border border-slate-200 rounded" /></div>
              </div>
              <div className="flex items-center gap-2"><input type="checkbox" id="isIll" checked={form.isIllustrative} onChange={(e) => setForm({ ...form, isIllustrative: e.target.checked })} /><label htmlFor="isIll" className="text-sm text-slate-600">场景示意图（AI 生成/合成）</label></div>
              <div><label className="block text-xs text-slate-500 mb-1">使用说明</label><textarea value={form.usageNotes} onChange={(e) => setForm({ ...form, usageNotes: e.target.value })} rows={2} className="w-full p-2.5 text-sm border border-slate-200 rounded" /></div>
              <div className="flex gap-3 pt-2">
                <button onClick={upload} disabled={loading} className="flex-1 p-2.5 bg-blue-600 hover:bg-blue-700 text-white text-sm font-medium rounded disabled:opacity-50">{loading ? "上传中..." : "上传"}</button>
                <button type="button" onClick={() => setShowUpload(false)} className="flex-1 p-2.5 border border-slate-200 text-slate-600 text-sm rounded hover:bg-slate-50">取消</button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Image grid */}
      {loading ? <p className="text-slate-400 py-12 text-center">加载中...</p> : (
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {items.map((m) => (
            <div key={m.id} className="bg-white border border-slate-200 rounded-lg overflow-hidden group">
              <div className="aspect-[4/3] bg-slate-100 relative overflow-hidden">
                {imgUrl(m) ? (
                  <img src={imgUrl(m)} alt={m.alt || ""} className="w-full h-full object-cover" loading="lazy" />
                ) : (
                  <div className="w-full h-full flex items-center justify-center text-slate-300 text-xs">无预览</div>
                )}
                {m.isIllustrative && <span className="absolute top-2 left-2 px-1.5 py-0.5 text-[10px] bg-slate-800/70 text-white rounded">场景示意</span>}
              </div>
              <div className="p-3">
                <p className="text-xs font-medium text-slate-700 truncate" title={m.title}>{m.title || "无标题"}</p>
                <p className="text-[10px] text-slate-400 mt-0.5">{CATEGORIES.find((c) => c.v === m.category)?.l || m.category} · {m.width}×{m.height}</p>
                <div className="flex gap-2 mt-2">
                  <input
                    value={m.alt || ""}
                    onChange={(e) => updateItem(m.id, "alt", e.target.value)}
                    className="flex-1 text-[11px] p-1 border border-slate-200 rounded"
                    placeholder="Alt 描述"
                  />
                  <button onClick={() => del(m.id)} className="text-[10px] text-red-500 hover:text-red-700 shrink-0">删除</button>
                </div>
              </div>
            </div>
          ))}
          {items.length === 0 && <div className="col-span-full text-center text-slate-400 py-12">暂无图片，点击"上传图片"添加</div>}
        </div>
      )}

      {totalPages > 1 && (
        <div className="flex justify-center gap-2 mt-8">
          {Array.from({ length: totalPages }, (_, i) => i + 1).map((p) => (
            <button key={p} onClick={() => load(p)} className={`px-3 py-1.5 text-xs rounded ${p === page ? "bg-blue-600 text-white" : "border border-slate-200 text-slate-600 hover:bg-slate-50"}`}>{p}</button>
          ))}
        </div>
      )}
    </div>
  );
}
