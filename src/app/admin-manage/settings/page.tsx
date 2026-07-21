"use client";

import { useEffect, useState, useRef } from "react";

/** Canvas 压缩图片到目标大小 */
function compressImage(file: File, maxKB: number): Promise<Blob> {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.onload = () => {
      const canvas = document.createElement("canvas");
      let w = img.width, h = img.height;
      // 缩小尺寸以降低体积
      const maxDim = 1200;
      if (w > maxDim || h > maxDim) {
        if (w > h) { h = Math.round(h * maxDim / w); w = maxDim; }
        else { w = Math.round(w * maxDim / h); h = maxDim; }
      }
      canvas.width = w; canvas.height = h;
      const ctx = canvas.getContext("2d")!;
      ctx.drawImage(img, 0, 0, w, h);

      // 二分法调整 quality 使大小接近 maxKB
      let lo = 0.1, hi = 1.0, best: Blob | null = null;
      function tryQuality(q: number) {
        canvas.toBlob((blob) => {
          if (!blob) return reject(new Error("压缩失败"));
          const sizeKB = blob.size / 1024;
          if (sizeKB <= maxKB * 1.05 || hi - lo < 0.02) {
            if (!best || blob.size < best.size) best = blob;
            resolve(best || blob);
          } else if (sizeKB > maxKB) {
            hi = q;
            tryQuality((lo + hi) / 2);
          }
        }, "image/jpeg", q);
      }
      tryQuality(0.7);
    };
    img.onerror = () => reject(new Error("图片加载失败"));
    img.src = URL.createObjectURL(file);
  });
}

