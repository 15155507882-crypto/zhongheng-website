"use client";

import { useEffect, useState } from "react";

const STATUS_MAP: Record<string, string> = { new: "🆕 新留言", contacted: "📞 已联系", done: "✅ 已处理" };

export default function MessagesPage() {
  const [items, setItems] = useState<any[]>([]);
  const [msg, setMsg] = useState("");
  const token = typeof window !== "undefined" ? localStorage.getItem("admin_token") : "";

  function load() {
    fetch("/api/contact-messages?limit=100&sort=-createdAt", { headers: { Authorization: `Bearer ${token}`,
        credentials: "include" } })
      .then((r) => r.json()).then((d) => setItems(d.docs || []));
  }
  useEffect(() => { load(); }, []);

  async function updateStatus(id: number, status: string) {
    await fetch(`/api/contact-messages/${id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json", Authorization: `Bearer ${token}`,
        credentials: "include" },
      body: JSON.stringify({ status }),
    });
    setMsg("✅ 状态已更新"); load();
  }

  return (
    <div>
      <div className="flex justify-between items-center mb-8">
        <div><h1 className="text-2xl font-bold text-slate-800">咨询留言</h1><p className="text-sm text-slate-500 mt-1">共 {items.length} 条</p></div>
      </div>
      {msg && <div className="mb-4 p-3 text-sm rounded bg-green-50 text-green-700 border border-green-200">{msg}</div>}

      <div className="space-y-4">
        {items.map((item) => (
          <div key={item.id} className="bg-white border border-slate-200 rounded-lg p-5">
            <div className="flex justify-between items-start mb-3">
              <div>
                <span className="font-medium text-slate-800">{item.name}</span>
                {item.company && <span className="text-slate-400 text-sm ml-3">｜{item.company}</span>}
              </div>
              <select value={item.status} onChange={(e) => updateStatus(item.id, e.target.value)} className="text-xs border border-slate-200 rounded px-2 py-1">
                {Object.entries(STATUS_MAP).map(([v, l]) => <option key={v} value={v}>{l}</option>)}
              </select>
            </div>
            <div className="text-sm text-slate-600 mb-2">📱 {item.phone}</div>
            {item.requirement && <div className="text-sm text-slate-500 bg-slate-50 p-3 rounded mt-2">{item.requirement}</div>}
            <div className="text-xs text-slate-400 mt-3">{new Date(item.createdAt).toLocaleString("zh-CN")}</div>
          </div>
        ))}
        {items.length === 0 && <p className="text-center text-slate-400 py-12">暂无留言</p>}
      </div>
    </div>
  );
}