export default function SettingsPage() {
  const [data, setData] = useState<any>({});
  const [loading, setLoading] = useState(true);
  const [msg, setMsg] = useState("");
  const [saving, setSaving] = useState(false);
  const [urlCache, setUrlCache] = useState<Record<string, string>>({});
  const fileLogoRef = useRef<HTMLInputElement>(null);
  const fileFavRef = useRef<HTMLInputElement>(null);
  const fileQrRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const t = localStorage.getItem("admin_token");
    fetch("/api/globals/site-settings", { headers: { Authorization: `Bearer ${t}` } })
      .then((r) => r.json()).then(async (d) => {
        setData(d);
        // 回显图片：根据 media ID 获取真实 URL
        const cache: Record<string, string> = {};
        for (const k of ["logo", "favicon", "wechatQrCode", "logoDark"]) {
          const val = d[k];
          if (!val) continue;
          // 如果是对象（含 url），直接取 url
          if (typeof val === "object" && val.url) {
            cache[k] = val.url;
          } else if (typeof val === "string" || typeof val === "number") {
            try {
              const mr = await fetch(`/api/media/${val}`, { headers: { Authorization: `Bearer ${t}` } });
              if (mr.ok) {
                const m = await mr.json();
                cache[k] = m.url || `/api/media/file/${m.filename}`;
              }
            } catch {}
          }
        }
        setUrlCache(cache);
        setLoading(false);
      });
  }, []);

  function imgUrl(key: string) {
    const url = urlCache[key] || "";
    return url ? url + "?t=" + Date.now() : "";
  }

  /** 上传图片（含大小校验和压缩） */
  async function uploadLogo(field: string, maxSourceMB: number, compressKB: number, ref: React.RefObject<HTMLInputElement | null>) {
    const input = ref.current;
    if (!input?.files?.[0]) return;
    const file = input.files[0];

    // 校验源文件大小
    if (file.size > maxSourceMB * 1024 * 1024) {
      setMsg(`❌ 文件过大：${(file.size / 1024 / 1024).toFixed(1)}MB，最大允许 ${maxSourceMB}MB`);
      return;
    }

    setLoading(true);
    setMsg("");
    try {
      // 压缩图片
      const compressed = await compressImage(file, compressKB);
      const compressedFile = new File([compressed], file.name.replace(/\.[^.]+$/, ".jpg"), { type: "image/jpeg" });

      const t = localStorage.getItem("admin_token");
      const form = new FormData();
      form.append("file", compressedFile);

      const r = await fetch("/api/media", {
        method: "POST",
        headers: { Authorization: `Bearer ${t}` },
        body: form,
        credentials: "include",
      });
      const result = await r.json();
      if (result.doc?.id) {
        const imgUrl = result.doc.url || `/api/media/file/${result.doc.filename}`;
        setData({ ...data, [field]: result.doc.id });
        setUrlCache({ ...urlCache, [field]: imgUrl });
        setMsg(`✅ ${field === "logo" ? "Logo" : field === "favicon" ? "图标" : field === "wechatQrCode" ? "二维码" : "图片"} 上传成功 (${(compressedFile.size / 1024).toFixed(0)}KB)`);
      } else {
        const errMsg = result.errors?.[0]?.message || JSON.stringify(result);
        setMsg("❌ 上传失败: " + errMsg);
      }
    } catch (e: any) {
      setMsg("❌ 上传失败: " + (e.message || "未知错误"));
    }
    setLoading(false);
    if (input) input.value = "";
  }

  /** 保存站点设置 */
  async function save() {
    setSaving(true);
    setMsg("");
    try {
      const t = localStorage.getItem("admin_token");
      // 只发送可修改的字段
      const payload: any = {};
      const keys = ["companyName","tagline","serviceHotline","companyEmail","companyAddr","wechatId","icpBeian","copyright","logo","favicon","wechatQrCode","logoDark"];
      for (const k of keys) {
        if (data[k] !== undefined) payload[k] = data[k];
      }
      const r = await fetch("/api/globals/site-settings", {
        method: "POST",
        headers: { "Content-Type": "application/json", Authorization: `Bearer ${t}` },
        body: JSON.stringify(payload),
      });
      const result = await r.json();
      if (r.ok) {
        setMsg("✅ 保存成功");
      } else {
        setMsg("❌ 保存失败: " + (result.errors?.[0]?.message || result.message || r.statusText));
      }
    } catch (e: any) {
      setMsg("❌ 保存失败: " + (e.message || "网络错误"));
    }
    setSaving(false);
  }

  const textFields = [
    { k: "companyName", l: "公司全称", t: "text" },
    { k: "tagline", l: "品牌标语", t: "text" },
    { k: "serviceHotline", l: "服务热线", t: "text" },
    { k: "companyEmail", l: "企业邮箱", t: "email" },
    { k: "companyAddr", l: "公司地址", t: "textarea" },
    { k: "wechatId", l: "微信号", t: "text" },
    { k: "icpBeian", l: "ICP备案号", t: "text" },
    { k: "copyright", l: "版权信息", t: "text" },
  ];

  if (loading) return <p className="text-slate-400 py-20 text-center">加载中...</p>;

  return (
    <div>
      <div className="flex justify-between items-center mb-8">
        <div>
          <h1 className="text-2xl font-bold text-slate-800">站点设置</h1>
          <p className="text-sm text-slate-500 mt-1">修改后点击保存，官网自动更新</p>
        </div>
        <button onClick={save} disabled={saving} className="px-6 py-2.5 bg-blue-600 hover:bg-blue-700 text-white text-sm font-medium rounded disabled:opacity-50">
          {saving ? "保存中..." : "💾 保存设置"}
        </button>
      </div>

      {msg && (
        <div className={`mb-4 p-3 text-sm rounded ${msg.includes("✅") ? "bg-green-50 text-green-700 border border-green-200" : "bg-red-50 text-red-700 border border-red-200"}`}>
          {msg}
        </div>
      )}

      {/* 品牌素材 */}
      <div className="bg-white border border-slate-200 rounded-lg p-6 mb-6 max-w-2xl">
        <h2 className="text-sm font-semibold text-slate-700 mb-4">品牌素材</h2>

        {/* Logo — 源文件 ≤3MB, 压缩后 ≤500KB */}
        <div className="mb-6">
          <label className="block text-xs font-medium text-slate-500 mb-2 uppercase">网站 Logo（源文件 ≤3MB，自动压缩至 ≤500KB）</label>
          {data.logo ? (
            <div className="mb-3 flex items-center gap-3">
              <img src={imgUrl("logo")} alt="Logo" className="h-10 object-contain bg-slate-100 rounded p-1" onError={(e) => { (e.target as HTMLImageElement).style.display = "none"; }} />
              <button onClick={() => { setData({ ...data, logo: null }); setUrlCache({ ...urlCache, logo: "" }); }} className="text-xs text-red-500">移除</button>
            </div>
          ) : (
            <div className="w-full h-10 bg-slate-100 rounded flex items-center justify-center text-xs text-slate-400 mb-3">未设置</div>
          )}
          <div className="flex gap-2">
            <input ref={fileLogoRef} type="file" accept="image/*" className="text-xs" />
            <button onClick={() => uploadLogo("logo", 3, 500, fileLogoRef)} className="px-3 py-1.5 bg-blue-600 hover:bg-blue-700 text-white text-xs rounded">上传 Logo</button>
          </div>
        </div>

        {/* Favicon — 源文件 ≤3MB, 压缩后 ≤100KB */}
        <div>
          <label className="block text-xs font-medium text-slate-500 mb-2 uppercase">浏览器图标（源文件 ≤3MB，自动压缩至 ≤100KB）</label>
          {data.favicon ? (
            <div className="mb-3 flex items-center gap-3">
              <img src={imgUrl("favicon")} alt="Favicon" className="w-8 h-8 object-contain bg-slate-100 rounded p-1" onError={(e) => { (e.target as HTMLImageElement).style.display = "none"; }} />
              <button onClick={() => { setData({ ...data, favicon: null }); setUrlCache({ ...urlCache, favicon: "" }); }} className="text-xs text-red-500">移除</button>
            </div>
          ) : (
            <div className="w-8 h-8 bg-slate-100 rounded flex items-center justify-center text-xs text-slate-400 mb-3">无</div>
          )}
          <div className="flex gap-2">
            <input ref={fileFavRef} type="file" accept="image/*" className="text-xs" />
            <button onClick={() => uploadLogo("favicon", 3, 100, fileFavRef)} className="px-3 py-1.5 bg-blue-600 hover:bg-blue-700 text-white text-xs rounded">上传图标</button>
          </div>
        </div>

        {/* 微信二维码 */}
        <div className="mt-6">
          <label className="block text-xs font-medium text-slate-500 mb-2 uppercase">微信客服二维码（源文件 ≤3MB，自动压缩至 ≤200KB）</label>
          {data.wechatQrCode ? (
            <div className="mb-3 flex items-center gap-3">
              <img src={imgUrl("wechatQrCode")} alt="微信二维码" className="h-20 w-20 object-contain bg-slate-100 rounded p-1" onError={(e) => { (e.target as HTMLImageElement).style.display = "none"; }} />
              <button onClick={() => { setData({ ...data, wechatQrCode: null }); setUrlCache({ ...urlCache, wechatQrCode: "" }); }} className="text-xs text-red-500">移除</button>
            </div>
          ) : (
            <div className="w-20 h-20 bg-slate-100 rounded flex items-center justify-center text-xs text-slate-400 mb-3">未设置</div>
          )}
          <div className="flex gap-2">
            <input ref={fileQrRef} type="file" accept="image/*" className="text-xs" />
            <button onClick={() => uploadLogo("wechatQrCode", 3, 200, fileQrRef)} className="px-3 py-1.5 bg-blue-600 hover:bg-blue-700 text-white text-xs rounded">上传二维码</button>
          </div>
        </div>
      </div>

      {/* 文本字段 */}
      <div className="bg-white border border-slate-200 rounded-lg p-6 space-y-5 max-w-2xl">
        <h2 className="text-sm font-semibold text-slate-700 mb-2">基本信息</h2>
        {textFields.map(({ k, l, t }) => (
          <div key={k}>
            <label className="block text-xs font-medium text-slate-500 mb-1.5 uppercase tracking-wide">{l}</label>
            {t === "textarea" ? (
              <textarea value={(data[k] as string) || ""} onChange={(e) => setData({ ...data, [k]: e.target.value })} rows={3} className="w-full p-2.5 text-sm border border-slate-200 rounded focus:outline-none focus:border-blue-500" />
            ) : (
              <input type={t} value={(data[k] as string) || ""} onChange={(e) => setData({ ...data, [k]: e.target.value })} className="w-full p-2.5 text-sm border border-slate-200 rounded focus:outline-none focus:border-blue-500" />
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
